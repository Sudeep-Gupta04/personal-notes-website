# Personal Notes Folder

Minimal notes application with:

- React frontend
- Supabase Auth for signup/login
- Supabase Postgres for note storage
- Supabase Storage for note images
- Gemini-powered note draft generation from the create-note form

## Folder Structure

```text
F:\IT-cloud
|-- frontend
|   |-- package.json
|   |-- .env.example
|   `-- src
|       |-- App.jsx
|       |-- main.jsx
|       |-- styles.css
|       |-- components
|       |   |-- Navbar.jsx
|       |   |-- NoteCard.jsx
|       |   |-- NoteForm.jsx
|       |   |-- ProtectedRoute.jsx
|       |   `-- SearchBar.jsx
|       |-- context
|       |   `-- AuthContext.jsx
|       |-- lib
|       |   `-- supabaseClient.js
|       |-- pages
|       |   |-- CreateNotePage.jsx
|       |   |-- DashboardPage.jsx
|       |   |-- LoginPage.jsx
|       |   `-- SignupPage.jsx
|       `-- services
|           `-- api.js
`-- supabase
    `-- setup.sql
```

## Features

- Email/password signup and login with Supabase Auth
- Session handling in React
- Protected dashboard and create-note pages
- One personal folder per user, implemented by filtering notes with `user_id`
- Create note with title, content, and optional image
- Upload images to `note-images` bucket
- View notes in card layout
- Search notes by title or content
- Notes sorted by latest first

## Supabase Setup

1. Create a Supabase project.
2. Enable Email authentication in Supabase Auth.
3. Create a storage bucket named `note-images`.
4. Run the SQL in [supabase/setup.sql](/F:/IT-cloud/supabase/setup.sql:1).
5. Copy your project URL and anon key for the frontend.

## Frontend Setup

1. Copy [frontend/.env.example](/F:/IT-cloud/frontend/.env.example:1) to `.env`.
2. Fill in your Supabase values:

```properties
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_GEMINI_API_KEY=your-gemini-api-key
```

3. Run the frontend:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Notes About Design

- There is no separate `folders` table because each authenticated user already has one logical folder.
- The folder is represented by `user_id` on each note.
- Images are uploaded directly from React to Supabase Storage, then the public URL is saved directly into the `notes` table with Supabase.
- Note create, list, and search queries run directly from the frontend with Supabase Row Level Security protecting access.
- Gemini note generation runs directly from the frontend, so only a browser-safe API key should be used there.

## Local Run Order

1. Start Supabase project and create the table/bucket.
2. Start React frontend on port `5173`.
3. Signup a user, login, create notes, and search them from the dashboard.

## Verification

I updated the project files, but runtime verification depends on valid frontend `.env` values and a reachable Supabase project.
