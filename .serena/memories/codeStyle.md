# Code Style & Conventions - Base NestJS Prisma

## TypeScript Configuration

### Compiler Settings

- **Target**: ESNext with NodeNext module resolution
- **Strict Mode**: Partial (some strict checks disabled for flexibility)
- **Decorators**: Experimental decorators enabled for NestJS
- **Path Mapping**: `@/*` maps to `./src/*` for clean imports
- **Type Roots**: Custom types in `./src/types`

### Import Conventions

```typescript
// Preferred import style
import { Injectable, Controller } from '@nestjs/common';
import { UserService } from '../user/user.service';
import type { NestExpressApplication } from '@nestjs/platform-express';
```

## NestJS Architectural Patterns

### Module Structure

```typescript
@Module({
	imports: [
		// External modules first
		ConfigModule,
		PrismaModule,

		// Feature modules
		AuthModule,
		UserModule,
	],
	controllers: [AppController],
	providers: [AppService],
	exports: [AppService], // Export what other modules need
})
export class AppModule {}
```

### Controller Conventions

```typescript
export class UserController {
	constructor(private readonly userService: UserService) {}

	@Get()
	@ApiOperation({ summary: 'Get all users' })
	@ApiResponse({ status: 200, type: [User] })
	async findAll(): Promise<User[]> {
		return this.userService.findAll();
	}
}
```

### Service Patterns

```typescript
@Injectable()
export class UserService {
	constructor(private readonly prisma: PrismaService) {}

	async findById(id: string): Promise<User | null> {
		return this.prisma.user.findUnique({
			where: { id },
			include: { profile: true }, // Use include for relations
		});
	}
}
```

### DTO Conventions

```typescript
export class CreateUserDto {
	@ApiProperty({ description: 'User email address' })
	@IsEmail()
	@IsNotEmpty()
	email: string;

	@ApiProperty({ description: 'User full name', required: false })
	@IsOptional()
	@IsString()
	name?: string;
}
```

## Database Patterns (Prisma)

### Model Naming

- **PascalCase** for model names: `User`, `UserProfile`
- **camelCase** for field names: `createdAt`, `userId`
- **ObjectId** for MongoDB primary keys
- **Relations** properly defined with `@relation`

### Query Patterns

```typescript
// Preferred query structure
const user = await this.prisma.user.findUnique({
	where: { id },
	select: {
		id: true,
		email: true,
		profile: {
			select: {
				displayName: true,
				bio: true,
			},
		},
	},
});
```

## File Organization

### Directory Structure

```
src/
├── modules          # Version-specific features
│   ├── auth/
│   │   ├── dto/         # Data Transfer Objects
│   │   ├── guards/      # Route guards
│   │   ├── decorators/  # Custom decorators
│   │   ├── interfaces/  # TypeScript interfaces
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
├── common/              # Shared utilities
│   ├── constants/       # Application constants
│   ├── decorators/      # Reusable decorators
│   ├── exceptions/      # Custom exceptions
│   ├── helpers/         # Utility functions
│   └── utils/           # General utilities
```

### File Naming Conventions

- **kebab-case** for file names: `user-profile.service.ts`
- **PascalCase** for class names: `UserProfileService`
- **camelCase** for variables and functions: `userProfile`
- **UPPER_SNAKE_CASE** for constants: `JWT_SECRET`

## API Response Patterns

### Standard Response Structure

```typescript
export class ApiResponseDto<T> {
	@ApiProperty()
	success: boolean;

	@ApiProperty()
	message: string;

	@ApiProperty()
	data: T;

	@ApiProperty({ required: false })
	error?: string;
}
```

### Error Handling

```typescript
// Custom exception filter usage
throw new HttpException(
	{
		status: HttpStatus.BAD_REQUEST,
		error: 'Invalid user data',
		message: 'Email already exists',
	},
	HttpStatus.BAD_REQUEST
);
```

## Environment & Configuration

### Environment Variable Naming

- **UPPER_SNAKE_CASE**: `DATABASE_URL`, `JWT_SECRET`
- **Grouped by feature**: `MAIL_HOST`, `MAIL_USER`, `MAIL_PASSWORD`
- **Clear descriptions** in `.env.example`

### Configuration Pattern

```typescript
// Type-safe configuration
interface DatabaseConfig {
	url: string;
	maxConnections: number;
}

@Injectable()
export class ConfigService {
	get database(): DatabaseConfig {
		return {
			url: process.env.DATABASE_URL,
			maxConnections: parseInt(process.env.DB_MAX_CONNECTIONS, 10) || 10,
		};
	}
}
```

## Security Conventions

### Input Validation

- **Always validate** DTOs with class-validator
- **Whitelist** unknown properties: `ValidationPipe({ whitelist: true })`
- **Transform** data types when needed

### Authentication Patterns

```typescript
@UseGuards(AuthGuard, RolesGuard)
@Roles(RoleUser.ADMIN)
@Get('admin-only')
adminEndpoint() {
  // Protected endpoint logic
}
```

## Testing Conventions (Future)

### Test File Structure

- **Unit tests**: `*.spec.ts` alongside source files
- **Integration tests**: `test/` directory
- **E2E tests**: `test/e2e/` directory

### Naming Patterns

```typescript
describe('UserService', () => {
	describe('findById', () => {
		it('should return user when found', () => {
			// test implementation
		});

		it('should return null when user not found', () => {
			// test implementation
		});
	});
});
```

## Documentation Standards

### Code Comments

- **Minimal comments** - prefer self-documenting code
- **Complex business logic** should be commented
- **API documentation** through Swagger decorators

### Swagger Documentation

- **Always add** `@BasicHeader()` to controllers
- **Document responses** with `@ApiResponse()`
- **Describe operations** with `@ApiOperation()`
- **Document DTOs** with `@ApiProperty()`
