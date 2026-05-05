# 🐾 PetFirst: Premium Pet Adoption & Wellness Platform

PetFirst is a high-end, full-stack web application designed to bridge the gap between pet seekers and wellness services. Built with a "Pet-First" philosophy, the platform offers a seamless experience for pet adoption, healthcare service bookings, and premium grooming appointments.

---

## ✨ Key Features

### 🏠 Pet Adoption System
*   **Live Pet Showcase**: Interactive listing of available pets with real-time availability.
*   **Adoption Inquiries**: Streamlined form for potential pet parents to connect with the clinic.

### 🏥 Professional Services
*   **Pharmacy & Supplies**: Purchase essential medications and supplements for your pets.
*   **Grooming Bookings**: Specialized haircut and styling services with breed-specific pricing.
*   **Apparel Shop**: Premium collection of stylish and comfortable pet clothing.

### 🛡️ Advanced Admin Dashboard
*   **Full Oversight**: Manage all adoption requests, service orders, and customer messages from a single glassmorphism-styled dashboard.
*   **Interactive Details View**: Deep-dive into specific inquiries with clickable table rows and modal views.
*   **Newsletter Management**: View and export subscriber emails for marketing campaigns.

---

## 🛠️ Tech Stack

### Frontend
*   **Framework**: [Next.js](https://nextjs.org/) (React)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Icons & Assets**: Custom SVG icons and premium glassmorphism design tokens.

### Backend
*   **Framework**: [NestJS](https://nestjs.com/) (Node.js)
*   **Database**: SQLite via [Prisma ORM](https://www.prisma.io/)
*   **Validation**: Class-validator for robust DTO integrity.

---

## 🚀 Getting Started

### 1. Prerequisites
*   Node.js (v18+)
*   npm or yarn

### 2. Backend Setup
```bash
cd backend
npm install
npx prisma db push
npm run start:dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/pets` | Fetch all available pets |
| **POST** | `/adopt` | Submit a new adoption request |
| **POST** | `/orders` | Place a pharmacy/apparel order |
| **POST** | `/bookings` | Book a grooming appointment |
| **POST** | `/newsletter/subscribe` | Join the newsletter list |
| **GET** | `/contact` | Fetch all contact messages (Admin) |

---

## 🎨 Design Philosophy
The application utilizes a **Premium Wellness Aesthetic**, combining a warm `Cream` and `Orange` palette with modern **Glassmorphism** effects. This creates a trust-focused environment for pet owners while maintaining a high-end, contemporary feel.

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---
**Developed with ❤️ by [Asadullah](https://github.com/asad1122181)**
