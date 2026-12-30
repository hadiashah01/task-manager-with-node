# Task Manager with Node.js

A simple task management application built using **Node.js's built-in HTTP module** and a vanilla HTML, CSS, and JavaScript frontend.

The application allows users to create tasks, view their task list, edit task titles, mark tasks as completed, and delete tasks.

This project uses Node.js without Express, providing hands-on practice with HTTP servers, request handling, API routes, JSON data, and frontend-backend communication.

## Table of Contents

1. [Features](#features)
2. [Screenshots](#screenshots)
3. [Tech Stack](#tech-stack)
4. [Run Locally](#run-locally)
5. [Getting Started](#getting-started)
6. [Project Structure](#project-structure)
7. [How It Works](#how-it-works)
8. [Task Structure](#task-structure)
9. [API Documentation](#api-documentation)
10. [Key Concepts Practiced](#key-concepts-practiced)
11. [Author](#author)

## Features

- Add new tasks.
- View all available tasks.
- Edit existing task titles.
- Mark tasks as completed.
- Delete tasks.
- Validate empty task titles.
- Handle HTTP requests and JSON responses.
- Dynamically update the task list using JavaScript.

## Screenshots

### Task Manager

![Task Manager](assets/task-manager.png)

### Task Manager with Delete and Update

![Task Manager with Delete and Update](assets/task-manager-with-deleted-and-updated-tasks.png)

## Tech Stack

| Technology                  | Purpose                                                |
| --------------------------- | ------------------------------------------------------ |
| Node.js                     | Backend runtime                                        |
| HTTP Module                 | Creating the server and handling requests              |
| File System (`fs/promises`) | Reading and serving the HTML file                      |
| HTML                        | Frontend structure                                     |
| CSS                         | Basic styling                                          |
| JavaScript                  | Frontend interactions and DOM manipulation             |
| Fetch API                   | Frontend-backend communication                         |
| JSON                        | Sending and receiving data                             |
| Nodemon                     | Automatically restarting the server during development |

## Run Locally

**1. Clone the repository**

```bash
git clone https://github.com/hadiashah01/task-manager-with-node.git
```

**2. Navigate into the project**

```bash
cd task-manager-with-node
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the server**

```bash
npm run dev
```

This starts the server using Nodemon, which automatically restarts it when files change.

Alternatively:

```bash
node index.js
```

**5. Open in browser**

Visit:

http://localhost:3000

## Getting Started

### Prerequisites

- Node.js installed
- npm installed

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/hadiashah01/task-manager-with-node.git
```

**2. Navigate to the project directory**

```bash
cd task-manager-with-node
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Alternatively, you can start the server directly:

```bash
node index.js
```

**5. Open the application**

Visit:

```text
http://localhost:3000
```

## Project Structure

```text
task-manager-with-node/
│
├── index.html        # Frontend interface and JavaScript
├── index.js          # Node.js server and API routes
├── package.json      # Project configuration
├── package-lock.json # Dependency lock file
└── README.md
```

## How It Works

The application consists of two main parts:

### 1. Frontend

The frontend is built with HTML, CSS, and vanilla JavaScript.

It handles:

- Displaying the task form and task list.
- Sending HTTP requests using the Fetch API.
- Reading JSON responses.
- Updating the DOM when tasks are added, edited, completed, or deleted.

### 2. Backend

The backend uses Node.js's built-in `http` module to create an HTTP server.

It handles:

- Incoming HTTP requests.
- Matching routes and HTTP methods.
- Reading and parsing request bodies.
- Performing task operations.
- Sending JSON responses with appropriate HTTP status codes.

## Task Structure

Each task follows this structure:

```json
{
  "id": 1,
  "title": "Learn Node.js",
  "done": false
}
```

| Property | Description                             |
| -------- | --------------------------------------- |
| `id`     | Unique numeric identifier               |
| `title`  | Task description                        |
| `done`   | Indicates whether the task is completed |

Tasks are currently stored in an in-memory JavaScript array.

## API Documentation

**Base URL:** `http://localhost:3000`

| Method | Endpoint          | Description               |
| ------ | ----------------- | ------------------------- |
| GET    | `/`               | Serves the frontend       |
| GET    | `/tasks`          | Retrieves all tasks       |
| POST   | `/tasks`          | Creates a task            |
| POST   | `/tasks/:id/done` | Marks a task as completed |
| PUT    | `/tasks/:id`      | Updates a task title      |
| DELETE | `/tasks/:id`      | Deletes a task            |

**Status Codes**

- `200 OK` – Request successful
- `201 Created` – Task created
- `204 No Content` – Task deleted
- `400 Bad Request` – Invalid input or JSON
- `404 Not Found` – Task or route not found

### Frontend and Backend Communication

The frontend uses the Fetch API to send HTTP requests to the Node.js server.

1. User performs an action in the frontend.
2. `fetch()` sends a request with the required data.
3. Backend reads and processes the request using `readBody()` and `JSON.parse()`.
4. Backend updates the tasks array and responds using `sendJson()`.
5. Frontend reloads the task list.

## Key Concepts Practiced

- Creating an HTTP server using `http.createServer()`.
- Understanding HTTP methods: GET, POST, PUT, and DELETE.
- Handling routes using request URLs and methods.
- Extracting dynamic IDs from URLs using regular expressions.
- Reading request bodies asynchronously.
- Working with `JSON.parse()` and `JSON.stringify()`.
- Sending HTTP status codes and JSON responses.
- Performing CRUD operations on an array.
- Connecting a frontend to a backend using the Fetch API.
- Updating the DOM dynamically.

## Author

**Hadia Shahjahan**

- GitHub: [@hadiashah01](https://github.com/hadiashah01)
- Repository: [Task Manager with Node.js](https://github.com/hadiashah01/task-manager-with-node)
