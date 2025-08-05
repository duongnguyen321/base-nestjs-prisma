import {
	WebSocketGateway,
	SubscribeMessage,
	MessageBody,
	WebSocketServer,
	ConnectedSocket,
	OnGatewayConnection,
	OnGatewayDisconnect,
	OnGatewayInit,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger, UseGuards } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';
import { WsAuthGuard } from './guards/ws-auth.guard';

@WebSocketGateway({
	cors: {
		origin: process.env.CLIENT_URL || 'http://localhost:3000',
		credentials: true,
	},
	namespace: '/chat',
})
export class ChatGateway
	implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
	@WebSocketServer()
	server: Server;

	private readonly connectedUsers = new Map<
		string,
		{ socketId: string; userId: string; rooms: string[] }
	>();
	private readonly activeTyping = new Map<string, Set<string>>(); // roomId -> Set of userIds

	constructor(
		private readonly prismaService: PrismaService,
		private readonly redisService: RedisService
	) {}

	afterInit(server: Server) {
		console.info('WebSocket Gateway initialized');
	}

	async handleConnection(client: Socket) {
		try {
			// Extract user info from connection (could be from JWT token in query or headers)
			const userId = await this.extractUserFromSocket(client);

			if (!userId) {
				client.disconnect();
				return;
			}

			this.connectedUsers.set(client.id, {
				socketId: client.id,
				userId,
				rooms: [],
			});

			// Join user to their personal room
			await client.join(`user:${userId}`);

			// Notify about connection
			client.emit('connected', {
				socketId: client.id,
				userId,
				timestamp: new Date().toISOString(),
			});

			// Send any pending messages
			await this.sendPendingMessages(client, userId);
		} catch (error) {
			console.error(`Connection error: ${error.message}`);
			client.disconnect();
		}
	}

	async handleDisconnect(client: Socket) {
		const userInfo = this.connectedUsers.get(client.id);

		if (userInfo) {
			// Clear typing status for all rooms
			for (const room of userInfo.rooms) {
				await this.clearTypingStatus(room, userInfo.userId);
			}

			this.connectedUsers.delete(client.id);

			// Notify rooms about disconnection
			for (const room of userInfo.rooms) {
				client.to(room).emit('userDisconnected', {
					userId: userInfo.userId,
					timestamp: new Date().toISOString(),
				});
			}
		}
	}

	@UseGuards(WsAuthGuard)
	@SubscribeMessage('leaveRoom')
	async handleLeaveRoom(
		@ConnectedSocket() client: Socket,
		@MessageBody() data: { roomId: string }
	) {
		try {
			const userInfo = this.connectedUsers.get(client.id);
			if (!userInfo) return;

			await client.leave(data.roomId);
			userInfo.rooms = userInfo.rooms.filter((room) => room !== data.roomId);

			// Clear typing status
			await this.clearTypingStatus(data.roomId, userInfo.userId);

			// Notify room members
			client.to(data.roomId).emit('userLeft', {
				userId: userInfo.userId,
				roomId: data.roomId,
				timestamp: new Date().toISOString(),
			});
		} catch (error) {
			console.error(`Leave room error: ${error.message}`);
		}
	}

	private async extractUserFromSocket(client: Socket): Promise<string | null> {
		try {
			// Extract user ID from query parameters or authentication token
			const userId = client.handshake.query.userId as string;
			const token = client.handshake.auth.token as string;

			if (userId) {
				return userId;
			}

			if (token) {
				// Validate JWT token and extract user ID
				// This would integrate with your existing auth system
				return 'extracted-user-id-from-token';
			}

			return null;
		} catch (error) {
			console.error(`User extraction error: ${error.message}`);
			return null;
		}
	}

	private async sendPendingMessages(client: Socket, userId: string) {
		try {
			// Get any pending messages for the user
			const pendingMessages = await this.redisService.lrange(
				`pending:${userId}`,
				0,
				-1
			);

			for (const messageStr of pendingMessages) {
				const message = JSON.parse(messageStr);
				client.emit('pendingMessage', message);
			}

			// Clear pending messages
			if (pendingMessages.length > 0) {
				await this.redisService.del(`pending:${userId}`);
			}
		} catch (error) {
			console.error(`Send pending messages error: ${error.message}`);
		}
	}

	private async getRoomUsers(roomId: string): Promise<string[]> {
		const users = [];
		for (const [socketId, userInfo] of this.connectedUsers.entries()) {
			if (userInfo.rooms.includes(roomId)) {
				users.push(userInfo.userId);
			}
		}
		return users;
	}

	private async clearTypingStatus(roomId: string, userId: string) {
		const roomUsers = this.activeTyping.get(roomId);
		if (roomUsers && roomUsers.has(userId)) {
			roomUsers.delete(userId);

			// Notify room that user stopped typing
			this.server.to(roomId).emit('userTyping', {
				userId,
				roomId,
				isTyping: false,
			});
		}
	}

	// Public method to send messages to specific users (for external services)
	async sendMessageToUser(userId: string, event: string, data: any) {
		this.server.to(`user:${userId}`).emit(event, data);
	}

	// Public method to send messages to specific rooms (for external services)
	async sendMessageToRoom(roomId: string, event: string, data: any) {
		this.server.to(roomId).emit(event, data);
	}

	// Get connected users count
	getConnectedUsersCount(): number {
		return this.connectedUsers.size;
	}

	// Get room statistics
	async getRoomStats(roomId: string) {
		const connectedUsers = await this.getRoomUsers(roomId);
		const typingUsers = Array.from(this.activeTyping.get(roomId) || []);

		return {
			roomId,
			connectedUsers: connectedUsers.length,
			typingUsers: typingUsers.length,
			usersList: connectedUsers,
			typingList: typingUsers,
		};
	}
}
