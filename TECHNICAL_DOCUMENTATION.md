# Technical Documentation

## Overview
This project is a localized replica (translated from Japanese to Traditional Chinese) of the website `https://silk-beauty.shop/`. It aims to closely reproduce the layouts, styling, content structure, and images to serve as a modern equivalent.

The architecture is divided into two distinct repositories to prepare for future scalable administrative panel integrations.

## Architecture & Technology Stack
* **Frontend:**
  * **Framework:** React 19 via Vite.
  * **Styling:** Tailwind CSS (v4) for rapid UI layout creation matching the original design.
  * **Language:** JavaScript (`.jsx`)
  * **Translation:** Manually translated Japanese UI/UX to Traditional Chinese.

* **Backend:**
  * **Framework:** Node.js with Express.js.
  * **Middleware:** CORS configured to enable requests from the frontend during local development.
  * **Purpose:** Built as a scalable API foundation for future dashboard/administrative features (e.g., dynamically managing set menus or pricing).

## Directory Structure
* `/frontend/` - Contains the Vite React app, Tailwind configuration, and React components (`src/components/`).
* `/backend/` - Contains the Node.js Express server (`server.js`).
* `SITEMAP.md` - Outlines the website structure and linked pages.
* `TECHNICAL_DOCUMENTATION.md` - This file.

## Setup Instructions

### Prerequisites
* Node.js (v18+)
* npm

### Running the Frontend
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. The site will be available typically on `http://localhost:5173`.

### Running the Backend
1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Start the Express server: `node server.js`
4. The API server will be running on `http://localhost:3001` (by default).

### Future Development
* **Admin Panel:** The Express backend has sample routes (`/api/status`, `/api/menu`) setup to provide API endpoints.
* **Routing:** Currently, the frontend operates primarily as a single page scrolling app that matches the original home page. React Router could be added later to support distinct URLs like `/blog/` or `/customer/` found in the navigation.