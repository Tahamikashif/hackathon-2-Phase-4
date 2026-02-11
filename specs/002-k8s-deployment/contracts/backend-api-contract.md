# API Contract: Todo Chatbot Backend Service

## Overview
This document describes the API contract for the Todo Chatbot backend service that will be deployed as part of the cloud native solution.

## Base URL
`http://todo-backend-service:8000` (internal Kubernetes service URL)

## Endpoints

### Health Check
- **Endpoint**: `GET /health`
- **Description**: Check the health status of the backend service
- **Response**: 
  - 200 OK: `{ "status": "healthy", "timestamp": "2026-02-08T10:00:00Z" }`

### Chat Endpoint
- **Endpoint**: `POST /api/{user_id}/chat`
- **Description**: Send a message to the todo chatbot and receive a response
- **Request Body**: `{ "message": "string" }`
- **Response**: 
  - 200 OK: `{ "response": "string", "actions": [] }`
  - 400 Bad Request: `{ "error": "string" }`

### Get User Tasks
- **Endpoint**: `GET /api/{user_id}/tasks`
- **Description**: Retrieve all tasks for a specific user
- **Response**: 
  - 200 OK: `{ "tasks": [{ "id": "string", "title": "string", "completed": false }] }`

### Create Task
- **Endpoint**: `POST /api/{user_id}/tasks`
- **Description**: Create a new task for a specific user
- **Request Body**: `{ "title": "string" }`
- **Response**: 
  - 201 Created: `{ "id": "string", "title": "string", "completed": false }`
  - 400 Bad Request: `{ "error": "string" }`

### Update Task
- **Endpoint**: `PUT /api/{user_id}/tasks/{task_id}`
- **Description**: Update an existing task for a specific user
- **Request Body**: `{ "title": "string", "completed": boolean }`
- **Response**: 
  - 200 OK: `{ "id": "string", "title": "string", "completed": boolean }`
  - 404 Not Found: `{ "error": "Task not found" }`

### Delete Task
- **Endpoint**: `DELETE /api/{user_id}/tasks/{task_id}`
- **Description**: Delete a task for a specific user
- **Response**: 
  - 204 No Content
  - 404 Not Found: `{ "error": "Task not found" }`