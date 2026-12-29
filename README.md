# MediBook – Frontend

The frontend of **MediBook**, a clinic appointment management system built with Next.js and React.

It provides separate dashboards and interfaces for administrators, doctors, and patients, allowing users to manage appointments and interact with clinic services.

## Tech Stack

- Next.js 16
- React 19
- JavaScript
- Tailwind CSS
- Lucide React
- REST API Integration
- JWT Authentication via HTTP-only Cookies

## Features

### Authentication
- User login and registration.
- Authentication state management.
- Protected dashboard routes.
- Role-based redirection.
- Logout functionality.

### Admin Dashboard
- Dashboard statistics.
- Manage doctors.
- Manage users.
- View and manage appointments.
- Access administrative features.

### Doctor Dashboard
- View personal dashboard statistics.
- View upcoming appointments.
- Manage appointment requests.
- Confirm or reject appointments.
- Complete appointments.
- Manage patient visit notes.

### Patient Dashboard
- View personal dashboard statistics.
- Browse doctors.
- View doctor profiles.
- Book appointments.
- View upcoming appointments.
- Access appointment history.
- Cancel eligible appointments.

### User Experience
- Responsive interface.
- Loading states.
- Error handling.
- Custom not-found page.
- Role-based navigation.
- Reusable UI components.

## Project Structure

```text
medibook/
│
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── register/
│   │   │
│   │   ├── (dashboard)/
│   │   │   ├── admin/
│   │   │   ├── doctor/
│   │   │   ├── patient/
│   │   │   ├── appointments/
│   │   │   └── layout.js
│   │   │
│   │   ├── doctors/
│   │   │   └── [id]/
│   │   │
│   │   ├── error.js
│   │   ├── loading.js
│   │   ├── not-found.js
│   │   ├── layout.js
│   │   └── page.js
│   │
│   ├── components/
│   │   ├── dashboard/
│   │   └── ...
│   │
│   └── lib/
│       └── api.js
│
├── public/
├── package.json
└── next.config.mjs
```

## Installation

### 1. Clone the repository

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
cd medibook
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create `.env.local` in the project root.

Example:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

Make sure the variable name matches the API configuration in `src/lib/api.js`.

### 4. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3001
```

If your Next.js development script uses the default port, open `http://localhost:3000` instead.

## Production Build

Check the production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Authentication

The frontend communicates with the Express backend using HTTP requests.

Authentication uses JWT stored in an HTTP-only cookie.

API requests that require authentication must include credentials:

```javascript
credentials: "include"
```

The frontend uses the authenticated user's role to display the appropriate dashboard and navigation.

**Important:** Frontend route protection improves the user experience, but the backend must enforce actual authorization.

## Application Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/login` | User login |
| `/register` | Patient registration |
| `/admin` | Admin dashboard |
| `/doctor` | Doctor dashboard |
| `/patient` | Patient dashboard |
| `/appointments` | Appointment management |
| `/doctors/[id]` | Doctor profile |

## Deployment

The frontend is intended to be deployed using Vercel.

Before deployment:

1. Configure the production backend API URL.
2. Configure the backend CORS origin.
3. Verify authentication cookie settings.
4. Add the required environment variables in Vercel.
5. Test login, logout, and protected routes in production.

## Author

**MediBook – Clinic Appointment System**