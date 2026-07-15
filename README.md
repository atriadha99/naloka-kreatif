# Naloka Kreatif — Sales Optimization Agency

<<<<<<< HEAD
A premium, conversion-focused company profile website and Full-Stack CMS for Naloka Kreatif, an agency based in Bandung. The application is designed with a modern, high-end aesthetic inspired by Apple, Linear, and Framer, providing seamless user experiences and a powerful backend for managing content.

## Tech Stack

**Frontend:**
- React 18
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion (Animations)
- React Router (Routing)
- TanStack Query (React Query for data fetching)
- React Hook Form + Zod (Form validation)
- Lucide React (Icons)

**Backend & Database:**
- Express.js (REST API)
- Neon (Serverless PostgreSQL)
- Drizzle ORM (Database Schema & Queries)
- Clerk (Authentication & Route Protection)

## Features

- **Dynamic Public Website**: Beautiful, responsive, and highly animated landing page, services, portfolio, and contact sections.
- **Content Management System (CMS)**:
  - Fetches Portfolio, Services, and Testimonials from the database.
  - Automatically falls back to premium default content if the database is empty.
- **Lead Generation**:
  - Interactive Contact Form with strict Zod validation.
  - Newsletter Subscription integration.
- **Secure Admin Dashboard**:
  - Accessible at `/admin` (Protected by Clerk).
  - **Inbox Manager**: View and manage all contact requests and consultation leads directly from the database.

## Getting Started

### Prerequisites
- Node.js (v18+)
- A [Neon PostgreSQL](https://neon.tech) database.
- A [Clerk](https://clerk.com) account for authentication.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/atriadha99/naloka-kreatif.git
   cd naloka-kreatif
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Rename `.env.example` to `.env` and fill in your credentials:
   ```env
   # Neon Database
   DATABASE_URL="postgresql://user:password@endpoint.neon.tech/dbname?sslmode=require"

   # Clerk Auth
   VITE_CLERK_PUBLISHABLE_KEY="pk_test_..."
   CLERK_SECRET_KEY="sk_test_..."
   ```

4. **Push the database schema:**
   ```bash
   npx drizzle-kit push
   ```

5. **Run the development server:**
   Start the frontend (Vite) and the backend (Express) concurrently:
   ```bash
   # Run the backend Express server
   npx tsx server/index.ts
   
   # In a separate terminal, run the Vite frontend
   npm run dev
   ```

6. Open `http://localhost:5173` in your browser.

## Project Structure

```
├── server/
│   ├── index.ts        # Express backend entry point
│   ├── routes.ts       # API Routes (Public & Admin)
│   └── db/
│       ├── db.ts       # Neon & Drizzle connection
│       └── schema.ts   # Database schemas (Contacts, Portfolio, etc.)
├── src/
│   ├── app/
│   │   ├── admin/      # Secure Admin Dashboard components
│   │   ├── components/ # UI components & Sections (Hero, Services, Contact, etc.)
│   │   └── lib/        # Design tokens and utilities
│   ├── main.tsx        # React entry point & Routing setup
│   └── styles/         # Global CSS
└── ...
```

## License
© 2026 Naloka Kreatif. All rights reserved.
=======
>>>>>>> 6697feb58f83503f92080a9df5cbfbbce7ab2a6c
