# Todo Application

A full-stack Todo application developed using **React** for the frontend and **Node.js with Express.js** for the backend. The application allows users to create, view, update, and delete todo items through a clean user interface and a RESTful API.

---

# Project Overview

This application consists of two main modules:

* **Frontend:** Developed using React to provide an interactive user interface.
* **Backend:** Developed using Node.js and Express.js to handle API requests and manage todo data.

Todo data is stored in a JSON file, eliminating the need for an external database while ensuring data persistence.

---

# Project Structure

```text
todo-application/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── routes/
│   ├── data/
│   │   └── todos.json
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── README.md
```

---

# Features

## Frontend

* Responsive and user-friendly interface
* Display all todo items
* Create new todos
* Update existing todos
* Delete todos


## Backend

* RESTful API built with Express.js
* CRUD operations for todo management
* JSON file-based data storage
* Automatic unique ID generation
* CORS enabled for frontend communication

---

# Technologies Used

## Frontend

* React.js
* JavaScript (ES6+)
* HTML5
* CSS3
* Axios / Fetch API

## Backend

* Node.js
* Express.js
* UUID
* CORS
* File System (fs)

---


```bash
git clone https://github.com/Chandra-Subash/ZIPTRRIP_Todo.git
```

Navigate to the project folder:

```bash
cd todo-application
```

---

# Backend Setup


cd backend


Install dependencies:

npm install


Start the backend server:

npm run dev


Backend runs on:


http://localhost:5000

---

# Frontend Setup

Open another terminal.

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

or (for Vite):

```bash
npm run dev
```


depending on the React setup.

---

# API Endpoints

## Base URL

```text
http://localhost:5000
```

| Method | Endpoint   | Description              |
| ------ | ---------- | ------------------------ |
| GET    | /todos     | Retrieve all todos       |
| GET    | /todos/:id | Retrieve a specific todo |
| POST   | /todos     | Create a new todo        |
| PUT    | /todos/:id | Update an existing todo  |
| DELETE | /todos/:id | Delete a todo            |

---

# Sample Request

## Create Todo

**POST /todos**

Request Body

```json
{
  "title": "Complete Assignment"
}
```

Response

```json
{
  "id": "f2c8e4d1",
  "title": "Complete Assignment",
  "completed": false
}
```

---

# Todo Object

```json
{
  "id": "f2c8e4d1",
  "title": "Learn Express.js",
  "completed": false
}
```

---

# HTTP Status Codes

| Status Code | Meaning               |
| ----------- | --------------------- |
| 200         | Success               |
| 201         | Resource Created      |
| 400         | Bad Request           |
| 404         | Resource Not Found    |
| 500         | Internal Server Error |

---

# Frontend and Backend Communication

The frontend communicates with the backend through RESTful APIs.

Backend Base URL:

```text
http://localhost:5000
```

Example API Calls:

* GET `/todos`
* POST `/todos`
* PUT `/todos/:id`
* DELETE `/todos/:id`

The backend processes each request and returns JSON responses, which are rendered dynamically by the frontend.

---

# Data Storage

Todo items are stored in:

```text
backend/data/todos.json
```

The JSON file acts as persistent storage, allowing data to remain available after restarting the server.

---



Example:

```json
{
  "message": "Todo not found"
}
```



# Conclusion

This project demonstrates the implementation of a complete full-stack Todo application using React, Node.js, and Express.js. It follows RESTful API principles, provides full CRUD functionality, and separates frontend and backend concerns for maintainability and scalability. The application serves as a solid foundation for learning full-stack web development and can be extended with advanced features in future versions.
