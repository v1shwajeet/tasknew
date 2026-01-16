# ChatGPT Prompt - Recreate This Project

Copy and paste this entire prompt to ChatGPT:

---

**Create a Next.js 16 task management dashboard application with the following exact specifications:**

## Project Overview
A full-stack task management dashboard with user authentication, CRUD operations for tasks, and a modern UI using shadcn/ui components and Tailwind CSS.

## Tech Stack
- **Framework**: Next.js 16.0.10 with App Router
- **Language**: TypeScript 5
- **UI**: React 19.2.0
- **Database**: Neon PostgreSQL (serverless) using @neondatabase/serverless
- **Authentication**: bcryptjs for password hashing, HTTP-only cookies for sessions
- **Styling**: Tailwind CSS 4.1.9 with shadcn/ui components (new-york style)
- **Icons**: lucide-react
- **Forms**: react-hook-form with zod validation
- **Theming**: next-themes for dark/light mode

## Folder Structure
```
app/
├── api/
│   ├── auth/
│   │   ├── login/route.ts
│   │   ├── logout/route.ts
│   │   └── signup/route.ts
│   └── tasks/
│       ├── [id]/route.ts
│       └── route.ts
├── dashboard/page.tsx
├── login/page.tsx
├── signup/page.tsx
├── globals.css
├── layout.tsx
└── page.tsx (redirects to login or dashboard)

components/
├── dashboard-content.tsx
├── task-form.tsx
├── task-list.tsx
├── theme-provider.tsx
└── ui/ (all shadcn/ui components)

lib/
├── auth.ts (password hashing, user CRUD)
├── db.ts (Neon connection)
└── utils.ts

scripts/
└── 01-init-database.sql
```

## Database Schema
```sql
-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tasks table
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  priority VARCHAR(20) DEFAULT 'medium',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_status ON tasks(status);
```

## Features Required

### 1. Authentication
- **Signup**: Name, email, password, confirm password. Hash password with bcryptjs (10 rounds). Store in users table.
- **Login**: Email and password. Verify with bcryptjs. Set HTTP-only cookie with user ID (7 days expiry).
- **Logout**: Clear cookie and redirect to login.
- **Protected Routes**: Dashboard requires authentication. Redirect to login if not authenticated.

### 2. Task Management (CRUD)
- **Create**: Form with title (required), description (optional), status (default: "pending"), priority (default: "medium")
- **Read**: Display all tasks for logged-in user, ordered by created_at DESC
- **Update**: Edit existing tasks (same form fields)
- **Delete**: Delete tasks with confirmation

### 3. API Endpoints
- `POST /api/auth/signup` - Create user account
- `POST /api/auth/login` - Authenticate user, set cookie
- `POST /api/auth/logout` - Clear authentication cookie
- `GET /api/tasks` - Get all user's tasks (requires auth)
- `POST /api/tasks` - Create new task (requires auth)
- `GET /api/tasks/[id]` - Get specific task (requires auth)
- `PUT /api/tasks/[id]` - Update task (requires auth)
- `DELETE /api/tasks/[id]` - Delete task (requires auth)

### 4. UI Requirements
- Modern, responsive design with Tailwind CSS
- Gradient backgrounds (from-background via-card to-background)
- Card-based layouts with borders and shadows
- Form validation with error messages
- Loading states for async operations
- Toast notifications (using sonner)
- Dark/light theme support
- Mobile-responsive (grid layout: 1 column mobile, 3 columns desktop)
- Dashboard layout: Task form on left (1/3), Task list on right (2/3)

### 5. Pages
- **Root (`/`)**: Check for auth cookie, redirect to `/dashboard` if authenticated, else `/login`
- **Login (`/login`)**: Login form with email/password, link to signup
- **Signup (`/signup`)**: Registration form with name, email, password, confirm password, link to login
- **Dashboard (`/dashboard`)**: Protected page with task form and task list, logout button in nav

## Key Implementation Details
- Use Next.js App Router with Server Components where possible
- Use "use client" directive for interactive components
- Extract user ID from cookie: `cookies().get("token")?.value`
- Password hashing: `bcrypt.hash(password, 10)`
- Password verification: `bcrypt.compare(password, hash)`
- Database queries use template literals: `sql\`SELECT * FROM tasks WHERE user_id = ${userId}\``
- Error handling: Try-catch blocks with proper HTTP status codes (400, 401, 500)
- TypeScript interfaces for Task: `{ id, title, description, status, priority, created_at }`

## Dependencies to Install
```json
{
  "dependencies": {
    "next": "16.0.10",
    "react": "19.2.0",
    "react-dom": "19.2.0",
    "@neondatabase/serverless": "1.0.2",
    "bcryptjs": "3.0.3",
    "tailwindcss": "^4.1.9",
    "@tailwindcss/postcss": "^4.1.9",
    "lucide-react": "^0.454.0",
    "react-hook-form": "^7.60.0",
    "@hookform/resolvers": "^3.10.0",
    "zod": "3.25.76",
    "next-themes": "^0.4.6",
    "sonner": "^1.7.4",
    "@vercel/analytics": "1.3.1",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "tailwind-merge": "^3.3.1",
    "tailwindcss-animate": "^1.0.7"
  },
  "devDependencies": {
    "typescript": "^5",
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/bcryptjs": "^2.4.6",
    "postcss": "^8.5",
    "autoprefixer": "^10.4.20"
  }
}
```

## Setup Instructions
1. Initialize Next.js 16 project with TypeScript
2. Install all dependencies
3. Set up Tailwind CSS 4 with PostCSS
4. Configure shadcn/ui (style: new-york, baseColor: neutral)
5. Set up Neon PostgreSQL database
6. Create environment variable: `DATABASE_URL`
7. Run database initialization script
8. Implement authentication routes
9. Implement task CRUD routes
10. Create login, signup, and dashboard pages
11. Add components for task form and task list
12. Style with Tailwind CSS and shadcn/ui components

## Styling Notes
- Use Tailwind CSS utility classes
- Card backgrounds: `bg-card`
- Borders: `border-border`
- Text: `text-foreground`, `text-muted-foreground`
- Primary buttons: `bg-primary text-primary-foreground`
- Form inputs: `bg-background border border-border`
- Gradient backgrounds: `bg-gradient-to-br from-background via-card to-background`
- Responsive: `grid-cols-1 lg:grid-cols-3`

Create this exact project with all features, proper error handling, TypeScript types, and a beautiful modern UI.

