# Notes App

A full-stack Notes Application built using the MERN stack that allows users to securely manage their personal notes.

Users can create an account, log in, and perform CRUD operations (Create, Read, Update, Delete) on their notes.

The application uses JWT-based authentication with HTTP-only cookies to provide secure user authentication.

## Features

- User Registration and Login
- Secure JWT-based Authentication
- HTTP-only Cookies for Token Storage
- Create New Notes
- View All Personal Notes
- Update Existing Notes
- Delete Notes
- User-specific Notes Management
- Protected Backend Routes

## Screenshots

### 1. Register Page
![Register](./Screenshot/Register.png)

### 2. Login Page
![Login](./Screenshot/Login.png)

### 3. Home Page
![Home](./Screenshot/Home.png)

### 4. Add Note
![Add Note](./Screenshot/AddNote.png)

### 5. Edit Note
![Edit Note](./Screenshot/EditNote.png)

## Tech Stack

### Frontend
- React.js
- Tailwind CSS
- React Router DOM
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication & Security
- JSON Web Token (JWT)
- bcrypt
- HTTP-only Cookies


## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/aaryanyadavcodes/Notes-App-.git
cd Notes_App
```

### 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

### 4. Environment Variables

Create a `.env` file inside the backend folder and add the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
ACCESS_JWT_SECRET=your_access_secret
REFRESH_JWT_SECRET=your_refresh_secret
```

## API Endpoints

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | /register | Register a new user |
| POST | /login | Login user |
| POST | /logout | Logout user |

### Notes Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | / | Create a new note |
| GET | / | Get all user notes |
| GET | /:id | Get a single note |
| PUT | /edit/:id | Update a note |
| DELETE | /deletenote/:id | Delete a note |


Notes_App/
backend/
├── controllers/
│   ├── note.controllers.js
│   └── user.controllers.js
├── db/
│   └── index.js
├── middleware/
│   └── auth.middleware.js
├── models/
│   ├── notes.model.js
│   └── user.model.js
├── routes/
│   ├── auth.routes.js
│   └── note.routes.js
├── utils/
├── index.js
└── package.json
│
├── Frontend/
│   ├── components/
│   ├── pages/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── Screenshot/
├── .gitignore
└── README.md