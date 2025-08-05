import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World! - API v1';
  }

  getHealth() {
    return {
      status: 'healthy',
      version: '1.0',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: 'connected',
      cache: 'connected',
      environment: process.env.NODE_ENV || 'development',
    };
  }
}
