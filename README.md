# User Information Management System (InfoVault)

An elegant, secure, production-ready full-stack user information management system. Designed using **React (Vite)**, styled with **Tailwind CSS**, and backed by **Supabase (Backend-as-a-Service)** for secure user authentication and PostgreSQL Row Level Security (RLS) database actions.

---

## 🚀 Key Features

*   **Secure Authentication**: Fully integrated Supabase Auth featuring email/password sign-up, secure login session caching, password recovery (forgot password), and logout.
*   **Persistent PostgreSQL Table**: Standard relational storage matching the requested `submissions` schema.
*   **Row Level Security (RLS)**: Enforced database isolation ensuring authenticated users can only create, view, edit, or delete *their own records*.
*   **Dual Connection Mode**: Automatically runs in a local-storage **Sandbox (Demo Mode)** when keys are unconfigured, avoiding white-screen crashes and enabling immediate interaction. Instantly transitions to **Supabase Cloud** when environment variables are supplied.
*   **Polished Dashboard**: Featuring visual stat cards, a fully validated form component, dynamic live searching, department filtering, responsive desktop tables, mobile-first stacked cards, confirmation dialogs, and slide-in Toast alerts.

---

## 📁 Workspace Folder Structure

```text
user-information-management-system/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Responsive branding & connection status topbar
│   │   ├── Sidebar.tsx            # Navigation drawer between Form & View panels
│   │   ├── ProtectedRoute.tsx     # Session gate preventing unauthorized access
│   │   ├── FormComponent.tsx      # Entry form with 10-digit mobile & email validation
│   │   ├── TableComponent.tsx     # Renders listings, search bar, and department filter
│   │   ├── ConfirmationModal.tsx  # Warning dialog for secure item deletion
│   │   ├── Toast.tsx              # Dynamic success/error sliding notices
│   │   └── Loader.tsx             # Spinners for fetching or saving operations
│   ├── context/
│   │   └── AuthContext.tsx        # React Context API session tracking
│   ├── pages/
│   │   ├── Login.tsx              # Login form with show/hide password toggle
│   │   ├── SignUp.tsx             # Registration form with confirm password checks
│   │   ├── ForgotPassword.tsx     # Dispatches password recovery links
│   │   └── Dashboard.tsx          # Orchestrator with metrics & CRUD state managers
│   ├── services/
│   │   └── supabase.ts            # Client initializer with Sandbox simulation engine
│   ├── types.ts                   # Type-safe TypeScript interfaces
│   ├── App.tsx                    # Main router map, layouts, and alert state
│   ├── index.css                  # Tailwinds directives and styles
│   └── main.tsx                   # Document mounting entry point
├── .env.example                   # Expected environmental variable templates
├── index.html                     # Standard root template
├── package.json                   # Project scripts and dependencies
├── tsconfig.json                  # TypeScript compiler settings
└── README.md                      # Complete system documentation (This file)
```

---

## 🗄️ Supabase PostgreSQL Setup & SQL Schema

Log in to your [Supabase Dashboard](https://supabase.com/) and run the following commands inside the **SQL Editor** of your project to create the `submissions` table and configure Row Level Security (RLS) rules:

### 1. Table Creation Query

```sql
-- Create the submissions table
CREATE TABLE public.submissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    mobile_number VARCHAR(15) NOT NULL,
    department TEXT NOT NULL,
    address TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
```

### 2. Row Level Security (RLS) Policies

Enable granular protection policies so authenticated users can interact only with records matching their UUID:

```sql
-- POLICY 1: Users can view only their own records
CREATE POLICY "Users can view own submissions" 
ON public.submissions 
FOR SELECT 
USING (auth.uid() = user_id);

-- POLICY 2: Users can insert only their own records
CREATE POLICY "Users can insert own submissions" 
ON public.submissions 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- POLICY 3: Users can update only their own records
CREATE POLICY "Users can update own submissions" 
ON public.submissions 
FOR UPDATE 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- POLICY 4: Users can delete only their own records
CREATE POLICY "Users can delete own submissions" 
ON public.submissions 
FOR DELETE 
USING (auth.uid() = user_id);
```

---

## ⚙️ Environment Configuration

Create a file named `.env` in the root directory (or inject them as secret keys in the Google AI Studio settings) using the following variables:

```env
# Get these keys from your Supabase Project Dashboard > Project Settings > API
VITE_SUPABASE_URL="https://your-supabase-project.supabase.co"
VITE_SUPABASE_ANON_KEY="your-supabase-anon-key-here"
```

---

## 🛠️ Local Installation & Development

To spin up this application in your local environment, follow these standard steps:

### 1. Install Node Dependencies
Ensure you have Node.js 18+ installed on your system:
```bash
npm install
```

### 2. Launch Local Development Server
Boot the hot-reloading development server:
```bash
npm run dev
```
The application will launch on `http://localhost:3000`.

### 3. Build & Compile Production Bundle
Bundle the application into optimized static assets ready for fast-edge hosting:
```bash
npm run build
```

---

## ☁️ Deployment Guides

### Netlify Deployment (Frontend)
Because this application is a pure client-side single-page application (SPA), it is lightweight, lightning-fast, and compatible with Netlify's free static hosting:

1.  **Connect Code**: Connect your Git repository to Netlify, or upload the `/dist` directory produced by `npm run build` directly via drag-and-drop.
2.  **Configure Build Command**:
    *   **Build command**: `npm run build`
    *   **Publish directory**: `dist`
3.  **Configure Environment Variables**:
    *   Navigate to **Site settings > Environment variables** in your Netlify dashboard.
    *   Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` matching your credentials.
4.  **Handle SPA History Redirects (Vip for Routing)**:
    *   We use a robust `HashRouter` inside this applet to automatically circumvent redirection issues in nested previews and standard hosting setups. If you prefer to switch to a traditional path-based `BrowserRouter` in the future, remember to place a standard Netlify redirects file `public/_redirects` with the rule `/* /index.html 200` to prevent page load errors upon manual browser refreshes.

---

## 🔐 Authentication Settings (Supabase Cloud)

Ensure you adjust your Auth Provider configurations within the Supabase Cloud dashboard to accommodate production environments:

*   **Email Verification**: Enabled by default, which dispatches confirmation emails upon registrations. If you wish to bypass this for trial deployments, you can toggle "Confirm email" off under **Authentication > Providers > Email** in your Supabase dashboard.
*   **Redirect URIs**: Add your production Netlify address to the **Redirect URIs** list under **Authentication > URL Configuration** to enable secure password reset completions.
"# sanjuma" 
