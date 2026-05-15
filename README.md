# Attendance Management App

A modern responsive frontend for an Attendance Management System built with React, Vite, Tailwind CSS, React Router, Lucide icons, and Recharts.

## Features

- Public landing page with hero, features, and call-to-action
- Login and register pages with demo credentials
- Student dashboard, attendance history, notifications, and profile
- Admin dashboard, mark attendance, manage students, reports, and profile
- Mock service layer for future backend integration
- Mobile responsive layout with dark mode support
- Loading skeletons, empty states, and toast notifications

## Folder Structure

```
src/
 ├── assets/
 ├── components/
 ├── context/
 ├── data/
 ├── hooks/
 ├── layouts/
 ├── pages/
 ├── routes/
 ├── services/
 ├── styles/
 ├── App.tsx
 └── main.tsx
```

## Installation

```bash
cd attendance-management-app
npm install
```

## Development

```bash
npm run dev
```

Open the local URL shown by Vite to view the app.

## Production Build

```bash
npm run build
```

## Deployment

### GitHub

1. Push the project to a GitHub repository.
2. Use GitHub Pages or another static host.
3. The `dist` folder is the production build output.

### Vercel

1. Import the repository into Vercel.
2. Set the framework preset to `Vite`.
3. Use `npm run build` as the build command.
4. Set the output directory to `dist`.

## Backend Integration Notes

- API logic is isolated inside `src/services/api.ts`
- Mock data is stored in `src/data/`
- Protected routes are handled in `src/routes/ProtectedRoute.tsx`
- Auth state is managed in `src/context/AuthContext.tsx`

This structure keeps the frontend ready for future backend and database integration without major refactoring.
