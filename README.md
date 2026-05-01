# Club Project

A full-stack project with **React frontend** and **Node.js + Express backend** connected to **MongoDB**.  
This project provides **user registration and login** functionality with first name, last name, email, and password fields.

---

## Table of Contents

- [Features](#features)  
- [Technologies](#technologies)  
- [Folder Structure](#folder-structure)  
- [Installation](#installation)  
- [Usage](#usage)  
- [API Endpoints](#api-endpoints)  
- [Contributing](#contributing)  
- [License](#license)  

---

## Features

- User Registration with first name, last name, email, and password  
- User Login  
- Password stored securely in MongoDB (can add hashing later)  
- React frontend with responsive design using Tailwind CSS  
- Node.js + Express backend with CORS support  
- MongoDB database integration  

---

## Technologies

- **Frontend:** React, Tailwind CSS, Axios  
- **Backend:** Node.js, Express, MongoDB, Mongoose, CORS  
- **Environment Variables:** dotenv  

---

## Folder Structure


reactapp/
├─ backend/
│ ├─ models/
│ │ └─ User.js
│ ├─ routes/
│ │ └─ authRoutes.js
│ ├─ server.js
│ └─ .env
├─ form/
│ ├─ components/
│ │ ├─ Login.jsx
│ │ └─ Register.jsx
│ └─ App.jsx
└─ package.json



---

## Installation

### Backend

1. Go to backend folder:

```bash
cd backend

