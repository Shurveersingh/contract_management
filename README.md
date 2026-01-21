# Contract Management Platform

## Project Overview
An end-to-end Contract Management Platform that allows users to create contract blueprints, generate contracts from them, and manage the contract lifecycle through a strict state machine.

## Tech Stack
- **Backend**: Node.js, Express, Prisma ORM, SQLite
- **Frontend**: React, Vite, Tailwind CSS, Axios
- **Database**: SQLite (managed via Prisma)

## Architecture Overview
The project is divided into two main components:
1.  **Backend (`/backend`)**: A RESTful API that handles business logic, data persistence, and enforces the contract lifecycle rules.
2.  **Frontend (`/frontend`)**: A React Single Page Application (SPA) that interacts with the API to provide a user interface for blueprints and contracts.

## Data Models
### Blueprint
Template for creating contracts.
- `id`: UUID
- `name`: String
- `fields`: List of definitions (label, type)

### Contract
Instance of a blueprint.
- `id`: UUID
- `status`: Enum (CREATED, APPROVED, SENT, SIGNED, LOCKED, REVOKED)
- `fields`: List of values corresponding to blueprint fields

## API Design Summary
- `GET /api/blueprints`: List all blueprints
- `POST /api/blueprints`: Create a new blueprint
- `GET /api/contracts`: List all contracts
- `POST /api/contracts/from-blueprint/:id`: Create a contract
- `POST /api/contracts/:id/transition`: Change contract status

## Contract Lifecycle Rules
The backend enforces the following transitions:
- **Created** → Approved, Revoked
- **Approved** → Sent
- **Sent** → Signed, Revoked
- **Signed** → Locked
- **Locked** → (Immutable)

Invalid transitions return `400 Bad Request`.

## Setup Instructions

### Backend
1.  Navigate to `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Initialize Database:
    ```bash
    npx prisma migrate dev --name init
    ```
4.  Start Server:
    ```bash
    npm start
    ```
    Server runs on `http://localhost:3000`.

### Frontend
1.  Navigate to `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start Development Server:
    ```bash
    npm run dev
    ```
    App runs on `http://localhost:5173`.

## Assumptions & Trade-offs
- **Auth**: Authentication is omitted as per requirements.
- **Database**: SQLite is used for simplicity; for production, PostgreSQL would be preferred.
- **Validation**: Basic validation is implemented; production would use a library like Joi or Zod.
