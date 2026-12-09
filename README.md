# Task Management System API

A beginner-friendly REST API built with Node.js, Express.js, MongoDB and Mongoose.

## Features
- Create, view, update and delete tasks
- Filter by status and priority
- Search task titles
- Sort by creation date or due date
- Task summary counts
- Pagination
- Retrieve overdue, incomplete tasks
- Input validation and centralized error handling

## Tech stack
Node.js, Express.js, MongoDB, Mongoose, dotenv, Nodemon, Postman.

## Requirements
Install Node.js and MongoDB locally, or create a MongoDB Atlas database.

## Setup
1. Extract the ZIP and open this folder in VS Code.
2. Open the terminal in this folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` and rename the copy to `.env`.
5. Set your MongoDB connection string in `.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/task_management
   ```
   For Atlas, paste your Atlas connection string instead. Do not share or commit `.env`.
6. Start the server:
   ```bash
   npm run dev
   ```
7. Open `http://localhost:5000/`. You should receive a JSON server status message.

## API endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Server status |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/stats` | Task counts |
| GET | `/api/tasks/overdue` | Overdue incomplete tasks |

### Query parameters
- `status=Pending`, `status=In Progress`, or `status=Completed`
- `priority=Low`, `priority=Medium`, or `priority=High`
- `search=assignment` (case-insensitive title search)
- `sort=latest`, `sort=oldest`, `sort=dueDate`, or `sort=dueDateDesc`
- `page=1&limit=10`

Examples:
- `/api/tasks?status=Pending`
- `/api/tasks?priority=High`
- `/api/tasks?search=assignment`
- `/api/tasks?status=Pending&priority=High&sort=latest`
- `/api/tasks?page=1&limit=5`

### Create task request body
Send as JSON:
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```
Only `title` is required. Default status is `Pending`; default priority is `Medium`.

### Update task request body
Use PATCH and send only the fields you want to change:
```json
{
  "status": "In Progress",
  "priority": "High"
}
```

## Postman testing
Import `postman/Task-Management-API.postman_collection.json` into Postman. First create a task, copy its returned `_id`, and replace `TASK_ID_HERE` in the single-task, update and delete request URLs.

## Deployment
1. Create a MongoDB Atlas cluster and database user.
2. Add your deployment host/IP to Atlas Network Access (for a hosted service, follow that provider's current networking guidance).
3. Push the project to a public GitHub repository. Ensure `.env` is not committed.
4. Create a Web Service on Render or another Node-compatible host.
5. Set the build command to `npm install` and start command to `npm start`.
6. Add `MONGODB_URI` and `PORT` as environment variables in the hosting dashboard.
7. Deploy and test the live URL and all endpoints in Postman.

## Git commit suggestion
Make small, meaningful commits as you complete each part, for example:
1. Initialize project structure
2. Add Express server
3. Add MongoDB connection
4. Create task schema
5. Add task creation endpoint
6. Add get all tasks endpoint
7. Add get task by ID endpoint
8. Add update task endpoint
9. Add delete task endpoint
10. Add validation and error middleware
11. Add search filters and sorting
12. Add task summary and overdue endpoint
13. Add Postman collection and README

## AI usage note
AI assistance was used to help draft and explain the initial project structure and code. Review, run, test and understand every file, and update this note to accurately describe your own use before submission.
