import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';

export class UserStatusDto {
	@IsEnum(['online', 'away', 'busy', 'offline'])
	status: 'online' | 'away' | 'busy' | 'offline';

	@IsOptional()
	@IsString()
	customMessage?: string;
}

// Response DTOs for type safety
export class WebSocketResponse<T = any> {
	event: string;
	data: T;
	timestamp: string;
	success: boolean;
	error?: string;
}

export class ReactionDto {
	@IsString()
	roomId: string;

	@IsString()
	messageId: string;

	@IsString()
	reaction: string; // Emoji or reaction type

	@IsOptional()
	@IsBoolean()
	remove?: boolean; // true to remove reaction, false/undefined to add
}

export class ConnectionInfoDto {
	socketId: string;
	userId: string;
	connectedAt: string;
	rooms: string[];
	status: 'online' | 'away' | 'busy';
}

export class RoomInfoDto {
	roomId: string;
	roomName: string;
	roomType: string;
	memberCount: number;
	members: Array<{
		userId: string;
		username: string;
		status: string;
		joinedAt: string;
	}>;
	settings: {
		isPrivate: boolean;
		maxMembers: number;
		messageRetentionDays: number;
	};
}

export class NotificationDto {
	id: string;
	type: 'message' | 'mention' | 'invitation' | 'system';
	title: string;
	message: string;
	fromUserId?: string;
	fromUsername?: string;
	roomId?: string;
	roomName?: string;
	timestamp: string;
	read: boolean;
	actionRequired?: boolean;
	actionData?: any;
}

export class SystemAnnouncementDto {
	id: string;
	title: string;
	message: string;
	type: 'info' | 'warning' | 'maintenance' | 'feature';
	priority: 'low' | 'medium' | 'high' | 'critical';
	targetUsers?: string[]; // If null, announcement is for all users
	validUntil?: string;
	dismissible: boolean;
}
