import {
	Injectable,
	CanActivate,
	ExecutionContext,
	UnauthorizedException,
	ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

// Extend Request interface to include custom properties
interface AuthenticatedRequest extends Request {
	user?: any;
	apiKey?: any;
}
import { PrismaService } from '../../../prisma/prisma.service';
import { RedisService } from '../../../redis/redis.service';

// Metadata keys for decorators
export const PERMISSIONS_KEY = 'permissions';
export const ROLES_KEY = 'roles';
export const RATE_LIMIT_KEY = 'rate_limit';

@Injectable()
export class EnhancedAuthGuard implements CanActivate {
	constructor(
		private readonly reflector: Reflector,
		private readonly jwtService: JwtService,
		private readonly prismaService: PrismaService,
		private readonly redisService: RedisService
	) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const request: AuthenticatedRequest = context.switchToHttp().getRequest();

		// Check if endpoint is public
		const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
			context.getHandler(),
			context.getClass(),
		]);

		if (isPublic) {
			return true;
		}

		let user = null;

		// Handle API key authentication

		user = await this.validateJwtToken(request);

		if (!user) {
			throw new UnauthorizedException('Authentication required');
		}

		// Check rate limiting
		await this.checkRateLimit(context, request, user);

		// Check role-based access
		await this.checkRoleAccess(context, user);

		// Check permission-based access
		await this.checkPermissionAccess(context, user);

		// Attach user and apiKey to request
		request.user = user;

		return true;
	}

	private async validateJwtToken(request: Request) {
		const token = this.extractToken(request);
		if (!token) {
			return null;
		}

		try {
			const decoded = this.jwtService.verify(token);

			// Check if token is blacklisted
			const blacklistedToken =
				await this.prismaService.blackListAccessToken.findUnique({
					where: { token, expiredAt: { gte: new Date() } },
				});

			if (blacklistedToken) {
				throw new UnauthorizedException('Token is blacklisted');
			}

			const user = await this.prismaService.user.findUnique({
				where: { id: decoded.sub },
			});

			if (!user || !user.refreshToken) {
				throw new UnauthorizedException('User not found or invalid session');
			}

			return user;
		} catch (error) {
			console.warn(`JWT validation failed: ${error.message}`);
			return null;
		}
	}

	private async checkRateLimit(
		context: ExecutionContext,
		request: Request,
		user: any
	) {
		const rateLimitConfig = this.reflector.getAllAndOverride<{
			requests: number;
			window: number;
		}>(RATE_LIMIT_KEY, [context.getHandler(), context.getClass()]);

		if (!rateLimitConfig) {
			return; // No rate limiting configured
		}

		const identifier = user?.id || request.ip;
		const rateLimitKey = `rate_limit:${identifier}:${request.route?.path || request.path}`;

		const currentCount = await this.redisService.get(rateLimitKey);

		if (currentCount && parseInt(currentCount) >= rateLimitConfig.requests) {
			throw new ForbiddenException('Rate limit exceeded');
		}

		// Increment counter
		if (currentCount) {
			await this.redisService.incr(rateLimitKey);
		} else {
			await this.redisService.setex(rateLimitKey, rateLimitConfig.window, '1');
		}
	}

	private async checkRoleAccess(context: ExecutionContext, user: any) {
		const requiredRoles = this.reflector.getAllAndOverride<string[]>(
			ROLES_KEY,
			[context.getHandler(), context.getClass()]
		);

		if (!requiredRoles || requiredRoles.length === 0) {
			return; // No role requirements
		}

		const userRoles = user.roles?.map((role: any) => role.name) || [];
		const hasRequiredRole = requiredRoles.some((role) =>
			userRoles.includes(role)
		);

		if (!hasRequiredRole) {
			throw new ForbiddenException('Insufficient role permissions');
		}
	}

	private async checkPermissionAccess(context: ExecutionContext, user: any) {
		const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
			PERMISSIONS_KEY,
			[context.getHandler(), context.getClass()]
		);

		if (!requiredPermissions || requiredPermissions.length === 0) {
			return; // No permission requirements
		}

		// Collect permissions from user and API key
		const userPermissions =
			user.permissions?.map((perm: any) => perm.name) || [];

		const allPermissions = [...userPermissions];

		const hasRequiredPermission = requiredPermissions.some((permission) =>
			allPermissions.includes(permission)
		);

		if (!hasRequiredPermission) {
			throw new ForbiddenException('Insufficient permissions');
		}
	}

	private extractToken(request: Request): string | null {
		const authHeader = request.headers.authorization;
		if (authHeader?.startsWith('Bearer ')) {
			return authHeader.substring(7);
		}
		return null;
	}
}
