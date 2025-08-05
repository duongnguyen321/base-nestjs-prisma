import { AppConstants } from '@/common/constants/app.constants';
import { ExceptionsFilter } from '@/common/exceptions/http-exception.filter';
import { useRequestLogging } from '@/middlewares/logger.middleware';
import {
	ClassSerializerInterceptor,
	ValidationPipe,
	VERSION_NEUTRAL,
	VersioningType,
} from '@nestjs/common';
import { HttpAdapterHost, NestFactory, Reflector } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

const port = process.env.PORT ?? 3001;
const allowedOrigins = process.env.CORS_ORIGIN?.split(',').map((origin) =>
	origin.trim()
);

async function bootstrap() {
	const app = await NestFactory.create<NestExpressApplication>(AppModule, {
		abortOnError: true,
		cors: true,
	});

	app.enableCors({
		origin: allowedOrigins,
		credentials: true,
	});

	useRequestLogging(app);
	app.use(helmet());

	// Enable versioning with both URI and Header support
	app.enableVersioning({
		type: VersioningType.URI,
		defaultVersion: AppConstants.versions.current,
		prefix: 'v',
	});

	app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
	app.useGlobalFilters(new ExceptionsFilter(app.get(HttpAdapterHost)));
	app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

	// Set global prefix
	app.setGlobalPrefix(AppConstants.GLOBAL_PREFIX_BASE);

	// Enhanced Multi-Version OpenAPI Documentation
	await setupEnhancedSwaggerDocs(app);

	await app.listen(port, '0.0.0.0');
}

async function setupEnhancedSwaggerDocs(app: NestExpressApplication) {
	const baseSwaggerOptions = {
		customSiteTitle: 'AI Chat WhatsApp API Documentation',
		customCss: `
			.swagger-ui .topbar { display: none }
			.swagger-ui .info { margin-bottom: 30px }
			.swagger-ui .scheme-container { background: #f7f7f7; padding: 15px; border-radius: 5px; margin-bottom: 20px }
			.swagger-ui .info .title { color: #3b4151; font-size: 36px }
			.swagger-ui .info .description { font-size: 14px; margin: 15px 0 }
			.swagger-ui .tag-container { margin-bottom: 20px }
			.swagger-ui .opblock.opblock-post { border-color: #49cc90; }
			.swagger-ui .opblock.opblock-get { border-color: #61affe; }
			.swagger-ui .opblock.opblock-put { border-color: #fca130; }
			.swagger-ui .opblock.opblock-delete { border-color: #f93e3e; }
		`,
		swaggerOptions: {
			persistAuthorization: true,
			displayRequestDuration: true,
			defaultModelsExpandDepth: 2,
			defaultModelExpandDepth: 2,
			docExpansion: 'list',
			filter: true,
			showExtensions: true,
			showCommonExtensions: true,
			tryItOutEnabled: true,
			displayOperationId: false,
			tagsSorter: 'alpha',
			operationsSorter: 'alpha',
		},
	};

	// Enhanced API Documentation with better versioning
	const configSwagger = new DocumentBuilder()
		.setTitle('🚀 AI Chat WhatsApp API')
		.setDescription(
			`
			A comprehensive, scalable NestJS-based backend service for AI-powered WhatsApp chat applications.
			
			## Features
			- 🔐 **Authentication & Authorization**: JWT-based auth with refresh tokens, OAuth (Google)
			- 👥 **User Management**: Complete user lifecycle with profiles and subscription tiers
			- 💬 **Real-time Communication**: WebSocket integration for chat and live updates
			- 📁 **File Management**: Multi-format file upload and processing
			- 📧 **Email Services**: SMTP integration with tracking and templates
			- ⏰ **Scheduled Tasks**: Cron job management for background processes
			- 🌐 **Multi-language Support**: i18n implementation
			
			## API Versioning
			This API uses URI versioning strategy. Current version: **v${AppConstants.versions.current}**
			
			## Authentication
			Most endpoints require JWT authentication. Use the 'Authorize' button to set your Bearer token.
			
			## Rate Limiting
			API requests are rate-limited to ensure fair usage and system stability.
		`
		)
		.setVersion('1.0.0')
		.setContact('API Support', '', 'support@example.com')
		.setLicense('MIT License', 'https://opensource.org/licenses/MIT')
		.addBearerAuth(
			{
				type: 'http',
				scheme: 'bearer',
				bearerFormat: 'JWT',
				name: 'JWT',
				description: 'Enter JWT token',
				in: 'header',
			},
			'JWT-auth'
		)
		.addServer(
			`${process.env.SERVER_URL || 'http://localhost:3001'}`,
			'Development Server'
		)
		.build();

	// Create comprehensive document with all modules
	const document = SwaggerModule.createDocument(app, configSwagger, {
		include: [AppModule],
		deepScanRoutes: true,
		ignoreGlobalPrefix: false,
		operationIdFactory: (controllerKey: string, methodKey: string) =>
			`${controllerKey.replace('Controller', '')}_${methodKey}`,
	});

	// Enhance document with additional information
	document.info.contact = {
		name: 'API Support Team',
		email: 'api-support@example.com',
		url: 'https://example.com/support',
	};

	document.info.license = {
		name: 'MIT License',
		url: 'https://opensource.org/licenses/MIT',
	};

	// Setup main documentation with enhanced features
	SwaggerModule.setup('/docs', app, document, {
		...baseSwaggerOptions,
		explorer: true,
		jsonDocumentUrl: '/docs/swagger.json',
		yamlDocumentUrl: '/docs/swagger.yaml',
		customfavIcon: '/favicon.ico',
		customJs: [
			'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui-standalone-preset.min.js',
		],
		swaggerOptions: {
			...baseSwaggerOptions.swaggerOptions,
			supportedSubmitMethods: ['get', 'post', 'put', 'delete', 'patch'],
			validatorUrl: null,
			oauth2RedirectUrl: `${process.env.SERVER_URL || 'http://localhost:3001'}/docs/oauth2-redirect.html`,
		},
	});

	// Setup API documentation for specific versions
	const versions = AppConstants.versions.supported;
	versions.forEach((version) => {
		const versionDocument = SwaggerModule.createDocument(
			app,
			{
				...configSwagger,
				info: {
					...configSwagger.info,
					title: `🚀 AI Chat WhatsApp API v${version}`,
					version: `${version}.0.0`,
				},
			},
			{
				include: [AppModule],
				deepScanRoutes: true,
				ignoreGlobalPrefix: false,
			}
		);

		SwaggerModule.setup(`/docs/v${version}`, app, versionDocument, {
			...baseSwaggerOptions,
			customSiteTitle: `AI Chat WhatsApp API v${version} Documentation`,
			jsonDocumentUrl: `/docs/v${version}/swagger.json`,
			yamlDocumentUrl: `/docs/v${version}/swagger.yaml`,
		});
	});

	console.info(`📚 Enhanced API Documentation:`);
	console.info(`   🏠 Main Documentation: http://localhost:${port}/docs`);
	console.info(`   📄 JSON Schema: http://localhost:${port}/docs/swagger.json`);
	console.info(`   📄 YAML Schema: http://localhost:${port}/docs/swagger.yaml`);

	versions.forEach((version) => {
		console.info(
			`   📖 API v${version}: http://localhost:${port}/docs/v${version}`
		);
	});
}

bootstrap().then(() => {
	console.info(`Docs is running on http://localhost:${port}/docs`);
});
