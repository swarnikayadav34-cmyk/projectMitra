# ProjectMitra – Smart Student Collaboration Platform

> **Tagline**: *"Find Your Team. Build Your Ideas. Create Your Future."*

ProjectMitra is a modern, responsive frontend platform designed for student developers, researchers, and creators to connect across universities, assemble dream teams, generate AI-driven project architectures, and collaborate on real-world engineering projects and hackathons.

---

## 🚀 Key Highlights & Features

- **Linear & Notion Inspired SaaS Interface**: Clean, professional light-theme design with Plus Jakarta Sans typography, refined borders, micro-interactions, and glassmorphic navigation.
- **Interactive Multi-Faceted Exploration**:
  - Filter projects by Domain (Healthcare AI, CleanTech, EdTech, Web3, FinTech, Robotics), Technology, and Difficulty.
  - Search across titles, skills, and student profiles in real-time.
- **Cross-Campus Student Matchmaking**: Discover peers with complementary skills and verified academic credentials from top engineering institutes.
- **Integrated AI Project Idea Generator**: Synthesizes custom project blueprints with problem statements, full architectural diagrams, and recommended MVP features, with a 1-click **"Turn into Project"** converter.
- **Live Team Workspaces & Sprint Board**: Kanban task management (To-Do, In Progress, Completed), real-time progress percentage recalculation, member rosters, and activity auditing.
- **Dual-Sided Application Tracker**: Review received applications to your projects (Accept / Reject with automatic team enrollment) and track your submitted applications.
- **Centralized Spring Boot API Layer**: Real Axios REST integration targeting `http://localhost:8080/api` with an offline fallback storage layer for zero-friction evaluation.

---

## 🛠️ Technology Stack

- **React.js 19**
- **Vite 8**
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Axios** (Centralized API client with JWT Bearer Token interceptor)
- **Lucide React Icons**
- **Framer Motion**

---

## 📂 Project Architecture

```
frontend/
├── src/
│   ├── api/                     # Centralized API Services (Spring Boot REST)
│   │   ├── axiosClient.js       # Base URL: http://localhost:8080/api + Bearer Interceptors
│   │   ├── authService.js       # Authentication endpoints (/api/auth/*)
│   │   ├── studentService.js    # Student directories & profiles (/api/students/*)
│   │   ├── projectService.js    # Projects CRUD & recommendations (/api/projects/*)
│   │   ├── applicationService.js# Collaboration applications (/api/applications/*)
│   │   ├── teamService.js       # Team workspaces & sprint tasks (/api/teams/*)
│   │   └── notificationService.js# Real-time notification feed (/api/notifications/*)
│   ├── mock/                    # Isolated Mock Data & Persistence Layer
│   │   ├── mockData.js          # Realistic seed data (students, projects, teams, blueprints)
│   │   └── mockStorage.js       # LocalStorage persistence fallback for offline dev
│   ├── context/
│   │   ├── AuthContext.jsx      # JWT Auth State, login, register, logout, profile sync
│   │   └── NotificationContext.jsx # Global toasts, unread notification badges
│   ├── components/
│   │   ├── common/              # Reusable UI Components
│   │   │   ├── Navbar.jsx       # Header with notifications dropdown & profile menu
│   │   │   ├── Sidebar.jsx      # Responsive dashboard navigation drawer
│   │   │   ├── Footer.jsx       # Platform footer with metrics & domain links
│   │   │   ├── ProtectedRoute.jsx # Route guard redirecting to /login
│   │   │   ├── LoadingSpinner.jsx # Spinners and skeleton cards
│   │   │   ├── SkillBadge.jsx   # Dynamic colored tech tag chips
│   │   │   ├── SearchBar.jsx    # Real-time search with clear button
│   │   │   ├── FilterPanel.jsx  # Domain, Tech, and Difficulty filters
│   │   │   ├── DashboardStats.jsx # Metric stat cards with trend arrows
│   │   │   ├── NotificationCard.jsx # Notification item with action routes
│   │   │   ├── Modal.jsx        # Accessible dialog wrapper
│   │   │   └── Icons.jsx        # Optimized SVG brand & social icons
│   │   ├── cards/
│   │   │   ├── ProjectCard.jsx  # Project card with tags, team size & apply CTA
│   │   │   └── StudentCard.jsx  # Student card with match score & connect CTA
│   │   └── modals/
│   │       ├── ApplyProjectModal.jsx   # Role picker & pitch statement modal
│   │       ├── ConnectStudentModal.jsx # Direct collaboration invitation modal
│   │       └── ProjectDetailModal.jsx  # Comprehensive project scope modal
│   ├── pages/
│   │   ├── LandingPage.jsx      # Hero, features, stats, testimonials, CTAs
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx    # Login form with one-click demo presets
│   │   │   ├── RegisterPage.jsx # Student registration (6 required fields)
│   │   │   └── ForgotPasswordPage.jsx # Password recovery workflow
│   │   ├── DashboardPage.jsx    # Personalized stats, recommendations & feeds
│   │   ├── ProfilePage.jsx      # Student profile view and in-place editor
│   │   ├── ExploreProjectsPage.jsx # Full-text search and filtered projects grid
│   │   ├── FindTeammatesPage.jsx# Student directory with match scores
│   │   ├── CreateProjectPage.jsx# Multi-step project creator with roles & tags
│   │   ├── MyTeamsPage.jsx      # Team workspaces with Kanban sprint board
│   │   ├── ApplicationsPage.jsx # Dual-tab received & sent application manager
│   │   ├── AiIdeaGeneratorPage.jsx # AI-assisted project blueprint generator
│   │   └── NotFoundPage.jsx     # 404 handler
│   ├── App.jsx                  # React Router configuration
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Tailwind CSS v4 & custom typography
├── index.html                   # HTML entry with Plus Jakarta Sans & Inter
├── vite.config.ts               # Vite configuration with @ path alias and proxy
└── package.json
```

---

## 🏃 Running the Application

### 1. Install Dependencies
```bash
# From workspace root
npm install

# OR inside frontend directory
cd frontend
npm install
```

### 2. Start the Development Server
```bash
# From workspace root
npm run dev

# OR inside frontend directory
cd frontend
npm run dev
```

The application will start on:
👉 **`http://localhost:5173`**

### 3. Verify Production Build
```bash
# From workspace root
npm run build

# OR inside frontend directory
cd frontend
npm run build
```

---

## 🔑 Quick Demo Accounts

For immediate evaluation, the login screen includes one-click demo profile buttons:
- **Aarav Sharma**: `aarav.sharma@dtu.ac.in` (Password: `DemoPass2026!`) — Computer Science & Engineering, DTU
- **Ananya Verma**: `ananya.v@iitb.ac.in` (Password: `DemoPass2026!`) — AI & Data Science, IIT Bombay

Alternatively, use the **Register** page to create any custom student account.

---

## 🔗 Spring Boot Backend Contract

When connecting a Spring Boot backend on `http://localhost:8080/api`:
- `POST /api/auth/login` - Authenticate student and return `{ token, user }`
- `POST /api/auth/register` - Create student record and return `{ token, user }`
- `GET /api/auth/me` - Fetch authenticated student profile
- `GET /api/projects` - Search and filter projects (`search`, `domain`, `technology`, `difficulty`)
- `POST /api/projects` - Create a new project and initialize its team workspace
- `GET /api/students` - Retrieve student directory with skill matching
- `GET /api/applications` - Retrieve received and sent applications
- `POST /api/applications` - Submit an application for a specific role
- `PATCH /api/applications/{id}/status` - Accept or reject an application
- `GET /api/teams` - Retrieve active workspaces for the authenticated student
- `POST /api/teams/{id}/tasks` - Add a sprint task to the team board
- `PATCH /api/teams/{id}/tasks/{taskId}/status` - Move task between To-Do, In Progress, Completed
- `GET /api/notifications` - Retrieve activity and recommendation notifications
