import { Controller, Get, Version } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ApiResponseDto } from './common/classes/response.dto';
import { ApiMessageKey } from './common/constants/message.constants';
import { AppService } from './app.service';

@Controller()
export class AppController {
	constructor(private readonly appService: AppService) {}

	@Get()
	@ApiOperation({
		summary: 'Get API v1 information',
		description: 'Returns basic information about the API v1',
	})
	@ApiResponse({
		status: 200,
		description: 'API v1 information retrieved successfully',
		type: ApiResponseDto,
	})
	getHello(): ApiResponseDto<string> {
		const msg = this.appService.getHello();
		return new ApiResponseDto<string>({
			data: msg,
			message: ApiMessageKey.GET_HELLO_SUCCESS,
			pagination: null,
			statusCode: 200,
		});
	}

	@Get('health')
	@ApiOperation({
		summary: 'Health check for v1 API',
		description: 'Basic health check endpoint',
	})
	@ApiResponse({
		status: 200,
		description: 'System health status',
		type: ApiResponseDto,
	})
	getHealth(): ApiResponseDto<any> {
		const health = this.appService.getHealth();
		return new ApiResponseDto<any>({
			data: health,
			message: ApiMessageKey.HEALTH_CHECK_SUCCESS,
			pagination: null,
			statusCode: 200,
		});
	}
}
