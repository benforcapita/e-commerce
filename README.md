# E-Commerce App

A modern e-commerce application built with React, TypeScript, and a comprehensive tech stack.

## Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Heroicons** - Beautiful SVG icons

### State Management
- **Zustand** - Lightweight state management
- **React Query** - Server state management and caching

### Backend Integration
- **Better Auth** - Authentication and session management
- **Drizzle ORM** - Type-safe database ORM
- **PostgreSQL** - Database (via Neon)

### Development
- **ESLint** - Code linting
- **TypeScript** - Static type checking

## Features

- 🛍️ Product catalog with search and filtering
- 🔐 Authentication (email/password + social login)
- 🛒 Shopping cart functionality
- 📱 Responsive design
- 🔍 Advanced search and filtering
- 📦 Order management
- 👤 User profiles
- 🎨 Modern, clean UI with Tailwind CSS

## Quick Start

### Prerequisites

- Node.js 18+ (though the project works with 18.14.2)
- PostgreSQL database (can use Neon for cloud database)

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd e-commerce
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   VITE_DATABASE_URL="postgresql://username:password@host:5432/database"
   
   # Better Auth
   VITE_BETTER_AUTH_URL="http://localhost:5173"
   BETTER_AUTH_SECRET="your-32-character-secret-key-here"
   
   # Optional: Social Auth
   GITHUB_CLIENT_ID="your-github-client-id"
   GITHUB_CLIENT_SECRET="your-github-client-secret"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   ```

3. **Set up the database:**
   ```bash
   # Generate database migrations
   npm run db:generate
   
   # Apply migrations to your database
   npm run db:migrate
   
   # Or push schema directly (for development)
   npm run db:push
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

### Database Setup with Neon

1. Create a free account at [Neon](https://neon.tech)
2. Create a new database
3. Copy the connection string to your `.env.local` file
4. Run the database setup commands above

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Drizzle Studio (database GUI)

## Project Structure

```
src/
├── api/           # API functions
├── components/    # Reusable UI components
├── hooks/         # Custom React hooks
├── lib/           # Utility libraries and configurations
│   ├── db/        # Database schema and connection
│   ├── auth.ts    # Better Auth configuration
│   └── ...
├── pages/         # Page components
├── store/         # Zustand stores
├── types/         # TypeScript type definitions
└── App.tsx        # Main app component
```

## Key Features Implementation

### Authentication
- Uses Better Auth for secure authentication
- Supports email/password and social login
- Session management with automatic token refresh

### Database
- PostgreSQL with Drizzle ORM
- Type-safe database queries
- Automated migrations

### State Management
- Zustand for client state (cart, user preferences)
- React Query for server state (API calls, caching)

### UI/UX
- Responsive design with Tailwind CSS
- Modern component architecture
- Optimistic updates for better UX

## Development Notes

- The app is configured to work with older Node.js versions (18.14.2) but some packages prefer newer versions
- All warning about engine compatibility can be safely ignored for development
- The project uses ES modules throughout
- TypeScript strict mode is enabled for better type safety

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and tests
5. Submit a pull request

## License

This project is licensed under the MIT License.