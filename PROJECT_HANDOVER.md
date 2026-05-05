# Project Handover Specification: Pet Adoption Full-Stack App

This document provides a comprehensive technical overview of the "Pet Adoption" project for AI assistance and development handover.

## 1. Project Overview
A premium, full-stack web application for a pet adoption shop. Originally a static landing page, it has been refactored into a modern architecture with a separate frontend and backend.

## 2. System Architecture
The project follows a **Monorepo** structure:
- **Frontend**: Next.js application located in `/frontend`.
- **Backend**: NestJS application located in `/backend`.

## 3. Technology Stack
### **Frontend**
- **Framework**: Next.js 13.0.5 (Pages Router).
- **Styling**: Tailwind CSS 3.2.4 (Utility-first, responsive).
- **Language**: JavaScript (ES6+).
- **Routing**: Next.js file-based routing.

### **Backend**
- **Framework**: NestJS (v11+).
- **ORM**: Prisma (v6.4.1).
- **Database**: SQLite (`dev.db`).
- **Language**: TypeScript.
- **Protocol**: REST API.

## 4. Frontend Details
The frontend is a multi-page application with a premium, pet-first aesthetic.

### **Pages (`/frontend/pages`)**
- `index.js`: Main landing page featuring Hero, Pets Gallery, Services, Adoption, and Newsletter.
- `about.js`, `services.js`, `blog.js`, `contact.js`: Dedicated content pages.

## 5. Backend Details
The backend is a fully functional REST API with database integration.

### **Database Schema (`/backend/prisma/schema.prisma`)**
- **Pet**: Stores pet profiles (name, breed, age, imageUrl).
- **AdoptionRequest**: Stores adoption form submissions linked to a pet.
- **ContactMessage**: Stores general contact form submissions.

### **API Endpoints**
- `GET /pets`: Returns all pets from the database.
- `POST /pets`: Create a new pet (Validation enabled).
- `GET /adopt`: List all adoption requests.
- `POST /adopt`: Submit an adoption request.
- `GET /contact`: List all contact messages.
- `POST /contact`: Submit a contact message.

### **Configuration**
- **CORS**: Enabled for frontend communication.
- **Port**: Runs on **3005** (moved from 8080 due to system conflicts).
- **Validation**: Global `ValidationPipe` enabled for DTO-based input checks.

## 6. Local Development
### **Running the Project**

**Terminal 1 (Backend)**:
```bash
cd backend
npm run start:dev
```

**Terminal 2 (Frontend)**:
```bash
cd frontend
npm run dev -- -p 3002
```

### **Database Management**
- **Seeding**: `npx prisma db seed` (Populates 5 initial pets).
- **Studio**: `npx prisma studio` (Visual database editor).

### **Default URLs**
- **Frontend**: `http://localhost:3002`
- **Backend**: `http://localhost:3005`

## 7. Implementation Summary
- Segregated frontend/backend into a clean monorepo.
- Replaced legacy dependencies (`Swiper`, `react-icons`) with custom CSS/SVG for performance.
- Integrated Prisma with SQLite for robust data management.
- Implemented modular NestJS architecture with Pets, Adoption, and Contact modules.
- Populated database with high-quality sample data.
