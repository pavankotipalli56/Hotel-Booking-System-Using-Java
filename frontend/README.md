# Hotel Booking System - Frontend

React application built with Vite for the Hotel Booking System.

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Routing
- **Bootstrap 5** - UI framework
- **Bootstrap Icons** - Icon library
- **Axios** - HTTP client (ready for backend integration)

## Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Cards.jsx
│   │   └── Tables.jsx
│   ├── pages/          # Page components
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Rooms.jsx
│   │   ├── SearchRooms.jsx
│   │   ├── Bookings.jsx
│   │   └── Payments.jsx
│   ├── layouts/        # Layout components
│   │   ├── AdminLayout.jsx
│   │   └── UserLayout.jsx
│   ├── services/       # API services
│   │   └── api.js
│   ├── styles/         # CSS files
│   │   ├── theme.css
│   │   ├── animations.css
│   │   └── layout.css
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Installation

```bash
cd frontend
npm install
```

## Development

```bash
npm run dev
```

The application will start on `http://localhost:3000`

## Build

```bash
npm run build
```

## Design System

### Colors

- **Primary**: `#1a4d7a` (Deep Ocean Blue)
- **Secondary**: `#d4a574` (Warm Amber Gold)

All colors are defined as CSS variables in `src/styles/theme.css`

### Animations

- Fade in animations for page loads
- Hover effects on interactive elements
- Staggered animations for lists
- Smooth transitions throughout

See `src/styles/animations.css` for all animation classes.

## Features

### Admin Panel
- Dashboard with statistics
- Room management
- Booking management
- Payment tracking
- Left sidebar navigation
- Top navbar

### User Interface
- Room search and booking
- Booking history
- Responsive design

## Backend Integration

The API service is set up in `src/services/api.js` but not yet connected. Update the `API_BASE_URL` when ready to integrate with the backend.

## UI Polishing Guidelines

See `CURSOR_AI_PROMPTS.md` in the root directory for detailed guidelines on maintaining consistent styling and animations across the application.

