# E-Commerce Product Catalog with Cart (MERN)

## Requirements
- Node.js LTS and npm
- MongoDB Atlas account (or local MongoDB)
- VS Code

## 1. Configure MongoDB
Create a free MongoDB Atlas cluster, create a database user, allow your current IP in Network Access, and copy the Node.js connection string.
Replace `<db_password>` with the database user's password and use database name `ecommerce`.

## 2. Backend
Open Terminal:
```bash
cd mern-ecommerce-catalog/backend
cp .env.example .env
```
Edit `backend/.env` and set `MONGO_URI` to your MongoDB connection string.
Then:
```bash
npm install
npm run seed
npm run dev
```
Backend runs at http://localhost:5000

## 3. Frontend
Open a second Terminal window:
```bash
cd mern-ecommerce-catalog/frontend
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## Features
- MongoDB-backed product catalog
- Search and category filtering
- Add to cart, quantity changes, remove items
- Cart persisted in browser localStorage
- Responsive layout

## Notes
This is an educational working model. It does not process real payments, create user accounts, or place real orders.
