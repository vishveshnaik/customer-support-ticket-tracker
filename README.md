# Customer Support Ticket Tracker

A full-stack Customer Support Ticket Tracker built to help support teams manage customer issues efficiently. The application provides separate dashboards for Agents and Customers, with authentication, role-based access, ticket management, status tracking, and conversation history.

## Features

### Authentication & Authorization
- JWT-based user authentication.
- Password hashing using bcrypt.
- Role-based access control for Agents and Customers.

### Agent Dashboard
- View and manage support tickets.
- Create new support tickets.
- Assign tickets to agents.
- Update ticket status and priority.
- Search and filter tickets.
- View ticket statistics and activity history.

### Customer Dashboard
- View personal support tickets.
- Track ticket status and priority.
- View ticket details and conversation history.

### Ticket Management
- **Priorities:** Low, Medium, High, Urgent.
- **Statuses:** Open, In Progress, Awaiting Customer, Resolved, Closed.
- **Categories:** Billing, Technical, Account, General.
- Ticket comments and conversation history.
- Ticket activity/status history.
- Pagination for ticket listings.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT |
| Password Hashing | bcryptjs |
| HTTP Client | Axios |
| Icons | Lucide React |

## Project Structure

```text
ticket-tracker/
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       └── utils/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ticket-tracker
```

### 2. Install dependencies

```bash
npm install
npm run install:all
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory by copying `server/.env.example`.

Configure the following variables:

```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_long_random_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

Use your own MongoDB connection string and a strong random JWT secret.

For MongoDB Atlas, make sure your IP address is allowed in Network Access.

### 4. Seed demo data

Run the following command from the project root:

```bash
npm run seed
```

This creates the demo accounts and sample tickets.

### 5. Start the application

```bash
npm run dev
```

The application will be available at:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| Agent | agent@demo.com | Agent1234 |
| Customer | customer@demo.com | Customer1234 |

These credentials are intended for local demonstration only.

## Design Decisions

- **MongoDB:** Used to store users, tickets, comments, and activity history.
- **JWT authentication:** Used to authenticate users when accessing protected API routes.
- **Role-based access control:** Separates agent management functionality from customer access.
- **React component architecture:** Keeps the frontend organized into reusable components and pages.
- **Express REST API:** Handles application logic, authentication, and ticket operations.

## Future Improvements

- Automated unit and integration testing.
- Email notifications for ticket updates.
- Real-time ticket updates.
- More advanced analytics and reporting.
- Production deployment and monitoring.

## Project Purpose

Developed as a Full Stack Intern assignment to demonstrate frontend development, backend API development, database integration, authentication, and role-based application design.