# 🌊 FlowSphere

> An enterprise-grade collaborative Kanban platform built with Next.js, NestJS, and Turbo. Manage projects, tasks, and teams with ease.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20-green.svg)](https://nodejs.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11-red.svg)](https://nestjs.com/)

## 📋 Overview

FlowSphere is a complete Kanban project management solution designed for modern teams. With support for multiple workspaces, role-based access control (RBAC), and real-time collaboration, FlowSphere makes it easy to organize and execute projects.

### ✨ Key Features

- **🏢 Workspace Management**: Create and manage multiple workspaces with granular access control
- **🎯 Kanban Boards**: Organize tasks in customizable columns and boards
- **👥 Team Collaboration**: Invite members and assign tasks with ease
- **💬 Comment System**: Collaborate on tasks with comments and threads
- **🔔 Smart Notifications**: Get alerts about relevant activities
- **📊 Activity Tracking**: Track all project changes and history
- **🔐 Secure Authentication**: Modern authentication with Clerk integration
- **🎨 Modern UI**: Responsive design with Tailwind CSS and Shadcn/ui
- **⚡ Performance Optimized**: Built with Turbo for lightning-fast builds

---

## 🛠️ Tech Stack

### Frontend (Next.js)

| Technology           | Version | Purpose                          |
| -------------------- | ------- | -------------------------------- |
| **Next.js**          | 16.0.5  | React framework with SSR/SSG     |
| **React**            | 19.2.0  | UI library                       |
| **TypeScript**       | 5.7+    | Type-safe development            |
| **Tailwind CSS**     | 4.0     | Utility-first styling            |
| **Shadcn/ui**        | Latest  | Reusable UI components           |
| **Radix UI**         | Latest  | Low-level headless components    |
| **React Hook Form**  | 7.66    | Form state management            |
| **Zod**              | 4.1     | Schema validation                |
| **TanStack Query**   | 4.42    | Server state management          |
| **Framer Motion**    | 12.23   | Smooth animations                |
| **Clerk**            | 6.35    | Authentication & user management |
| **Lucide React**     | 0.555   | SVG icons                        |
| **React Day Picker** | 9.11    | Date picker component            |
| **Sonner**           | 2.0     | Toast notifications              |

### Backend (NestJS)

| Technology      | Version | Purpose                          |
| --------------- | ------- | -------------------------------- |
| **NestJS**      | 11.0.1  | Progressive Node.js framework    |
| **TypeScript**  | 5.7+    | Type-safe backend                |
| **Prisma**      | 7.0.1   | Modern ORM                       |
| **PostgreSQL**  | 15+     | Relational database              |
| **Clerk**       | 2.24    | Authentication & user management |
| **Passport.js** | Custom  | Custom auth strategy             |
| **Zod**         | 4.1     | Input validation                 |
| **Jest**        | 30.0.0  | Testing framework                |
| **Supertest**   | 7.0     | HTTP integration tests           |

### Monorepo & DevTools

| Technology   | Version | Purpose                        |
| ------------ | ------- | ------------------------------ |
| **Turbo**    | 2.0.0   | Build system and orchestration |
| **pnpm**     | 10.23.0 | Fast package manager           |
| **ESLint**   | 9.x     | Code linting                   |
| **Prettier** | 3.7+    | Code formatting                |
| **Docker**   | Latest  | Containerization               |

---

## 📦 Project Structure

```
flow-sphere/
├── apps/
│   ├── api/                      # Backend NestJS application
│   │   ├── src/
│   │   │   ├── core/            # Core configurations
│   │   │   │   ├── decorators/  # Custom decorators
│   │   │   │   ├── filters/     # Exception filters
│   │   │   │   ├── guards/      # Auth guards
│   │   │   │   ├── interceptors/# Response transformers
│   │   │   │   ├── pipes/       # Validation pipes
│   │   │   │   └── types/       # Type definitions
│   │   │   ├── infrastructure/  # Infrastructure layer
│   │   │   │   └── prisma/      # Prisma setup
│   │   │   ├── modules/         # Feature modules
│   │   │   │   ├── auth/        # Authentication
│   │   │   │   ├── identify/    # User identification
│   │   │   │   ├── onboarding/  # Onboarding flow
│   │   │   │   └── workspace/   # Workspace management
│   │   │   └── main.ts          # Application entry
│   │   ├── test/                # E2E tests
│   │   └── package.json
│   │
│   └── web/                      # Frontend Next.js application
│       ├── src/
│       │   ├── app/             # App router & pages
│       │   ├── components/       # Reusable React components
│       │   ├── modules/         # Feature modules
│       │   ├── hooks/           # Custom React hooks
│       │   ├── lib/             # Utilities and helpers
│       │   ├── actions/         # Server actions
│       │   ├── styles/          # Global styles
│       │   └── utils/           # Utility functions
│       ├── public/              # Static assets
│       └── package.json
│
├── packages/
│   ├── prisma/                  # Shared Prisma schema
│   │   ├── prisma/
│   │   │   └── schema.prisma    # Database schema
│   │   └── package.json
│   ├── shared/                  # Shared code (types, utils)
│   └── tsconfig/                # Shared TypeScript configs
│
├── turbo.json                   # Turbo configuration
├── pnpm-workspace.yaml          # Workspace configuration
├── docker-compose.yml           # Docker setup
└── package.json                 # Root package manifest
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js**: v20+
- **pnpm**: v10.23.0+
- **PostgreSQL**: v15+
- **Docker** (optional): For running PostgreSQL locally

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/thienpham14695/flow-sphere.git
cd flow-sphere
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Set up environment variables**

Create `.env.development` file at root:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/flow_sphere"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001
API_PORT=3001
```

4. **Set up database**

```bash
# Start PostgreSQL with Docker
docker-compose up -d

# Run Prisma migrations
cd packages/prisma
pnpm prisma migrate dev
pnpm prisma generate
```

5. **Start development server**

```bash
# Run all apps in parallel
pnpm dev

# Frontend: http://localhost:3000
# Backend: http://localhost:3001
```

---

## 📖 Documentation

### Frontend (Next.js)

**Folder Structure:**

- `app/` - Next.js app router, pages, and layouts
- `components/` - Reusable React components
- `modules/` - Feature-specific modules (auth, workspace, etc.)
- `hooks/` - Custom React hooks
- `lib/` - Utility functions and helpers
- `styles/` - Global styles and CSS modules

**Development Commands:**

```bash
pnpm dev          # Start dev server on port 3000
pnpm build        # Build for production
pnpm lint         # Run ESLint
pnpm start        # Start production server
```

### Backend (NestJS)

**Architecture Pattern:**

- **Controllers** - HTTP routes and input validation
- **Services** - Business logic
- **Modules** - Feature encapsulation
- **Guards** - Authentication and authorization
- **Pipes** - Data transformation and validation
- **Filters** - Centralized exception handling
- **Interceptors** - Response transformation

**Development Commands:**

```bash
pnpm dev          # Start dev server with hot reload
pnpm build        # Compile to dist/
pnpm test         # Unit tests
pnpm test:e2e     # E2E tests
pnpm test:cov     # Coverage report
pnpm lint         # Run ESLint
```

**Main API Endpoints:**

```
POST   /auth/callback              - Clerk webhook callback
GET    /workspace                  - List user workspaces
POST   /workspace                  - Create new workspace
GET    /workspace/:id/boards       - List workspace boards
POST   /workspace/:id/boards       - Create new board
GET    /workspace/:id/projects     - List workspace projects
POST   /workspace/:id/projects     - Create new project
```

---

## 🗄️ Database Schema

### Core Entities

**User**

- System users integrated with Clerk
- Fields: id, email, name, avatarUrl, defaultWorkspaceId, lastProjectId
- Relations: workspaces, memberships, tasks, comments

**Workspace**

- Organization/workspace container
- Fields: id, name, slug (unique), ownerId, createdAt, updatedAt
- Relations: owner, members, projects, boards, tasks

**WorkspaceMember**

- Workspace membership with roles
- Roles: OWNER, ADMIN, MEMBER, VIEWER
- Enables granular access control

**Project**

- Container for boards and tasks within a workspace
- Fields: id, name, key (unique), description, isArchived
- Relations: workspace, boards, tasks

**Board**

- Kanban board within a project
- Fields: id, name, isDefault, createdAt, updatedAt
- Relations: project, columns

**Column**

- Task columns/swimlanes in a board
- Fields: id, name, position
- Supports custom ordering

**Task**

- Individual task/card in a column
- Fields: title, description, status, priority, assigneeId, dueDate, completedAt
- Status: TODO, IN_PROGRESS, REVIEW, DONE
- Priority: LOW, MEDIUM, HIGH, CRITICAL
- Relations: assignee, creator, comments, activities

**Comment**

- Task comments for collaboration
- Fields: id, content, authorId, createdAt, updatedAt
- Enables threaded discussions

**ActivityLog**

- Audit trail of all changes
- Types: TASK_CREATED, TASK_UPDATED, TASK_MOVED, etc.
- Stores metadata for detailed tracking

**Notification**

- User notifications
- Types: TASK_ASSIGNED, TASK_UPDATED, TASK_COMMENTED, WORKSPACE_INVITATION
- Status: UNREAD, READ

**Invitation**

- Workspace invitations
- Status: PENDING, ACCEPTED, REJECTED, EXPIRED
- Includes expiration and token-based verification

---

## 🔐 Authentication & Authorization

### Authentication Flow

1. User enters the application
2. Clerk handles signup/signin
3. Backend validates Clerk JWT
4. User is identified and authorized

### Workspace Roles (RBAC)

| Role       | Permissions                               |
| ---------- | ----------------------------------------- |
| **OWNER**  | Full control of workspace, manage billing |
| **ADMIN**  | Manage members, projects, boards          |
| **MEMBER** | Create and edit tasks, comment            |
| **VIEWER** | Read-only access                          |

### Security Features

**Guards & Decorators:**

- `@Public()` - Mark routes as public
- `ClerkAuthGuard` - JWT validation
- `WorkspaceAccessGuard` - Workspace membership check
- `@WorkspaceRole()` - Role-based access

**Validation:**

- Zod schema validation on all inputs
- Type-safe DTOs
- CORS protection

---

## 🧪 Testing

### Frontend Tests

```bash
# Unit tests with Jest/Vitest
pnpm test

# Watch mode
pnpm test --watch

# Coverage report
pnpm test --coverage
```

### Backend Tests

```bash
# Unit tests (Jest)
pnpm test

# Watch mode
pnpm test:watch

# E2E tests
pnpm test:e2e

# Coverage report
pnpm test:cov
```

---

## 📦 Useful Scripts

Root-level scripts for monorepo management:

```bash
# Development & Build
pnpm dev            # Start all apps in development
pnpm build          # Build all apps for production
pnpm lint           # Lint all apps
pnpm test           # Test all apps
pnpm clean          # Clean cache and build artifacts

# Utility Scripts
pnpm shardcn        # Add shadcn/ui component
pnpm magic          # Add MagicUI component
pnpm fe <package>   # Add package to frontend
pnpm be <package>   # Add package to backend
```

---

## 🐳 Docker Setup

### Running with Docker Compose

```bash
# Start PostgreSQL database
docker-compose up -d

# View logs
docker-compose logs -f

# Stop containers
docker-compose down

# Remove volumes (reset database)
docker-compose down -v
```

**Services:**

- **PostgreSQL 15** - Database
  - Port: 5432
  - Database: flow_sphere
  - User: postgres
  - Password: (configured in docker-compose.yml)

---

## 📝 Environment Variables

### Frontend (.env.local or .env.development)

```env
# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxx
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Backend (.env.development or .env.production)

```env
# Environment
NODE_ENV=development

# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/flow_sphere

# Server
PORT=3001
API_URL=http://localhost:3001

# Clerk
CLERK_SECRET_KEY=sk_test_xxxx
CLERK_PUBLISHABLE_KEY=pk_test_xxxx
```

---

## 🎯 Future Roadmap

### Phase 1: Real-time Collaboration

- [ ] WebSocket integration for live updates
- [ ] Real-time cursor tracking
- [ ] Collaborative editing
- [ ] Activity streams

### Phase 2: Advanced Features

- [ ] Drag & drop improvements
- [ ] File attachments
- [ ] Custom fields
- [ ] Templates

### Phase 3: Analytics & Reporting

- [ ] Burndown charts
- [ ] Velocity metrics
- [ ] Team productivity reports
- [ ] Time tracking

### Phase 4: Integrations

- [ ] GitHub/GitLab sync
- [ ] Slack notifications
- [ ] Google Drive integration
- [ ] Jira API compatibility

### Phase 5: Automation

- [ ] Custom workflow automation
- [ ] Webhooks
- [ ] Event-triggered actions
- [ ] Template workflows

### Phase 6: Mobile Experience

- [ ] React Native mobile app
- [ ] Offline synchronization
- [ ] Push notifications
- [ ] Biometric auth

### Phase 7: AI-Powered Features

- [ ] AI task suggestions
- [ ] Automatic summarization
- [ ] Smart scheduling
- [ ] Anomaly detection

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**

```bash
git clone https://github.com/YOUR_USERNAME/flow-sphere.git
cd flow-sphere
```

2. **Create a feature branch**

```bash
git checkout -b feature/amazing-feature
```

3. **Make your changes and commit**

```bash
git commit -m 'Add amazing feature'
```

4. **Push to your branch**

```bash
git push origin feature/amazing-feature
```

5. **Open a Pull Request**
   - Describe your changes clearly
   - Reference any related issues
   - Ensure all tests pass

### Code Standards

- **TypeScript** - Strict type checking enabled
- **ESLint** - Code quality and consistency
- **Prettier** - Automatic code formatting
- **Clean Code** - Readable and maintainable code

**Before submitting a PR:**

```bash
pnpm lint      # Check for linting issues
pnpm test      # Run all tests
pnpm build     # Verify production build
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Thien Pham**

- GitHub: [@thienpham14695](https://github.com/thienpham14695)
- Email: thienpham14695@gmail.com

---

## 🆘 Support & Community

### Report Issues

- [GitHub Issues](https://github.com/thienpham14695/flow-sphere/issues)
- [GitHub Discussions](https://github.com/thienpham14695/flow-sphere/discussions)

### Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Clerk Documentation](https://clerk.com/docs)

---

## 🙏 Acknowledgments

- [NestJS](https://nestjs.com/) - Progressive Node.js framework
- [Next.js](https://nextjs.org/) - React framework
- [Prisma](https://www.prisma.io/) - Modern ORM
- [Clerk](https://clerk.com/) - Modern authentication
- [Shadcn/ui](https://ui.shadcn.com/) - Component library
- [Turbo](https://turbo.build/) - Monorepo tooling
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Radix UI](https://www.radix-ui.com/) - Headless components

---

<div align="center">

Made with ❤️ by Thien Pham

[⬆ back to top](#-flowsphere)

</div>
