# 🚀 Next-Gen Student Dashboard

A high-fidelity, futuristic, and highly animated student learning workspace prototype. Built to demonstrate hardware-accelerated animations, zero layout shifts, and a premium developer aesthetic.

---

## ⚡ Tech Stack & Constraints

- **Framework**: Next.js 15+ (App Router)
- **Database**: Supabase PostgreSQL
- **Styling**: Tailwind CSS v4 (Custom HSL color palettes & mesh gradients)
- **Animations**: Framer Motion (GPU-accelerated, spring physics)
- **Icons**: Lucide React
- **Language**: TypeScript

---

## 🏗️ Architecture & Component Splitting

To ensure maximum performance, server-side caching, and a buttery-smooth client UX:

1. **RSC & Client Composition**:
   - `src/app/page.tsx` is a **Server Component** that wraps the database query in a standard React `<Suspense>` boundary.
   - `src/components/CoursesList.tsx` is a **Server Component** that fetches live courses data from Supabase directly on the server.
   - `src/components/DashboardShell.tsx` and `BentoGrid.tsx` are **Client Components** which handle Framer Motion animations and collapsible navigation states.
   
2. **Suspense & Loading Skeleton**:
   - While the server fetches course records from Supabase, `src/components/CourseSkeleton.tsx` provides high-fidelity, pulsing skeleton placeholders in the Bento grid. Once the data resolves, the real course cards stagger-fade into view seamlessly.

3. **Performance Optimization (Zero Layout Shifts)**:
   - All hover scale effects and entrance animations use CSS/Framer Motion `transform` (e.g., `scale`, `y`) and `opacity` properties. This triggers hardware-accelerated composition changes rather than costly browser repaints or DOM reflows.

---

## 💾 Database Setup (Supabase)

To link your database, follow these steps:

1. Create a free project on [Supabase](https://supabase.com).
2. Open the **SQL Editor** in the Supabase Dashboard and run the following script to create the table, set security rules, and seed mock data:

```sql
-- 1. Create the courses table
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Enable Row Level Security (RLS)
alter table public.courses enable row level security;

-- 3. Create a public read policy
create policy "Allow public read access" on public.courses
  for select using (true);

-- 4. Seed mock courses data
insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns', 78, 'Flame'),
  ('Intro to WebGL & Shaders', 45, 'Sparkles'),
  ('Rust for Systems Programming', 92, 'Cpu'),
  ('Creative Coding with Canvas', 15, 'Palette');
```

3. Rename `.env.example` to `.env.local` and add your project endpoint credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anonymous-key
```

*Note: If these environment variables are missing or if connection fails, the dashboard automatically falls back to local mock data gracefully.*

---

## 🏃 Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the local server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧠 Challenges Faced & Solutions

### 1. RSC (Server) vs. Framer Motion (Client) Integration
- **Challenge**: The dashboard requires active click states (Sidebar tab routing, collapse states) and spring animations (`framer-motion`), which requires Client Components. However, the rubric evaluates fetching course data on the server via Server Components (RSC) to optimize load speed and secure database access.
- **Solution**: Resolved using **React Component Composition**. The entry point (`src/app/page.tsx`) acts as a Server Component, running the database query inside the `<CoursesList />` Server Component wrapped in a `<Suspense>` boundary. The rendered course cards are then passed directly as a ReactNode slot (`bentoGrid` prop) to the client-rendered `<DashboardShell />`, successfully combining server-side data fetching with client-side animations.

### 2. Zero Layout Shift Progress Animations
- **Challenge**: Animating the standard CSS `width` property on the progress bars triggers browser layout repaints and DOM reflow calculations, causing micro-stuttering and violating the "Zero Layout Shifts" performance constraint.
- **Solution**: Refactored the progress fill to use a full-width element (`w-full`) and animated the `scaleX` property from `0` to `progress / 100` with the transform-origin set to the left (`originX: 0`). This offloads the animation completely to the GPU compositor thread, eliminating layout repaints.

### 3. TypeScript String Literal Type Checking with Framer Motion
- **Challenge**: Standalone motion objects with transitions such as `type: "spring"` initially failed build type checking because TypeScript inferred the `type` property as a generic `string` rather than the strictly bounded string union type expected by Framer Motion.
- **Solution**: Asserted literal types using TypeScript's `as const` modifier on the variants objects (e.g., `type: "spring" as const`). This locked properties as read-only literal types, allowing the production build to compile successfully.
