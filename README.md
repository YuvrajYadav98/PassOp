# 🔐 PassOP Manager

**PassOP Manager** is a full-stack password manager built with **React, Vite, Node.js, Express.js, and MongoDB**.

It provides a simple and user-friendly interface for managing passwords and credentials, with **React Toastify** used to provide instant feedback for user actions.

## 🌐 Live Demo

[🚀 View Live Project](https://pass-op-six-omega.vercel.app/)


## ✨ Features

* 🔑 Add and save passwords
* 👀 View saved credentials
* ✏️ Edit existing passwords
* 🗑️ Delete saved passwords
* 📋 Quickly copy usernames and passwords
* 🗄️ Store password data using MongoDB
* 🔔 Toast notifications using React Toastify
* ✅ Success notifications for completed actions
* ❌ Error notifications when an operation fails
* ⚡ Fast development with Vite
* 📱 Clean and responsive user interface
* 🔄 Frontend and backend integration

---

## 🛠️ Tech Stack

### Frontend

* ⚛️ React
* ⚡ Vite
* 🟨 JavaScript
* 🎨 CSS
* 🔄 React Hooks
* 🔔 React Toastify

### Backend

* 🟢 Node.js
* 🚂 Express.js
* 🍃 MongoDB
* 🔗 REST API

### Development Tools

* Git
* GitHub
* npm
* VS Code

---

## 📁 Project Structure

```text
passop.mongo/
│
├── backend/
│   ├── package.json
│   ├── package-lock.json
│   └── ...
│
├── public/
│
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project

```bash
cd passop.mongo
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd backend
npm install
```

### 5. Configure MongoDB

Create a MongoDB database and configure your MongoDB connection string in the backend.

Example:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

> ⚠️ Never upload your real MongoDB connection string, passwords, API keys, or other sensitive information to GitHub.

### 6. Start the Backend

From the `backend` directory:

```bash
npm start
```

If your backend uses a development script:

```bash
npm run dev
```

### 7. Start the Frontend

Open another terminal and navigate to the project root:

```bash
cd passop.mongo
```

Then run:

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

---

## 🔄 Application Architecture

```text
              ┌──────────────────┐
              │   React + Vite    │
              │    Frontend       │
              └────────┬─────────┘
                       │
                       │ API Requests
                       ▼
              ┌──────────────────┐
              │ Node.js +        │
              │ Express.js       │
              │ Backend          │
              └────────┬─────────┘
                       │
                       │ Database Operations
                       ▼
              ┌──────────────────┐
              │     MongoDB      │
              │    Database      │
              └──────────────────┘
```

---

## 🔔 Notifications

The application uses **React Toastify** to provide real-time feedback to users.

For example:

* ✅ Password successfully added
* ✅ Password updated successfully
* 🗑️ Password deleted successfully
* 📋 Password copied to clipboard
* ❌ Error while performing an operation

This makes the application more interactive and user-friendly.

---

## 🔒 Security Note

This project is primarily intended for **learning and development purposes**.

A production-ready password manager should implement additional security measures such as:

* 🔐 Strong password encryption
* 👤 Secure user authentication
* 🛡️ Proper authorization
* 🔒 HTTPS
* 🍪 Secure cookies or tokens
* ✅ Input validation
* 🚦 Rate limiting
* 🔑 Secure environment variables
* 🗄️ Encryption at rest




### Start Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Run ESLint

```bash
npm run lint
```

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Commit your changes
5. Push your branch
6. Open a Pull Request

---

## 📄 License

This project is created for **educational and development purposes**.

---

## 👨‍💻 Author

**Yuvraj Yadav**

Built while learning and practicing **Full-Stack Web Development** with:

**React + Vite + Node.js + Express.js + MongoDB + React Toastify**

---

## ⭐ Support

If you found this project useful, consider giving the repository a ⭐ on GitHub.

---

### ❤️ Made with React, Node.js, MongoDB & React Toastify
