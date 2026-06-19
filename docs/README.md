# CodeAlpha Data Redundancy Removal System

A cloud-based Full Stack Web Application developed as part of the **CodeAlpha Cloud Computing Internship Program**. The system allows users to upload datasets in CSV or JSON format, automatically detects duplicate and redundant entries using cryptographic hashing, and ensures that only unique records are stored in the database.

---

## Project Overview

Data redundancy is a common challenge in cloud storage systems, leading to wasted storage space, inconsistent records, and reduced database efficiency.

This project addresses the problem by implementing a duplicate detection mechanism that validates incoming records before they are stored. The application compares uploaded data against existing records and rejects duplicate entries while maintaining a complete audit trail of all operations.

---

## Key Features

### Duplicate Detection

* Detects duplicate records before insertion.
* Uses SHA-256 hashing for efficient comparison.
* Prevents redundant data from entering the database.

### Secure Authentication

* JWT-based authentication system.
* Protected routes and secure user sessions.
* Password hashing using BcryptJS.

### Dashboard Analytics

* Total Unique Records.
* Duplicates Rejected.
* Successfully Stored Records.
* Real-time activity tracking.

### File Upload Support

* Upload CSV datasets.
* Upload JSON datasets.
* Automatic validation and processing.

### Audit Logging

* Records all successful insertions.
* Tracks rejected duplicate entries.
* Provides complete processing history.

### Record Management

* Search stored records.
* Delete records.
* Export clean datasets to CSV.

---

## System Architecture

```text
┌─────────────────────────┐
│          User           │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│     React Frontend      │
│ Dashboard • Login • UI  │
└────────────┬────────────┘
             │ REST API
             ▼
┌─────────────────────────┐
│    Express.js Server    │
│ Authentication & Logic  │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ Duplicate Detection     │
│ SHA-256 Hash Engine     │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│      MongoDB Atlas      │
│ Unique Record Storage   │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│       Audit Logs        │
│ Storage & Rejections    │
└─────────────────────────┘
```

---

## Workflow

1. User logs into the application.
2. User uploads a CSV or JSON dataset.
3. Backend validates incoming records.
4. SHA-256 hash is generated for each record.
5. Records are checked against existing database entries.
6. Duplicate records are rejected.
7. Unique records are stored in MongoDB Atlas.
8. Audit logs are generated.
9. Dashboard statistics are updated in real time.

---

## Technology Stack

### Frontend

* React.js
* Vite
* Axios
* Vanilla CSS
* Responsive UI Design

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose ODM

### Security

* JSON Web Token (JWT)
* BcryptJS
* SHA-256 Hashing

### File Processing

* Multer
* CSV Parser
* JSON Processing

---

## Project Structure

```text
CodeAlpha_DataRedundancyRemovalSystem
│
├── client
│   ├── public
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── middleware
│   └── server.js
│
├── screenshots
│
├── docs
│   ├── DEPLOYMENT.md
│   └── LINKEDIN_POST.md
│
└── README.md
```

---

## Installation & Setup

### Prerequisites

* Node.js (v16 or higher)
* MongoDB Atlas Account

### Clone Repository

```bash
git clone https://github.com/mohammadziya-coder/CodeAlpha_DataRedundancyRemovalSystem.git
```

### Backend Setup

```bash
cd server
npm install
```

Create `.env`

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run Backend

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

Application runs on:

```text
http://localhost:5173
```

---

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Upload Module
![Upload Module](screenshots/upload.png)

### Duplicate Detection Results
![Duplicate Detection Results](screenshots/results.png)

---

## Sample Dataset

| ID | Name  | Email                                     | City      |
| -- | ----- | ----------------------------------------- | --------- |
| 1  | Rahul | [rahul@gmail.com](mailto:rahul@gmail.com) | Bengaluru |
| 2  | Priya | [priya@gmail.com](mailto:priya@gmail.com) | Mysuru    |
| 3  | Rahul | [rahul@gmail.com](mailto:rahul@gmail.com) | Bengaluru |
| 4  | Amit  | [amit@gmail.com](mailto:amit@gmail.com)   | Hubli     |
| 5  | Amit  | [amit@gmail.com](mailto:amit@gmail.com)   | Hubli     |

Expected Result:

* Unique Records Stored: 3
* Duplicate Records Rejected: 2

---

## Future Enhancements

* AWS Cloud Deployment
* Role-Based Access Control
* AI-Based Duplicate Prediction
* Data Quality Analytics
* Real-Time Notifications
* Multi-User Collaboration

---

## Learning Outcomes

* Cloud Computing Concepts
* Data Validation Techniques
* Database Optimization
* Full Stack Development
* Authentication & Authorization
* File Processing & Data Management

---

## Internship Information

**Organization:** CodeAlpha

**Domain:** Cloud Computing

**Task:** Data Redundancy Removal System

**Internship Project Submission**

---

## Author

**Mohammad Ziya**

GitHub: <https://github.com/mohammadziya-coder>

---

## License

This project is developed for educational and internship purposes under the CodeAlpha Internship Program.
