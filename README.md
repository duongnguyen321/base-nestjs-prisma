# AI Chat WhatsApp API

A comprehensive, scalable NestJS-based backend service designed as a foundation for AI-powered WhatsApp chat applications. Built with modern architecture patterns, comprehensive authentication, real-time communication, and advanced file processing capabilities.

## 🚀 Features

### Core Features

- **🔐 Authentication & Authorization**: JWT-based auth with refresh tokens, OAuth (Google), RBAC
- **👥 User Management**: Complete user lifecycle with profiles, subscription tiers
- **💬 Real-time Communication**: WebSocket integration for chat and live updates
- **📁 File Management**: Multi-format file upload and processing (images, documents, PDFs, Excel)
- **📧 Email Services**: SMTP integration with tracking and templates
- **⏰ Scheduled Tasks**: Cron job management for background processes
- **🌐 Multi-language Support**: i18n implementation with dynamic language switching
- **📚 API Documentation**: Dynamic Swagger/OpenAPI with version support

### WhatsApp Integration Ready

- **Message Processing**: Structured for WhatsApp message handling
- **Media Support**: Image, document, and multimedia file processing
- **Contact Management**: User profile and contact management system
- **Real-time Updates**: WebSocket support for instant message delivery
- **Multi-language**: Built-in i18n support for global WhatsApp users

## 🛠 Technology Stack

| Category            | Technology       | Version | Purpose                       |
| ------------------- | ---------------- | ------- | ----------------------------- |
| **Runtime**         | Node.js          | v20+    | JavaScript runtime            |
| **Framework**       | NestJS           | v10.x   | Progressive Node.js framework |
| **Language**        | TypeScript       | v5.1.3  | Type-safe development         |
| **Database**        | MongoDB          | Latest  | NoSQL document database       |
| **ORM**             | Prisma           | v6.3.1  | Modern database toolkit       |
| **Cache**           | Redis            | Latest  | Session management & caching  |
| **Authentication**  | JWT + bcrypt     | Latest  | Secure authentication         |
| **File Storage**    | Multer + Sharp   | Latest  | File processing               |
| **Real-time**       | Socket.io        | Latest  | WebSocket implementation      |
| **Email**           | Nodemailer + Pug | Latest  | Email service with templates  |
| **Documentation**   | Swagger/OpenAPI  | v3.0    | API documentation             |
| **Package Manager** | Bun              | Latest  | Fast package manager          |

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** v20.0.0 or higher
- **Bun** package manager (recommended) or npm
- **MongoDB** database (local or cloud)
- **Redis** server (optional, for caching)
- **SMTP** server credentials (for email functionality)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ai-chat-whatsapp
```

### 2. Install Dependencies

```bash
# Using Bun (recommended)
bun install

# Or using npm
npm install
```

### 3. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
nano .env
```

### 4. Database Setup

```bash
# Generate Prisma client
bun prisma generate

# Push schema to database
bun prisma db push

# (Optional) Open Prisma Studio
bun prisma studio
```

### 5. Run the Application

```bash
# Development mode with hot reload
bun run dev

# Production mode
bun run build
bun run start
```

The API will be available at:

- **Main API**: http://localhost:3001
- **Documentation**: http://localhost:3001/docs
- **Health Check**: http://localhost:3001/api/v1/health

## 📚 API Documentation

### Interactive Documentation

- **Main Docs**: http://localhost:3001/docs - Complete API documentation with version selector
- **JSON Schema**: http://localhost:3001/docs/swagger.json - OpenAPI JSON specification
- **YAML Schema**: http://localhost:3001/docs/swagger.yaml - OpenAPI YAML specification
- **API v1**: http://localhost:3001/docs/v1 - Version 1 specific documentation
- **API v2**: http://localhost:3001/docs/v2 - Version 2 specific documentation

### API Endpoints Structure

```
/api/v1/                    # Version 1 - Stable API
├── auth/                   # Authentication endpoints
│   ├── google              # OAuth Google login
│   ├── email/create        # Email account creation
│   ├── email/login         # Email login
│   ├── email/change-password # Password change
│   ├── refresh-token       # Token renewal
│   └── logout              # User logout
├── users/                  # User management
│   ├── profile             # User profile operations
│   ├── update              # Profile updates
│   └── subscription        # Subscription management
├── files/                  # File upload & processing
│   ├── upload              # File upload
│   ├── process             # File processing
│   └── download            # File download
├── mail/                   # Email services
│   ├── send                # Send emails
│   └── tracking            # Email tracking
├── websocket/             # Real-time communication
└── i18n/                  # Internationalization
    ├── languages           # Available languages
    └── translations        # Translation management
```

### Authentication

```bash
# Login
POST /api/v1/auth/email/login
Content-Type: application/json
{
  "email": "user@example.com",
  "password": "password123"
}

# Use JWT token in subsequent requests
Authorization: Bearer <your-jwt-token>
```

## 🏗 Architecture

### Project Structure

```
src/
├── modules/                # Feature modules
│   ├── auth/              # Authentication module
│   │   ├── dto/           # Data Transfer Objects
│   │   ├── guards/        # Route guards
│   │   ├── decorators/    # Custom decorators
│   │   └── interfaces/    # TypeScript interfaces
│   ├── user/              # User management
│   ├── files/             # File handling
│   ├── mail/              # Email services
│   ├── websocket/         # Real-time features
│   └── i18n/              # Internationalization
├── common/                # Shared utilities
│   ├── config/           # Configuration files
│   ├── constants/        # Application constants
│   ├── decorators/       # Custom decorators
│   ├── exceptions/       # Error handling
│   ├── helpers/          # Utility functions
│   └── utils/            # General utilities
├── prisma/               # Database service
├── redis/                # Cache service
└── cron/                 # Scheduled tasks
```

### Design Patterns

- **Dependency Injection**: NestJS IoC container
- **Repository Pattern**: Database abstraction via Prisma
- **Factory Pattern**: Configuration and service factories
- **Observer Pattern**: Event-driven architecture
- **Decorator Pattern**: Extensive use of NestJS decorators

## 🔧 Development

### Available Scripts

```bash
# Development
bun run dev                 # Start with hot reload
bun run build              # Build for production
bun run start              # Start production server

# Code Quality
bun run lint               # Run ESLint with auto-fix
bun run format             # Format code with Prettier

# Database
bun prisma generate        # Generate Prisma client
bun prisma db push         # Push schema to database
bun prisma studio          # Open database GUI
bun prisma migrate dev     # Create and apply migration
```

### Code Style

- **TypeScript**: Strict mode enabled
- **ESLint**: Code linting with auto-fix
- **Prettier**: Consistent code formatting
- **Path Mapping**: `@/*` for clean imports

### Adding New Features

1. Create feature module in `src/modules/`
2. Add controllers with proper versioning decorators
3. Implement services with business logic
4. Add Swagger documentation
5. Update tests (when available)
6. Run quality checks before committing

## ⚙️ Environment Configuration

### Required Environment Variables

```bash
# Server Configuration
PORT=3001
NODE_ENV=development
SERVER_URL=http://localhost:3001
CLIENT_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:3000

# Authentication
JWT_SECRET=your-super-secret-jwt-key
JWT_SUPER_SECRET=your-refresh-token-secret

# Database
DATABASE_URL=mongodb+srv://user:password@cluster.mongodb.net/database

# Redis (Optional)
REDIS_URL=redis://localhost:6379

# Email Configuration
MAIL_HOST=smtp.gmail.com
MAIL_USER=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_FROM=Your App Name

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR=./uploads

# OAuth (Optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# WhatsApp Integration (When implemented)
WHATSAPP_API_KEY=your-whatsapp-api-key
WHATSAPP_WEBHOOK_URL=your-webhook-url
```

## 🗄 Database Schema

### Core Models

- **User**: User accounts with authentication
- **UserProfile**: Extended user information and preferences
- **Account**: OAuth account linking (Google, etc.)
- **OldPassword**: Password history tracking
- **BlackListAccessToken**: Token revocation management
- **MailTracking**: Email delivery tracking
- **File**: File upload and processing management

### Subscription Tiers

- **FREE**: Basic features with limits
- **BASIC**: Extended usage with basic support
- **PRO**: Advanced features with priority support
- **ENTERPRISE**: Full features with dedicated support

## 🔐 Security Features

- **Input Validation**: Class-validator with whitelist
- **Authentication**: JWT with refresh tokens
- **Authorization**: Role-based access control (RBAC)
- **Rate Limiting**: Configurable request limits
- **CORS**: Origin-based access control
- **Helmet**: Security headers protection
- **Password Security**: bcrypt hashing with salt
- **File Upload Security**: Type validation and size limits

## ⚡ Performance

- **Caching**: Redis-based caching strategy
- **Database**: Connection pooling with Prisma
- **File Processing**: Asynchronous upload/processing
- **Response Compression**: Gzip compression
- **Lazy Loading**: Module lazy loading

## 🧪 Testing (Coming Soon)

```bash
# Unit tests
bun run test

# Integration tests
bun run test:e2e

# Test coverage
bun run test:cov
```

## 🚀 Deployment

### Production Build

```bash
# Build the application
bun run build

# Set production environment
export NODE_ENV=production

# Start the application
bun run start
```

### Docker Support (Coming Soon)

```bash
# Build Docker image
docker build -t ai-chat-whatsapp-api .

# Run container
docker run -p 3001:3001 ai-chat-whatsapp-api
```

## 📈 API Versioning Strategy

### Version 1 (Current - Stable)

- Core authentication and user management
- Basic file upload and processing
- Email services with templates
- Real-time WebSocket communication
- Complete CRUD operations
- Multi-language support

### Version 2 (Enhanced - Future)

- Multi-Factor Authentication (MFA)
- Advanced analytics dashboard
- WhatsApp Business API integration
- Enhanced media processing
- Advanced user management with RBAC
- Webhook system for event notifications

### Migration Strategy

- Maintain backward compatibility for v1
- Gradual feature migration to v2
- Clear deprecation notices
- Comprehensive migration guides

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Run quality checks (`bun run lint && bun run format`)
4. Commit changes (`git commit -m 'Add amazing feature'`)
5. Push to branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Add comprehensive Swagger documentation
- Maintain high code coverage
- Follow semantic versioning
- Write clear commit messages

## 📞 Support

- **Documentation**: Available at `/docs` endpoint
- **Issues**: Create GitHub issues for bugs
- **Feature Requests**: Use GitHub discussions
- **Security**: Report security issues privately

## 📄 License

This project is licensed under the [UNLICENSED](LICENSE) - see the LICENSE file for details.

## 🙏 Acknowledgments

- **NestJS Team**: For the amazing framework
- **Prisma Team**: For the excellent ORM
- **Community**: For continuous support and contributions

---

**Built with ❤️ using NestJS, Prisma, and MongoDB**

For more detailed information, please refer to the [API Documentation](http://localhost:3001/docs) when the server is running.