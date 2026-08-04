# 📚 Node.js & Express API — Exercise 1

## 📖 Project Overview

This project was developed as part of a **Node.js and backend development exercise** to demonstrate the fundamental concepts of creating a web server and defining API routes using **Node.js** and the **Express.js** framework.

The application provides a basic REST-style API structure containing routes for **products** and **users**. Each resource demonstrates the use of common HTTP methods, including `GET`, `POST`, `PATCH`, and `DELETE`.

The primary purpose of this exercise is to develop an understanding of how an Express application receives HTTP requests, processes routes, and returns responses to clients.

---

## 🎯 Learning Objectives

The project focuses on the following learning objectives:

* 🟢 Understanding the fundamentals of **Node.js**
* 🟢 Setting up an application using **Express.js**
* 🟢 Creating and configuring an Express server
* 🟢 Understanding **HTTP request methods**
* 🟢 Defining API endpoints and routes
* 🟢 Returning JSON responses from an API
* 🟢 Understanding the basic structure of a backend application
* 🟢 Using **npm** to manage project dependencies
* 🟢 Testing API endpoints using API development tools

---

## 🛠️ Technologies Used

| Technology                      | Purpose                                                    |
| ------------------------------- | ---------------------------------------------------------- |
| 🟩 **Node.js**                  | JavaScript runtime used to execute the backend application |
| ⚡ **Express.js**                | Web framework used to create the server and API routes     |
| 📦 **npm**                      | Package manager used to manage project dependencies        |
| 🧪 **Thunder Client / Postman** | Tools that can be used to test API endpoints               |
| 💻 **Visual Studio Code**       | Development environment                                    |

---

## 📁 Project Structure

```text
Node.js_EX-1/
│
├── index.js          # Main application and API routes
├── package.json      # Project configuration and dependencies
├── package-lock.json # Locked dependency versions
└── .gitignore        # Files excluded from version control
```

### `index.js`

The `index.js` file contains the main Express application. It is responsible for:

* Initialising Express
* Creating the server
* Defining API routes
* Handling HTTP requests
* Returning responses to clients
* Starting the application on the configured port

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

Clone the project from GitHub:

```bash
git clone https://github.com/nithaamjulius/Node.js_EX-1.git
```

### 2. Navigate to the Project Directory

```bash
cd Node.js_EX-1
```

### 3. Install Dependencies

Install the required npm packages:

```bash
npm install
```

---

## ▶️ Running the Application

Start the Node.js application using:

```bash
node index.js
```

Once the application has started successfully, the server will be available at:

```text
http://localhost:7050
```

---

# 🌐 API Documentation

The application demonstrates routes for two resources:

* 📦 **Products**
* 👤 **Users**

Each resource contains examples of four commonly used HTTP methods.

---

## 🏠 Root Endpoint

### `GET /`

The root endpoint provides a basic response confirming that the API is accessible.

**Endpoint:**

```text
GET http://localhost:7050/
```

---

## 📦 Products API

The products resource demonstrates four HTTP methods.

| Method   | Endpoint    | Purpose                                   |
| -------- | ----------- | ----------------------------------------- |
| `GET`    | `/products` | Demonstrates retrieving products          |
| `POST`   | `/products` | Demonstrates creating a product           |
| `PATCH`  | `/products` | Demonstrates partially updating a product |
| `DELETE` | `/products` | Demonstrates deleting a product           |

### Example

```text
GET http://localhost:7050/products
```

The application returns a JSON response identifying the HTTP method and resource being accessed.

---

## 👤 Users API

The users resource follows the same REST-style structure.

| Method   | Endpoint | Purpose                                |
| -------- | -------- | -------------------------------------- |
| `GET`    | `/users` | Demonstrates retrieving users          |
| `POST`   | `/users` | Demonstrates creating a user           |
| `PATCH`  | `/users` | Demonstrates partially updating a user |
| `DELETE` | `/users` | Demonstrates deleting a user           |

### Example

```text
GET http://localhost:7050/users
```

The application returns a JSON response identifying the HTTP method and resource being accessed.

---

# 🧪 API Testing

The endpoints can be tested using an API testing application such as **Thunder Client**, **Postman**, or **Insomnia**.

For example, after starting the server, a `GET` request can be sent to:

```text
http://localhost:7050/products
```

The response can then be inspected to confirm that the appropriate Express route has been reached.

The same process can be followed for the remaining `products` and `users` endpoints.

---

# 📚 HTTP Methods Demonstrated

This project provides practical exposure to four HTTP request methods.

### `GET` 🔍

Used to request or retrieve information from a server.

### `POST` ➕

Used to submit information to a server, commonly for creating a new resource.

### `PATCH` ✏️

Used to apply partial modifications to an existing resource.

### `DELETE` 🗑️

Used to request the removal of a resource.

Although the current exercise returns simple responses rather than performing database operations, these methods establish the foundation for implementing full CRUD functionality in a larger backend application.

---

# 🧠 Academic Concepts Demonstrated

This exercise provides an introduction to several important backend development concepts.

### 1. Server-Side JavaScript

Node.js allows JavaScript to be executed outside of the browser, making it possible to develop server-side applications using JavaScript.

### 2. Web Frameworks

Express.js simplifies the process of creating HTTP servers and defining routes.

### 3. Routing

Routing allows an application to determine how it should respond when a client requests a particular URL and HTTP method.

### 4. HTTP Methods

Different HTTP methods communicate the intended operation of a request. This project demonstrates four of the methods commonly associated with REST APIs.

### 5. API Responses

The application returns responses to clients in JSON format, demonstrating a common format used when communicating between backend APIs and frontend applications.

---

# 🚧 Current Limitations

This project is intentionally simple and focuses primarily on understanding routing and HTTP methods.

At its current stage, it does **not** include:

* ❌ Database integration
* ❌ Persistent data storage
* ❌ Authentication or authorisation
* ❌ Request validation
* ❌ Error-handling middleware
* ❌ Separate controllers or services
* ❌ Full CRUD data management

These features could be introduced as the application is expanded.

---

# 🔮 Potential Future Improvements

The project could be developed further by implementing:

* 🗄️ **Database integration** using MySQL, MongoDB, or another database system
* 🔄 Full CRUD functionality
* ✅ Input validation
* 🛡️ Authentication and authorisation
* ⚠️ Centralised error handling
* 🧩 Controllers and service layers
* 📑 API documentation
* 🧪 Automated testing
* 🌍 Deployment to a cloud hosting platform

These additions would help transform the exercise from a basic routing demonstration into a more complete backend application.

---

# 👨‍💻 Author

**Nithaam Julius**

This project was developed as part of practical backend development coursework and demonstrates foundational knowledge of **Node.js, Express.js, HTTP methods, and API routing**.

---

# 📄 License

This project is licensed under the **ISC License**, as specified in the project's `package.json` file.

---

⭐ **This project represents an introductory step towards developing RESTful APIs and more advanced backend applications with Node.js and Express.js.**
