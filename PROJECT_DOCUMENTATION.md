# Next.js Dashboard API - Complete Project Documentation

## 📁 Complete Folder Structure

```
next-js-dashboard-api/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   └── route.ts          # POST /api/auth/login
│   │   │   ├── logout/
│   │   │   │   └── route.ts          # POST /api/auth/logout
│   │   │   └── signup/
│   │   │       └── route.ts          # POST /api/auth/signup
│   │   └── tasks/
│   │       ├── [id]/
│   │       │   └── route.ts          # GET, PUT, DELETE /api/tasks/[id]
│   │       └── route.ts              # GET, POST /api/tasks
│   ├── dashboard/
│   │   └── page.tsx                  # Protected dashboard page
│   ├── login/
│   │   └── page.tsx                  # Login page
│   ├── signup/
│   │   └── page.tsx                  # Signup page
│   ├── globals.css                   # Global styles with Tailwind CSS
│   ├── layout.tsx                    # Root layout with metadata
│   └── page.tsx                      # Root page (redirects to login/dashboard)
├── components/
│   ├── dashboard-content.tsx         # Main dashboard component
│   ├── task-form.tsx                 # Task creation/edit form
│   ├── task-list.tsx                 # Task list display component
│   ├── theme-provider.tsx            # Theme provider component
│   └── ui/                           # shadcn/ui components (50+ components)
│       ├── accordion.tsx
│       ├── alert-dialog.tsx
│       ├── alert.tsx
│       ├── aspect-ratio.tsx
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── breadcrumb.tsx
│       ├── button-group.tsx
│       ├── button.tsx
│       ├── calendar.tsx
│       ├── card.tsx
│       ├── carousel.tsx
│       ├── chart.tsx
│       ├── checkbox.tsx
│       ├── collapsible.tsx
│       ├── command.tsx
│       ├── context-menu.tsx
│       ├── dialog.tsx
│       ├── drawer.tsx
│       ├── dropdown-menu.tsx
│       ├── empty.tsx
│       ├── field.tsx
│       ├── form.tsx
│       ├── hover-card.tsx
│       ├── input-group.tsx
│       ├── input-otp.tsx
│       ├── input.tsx
│       ├── item.tsx
│       ├── kbd.tsx
│       ├── label.tsx
│       ├── menubar.tsx
│       ├── navigation-menu.tsx
│       ├── pagination.tsx
│       ├── popover.tsx
│       ├── progress.tsx
│       ├── radio-group.tsx
│       ├── resizable.tsx
│       ├── scroll-area.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── sheet.tsx
│       ├── sidebar.tsx
│       ├── skeleton.tsx
│       ├── slider.tsx
│       ├── sonner.tsx
│       ├── spinner.tsx
│       ├── switch.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       ├── textarea.tsx
│       ├── toast.tsx
│       ├── toaster.tsx
│       ├── toggle-group.tsx
│       ├── toggle.tsx
│       ├── tooltip.tsx
│       ├── use-mobile.tsx
│       └── use-toast.ts
├── hooks/
│   ├── use-mobile.ts                 # Mobile detection hook
│   └── use-toast.ts                  # Toast notification hook
├── lib/
│   ├── auth.ts                       # Authentication utilities (hash, verify, user CRUD)
│   ├── db.ts                         # Database connection (Neon PostgreSQL)
│   └── utils.ts                      # Utility functions (cn, etc.)
├── public/                           # Static assets
│   ├── apple-icon.png
│   ├── icon-dark-32x32.png
│   ├── icon-light-32x32.png
│   ├── icon.svg
│   ├── placeholder-logo.png
│   ├── placeholder-logo.svg
│   ├── placeholder-user.jpg
│   ├── placeholder.jpg
│   └── placeholder.svg
├── scripts/
│   └── 01-init-database.sql          # Database schema initialization
├── styles/
│   └── globals.css                   # Additional global styles
├── components.json                   # shadcn/ui configuration
├── next.config.mjs                   # Next.js configuration
├── package.json                      # Dependencies and scripts
├── package-lock.json                 # npm lock file
├── pnpm-lock.yaml                    # pnpm lock file
├── postcss.config.mjs                # PostCSS configuration
└── tsconfig.json                     # TypeScript configuration
```

---

## 🛠️ Technologies & Dependencies Used

### Core Framework
- **Next.js 16.0.10** - React framework with App Router
- **React 19.2.0** - UI library
- **React DOM 19.2.0** - React rendering
- **TypeScript 5** - Type safety

### Database
- **@neondatabase/serverless 1.0.2** - Neon PostgreSQL serverless driver
- **PostgreSQL** - Database (hosted on Neon)

### Authentication & Security
- **bcryptjs 3.0.3** - Password hashing
- **Cookies** - Session management (Next.js built-in)

### UI Components & Styling
- **Tailwind CSS 4.1.9** - Utility-first CSS framework
- **@tailwindcss/postcss 4.1.9** - PostCSS plugin for Tailwind
- **shadcn/ui** - Component library (50+ Radix UI components)
- **Radix UI** - Headless UI primitives (all @radix-ui packages)
- **lucide-react 0.454.0** - Icon library
- **next-themes 0.4.6** - Theme switching
- **class-variance-authority 0.7.1** - Component variants
- **clsx 2.1.1** - Conditional class names
- **tailwind-merge 3.3.1** - Merge Tailwind classes
- **tailwindcss-animate 1.0.7** - Animation utilities

### Form Handling
- **react-hook-form 7.60.0** - Form state management
- **@hookform/resolvers 3.10.0** - Form validation resolvers
- **zod 3.25.76** - Schema validation

### Additional UI Libraries
- **recharts 2.15.4** - Chart library
- **date-fns 4.1.0** - Date utilities
- **react-day-picker 9.8.0** - Date picker
- **sonner 1.7.4** - Toast notifications
- **cmdk 1.0.4** - Command menu
- **embla-carousel-react 8.5.1** - Carousel component
- **react-resizable-panels 2.1.7** - Resizable panels
- **vaul 1.1.2** - Drawer component
- **input-otp 1.4.1** - OTP input component

### Analytics & Monitoring
- **@vercel/analytics 1.3.1** - Vercel Analytics

### Development Tools
- **PostCSS 8.5** - CSS processing
- **Autoprefixer 10.4.20** - CSS vendor prefixing
- **ESLint** - Code linting
- **@types/node 22** - Node.js type definitions
- **@types/react 19** - React type definitions
- **@types/react-dom 19** - React DOM type definitions

---

## 📋 Project Description

### Overview
A **full-stack task management dashboard** built with Next.js 16 App Router, featuring user authentication, CRUD operations for tasks, and a modern UI built with shadcn/ui components and Tailwind CSS.

### Key Features

1. **User Authentication**
   - User registration (signup) with email and password
   - User login with email and password
   - Password hashing using bcryptjs
   - Session management using HTTP-only cookies
   - Protected routes (dashboard requires authentication)
   - Logout functionality

2. **Task Management (CRUD)**
   - Create new tasks with title, description, status, and priority
   - Read/View all tasks for the logged-in user
   - Update existing tasks
   - Delete tasks
   - Tasks are user-specific (each user sees only their tasks)

3. **Database Schema**
   - **Users table**: id, email, password_hash, name, created_at
   - **Tasks table**: id, user_id (foreign key), title, description, status, priority, created_at, updated_at
   - Indexes on user_id and status for performance

4. **UI/UX Features**
   - Modern, responsive design with Tailwind CSS
   - Dark/light theme support (via next-themes)
   - Gradient backgrounds
   - Form validation and error handling
   - Loading states
   - Toast notifications (via sonner)
   - Beautiful card-based layouts
   - Mobile-responsive design

5. **API Routes**
   - RESTful API endpoints for authentication and tasks
   - Server-side authentication checks
   - Error handling and proper HTTP status codes

---

## 🗄️ Database Schema

```sql
-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tasks table
CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  priority VARCHAR(20) DEFAULT 'medium',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_status ON tasks(status);
```

---

## 🔌 API Endpoints

### Authentication Endpoints

1. **POST /api/auth/signup**
   - Request body: `{ name, email, password }`
   - Response: `{ message: "User created successfully" }` or error
   - Creates new user account with hashed password

2. **POST /api/auth/login**
   - Request body: `{ email, password }`
   - Response: `{ message: "Login successful" }` or error
   - Sets HTTP-only cookie with user ID (7 days expiry)
   - Validates password against stored hash

3. **POST /api/auth/logout**
   - Clears authentication cookie
   - Response: `{ message: "Logged out" }`

### Task Endpoints

1. **GET /api/tasks**
   - Requires authentication (checks cookie)
   - Response: `{ tasks: Task[] }`
   - Returns all tasks for the authenticated user

2. **POST /api/tasks**
   - Requires authentication
   - Request body: `{ title, description?, status?, priority? }`
   - Response: `{ task: Task }`
   - Creates a new task for the authenticated user

3. **GET /api/tasks/[id]**
   - Requires authentication
   - Response: `{ task: Task }`
   - Returns a specific task (if owned by user)

4. **PUT /api/tasks/[id]**
   - Requires authentication
   - Request body: `{ title?, description?, status?, priority? }`
   - Response: `{ task: Task }`
   - Updates a specific task (if owned by user)

5. **DELETE /api/tasks/[id]**
   - Requires authentication
   - Response: `{ message: "Task deleted" }`
   - Deletes a specific task (if owned by user)

---

## 🔐 Authentication Flow

1. **Signup Flow**:
   - User fills signup form (name, email, password, confirm password)
   - Frontend validates password match
   - POST to `/api/auth/signup`
   - Backend hashes password with bcryptjs
   - User created in database
   - User redirected to dashboard

2. **Login Flow**:
   - User fills login form (email, password)
   - POST to `/api/auth/login`
   - Backend verifies email exists
   - Backend compares password with bcryptjs
   - If valid, sets HTTP-only cookie with user ID
   - User redirected to dashboard

3. **Protected Routes**:
   - Dashboard page checks for token cookie
   - If no token, redirects to `/login`
   - API routes extract user ID from cookie
   - If no user ID, returns 401 Unauthorized

4. **Logout Flow**:
   - User clicks logout button
   - POST to `/api/auth/logout`
   - Cookie is cleared
   - User redirected to login page

---

## 🎨 UI Components Structure

### Pages
- **Root (`/`)**: Redirects to `/dashboard` if authenticated, else `/login`
- **Login (`/login`)**: Login form with email/password
- **Signup (`/signup`)**: Registration form with name, email, password, confirm password
- **Dashboard (`/dashboard`)**: Protected page showing task management interface

### Components
- **DashboardContent**: Main dashboard container with task form and list
- **TaskForm**: Form for creating/editing tasks (title, description, status, priority)
- **TaskList**: Displays list of tasks with edit/delete actions
- **ThemeProvider**: Provides theme context for dark/light mode

### Styling
- Uses Tailwind CSS with CSS variables for theming
- shadcn/ui components styled with "new-york" style
- Base color: neutral
- CSS variables enabled for dynamic theming
- Responsive design with mobile-first approach

---

## ⚙️ Configuration Files

### `next.config.mjs`
- TypeScript build errors ignored (for development)
- Images unoptimized

### `tsconfig.json`
- Target: ES6
- Module: esnext
- Module resolution: bundler
- Path alias: `@/*` maps to root directory
- Strict mode enabled

### `components.json` (shadcn/ui)
- Style: new-york
- RSC: true (React Server Components)
- TSX: true
- Tailwind CSS variables enabled
- Base color: neutral
- Icon library: lucide

### `postcss.config.mjs`
- Uses `@tailwindcss/postcss` plugin

---

## 🚀 Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Database Setup**:
   - Create a Neon PostgreSQL database
   - Set `DATABASE_URL` environment variable
   - Run `scripts/01-init-database.sql` to create tables

3. **Environment Variables**:
   ```env
   DATABASE_URL=your_neon_postgresql_connection_string
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

5. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

---

## 📝 Key Implementation Details

1. **Password Security**: Uses bcryptjs with salt rounds of 10
2. **Session Management**: HTTP-only cookies prevent XSS attacks
3. **Database**: Serverless Neon PostgreSQL for scalability
4. **API Routes**: Next.js App Router API routes (route.ts files)
5. **Server Components**: Uses React Server Components where possible
6. **Client Components**: Uses "use client" directive for interactive components
7. **Error Handling**: Try-catch blocks with proper HTTP status codes
8. **Type Safety**: Full TypeScript implementation
9. **Responsive Design**: Mobile-first Tailwind CSS approach
10. **Component Library**: shadcn/ui for consistent, accessible components

---

## 🎯 Project Purpose

This is a **production-ready task management application** that demonstrates:
- Full-stack Next.js development
- User authentication and authorization
- Database integration with PostgreSQL
- RESTful API design
- Modern React patterns (Server Components, Client Components)
- Type-safe development with TypeScript
- Beautiful, accessible UI with shadcn/ui
- Responsive design principles
- Security best practices (password hashing, HTTP-only cookies)

Perfect for learning Next.js 16 App Router, authentication patterns, and building modern web applications.

