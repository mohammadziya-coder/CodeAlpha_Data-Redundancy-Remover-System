# Data Redundancy Removal System

A complete cloud-based Full Stack Web Application that allows users to upload datasets (CSV/JSON), detects redundant and duplicate entries using cryptographic hashing, and ensures only unique records are stored in the database.

## Features
- **Duplicate Detection**: Uses SHA-256 hashing to compare records in real-time before storing them.
- **Audit Logs**: Maintains an event log of all duplicate rejections and successful insertions.
- **Secure Authentication**: JWT-based authentication system.
- **Dashboard & Stats**: Visual overview of unique records vs. duplicates detected.
- **Export capabilities**: Export clean, unique records directly to CSV.

## Technology Stack
- **Frontend**: React.js, Vite, Axios, Vanilla CSS (Premium Glassmorphism Design).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB Atlas / Mongoose.
- **Others**: JSONWebToken, BcryptJS, Multer (for memory-stream uploads), CSV-Parser.

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas Account (or Local MongoDB instance)

### 1. Backend Setup
1. Navigate to the `server` directory: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file (if not exists) and add:
   ```
   NODE_ENV=development
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
4. Start the server: `npm run dev` (starts on port 5000)

### 2. Frontend Setup
1. Navigate to the `client` directory: `cd client`
2. Install dependencies: `npm install`
3. Start the Vite dev server: `npm run dev` (usually starts on port 5173)

### Usage
- Create an account on the platform.
- Prepare a dataset (e.g., `data.csv` or `data.json`).
- Go to the Dashboard and upload the file.
- The system will process the rows, generate a hash for each, and store only the unique rows.
- Rejected duplicates will be tracked in the Audit Log sidebar.
