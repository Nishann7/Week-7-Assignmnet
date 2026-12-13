# Collaborative To-Do List REST API — VS Code Project

**Author: Nishant Karki**

This folder contains the backend source code for the Collaborative To-Do List REST API assignment.

## Run in VS Code

1. Extract this ZIP file.
2. Open the `todo-api-vscode` folder in VS Code.
3. Ensure Node.js 20+ and MongoDB are installed and MongoDB is running.
4. Open the VS Code terminal and install packages:

   ```bash
   npm install
   ```

5. Copy `.env.example` and rename the copy to `.env`.
6. Keep the default local MongoDB URI, or replace it with your own MongoDB Atlas URI.
7. Start the API:

   ```bash
   npm run dev
   ```

8. Visit `http://localhost:5000/health`. A successful response confirms that the API is running.

## Project structure

- `src/server.js` — application startup and graceful shutdown.
- `src/app.js` — Express configuration and middleware.
- `src/config/database.js` — MongoDB connection.
- `src/models/Task.js` — task schema and timestamps.
- `src/controllers/taskController.js` — CRUD operations.
- `src/routes/taskRoutes.js` — REST endpoint definitions.
- `src/middleware/` — validation, async wrapper, and error handling.
- `requests/api.http` — sample HTTP requests.
- `test/` — basic project metadata test.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Read all tasks |
| GET | `/api/tasks?completed=true` | Filter completed tasks |
| GET | `/api/tasks/:id` | Read one task |
| PUT | `/api/tasks/:id` | Replace task |
| PATCH | `/api/tasks/:id` | Partially update task |
| DELETE | `/api/tasks/:id` | Delete task |

## Notes

JavaScript files and configuration examples contain short comments explaining their purpose. JSON files such as `package.json` cannot contain comments because comments make JSON invalid. The Postman collection is supplied separately in the other ZIP file.

This is an assignment backend starter. It includes request validation, Helmet security headers, CORS configuration, rate limiting, and centralized error responses. Before using it for real collaborative users, implement authentication and authorization so users can only access tasks they are permitted to see.
