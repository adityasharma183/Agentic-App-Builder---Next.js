# 🚀 AI App Builder

> An AI-powered full-stack React application generator that turns natural-language prompts into production-ready React applications with live browser previews.

AI App Builder allows users to describe the application they want to build, and Gemini generates the required React code, files, dependencies, and project structure.

The generated application runs instantly inside a live **Sandpack** preview, allowing users to see and iterate on their application without manually setting up a development environment.

The platform also provides persistent project history, AI-powered code improvement, image uploads, error fixing, and a credit-based subscription system.

---

## ✨ Overview

AI App Builder is inspired by AI development platforms such as **Bolt.new** and **Lovable**.

Users can simply describe an application:

> "Build a task management dashboard with authentication, dark mode, and a Kanban board."

The platform then:

1. Sends the prompt to Gemini.
2. Generates the application structure and source files.
3. Validates generated dependencies.
4. Stores the generated workspace.
5. Renders the application inside Sandpack.
6. Allows users to preview and inspect the generated code.
7. Lets users improve the application using an AI coding agent.
8. Allows users to fix runtime and compilation errors using AI.

---

# 🎯 Key Features

## 🏠 Landing Page

- Modern dark-themed landing page
- Prompt-based application generation
- Rotating prompt placeholders
- Suggestion chips for quick prompts
- Live browser mockup
- Features section
- How-it-works section
- Pricing section
- Clerk-powered pricing table

---

## 🔐 Authentication & Billing

Authentication and subscription management are handled using **Clerk**.

### Features

- Google OAuth authentication
- Automatic user creation
- Free credits assigned to new users
- Subscription/plan detection
- Starter and Pro plans
- Credit top-ups after upgrading
- Pricing modal accessible from the credit badge

Plans:

| Plan | Credits |
|------|---------|
| Free | 10 |
| Starter | 50 |
| Pro | 150 |

Each generation or AI improvement consumes **1 credit**.

---

# 💻 Workspace

The main workspace provides a split-screen development environment.


┌───────────────────────────────────────────────────────┐
│                       Workspace                       │
├─────────────────────┬─────────────────────────────────┤
│                     │                                 │
│      Chat Panel     │       Code / Preview Panel      │
│                     │                                 │
│  User Prompt        │       Live Application          │
│  AI Response        │       Code Editor               │
│  AI Status          │       File Explorer             │
│                     │                                 │
└─────────────────────┴─────────────────────────────────┘
Workspace Features
Persistent chat history
AI-generated responses
Streaming responses
Live blinking cursor
User avatars
Auto-scroll
Hidden scrollbars
Image uploads
Code editor
Live preview
File explorer
Project export

🤖 AI Code Generation
Endpoint
POST /api/gen-ai-code

The application uses Gemini to transform natural-language prompts into complete React applications.

The AI generates:

{
  "assistantMessage": "...",
  "title": "...",
  "files": {},
  "dependencies": {}
}
Generation Pipeline
User Prompt
     │
     ▼
Gemini AI
     │
     ▼
Generate Files
     │
     ▼
Validate Dependencies
     │
     ▼
Store Workspace
     │
     ▼
Deduct Credit
     │
     ▼
Sandpack Preview
Additional Features
Gemini thinking configuration
Streaming AI status updates
Strict JSON output
npm dependency validation
Invalid/hallucinated packages are filtered
Atomic database transaction
Workspace upsert and credit deduction happen together
🧠 Improve with AI

Pro and Starter users can improve generated applications using the Cline SDK.

Endpoint
POST /api/improve

The AI agent works directly on the generated project.

The agent has two primary tools:

update_file
done_improving
Improvement Flow
Existing Application
        │
        ▼
   Cline Agent
        │
        ├── Analyze files
        │
        ├── Update files
        │
        ├── Stream reasoning
        │
        └── Finish improvement
        │
        ▼
Updated Sandpack Preview

Files are patched individually through Server-Sent Events (SSE), allowing the preview to update without unnecessarily remounting the entire Sandpack environment.

The agent uses:

lifecycle: { completesRun: true }

to properly terminate after completing its task.

🛠️ Fix with AI

The application can automatically detect runtime and compilation errors from the Sandpack preview.

When an error occurs:

Sandpack Error
      │
      ▼
Error Banner
      │
      ▼
"Fix with AI"
      │
      ▼
Gemini
      │
      ▼
Updated Code
      │
      ▼
Live Preview

The error message and relevant context are sent to Gemini, which generates an updated version of the application.

🧑‍💻 Code Panel

The code panel is powered by Sandpack.

Features
Preview tab
Code tab
File explorer
CodeMirror editor
Read-only code viewing
Automatic preview switching
Live application rendering
Dependency handling
ZIP export

After each generation, the interface automatically switches back to the Preview tab.

Smart Sandpack Re-keying

SandpackProvider only remounts when file paths change.

This prevents unnecessary remounting when only file contents are updated.

📦 Export Generated Applications

Users can export generated applications as a ZIP archive.

The exported project includes:

project/
├── package.json
├── src/
├── public/
└── ...

The exported project can then be downloaded and run locally.

🖼️ Image Upload

Users can attach images to their prompts using the paperclip button.

Upload Flow
Image
  │
  ▼
Supabase Storage
  │
  ▼
CDN URL
  │
  ▼
Prompt
  │
  ▼
Gemini

Images are stored in:

workspace-images/
└── userId/
    └── workspaceId/

The resulting CDN URL is injected into the AI prompt so Gemini can use the uploaded image as context.

📁 Projects

The Projects page displays all previously generated workspaces.

Each project contains:

Project title
First prompt preview
Message count
Creation timestamp
Last updated timestamp

Users can also delete projects using a confirmation modal.

Empty projects display a CTA encouraging users to create their first application.

💳 Credit System

The application uses a credit-based usage system.

Plan	Credits
Free	10
Starter	50
Pro	150
Credit Usage
1 Generation = 1 Credit

1 AI Improvement = 1 Credit

Credits are checked on both the client and server.

If a user does not have sufficient credits, the server returns:

HTTP 402 Payment Required
Credit Upgrade Behavior

Credits are added when users upgrade their plan.

Credits are preserved when users downgrade.

🏗️ Tech Stack
Layer	Technology
Framework	Next.js 15
Language	TypeScript
Architecture	App Router
Authentication	Clerk
Billing	Clerk
Database	PostgreSQL / Supabase
ORM	Prisma
Storage	Supabase Storage
Rate Limiting	Arcjet
AI Model	Gemini
AI Agent	Cline SDK
Code Preview	Sandpack
Code Editor	CodeMirror
UI	Shadcn UI
Styling	Tailwind CSS v4
API Communication	REST / Server APIs
Streaming	Server-Sent Events
Deployment	Next.js-compatible hosting
🗄️ Database Architecture

The application uses PostgreSQL through Supabase with Prisma ORM.

The main database models are:

User

Stores application users synchronized with Clerk.

User
├── id
├── clerkId
├── name
├── email
├── imageUrl
├── credits
├── plan
├── createdAt
└── updatedAt
Workspace

Stores each AI-generated project/workspace.

Workspace
├── id
├── userId
├── title
├── messages
├── fileData
├── createdAt
└── updatedAt

fileData stores generated project files and validated dependencies as a JSON structure.

🔒 Security & Reliability

The application implements several protections:

Clerk authentication
Server-side credit validation
Client-side credit checks
Arcjet rate limiting
JWT/session-based authentication through Clerk
Atomic database transactions
Dependency validation
Protected API routes
Server-side environment variables
🚀 Getting Started
Prerequisites

Make sure you have:

Node.js 22+
npm
A Supabase project
A Clerk application
Google AI Studio / Gemini API key
Arcjet account/API key
1. Clone the Repository
git clone <your-repository-url>

cd <project-folder>
2. Install Dependencies
npm install
3. Configure Environment Variables

Create:

.env.local

Add:

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# PostgreSQL / Supabase
DATABASE_URL=

# Gemini
GEMINI_API_KEY=

# Arcjet
ARCJET_KEY=
4. Generate Prisma Client
npx prisma generate
5. Push Database Schema
npx prisma db push

For production environments, you can use Prisma migrations:

npx prisma migrate dev
6. Start Development Server
npm run dev

Open:

http://localhost:3000
🔄 Application Architecture

The high-level architecture looks like this:

                    ┌───────────────┐
                    │     User      │
                    └───────┬───────┘
                            │
                            ▼
                  ┌───────────────────┐
                  │   Next.js App     │
                  │   Router + UI     │
                  └─────────┬─────────┘
                            │
              ┌─────────────┼─────────────┐
              │             │             │
              ▼             ▼             ▼
          ┌────────┐   ┌──────────┐   ┌─────────┐
          │ Clerk  │   │ Gemini AI│   │ Arcjet  │
          └────────┘   └────┬─────┘   └─────────┘
                            │
                            ▼
                     ┌─────────────┐
                     │ Code Engine │
                     └──────┬──────┘
                            │
                  ┌─────────┴─────────┐
                  │                   │
                  ▼                   ▼
             ┌──────────┐       ┌───────────┐
             │ Supabase │       │ Sandpack  │
             │ Postgres │       │ Preview   │
             └──────────┘       └───────────┘
                  │
                  ▼
             ┌──────────┐
             │  Prisma  │
             └──────────┘
📂 Suggested Project Structure
ai-app-builder/
│
├── app/
│   ├── api/
│   │   ├── gen-ai-code/
│   │   └── improve/
│   │
│   ├── projects/
│   ├── workspace/
│   └── page.tsx
│
├── components/
│   ├── chat/
│   ├── code/
│   ├── preview/
│   ├── pricing/
│   └── ui/
│
├── lib/
│   ├── prisma.ts
│   ├── ai/
│   ├── auth/
│   └── utils/
│
├── prisma/
│   └── schema.prisma
│
├── public/
│
├── .env.local
├── package.json
├── next.config.ts
└── README.md
🧪 Development Workflow

A typical development workflow looks like:

1. User creates a workspace
          ↓
2. User enters application prompt
          ↓
3. Server validates authentication
          ↓
4. Server checks credits
          ↓
5. Arcjet validates/rate-limits request
          ↓
6. Gemini generates application
          ↓
7. Dependencies are validated
          ↓
8. Workspace is stored using Prisma
          ↓
9. Credit is deducted
          ↓
10. Sandpack renders application
          ↓
11. User previews generated application
          ↓
12. User can improve/fix application
🌟 Why This Project?

AI App Builder demonstrates the implementation of a modern AI-powered development platform combining:

Full-stack Next.js development
Generative AI
AI coding agents
PostgreSQL
Prisma ORM
Authentication
Subscription billing
Rate limiting
Real-time streaming
Code generation
Sandpack-based execution
Cloud storage
Production-oriented application architecture

It demonstrates how AI can be integrated into a complete SaaS product rather than being used only as a standalone chatbot.

📈 Future Improvements

Potential improvements include:

Multi-framework generation
Vue.js and Next.js project generation
GitHub repository integration
One-click deployment
Collaborative editing
Version history
Project branching
AI-generated tests
Automated accessibility checks
Better dependency resolution
More advanced AI coding agents
Custom domains for generated applications
🌟 Show Your Support

If you found this project useful or interesting, consider giving the repository a ⭐ on GitHub.

Your feedback and contributions are welcome!

👨‍💻 Author

Aditya Sharma

Full-Stack / MERN Developer

Built with ❤️ using Next.js, React, Gemini AI, Prisma, PostgreSQL, Clerk, Supabase, Sandpack and modern web technologies.
