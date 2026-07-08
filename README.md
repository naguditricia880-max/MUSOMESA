# MU-SO-ME-SA (Teacher Resource Centre)

## Overview

MUSOMESA is a web and application based Teacher Resource Centre developed to support computer teachers by providing a centralized platform for sharing, managing, and accessing educational resources. The application enables teachers to upload teaching materials, organize them into categories, and collaborate through a secure and user-friendly system.

The project was developed during the Uganda Christian University (UCU) RECESS program using Agile software development practices.


## Objectives

- Provide a centralized repository for teaching resources.
- Enable teachers to upload and download educational materials.
- Organize resources into categories for easy access.
- Improve collaboration among computer science teachers.
- Track resource downloads and user activity.
- Provide administrative tools for managing users and resources.


## Features used

### User Features

- User Registration
- Secure Login
- View Resources
- Search Resources
- Filter Resources by Category
- Download Resources
- Upload Resources
- Manage User Profile

### Administrator Features

- Administrator Dashboard
- Manage Users
- Manage Resources
- Manage Categories
- Monitor Download Logs
- View System Statistics

---

## Technology Stack

### Frontend

- React.js
- HTML5
- CSS3
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MySQL

### Development Tools

- Git
- GitHub
- npm

---

## Project Structure

```
musomesa/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── seed/
│   ├── package.json
│   └── server.js
│
├── database/
│   └── musomesa.sql
│
├── README.md
└── .gitignore
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/yourusername/musomesa.git
```

Navigate into the project.

```bash
cd musomesa
```

---

## Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

Install dependencies.

```bash
npm install
```

Create a `.env` file.

Example:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=musomesa

JWT_SECRET=your_secret_key
```

Start the backend server.

```bash
npm start
```

or

```bash
npm run dev
```

---

 Frontend Setup

Navigate to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm start
```

The application will be available at:

```
http://localhost:3000
```

---

## Database Setup

1. Install MySQL.
2. Create the database.

```sql
CREATE DATABASE musomesa;
```

3. Import the SQL database.

```bash
mysql -u root -p musomesa < database/musomesa.sql
```

Alternatively, import the SQL file using MySQL Workbench.

---

 User Workflow

1. Register an account.
2. Log in securely.
3. Browse available resources.
4. Search or filter resources by category.
5. Upload educational materials.
6. Download learning resources.
7. Manage your profile.

---

 Administrator Workflow

1. Log in as an administrator.
2. Manage user accounts.
3. Review and manage uploaded resources.
4. Create and manage categories.
5. Monitor download activity.
6. View system statistics.

-

---

 Security Features

- JWT Authentication
- Password Hashing
- Role-Based Access Control (RBAC)
- Protected Routes
- Input Validation
- Secure Database Queries

---

 Future Enhancements

- AI-powered resource recommendations
- Resource ratings and reviews
- Notifications
- Discussion forum
- Analytics dashboard
- Email notifications
- Mobile application

---

 Contributors

- Scrum Master
- Frontend Developer
- Backend Developer
- Quality Assurance
- Documentation & UX

---

 License

This project was developed for academic purposes as part of the Uganda Christian University (UCU) RECESS Program.

---

 Acknowledgements

- Uganda Christian University
- School of Computing and Technology
- RECESS Program Supervisors
- Project Team Members

---

##contact

For questions, feedback, or contributions, please contact the project team through the project's GitHub repository.
