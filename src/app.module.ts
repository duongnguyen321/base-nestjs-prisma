import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { ScheduleModule } from '@nestjs/schedule';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Core Infrastructure Modules
import { PrismaModule } from './prisma/prisma.module';
import { RedisModule } from './redis/redis.module';
import { MailModule } from './modules/mail/mail.module';
import { CronModule } from './cron/cron.module';

// Authentication & User Management
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';

// Real-time Communication
import { WebSocketModule } from './modules/websocket/websocket.module';

// File Management
import { FilesModule } from './modules/files/files.module';

// Internationalization
import { I18nModule } from './modules/i18n/i18n.module';

@Module({
	imports: [
		// Global configuration
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: '.env',
		}),
		ScheduleModule.forRoot(),

		JwtModule.registerAsync({
			global: true,
			useFactory: (configService: ConfigService) => {
				return {
					global: true,
					secret: configService.get<string>('JWT_SECRET'),
					signOptions: { expiresIn: '60s' },
				};
			},
			inject: [ConfigService],
		}),

		// Core infrastructure modules
		PrismaModule,
		RedisModule,
		CronModule,

		// Authentication & User Management (Security Layer)
		AuthModule, // Authentication & Authorization
		UserModule, // User Management
		I18nModule, // Internationalization (Multi-language support)

		// Core Infrastructure (Foundation Layer)
		PrismaModule, // Database
		RedisModule, // Cache & Sessions
		MailModule, // Email Services
		CronModule, // Scheduled Tasks

		FilesModule, // File Upload & Processing (Data Input)

		// Real-time Communication (Enhancement Layer)
		WebSocketModule, // WebSocket Gateway & Real-time Chat Updates
	],

	controllers: [AppController],
	providers: [AppService],
	exports: [AppService],
})
export class AppModule {}
