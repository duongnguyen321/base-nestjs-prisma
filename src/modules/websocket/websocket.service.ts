import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { RedisService } from '../../redis/redis.service';
import { ChatGateway } from './chat.gateway';

export interface RoomInfo {
	id: string;
	name: string;
	type: 'private' | 'group' | 'agent' | 'support';
	createdBy: string;
	members: string[];
	settings: {
		isPrivate: boolean;
		maxMembers: number;
		allowFileUploads: boolean;
		allowVoiceMessages: boolean;
		messageRetentionDays: number;
		rateLimitPerMinute: number;
	};
	createdAt: Date;
	updatedAt: Date;
}

export interface UserPresence {
	userId: string;
	status: 'online' | 'away' | 'busy' | 'offline';
	lastSeen: Date;
	currentRooms: string[];
	customMessage?: string;
}

@Injectable()
export class WebSocketService {
	private chatGateway: ChatGateway;

	constructor(
		private readonly prismaService: PrismaService,
		private readonly redisService: RedisService
	) {}

	setChatGateway(gateway: ChatGateway) {
		this.chatGateway = gateway;
	}

	async updateUserPresence(
		userId: string,
		presence: Partial<UserPresence>
	): Promise<void> {
		try {
			const presenceKey = `presence:${userId}`;

			// Get current presence
			const currentPresence = await this.redisService.get(presenceKey);
			const userPresence: UserPresence = currentPresence
				? { ...JSON.parse(currentPresence), ...presence }
				: {
						userId,
						status: 'online',
						lastSeen: new Date(),
						currentRooms: [],
						...presence,
					};

			// Update presence in Redis with TTL
			await this.redisService.setex(
				presenceKey,
				3600,
				JSON.stringify(userPresence)
			); // 1 hour TTL

			// Notify user's rooms about status change
			if (this.chatGateway && presence.status) {
				for (const roomId of userPresence.currentRooms) {
					await this.chatGateway.sendMessageToRoom(
						roomId,
						'userStatusChanged',
						{
							userId,
							status: presence.status,
							timestamp: new Date().toISOString(),
						}
					);
				}
			}
		} catch (error) {
			console.error(`Failed to update user presence: ${error.message}`);
		}
	}

	async getUserPresence(userId: string): Promise<UserPresence | null> {
		try {
			const presenceKey = `presence:${userId}`;
			const presence = await this.redisService.get(presenceKey);

			return presence ? JSON.parse(presence) : null;
		} catch (error) {
			console.error(`Failed to get user presence: ${error.message}`);
			return null;
		}
	}

	async getOnlineUsers(): Promise<UserPresence[]> {
		try {
			const keys = await this.redisService.keys('presence:*');
			const onlineUsers = [];

			for (const key of keys) {
				const presence = await this.redisService.get(key);
				if (presence) {
					const userPresence = JSON.parse(presence);
					if (userPresence.status !== 'offline') {
						onlineUsers.push(userPresence);
					}
				}
			}

			return onlineUsers;
		} catch (error) {
			console.error(`Failed to get online users: ${error.message}`);
			return [];
		}
	}

	async broadcastSystemAnnouncement(announcement: {
		title: string;
		message: string;
		type: 'info' | 'warning' | 'maintenance' | 'feature';
		priority: 'low' | 'medium' | 'high' | 'critical';
		targetUsers?: string[];
		validUntil?: Date;
		dismissible: boolean;
	}): Promise<void> {
		try {
			const announcementData = {
				id: `announce_${Date.now()}`,
				...announcement,
				timestamp: new Date().toISOString(),
			};

			if (announcement.targetUsers && announcement.targetUsers.length > 0) {
				// Send to specific users
				for (const userId of announcement.targetUsers) {
					if (this.chatGateway) {
						await this.chatGateway.sendMessageToUser(
							userId,
							'systemAnnouncement',
							announcementData
						);
					}
				}
			} else {
				// Broadcast to all connected users
				if (this.chatGateway) {
					this.chatGateway.server.emit('systemAnnouncement', announcementData);
				}
			}

			// Store announcement for offline users
			await this.redisService.setex(
				`announcement:${announcementData.id}`,
				announcement.validUntil
					? Math.floor((announcement.validUntil.getTime() - Date.now()) / 1000)
					: 86400, // 24 hours default
				JSON.stringify(announcementData)
			);
		} catch (error) {
			console.error(
				`Failed to broadcast system announcement: ${error.message}`
			);
		}
	}

	async cleanupOfflineUsers(): Promise<void> {
		try {
			const presenceKeys = await this.redisService.keys('presence:*');
			const now = new Date();
			const offlineThreshold = 5 * 60 * 1000; // 5 minutes

			for (const key of presenceKeys) {
				const presence = await this.redisService.get(key);
				if (presence) {
					const userPresence: UserPresence = JSON.parse(presence);
					const lastSeen = new Date(userPresence.lastSeen);

					if (now.getTime() - lastSeen.getTime() > offlineThreshold) {
						await this.updateUserPresence(userPresence.userId, {
							status: 'offline',
						});
					}
				}
			}
		} catch (error) {
			console.error(`Failed to cleanup offline users: ${error.message}`);
		}
	}
}
