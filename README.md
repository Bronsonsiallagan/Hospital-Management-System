# Hospital Management System - Backend API

A comprehensive REST API for managing hospital operations including patients, doctors, medications, and schedules. Built with NestJS, TypeORM, and JWT authentication.

## Architecture & Pattern: Modular Pattern

### Why We Chose the Modular Pattern?

The **Feature-Module Pattern** (also known as Modular Architecture) was selected for this project for several critical reasons:

#### 1. **Scalability**
- Each feature (Patients, Doctors, Medications, Schedules) is self-contained in its own module
- New features can be added without affecting existing modules
- As the system grows, teams can work on different modules independently

#### 2. **Clear Separation of Concerns**
- Each module handles a specific business domain
- Reduces coupling between different parts of the application
- Makes code easier to understand and maintain

#### 3. **Maintainability**
- Each module is organized with:
  - **Entities**: Database schema definitions
  - **DTOs**: Data transfer objects for validation
  - **Services**: Business logic layer
  - **Controllers**: HTTP request handling
- This consistent structure makes finding and updating code faster

#### 4. **Testability**
- Individual modules can be tested in isolation
- Each module can have its own unit tests and e2e tests
- Dependencies are clearly defined, making mock objects easy to create

#### 5. **Reusability**
- Modules can be exported and imported into other modules
- Shared functionality can be easily accessed across the application
- Reduces code duplication

#### 6. **Team Collaboration**
- Different team members can work on different modules simultaneously
- Reduces merge conflicts
- Clear ownership of features makes accountability easier

- Modules can be exported and imported into other modules
- Shared functionality can be easily accessed across the application
- Reduces code duplication

#### 6. **Team Collaboration**
- Different team members can work on different modules simultaneously
- Reduces merge conflicts
- Clear ownership of features makes accountability easier

### Module Structure

```
src/
├── modules/                    # Feature modules
│   ├── auth/                  # Authentication & Authorization
│   │   ├── auth.module.ts
│   │   ├── auth.service.ts
│   │   ├── auth.controller.ts
│   │   ├── user.entity.ts
│   │   ├── strategies/
│   │   │   └── jwt.strategy.ts
│   │   └── dto/
│   │       └── auth.dto.ts
│   ├── patients/              # Patient Management
│   │   ├── patients.module.ts
│   │   ├── patients.service.ts
│   │   ├── patients.controller.ts
│   │   ├── patient.entity.ts
│   │   └── dto/
│   │       └── patient.dto.ts
│   ├── doctors/               # Doctor Management
│   │   ├── doctors.module.ts
│   │   ├── doctors.service.ts
│   │   ├── doctors.controller.ts
│   │   ├── doctor.entity.ts
│   │   └── dto/
│   │       └── doctor.dto.ts
│   ├── medications/           # Medication Management
│   │   ├── medications.module.ts
│   │   ├── medications.service.ts
│   │   ├── medications.controller.ts
│   │   ├── medication.entity.ts
│   │   └── dto/
│   │       └── medication.dto.ts
│   └── schedules/             # Schedule Management
│       ├── schedules.module.ts
│       ├── schedules.service.ts
│       ├── schedules.controller.ts
│       ├── schedule.entity.ts
│       └── dto/
│           └── schedule.dto.ts
├── common/                    # Shared utilities
│   ├── decorators/
│   └── guards/
│       └── jwt-auth.guard.ts
├── database/                  # Database configuration
│   └── database.config.ts
├── app.module.ts
└── main.ts
```

## Project Requirements Met

### ✅ 1. Minimal 2 CRUD Operations with Relationships
- **Patients Module** (Create, Read, Update, Delete)
- **Doctors Module** (Create, Read, Update, Delete)
- **Medications Module** (Create, Read, Update, Delete)
- **Schedules Module** (Create, Read, Update, Delete) - *Relates to Doctors*

### ✅ 2. SQL Database
- Using **MySQL** with **TypeORM**
- Automatic database schema synchronization
- Full CRUD operations via Repository pattern

### ✅ 3. JWT Authentication
- Register and Login endpoints
- JWT token generation with configurable expiration
- Protected routes using `@UseGuards(JwtAuthGuard)`
- Passport.js integration with JWT strategy

### ✅ 4. E2E Testing
- Comprehensive test suite covering:
  - Authentication (Register, Login, Token Validation)
  - All CRUD operations for each module
  - Authorization (401 errors without token)
  - Stock management edge cases
- Run with: `npm run test:e2e`

### ✅ 5. Modular Pattern
- Feature-based module organization
- Clear separation of concerns
- Easy to extend and maintain

### ✅ 6. Documentation
- This comprehensive README
- DTOs for request validation
- Postman collection available (see API Documentation section)

---

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MySQL Server (v8.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd hospital-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Update the `.env` file with your database credentials:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=hospital_management

JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRATION=24h

NODE_ENV=development
APP_PORT=3000
```

4. **Create MySQL Database**
```sql
CREATE DATABASE hospital_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

5. **Run the application (database will be synced automatically)**
```bash
npm run start:dev
```

---

## Running the Application

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

### Running Tests

**Unit Tests**
```bash
npm run test
```

**Watch Mode**
```bash
npm run test:watch
```

**E2E Tests**
```bash
npm run test:e2e
```

---

## Key Features

### 1. Authentication & Authorization
- JWT-based authentication with refresh tokens support
- Password hashing with bcrypt
- Role-based access control ready

### 2. Patient Management
- Complete CRUD operations
- Comprehensive medical history tracking
- Contact information storage

### 3. Doctor Management
- Doctor profiles with specialization
- Practice hours management
- Easy scheduling integration

### 4. Medication Management
- Inventory tracking system
- Stock increase/decrease functionality
- Price management

### 5. Schedule Management
- Doctor schedule creation and management
- Time slot management
- Room assignment

---

## Security Features

1. **Password Hashing**: bcrypt with salt rounds 10
2. **JWT Token**: Signed with secret key, includes expiration
3. **CORS Enabled**: For safe cross-origin requests
4. **Input Validation**: Class-validator for all DTOs
5. **SQL Injection Prevention**: TypeORM parameterized queries
6. **Protected Routes**: All business logic endpoints require JWT authentication

---

## Database Schema

### Users Table
```sql
- id (UUID, Primary Key)
- email (String, Unique)
- password (String, Hashed)
- role (String)
- createdAt (DateTime)
- updatedAt (DateTime)
```

### Patients Table
```sql
- id (UUID, Primary Key)
- name (String)
- address (String)
- phoneNumber (String)
- dateOfBirth (Date)
- medicalHistory (Text, Optional)
- createdAt (DateTime)
- updatedAt (DateTime)
```

### Doctors Table
```sql
- id (UUID, Primary Key)
- name (String)
- specialization (String)
- practiceHours (String)
- createdAt (DateTime)
- updatedAt (DateTime)
```

### Medications Table
```sql
- id (UUID, Primary Key)
- name (String)
- type (String)
- stock (Integer)
- price (Decimal)
- createdAt (DateTime)
- updatedAt (DateTime)
```

### Schedules Table
```sql
- id (UUID, Primary Key)
- doctorId (UUID, Foreign Key)
- day (String)
- startTime (String)
- endTime (String)
- room (String)
- createdAt (DateTime)
- updatedAt (DateTime)
```

---

## Contributing

1. Create a new feature branch
2. Make your changes
3. Add tests for new features
4. Run `npm run test:e2e` to ensure all tests pass
5. Submit a pull request

---

## Support

For issues or questions, please open an issue in the repository.

---

## License

MIT
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
