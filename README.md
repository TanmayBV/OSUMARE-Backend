# Task Manager REST API

A simple Node.js and Express.js REST API for managing tasks in memory.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

The API will run at `http://localhost:3000` by default. You can change the port by setting the `PORT` environment variable.

Interactive Swagger UI (like FastAPI `/docs`) is available at:
`http://localhost:3000/docs`

---

## API Endpoints

### 1. List All Tasks
- **Method:** `GET`
- **URL:** `/tasks`
- **Success Response (`200 OK`):**
  ```json
  [
    {
      "id": 1,
      "title": "Buy groceries",
      "description": "Milk, bread, and eggs",
      "completed": false,
      "createdAt": "2026-12-08T14:30:00.000Z"
    }
  ]
  ```

### 2. Get Task by ID
- **Method:** `GET`
- **URL:** `/tasks/:id`
- **Success Response (`200 OK`):**
  ```json
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, bread, and eggs",
    "completed": false,
    "createdAt": "2026-12-08T14:30:00.000Z"
  }
  ```
- **Error Response (`404 Not Found`):**
  ```json
  {
    "error": "Task not found."
  }
  ```

### 3. Create a Task
- **Method:** `POST`
- **URL:** `/tasks`
- **Request Body:**
  ```json
  {
    "title": "Buy groceries",
    "description": "Milk, bread, and eggs",
    "completed": false
  }
  ```
  - `title` (string, required)
  - `description` (string, required)
  - `completed` (boolean, optional, defaults to `false`)
- **Success Response (`201 Created`):**
  ```json
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, bread, and eggs",
    "completed": false,
    "createdAt": "2026-12-08T14:30:00.000Z"
  }
  ```
- **Error Response (`400 Bad Request`):**
  ```json
  {
    "error": "Title is required and must be a non-empty string."
  }
  ```

### 4. Update a Task
- **Method:** `PUT`
- **URL:** `/tasks/:id`
- **Request Body:**
  ```json
  {
    "title": "Buy groceries",
    "description": "Milk, bread, eggs, and coffee",
    "completed": true
  }
  ```
- **Success Response (`200 OK`):**
  ```json
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, bread, eggs, and coffee",
    "completed": true,
    "createdAt": "2026-12-08T14:30:00.000Z",
    "updatedAt": "2026-12-08T14:35:00.000Z"
  }
  ```
- **Error Responses:** `400 Bad Request` (validation failure) or `404 Not Found` (invalid or missing ID).

### 5. Delete a Task
- **Method:** `DELETE`
- **URL:** `/tasks/:id`
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Task deleted successfully.",
    "task": {
      "id": 1,
      "title": "Buy groceries",
      "description": "Milk, bread, eggs, and coffee",
      "completed": true,
      "createdAt": "2026-12-08T14:30:00.000Z",
      "updatedAt": "2026-12-08T14:35:00.000Z"
    }
  }
  ```
- **Error Response (`404 Not Found`):**
  ```json
  {
    "error": "Task not found."
  }
  ```

---

## Testing with curl

```bash
# 1. Create a task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk, bread, and eggs"}'

# 2. Get all tasks
curl http://localhost:3000/tasks

# 3. Get task with ID 1
curl http://localhost:3000/tasks/1

# 4. Update task with ID 1
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk, bread, eggs, and coffee","completed":true}'

# 5. Delete task with ID 1
curl -X DELETE http://localhost:3000/tasks/1
```
