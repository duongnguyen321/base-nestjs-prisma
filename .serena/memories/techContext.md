# Technical Context - Base NestJS Prisma

## Technology Stack Details

### Core Framework
- **NestJS**: v10.x - Progressive Node.js framework with TypeScript
- **Node.js**: v20+ required (v16/v18 deprecated)
- **TypeScript**: v5.1.3 with strict configuration

### Database & ORM
- **MongoDB**: Cloud-based (MongoDB Atlas) with connection pooling
- **Prisma**: v6.3.1 - Modern ORM with type-safe database access
- **Schema**: Defined in `prisma/schema.prisma` with auto-generation

### Caching & Session
- **Redis**: Optional integration for caching and session management
- **In-Memory**: Fallback for development environment

### Authentication & Security
- **JWT**: Access tokens (1 day) and refresh tokens (7 days)
- **bcryptjs**: Password hashing with salt rounds
- **Helmet**: Security headers and protection
- **CORS**: Configurable origin whitelist

### File Processing
- **Multer**: File upload middleware with size limits (10MB)
- **Sharp**: Image processing and optimization
- **Cloudinary**: Cloud storage integration (optional)
- **PDF/Document**: Support for PDF parsing and document processing

### Real-time Communication
- **Socket.io**: WebSocket implementation with authentication guards
- **Event-driven**: Real-time chat and notification system

### Email & Notifications
- **Nodemailer**: SMTP email service
- **Pug Templates**: Email template engine
- **Tracking**: Email open/click tracking with database persistence

### Development Tools
- **ESLint**: Code linting with TypeScript rules
- **Prettier**: Code formatting with consistent style
- **Bun**: Preferred package manager for faster installs

### API Documentation
- **Swagger**: OpenAPI 3.0 specification
- **Auto-generation**: Schema generation from DTOs and decorators
- **Interactive UI**: Available at `/docs` endpoint

## Architecture Patterns

### Module Organization
```
src/
├── modules/
│   └── v1/           # Version-specific modules
│       ├── auth/     # Authentication & authorization
│       ├── user/     # User management
│       ├── files/    # File upload & processing
│       ├── mail/     # Email services
│       ├── websocket/# Real-time communication
│       └── i18n/     # Internationalization
├── common/           # Shared utilities
├── prisma/          # Database service
├── redis/           # Cache service
└── cron/            # Scheduled tasks
```

### Design Patterns
- **Dependency Injection**: NestJS built-in IoC container
- **Repository Pattern**: Database abstraction through Prisma
- **Factory Pattern**: Configuration and service factories
- **Observer Pattern**: Event-driven architecture
- **Decorator Pattern**: Extensive use of NestJS decorators

### Environment Configuration
- **Multi-environment**: Development, staging, production
- **Environment Variables**: Centralized in `.env` files
- **Validation**: Runtime environment validation
- **Secrets Management**: Secure handling of sensitive data

## Performance Considerations
- **Lazy Loading**: Module lazy loading for better startup time
- **Connection Pooling**: Database connection optimization
- **Caching Strategy**: Redis-based caching for frequently accessed data
- **File Processing**: Asynchronous file upload and processing
- **Response Compression**: Gzip compression for API responses

## Security Implementation
- **Input Validation**: Class-validator with whitelist
- **SQL Injection**: Prisma prevents SQL injection
- **XSS Protection**: Helmet configuration
- **Rate Limiting**: Configurable rate limiting
- **HTTPS**: SSL/TLS enforcement in production
- **CORS**: Origin-based access control