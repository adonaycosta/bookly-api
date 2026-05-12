# 📅 Bookly API

Backend API for appointment scheduling built with Node.js, TypeScript, Fastify, Prisma, and PostgreSQL.

Designed to simulate a real-world booking system while applying:

- Clean Architecture
- RBAC authorization
- Business rules
- Automated testing
- Scalable backend patterns

---

# 📌 About the Project

Bookly API is a backend scheduling platform inspired by real appointment systems used by:

- barbershops
- clinics
- beauty salons
- service marketplaces

The project focuses heavily on backend engineering concepts rather than only CRUD operations.

Main goals of the project:

- Build realistic business rules
- Practice scalable architecture
- Apply authentication & authorization
- Create maintainable code
- Demonstrate testing strategies
- Simulate production-ready backend patterns

This repository represents my current best backend project.

---

# 🚀 Features

## 👤 Authentication & Users

- User registration
- JWT authentication
- Role-based access control (RBAC)
- CUSTOMER / STAFF / ADMIN roles

---

## 🛠️ Services

- Create services
- Enable/disable services
- List services
- Service duration management

---

## 📅 Appointments

- Create appointments
- Cancel appointments
- Customer appointment history
- Admin appointment listing
- Appointment pagination

---

## 🧠 Business Rules

- Prevent overlapping appointments
- Allow adjacent appointments
- Prevent unauthorized cancellations
- customerId comes from JWT
- Cancellation time limit validation
- Inactive services cannot be booked
- Only ADMIN can list all appointments

---

# 🧱 Architecture & Design

This project follows layered architecture concepts inspired by:

- Clean Architecture
- SOLID principles
- Domain-driven design ideas

Key architectural decisions:

- Use Cases encapsulate business logic
- Repository Pattern abstracts persistence
- Presenter Pattern isolates HTTP formatting
- Prisma repositories for database access
- In-memory repositories for unit tests
- Zod validation for HTTP schemas
- Separation between domain and infra layers

---

# 📂 Project Structure

```txt
src/
├── app.ts
├── env/
├── infra/
│   ├── controllers/
│   ├── database/
│   ├── http/
│   └── presenters/
├── repositories/
│   ├── in-memory/
│   └── prisma/
├── use-cases/
├── errors/
├── factories/
└── utils/
```

---

# 🔐 Authentication & Authorization

The API uses JWT authentication.

Authorization rules are enforced both at:

- HTTP layer (middlewares)
- Business layer (use cases)

Examples:

- Users cannot cancel appointments from other users
- CUSTOMER routes are protected by role validation
- ADMIN-only endpoints are restricted

---

# 🧪 Testing Strategy

The project uses multiple testing layers.

## ✅ Unit Tests

Focused on:

- business rules
- use cases
- isolated domain logic

Uses:

- in-memory repositories
- deterministic scenarios

---

## 🔁 E2E Tests

Focused on:

- real HTTP requests
- authentication flow
- database integration
- authorization
- pagination
- validation errors

Uses:

- Fastify server
- PostgreSQL
- Prisma

---

# ⚙️ Technical Highlights

- Conflict detection algorithm for appointments
- Pagination implementation
- Role-based authorization
- JWT authentication
- Domain-oriented business rules
- Presenter Pattern
- Repository Pattern
- Validation with Zod
- Prisma ORM integration
- Automated testing

---

# 🛠️ Tech Stack

- Node.js
- TypeScript
- Fastify
- Prisma ORM
- PostgreSQL
- JWT
- Zod
- Vitest
- Supertest
- Biome
- pnpm

---

# ▶️ Running the Project

## Install dependencies

```bash
pnpm install
```

---

## Configure environment variables

Create:

```txt
.env
```

Example:

```env
DATABASE_URL=
JWT_SECRET=
PORT=3333
```

---

## Run database migrations

```bash
pnpm prisma migrate dev
```

---

## Start development server

```bash
pnpm start:dev
```

---

# 🧪 Running Tests

## Unit + E2E

```bash
pnpm test
```

---

## Coverage

```bash
pnpm test:coverage
```

---

# 📄 API Documentation

The project uses:

- Swagger
- Scalar API Reference

After starting the application locally, the documentation will be available at:

```txt
/docs
```

---

# 🎯 What This Project Demonstrates

- Backend architecture knowledge
- Business rule implementation
- Authentication & authorization
- REST API design
- Automated testing strategies
- Separation of concerns
- Scalable backend structure
- Real-world backend patterns

---

# 👨‍💻 Author

## Adonay Costa

Backend Developer focused on:

- Node.js
- TypeScript
- Backend Architecture
- Testing
- Scalable APIs

GitHub:
https://github.com/adonaycosta

LinkedIn:
https://www.linkedin.com/in/adonay-costa/

---

# ⭐ Final Notes

This project is part of my professional backend portfolio and represents my current technical level as a backend developer.

Feedback, suggestions, and contributions are welcome.
