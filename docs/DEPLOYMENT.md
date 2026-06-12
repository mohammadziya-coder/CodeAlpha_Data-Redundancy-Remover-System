# Deployment Guide

This guide explains how to deploy the Data Redundancy Removal System to AWS Free Tier or Render.

## Deploying Backend to Render
Render offers an excellent free tier for Node.js web services.

1. Create an account at [Render](https://render.com).
2. Create a new "Web Service" and connect it to your GitHub repository.
3. Set the Root Directory to `server`.
4. Build Command: `npm install`
5. Start Command: `node index.js`
6. Add Environment Variables:
   - `MONGO_URI`: Your MongoDB Atlas URI.
   - `JWT_SECRET`: A strong secret key.
   - `NODE_ENV`: `production`
7. Click "Deploy". Render will provide you with an API URL (e.g., `https://your-api.onrender.com`).

## Deploying Frontend to Vercel or Render
1. Update `client/src/services/api.js` to point `baseURL` to your deployed backend URL.
2. For Vercel:
   - Create a project, link GitHub, set root directory to `client`.
   - Framework preset: `Vite`.
   - Build Command: `npm run build`.
   - Output Directory: `dist`.
3. Click "Deploy".

## Database Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free shared cluster.
3. Under Database Access, create a user with read/write privileges.
4. Under Network Access, allow IPs from anywhere (`0.0.0.0/0`) or just your backend's IP.
5. Get the connection string and place it in the Backend `.env` variables.
