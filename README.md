# Fitness Exercise Tracker API

This project is a RESTful API built with Node.js and Express to manage fitness exercises and track workout sessions. It uses in-memory data storage and follows a modular structure with controllers, routes, and middleware.

## Setup and Installation

1.  **Clone the repository** (or navigate to the project folder).
2.  **Install dependencies:**
    Open your terminal and run:
    `npm install`

3.  **Start the server:**
    To run the server with auto-restart (development mode):
    `npm run dev`

    To run the server normally:
    `npm start`

    The server will run at `http://localhost:3000`.

## API Endpoints

All routes start with the prefix `/api`.

### Exercises (`/api/exercises`)

* `GET /api/exercises` - Get all exercises.
* `GET /api/exercises/:id` - Get a specific exercise by ID.
* `POST /api/exercises` - Create a new exercise.
    * **Required fields:** name, category (strength, cardio, flexibility), difficulty (easy, medium, hard), duration.
* `PUT /api/exercises/:id` - Update an entire exercise.
* `PATCH /api/exercises/:id` - Update specific fields of an exercise.
* `DELETE /api/exercises/:id` - Remove an exercise.

**Filtering and Sorting:**
You can filter the `GET /api/exercises` endpoint using query parameters:
* `?category=strength` - Filter by category.
* `?difficulty=medium` - Filter by difficulty.
* `?duration[lte]=30` - Filter exercises with duration less than or equal to 30.
* `?sort=-duration` - Sort results (use a minus sign for descending order).
* `?limit=10&page=1` - Pagination support.

### Workout Sessions (`/api/sessions`)

* `GET /api/sessions` - Get all workout sessions.
* `GET /api/sessions/:id` - Get a specific session.
* `POST /api/sessions` - Log a new workout session.
    * **Required fields:** exerciseId (must match an existing exercise ID), reps, sets.
* `DELETE /api/sessions/:id` - Remove a session.

## Project Structure

* `app.js` - Main application setup and middleware configuration.
* `server.js` - Server entry point.
* `routes/` - Route definitions.
* `controllers/` - Logic for handling requests.
* `data/` - In-memory data files.
* `middleware/` - Custom validation and error handling logic.