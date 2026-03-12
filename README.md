# 🐾 Pet Adoption Management System

A **Full-Stack MERN (MongoDB, Express, React, Node.js)** application where users can browse pets, apply for adoption, and administrators can manage pets and adoption requests.

This project demonstrates **authentication, role-based dashboards, CRUD operations, and adoption workflow management**.

---

# 🚀 Features

## Visitor

* Browse available pets
* Search pets
* Filter pets by species
* View pet details

## User

* Register and login
* Browse pets available for adoption
* Apply for pet adoption
* Track adoption application status from the user dashboard

## Admin

* Access admin dashboard
* Add new pets
* Edit pet details
* Delete pets
* Manage adoption applications
* Approve or reject adoption requests

---

# 🛠 Tech Stack

## Frontend

* React (Vite)
* Tailwind CSS
* Axios
* React Router DOM
* Lucide Icons

## Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* bcryptjs

---

# 📋 Prerequisites

Make sure the following tools are installed:

* **Node.js** (v18 or above)
* **MongoDB** (Local installation or MongoDB Atlas)

---

# ⚙️ Getting Started

## 1️⃣ Backend Setup

Navigate to backend folder

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create environment file

```bash
cp .env.example .env
```

Update `.env` file

```env
MONGO_URI=mongodb://localhost:27017/pet-adoption
JWT_SECRET=your_secret_key
PORT=5000
```

### Seed Sample Pets Data

Run the following command to populate the database with sample pets:

```bash
npm run seed
```

This command will insert **sample pet data into the database** so that pets appear immediately in the application.

Start backend server:

```bash
npm start
```

Backend runs on:

```
http://localhost:5000
```

---

## 2️⃣ Frontend Setup

Navigate to frontend folder

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# 🌐 Application Flow

## 1️⃣ Home Page

When you open the application at:

```
http://localhost:5173
```

You will immediately see **a list of available pets** that can be adopted.

Visitors can:

* Browse pets
* Search pets
* View pet details

---

## 2️⃣ User Login

After logging in as a **User**, the **user name appears in the navigation bar**.

When you click on the name, you will be redirected to the **User Dashboard**.

From the user dashboard you can:

* View your profile
* Track your adoption applications

### Applying for Adoption

To adopt a pet:

1. Go to **Browse Pets**
2. Click **View Details**
3. Click **Apply to Adopt**
4. Fill the adoption form
5. Submit the request

The adoption request is then sent to the **Admin for review**.

---

## 3️⃣ Admin Login

When logged in as an **Admin**, an **Admin User option** appears in the navigation.

Clicking this option opens the **Admin Dashboard**.

From the admin dashboard, the admin can:

* Add pets
* Edit pet information
* Delete pets
* View adoption applications
* Approve or reject adoption requests

Admins are responsible for **managing all adoption requests submitted by users**.

---

# 🔄 Adoption Workflow

User browses pets
↓
User submits adoption application
↓
Application stored in database
↓
Admin reviews application
↓
Admin approves or rejects request
↓
User sees updated application status in dashboard

---

# 📂 Project Structure

```
pet-adoption-system
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── seed
│   ├── middleware
│   └── server.js
│
├── frontend
│   ├── components
│   ├── pages
│   ├── services
│   └── main.jsx
```

---

# 🎯 Project Goal

This project demonstrates:

* Full MERN stack development
* Authentication using JWT
* Role-based dashboards
* CRUD operations
* Adoption request workflow
* Frontend + backend integration
