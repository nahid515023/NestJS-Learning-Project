# NestJS Learning Project

A comprehensive NestJS learning project implementing a blog/content management system with authentication, user management, posts, tags, and metadata handling. This project demonstrates various NestJS concepts including modules, services, controllers, guards, decorators, validation, and TypeORM integration.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Configuration](#environment-configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Setup](#database-setup)
- [Authentication](#authentication)
- [Testing](#testing)
- [Code Quality](#code-quality)
- [Learning Objectives](#learning-objectives)
- [API Endpoints](#api-endpoints)
- [Development Guidelines](#development-guidelines)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Features

### Core Functionality
- User registration and authentication (JWT-based)
- Google OAuth integration
- Role-based access control (RBAC)
- Post creation, editing, and management
- Tag system for categorizing content
- Meta options for SEO optimization
- Pagination support
- Input validation and sanitization
- Global error handling
- API documentation with Swagger

### Technical Features
- TypeORM integration with PostgreSQL
- Configuration management with environment variables
- Custom decorators and guards
- Provider pattern implementation
- Dependency injection
- Comprehensive logging
- Code documentation with Compodoc
- Automated testing setup
- Code formatting with Prettier
- Linting with ESLint
- Git hooks with Husky

## Technologies Used

### Core Technologies
- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe JavaScript
- **PostgreSQL** - Relational database
- **TypeORM** - Object-Relational Mapping
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **Joi** - Data validation

### Development Tools
- **Swagger** - API documentation
- **Compodoc** - Code documentation
- **Jest** - Testing framework
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks

## Project Structure

```
src/
├── app.controller.ts           # Main application controller
├── app.module.ts              # Root application module
├── app.service.ts             # Main application service
├── main.ts                    # Application entry point
├── auth/                      # Authentication module
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   ├── auth.service.ts
│   ├── constants/             # Authentication constants
│   ├── decorator/             # Custom decorators
│   ├── dtos/                  # Data Transfer Objects
│   ├── enums/                 # Authentication enums
│   ├── guards/                # Authentication guards
│   ├── interfaces/            # TypeScript interfaces
│   ├── providers/             # Authentication providers
│   └── social/                # Social authentication
├── auth-old/                  # Legacy authentication (learning purposes)
├── common/                    # Shared utilities
│   └── pagination/            # Pagination module
├── config/                    # Configuration files
│   ├── configuration.ts       # App configuration
│   └── env.validation.ts      # Environment validation
├── meta-options/              # Meta options for SEO
├── posts/                     # Posts management
│   ├── posts.controller.ts
│   ├── posts.module.ts
│   ├── posts.service.ts
│   ├── dtos/                  # Post DTOs
│   ├── entity/                # Post entities
│   ├── enums/                 # Post enums
│   └── http/                  # HTTP-specific code
├── tags/                      # Tags management
└── users/                     # User management
    ├── users.controller.ts
    ├── users.module.ts
    ├── users.service.ts
    ├── Interface/             # User interfaces
    ├── dtos/                  # User DTOs
    ├── entity/                # User entities
    ├── http/                  # HTTP-specific code
    └── providers/             # User providers

test/                          # Test files
├── app.e2e-spec.ts           # End-to-end tests
└── jest-e2e.json             # E2E test configuration

documentation/                 # Generated documentation
```

## Prerequisites

Before running this application, ensure you have:

- **Node.js** (version 20.x or higher)
- **npm** or **yarn** package manager
- **PostgreSQL** (version 12.x or higher)
- **Git** for version control

## Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd poster-bd
```

2. **Install dependencies:**
```bash
npm install
```

## Environment Configuration

Create environment files for different environments:

### Development Environment (.env.development)
```env
# Application Configuration
APP_NAME=NestJS Learning Project
NODE_ENV=development
PORT=4000

# Database Configuration
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=your_db_username
DATABASE_PASSWORD=your_db_password
DATABASE_NAME=nestjs_learning

# JWT Configuration
ACCESS_SECRET=your_access_token_secret_key_here
REFRESH_SECRET=your_refresh_token_secret_key_here
JWT_TOKEN_AUDIENCE=localhost:4000
JWT_TOKEN_ISSUER=localhost:4000
JWT_ACCESS_TOKEN_TTL=3600
JWT_REFRESH_TOKEN_TTL=86400

# Google OAuth Configuration
CLIENT_ID=your_google_client_id
CLIENT_SECRET=your_google_client_secret
```

### Production Environment (.env.production)
```env
# Application Configuration
APP_NAME=NestJS Learning Project
NODE_ENV=production
PORT=3000

# Database Configuration (use full connection URL for production)
DATABASE_URL=postgresql://username:password@host:port/database

# JWT Configuration (use strong secrets in production)
ACCESS_SECRET=your_strong_access_secret
REFRESH_SECRET=your_strong_refresh_secret
JWT_TOKEN_AUDIENCE=your-production-domain.com
JWT_TOKEN_ISSUER=your-production-domain.com
JWT_ACCESS_TOKEN_TTL=3600
JWT_REFRESH_TOKEN_TTL=86400

# Google OAuth Configuration
CLIENT_ID=your_production_google_client_id
CLIENT_SECRET=your_production_google_client_secret
```

## Running the Application

### Development Mode
```bash
# Start with hot reload
npm run start:dev

# Start with debug mode
npm run start:debug
```

### Production Mode
```bash
# Build the application
npm run build

# Start in production mode
npm run start:prod
```

The application will be available at:
- Development: `http://localhost:4000`
- Production: `http://localhost:3000`

## API Documentation

The API documentation is automatically generated using Swagger and available at:

- **Swagger UI**: `http://localhost:4000/api` (development)
- **JSON Specification**: `http://localhost:4000/api-json`

### Documentation Generation
```bash
# Generate code documentation with Compodoc
npm run doc

# View documentation at http://localhost:3001
```

## Database Setup

### 1. Create PostgreSQL Database
```sql
CREATE DATABASE nestjs_learning;
CREATE USER nestjs_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE nestjs_learning TO nestjs_user;
```

### 2. Database Migration
TypeORM will automatically create tables based on your entities when you start the application in development mode.

## Authentication

The project implements multiple authentication strategies:

### JWT Authentication
- Access tokens for API authentication
- Refresh tokens for token renewal
- Role-based access control

### Google OAuth
- Social login integration
- Automatic user creation
- Profile information retrieval

### Usage Examples
```typescript
// Protected route
@UseGuards(AuthenticationGuard)
@Get('profile')
getProfile(@GetUser() user: ActiveUserData) {
  return user;
}

// Role-based protection
@Roles(Role.ADMIN)
@UseGuards(AuthenticationGuard, RoleGuard)
@Delete(':id')
deleteUser(@Param('id') id: string) {
  // Only admins can delete users
}
```

## Testing

### Unit Tests
```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:cov
```

### End-to-End Tests
```bash
# Run e2e tests
npm run test:e2e
```

### Test Coverage
View coverage reports in `coverage/lcov-report/index.html`

## Code Quality

### Linting
```bash
# Run ESLint
npm run lint

# Fix linting issues automatically
npm run lint -- --fix
```

### Code Formatting
```bash
# Format code with Prettier
npm run format
```

### Git Hooks
Husky is configured to run linting and formatting before commits:
```bash
# Prepare git hooks
npm run prepare
```

## Learning Objectives

This project demonstrates the following NestJS concepts:

### 1. **Modular Architecture**
- Creating feature modules
- Module imports and exports
- Global modules

### 2. **Dependency Injection**
- Service providers
- Custom providers
- Provider scope

### 3. **Controllers and Routing**
- RESTful API design
- Route parameters
- Query parameters
- Request/Response handling

### 4. **Data Validation**
- Class-validator decorators
- Custom validation pipes
- DTO transformation

### 5. **Authentication & Authorization**
- JWT implementation
- Guards and decorators
- Role-based access control

### 6. **Database Integration**
- TypeORM setup
- Entity definitions
- Repository pattern
- Database relationships

### 7. **Configuration Management**
- Environment variables
- Configuration service
- Environment validation

### 8. **Error Handling**
- Exception filters
- Custom exceptions
- Global error handling

### 9. **Testing**
- Unit testing
- Integration testing
- Mocking dependencies

### 10. **Documentation**
- Swagger integration
- Code documentation
- API specifications

## API Endpoints

### Authentication Endpoints
```
POST   /auth/sign-up           # User registration
POST   /auth/sign-in           # User login
POST   /auth/refresh-tokens    # Refresh JWT tokens
POST   /auth/google            # Google OAuth login
```

### User Management
```
GET    /users                  # Get all users (paginated)
GET    /users/:id              # Get user by ID
POST   /users                  # Create new user
PATCH  /users/:id              # Update user
DELETE /users/:id              # Delete user
```

### Posts Management
```
GET    /posts                  # Get all posts (paginated)
GET    /posts/:id              # Get post by ID
POST   /posts                  # Create new post
PATCH  /posts/:id              # Update post
DELETE /posts/:id              # Delete post
```

### Tags Management
```
GET    /tags                   # Get all tags
POST   /tags                   # Create new tag
GET    /tags/:id               # Get tag by ID
DELETE /tags/:id               # Delete tag
```

### Meta Options
```
GET    /meta-options           # Get all meta options
POST   /meta-options           # Create meta option
```

## Development Guidelines

### Code Style
- Use TypeScript strict mode
- Follow NestJS naming conventions
- Implement proper error handling
- Write comprehensive tests
- Document complex logic

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/new-feature
```

### Commit Messages
Follow conventional commit format:
- `feat:` new features
- `fix:` bug fixes
- `docs:` documentation changes
- `style:` formatting changes
- `refactor:` code refactoring
- `test:` adding tests
- `chore:` maintenance tasks

## Troubleshooting

### Common Issues

#### Database Connection Error
```bash
# Check PostgreSQL service
sudo systemctl status postgresql

# Verify database exists
psql -U postgres -l

# Check environment variables
echo $DATABASE_HOST
```

#### Port Already in Use
```bash
# Find process using port
lsof -ti:4000

# Kill process
kill -9 <PID>

# Or change port in environment file
PORT=4001
```

#### JWT Token Issues
- Verify JWT secrets are set correctly
- Check token expiration settings
- Ensure proper token format in requests

#### Module Import Errors
- Check circular dependencies
- Verify proper exports/imports
- Ensure all dependencies are installed

### Debug Mode
```bash
# Start in debug mode
npm run start:debug

# Attach debugger in VS Code
# Set breakpoints and inspect variables
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Ensure all tests pass
6. Submit a pull request

### Development Setup
```bash
# Install dependencies
npm install

# Set up git hooks
npm run prepare

# Run in development mode
npm run start:dev
```

## License

This project is licensed under the UNLICENSED License - see the package.json file for details.

## Additional Resources

### NestJS Learning Resources
- [Official NestJS Documentation](https://docs.nestjs.com/)
- [NestJS Fundamentals Course](https://courses.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [JWT Authentication Guide](https://docs.nestjs.com/security/authentication)

### Related Technologies
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Jest Testing Framework](https://jestjs.io/docs/getting-started)

## Project Status

This is an active learning project demonstrating various NestJS concepts and best practices. The codebase is continuously updated with new features and improvements as learning progresses.
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ yarn install
```

## Compile and run the project

```bash
# development
$ yarn run start

# watch mode
$ yarn run start:dev

# production mode
$ yarn run start:prod
```

## Run tests

```bash
# unit tests
$ yarn run test

# e2e tests
$ yarn run test:e2e

# test coverage
$ yarn run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ yarn install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
