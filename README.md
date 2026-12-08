# Support Ticket Management System

## Project Overview

A full-stack Support Ticket Management System where users can register, log in, create support tickets, and manage their own tickets.

## Tech Stack

**Frontend**

- React.js
- Tailwind CSS
- React Router

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Implemented Features

User features

- User registration and login
- JWT-based authentication
- Password hashing
- Create support tickets
- View tickets created by the logged-in user
- Edit own tickets while their status is Open
- Delete own tickets while their status is Open
- Ticket priority: Low, Medium, High
- Default ticket status: Open
- Backend authentication and user-role checks

Admin Backend Features

-Admin account creation using a seed script
-Admin role verification
-Retrieve all tickets
-Filter tickets by status and priority
-Search tickets by title
-Update ticket status (Open, In Progress, Resolved)

## Project Structure


```text
Support-Ticket-Management-System/
backend/
├── models/
│ ├── ticket.js
│ └── user.js
├── routes/
│ ├── adminRoutes.js
│ ├── ticketRoutes.js
│ └── userRoutes.js
├── seedAdmin/
│ └── seedAdmin.js
├── db.js
├── jwt.js
├── package-lock.json
├── package.json
└── server.js
|
├── frontend/
│ ├── src/
│ │ ├── dashboard/
│ │ │ └── UserDashboard.jsx
│ │ ├── pages/
│ │ │ ├── Login.jsx
│ │ │ ├── Register.jsx
│ │ │ └── Ticket.jsx
│ │ └── ...
│ └── package.json
├── .gitignore
└── README.md
```

## Setup Instructions

### 1. Clone the repository

```bash
https://github.com/divyalodge010/support-ticket-management-system
cd Support-Ticket-Management-System
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_EMAIL = your_email
ADMIN_PASSWORD = your_password

Start the backend :

```bash
node server.js
```

Use `npm run dev` instead if that is the development command configured in your backend `package.json`.

### 3. Admin Account Setup

After configuring the `.env` file and connecting to MongoDB, open the backend terminal and run the seed script:

```bash
node seedAdmin/seedAdmin.js
```

This script creates the administrator account using the credentials configured in the `.env` file.

### 4. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## Running Locally

This project currently runs locally and has not been deployed.

**Local URLs:**
- Frontend: http://localhost:5173
- Backend: http://localhost:4000

**To run the project:**

1. Start MongoDB.
2. Start the backend server using `node server.js`.
3. Start the React frontend using `npm run dev`.
4. Open http://localhost:5173 in your browser.

Make sure the backend `.env` file is configured correctly before starting the application.

Open the local URL shown in the terminal.

## API Endpoints

### Authentication

- `POST /user/register` — Register a new user
- `POST /user/login` — Login for registered users and seeded admin
  Admin account can be created using the seedAdmin.js script.

### User Tickets

- `POST /api/ticket` — Create a ticket
- `GET /api/ticket/my-ticket` — Get logged-in user's tickets
- `GET /api/ticket/my-ticket/:id` — Get a specific ticket
- `PATCH /api/ticket/my-ticket/:id` — Update an open ticket
- `DELETE /api/ticket/my-ticket/:id` — Delete an open ticket

### ADMIN

All admin APIs require a valid JWT token and admin role.

- `GET /api/admin/all-tickets` - get all ticket
- `PATCH /api/admin/all-tickets/:id/status` - update ticket status
- `GET /api/admin/`- Retrieve tickets with optional status and priority filters and title search.

All ticket routes require a valid JWT token.

## Current Limitations

- Admin dashboard UI is not yet completed.
- Ticket details page UI is not yet completed.
- Public landing page is not yet implemented.

## Future Improvements

- Complete the admin dashboard.
- Complete the ticket details page.
- Improve the overall user interface and responsiveness.

## AI Assistance Disclosure

AI tools, including ChatGPT, were used for assistance with understanding requirements, debugging, implementation guidance, and some frontend development. The project was reviewed and tested during development.
