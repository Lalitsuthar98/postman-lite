# 🚀 Postman Lite

A lightweight **Postman-like API Testing Platform** built with **React**, **Node.js**, and **Express.js**. It allows developers to send HTTP requests, inspect responses, manage request history, and test REST APIs through a clean web interface.

---

## 📌 Project Overview

Postman Lite is a full-stack API testing application that acts as a proxy between the client and external APIs.

Instead of the frontend directly calling external APIs, every request is sent to the backend proxy server. The backend validates the request, forwards it to the target API, collects the response, and returns it to the frontend along with useful metadata such as response time and response size.

This architecture avoids CORS issues and allows additional processing before returning responses to the client.

---

# ✨ Features

## Backend Features

- Proxy Server using Express.js
- Dynamic HTTP Methods
  - GET
  - POST
  - PUT
  - PATCH
  - DELETE
- Dynamic API URL forwarding
- Custom Request Headers
- Query Parameters Support
- Request Body Support
- JSON Response Support
- HTML Response Support
- Plain Text Response Support
- Response Time Calculation
- Response Size Calculation
- Request Validation
- Error Handling
- CORS Configuration

---

## Frontend Features

- Modern React Interface
- Request Panel
- Response Viewer
- Request History
- Clear History
- Local Storage Support
- Restore Previous Requests
- Loading Spinner
- Light / Dark Theme
- Pretty JSON Response
- Status Code Display
- Response Time Display
- Response Size Display

---

# 🏗 Architecture

```
                 +----------------------+
                 |     React Frontend   |
                 |                      |
                 | Request Panel        |
                 | Response Panel       |
                 | History Panel        |
                 +----------+-----------+
                            |
                            |
                     HTTP Request
                            |
                            ▼
                 +----------------------+
                 |   Express Backend    |
                 |                      |
                 | Validation           |
                 | Proxy Server         |
                 | Response Time        |
                 | Response Size        |
                 +----------+-----------+
                            |
                            |
                    Fetch External API
                            |
                            ▼
                 +----------------------+
                 | External REST APIs   |
                 |                      |
                 | JSONPlaceholder      |
                 | HTTPBin              |
                 | GitHub API           |
                 | Any Public API       |
                 +----------------------+
```

---

# 🔄 Request Flow

```
User

↓

React Frontend

↓

Express Proxy Server

↓

External API

↓

Express Proxy Server

↓

React Frontend

↓

Response Viewer
```

---

# 📂 Project Structure

```
postman-lite/

│

├── frontend/

│   ├── public/

│   ├── src/

│   │   ├── components/

│   │   │   ├── Navbar/

│   │   │   ├── RequestPanel/

│   │   │   ├── ResponsePanel/

│   │   │   └── HistoryPanel/

│   │   │

│   │   ├── pages/

│   │   ├── styles/

│   │   ├── utils/

│   │   └── App.jsx

│   │

│   └── package.json

│

├── server/

│   ├── app.js

│   ├── package.json

│   └── ...

│

└── README.md
```

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- JavaScript
- CSS

## Backend

- Node.js
- Express.js
- Fetch API
- CORS

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/your-username/postman-lite.git
```

```
cd postman-lite
```

---

## Backend Setup

```
cd server
npm install
npm start
```

Server runs on

```
http://localhost:3000
```

---

## Frontend Setup

```
cd frontend
npm install
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# 🧪 Test APIs

JSON Placeholder

```
https://jsonplaceholder.typicode.com/posts/1
```

HTTPBin

```
https://httpbin.org/get
```

GitHub

```
https://api.github.com/users/octocat
```

---

# 📸 Screenshots

Add screenshots here.

Example

```
screenshots/

Home.png

DarkMode.png

History.png

Response.png
```

---

# 🔮 Future Enhancements

- Authentication Support
- Bearer Token Management
- Collections
- Environment Variables
- Request Export
- Response Export
- Copy Response
- Syntax Highlighting
- JSON Tree Viewer
- API Collections
- Request Tabs

---

# 📚 Learning Outcomes

This project helped in understanding:

- React Components
- React State Management
- Props
- Local Storage
- Express.js
- REST APIs
- HTTP Methods
- Proxy Servers
- Fetch API
- CORS
- JSON Processing
- Error Handling
- Frontend & Backend Integration

---

# 👨‍💻 Author

**Lalit Suthar**

GitHub:
https://github.com/Lalitsuthar98

---

# ⭐ If you like this project

Please consider giving it a ⭐ on GitHub.
