# Project Brief - Base NestJS Prisma API

## Overview
Base-API is a comprehensive NestJS-based backend service designed as a versatile foundation for AI-powered applications. The project implements a modern, scalable architecture with MongoDB, Redis caching, and various integrated services.

## Project Vision
Create a robust, enterprise-grade backend foundation that can serve as a template for AI-powered applications, with comprehensive authentication, real-time communication, file management, and multi-tenancy support.

## Core Features
- **Authentication & Authorization**: JWT-based auth with refresh tokens, OAuth (Google), role-based access control
- **User Management**: Complete user lifecycle with profiles, subscription tiers (FREE, BASIC, PRO, ENTERPRISE)
- **Real-time Communication**: WebSocket integration for chat and live updates
- **File Management**: Multi-format file upload and processing (images, documents, media)
- **Email Services**: SMTP integration with tracking capabilities
- **Scheduled Tasks**: Cron job management for background processes
- **Multi-language Support**: i18n implementation
- **API Documentation**: Swagger/OpenAPI integration

## Technology Stack
- **Runtime**: Node.js with NestJS framework
- **Language**: TypeScript with strict configuration
- **Database**: MongoDB with Prisma ORM
- **Cache**: Redis for session management and caching
- **Authentication**: JWT with bcrypt password hashing
- **File Storage**: Local storage with Cloudinary integration
- **Real-time**: Socket.io WebSocket implementation
- **Email**: Nodemailer with template support (Pug)
- **Documentation**: Swagger UI with OpenAPI 3.0
- **Package Manager**: Bun (preferred over npm)

## Architecture Approach
- **Modular Design**: Feature-based module organization
- **Version-Ready**: Already structured for API versioning (v1 implemented)
- **Security-First**: Helmet, CORS, input validation, rate limiting
- **Scalable**: Designed for horizontal scaling with Redis session store
- **Observability**: Request logging, error tracking, API usage monitoring

## Current State
- **Version**: v0.0.1 (Development phase)
- **API Prefix**: `/api/v1`
- **Documentation**: Available at `/docs`
- **Environment**: Development-ready with production considerations

## Constraints & Requirements
- No data mocking in production
- Maintain backward compatibility for API changes
- Follow SOLID principles and clean architecture
- Comprehensive error handling and logging
- Security best practices implementation