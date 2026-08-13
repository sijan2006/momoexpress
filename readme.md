# 🍜 MomoExpress: Full-Stack Ordering System

MomoExpress is a professional restaurant management platform designed for local vendors. It features a robust dual-role system (Admin/Customer) and high-performance cloud architecture.

![Hero Screenshot](./screenshots/hero.png)

## 📖 Table of Contents

- [Live Demo](#-live-demo)
- [Architecture Walkthrough](#-architecture-walkthrough)
- [Key Features](#-key-features)
- [Technical Challenges & Solutions](#-technical-challenges)
- [Local Installation](#-local-setup)

---

## 🚀 Live Demo

- **Frontend:** [https://momoexpress.vercel.app](https://momoexpress.vercel.app)
- **Backend API:** [https://momoexpress-backend.onrender.com](https://momoexpress-backend.onrender.com)

---

## 🏗 Architecture Walkthrough

This project follows a **Decoupled Client-Server Architecture**:

1.  **Client Layer (React):** A Vite-powered SPA utilizing context-based state management for Authentication and Cart logic.
2.  **API Layer (Node/Express):** A RESTful API implementing JWT-based Auth Middleware and role-based filtering.
3.  **Data Layer (MySQL):** A relational database managed via Sequelize ORM, utilizing ACID transactions for order integrity.

### 🔄 Data Flow (Ordering Process)

1. **User** interacts with the React UI -> State updates local Cart.
2. **Post Request** sent to `/orders` with JWT in Header.
3. **Backend Middleware** verifies token -> Extracts User ID.
4. **Sequelize Transaction** begins:
   - Create record in `Orders` table.
   - Loop through items -> Create records in `OrderItems`.
   - Calculate Total -> Update `Orders`.
5. **Transaction Commits** -> Response sent to UI -> UI redirects to Tracking.

---

## 🔥 Key Features

- **Admin Dashboard:** Real-time order monitoring with 5s polling and status management (NEW, PREPARING, COMPLETED).
- **Hybrid Ordering:** Supports both **Authenticated Delivery** (Home) and **Anonymous Dine-In** (Guest mode).
- **Performance:** Optimized images (<200KB) and lazy-loading to ensure a 90+ Lighthouse score.

---

## 🧠 Technical Challenges & Solutions

- **The "Case Sensitivity" Bug:** Discovered that Mac (Case-insensitive) and Vercel/Linux (Case-sensitive) handle imports differently.
  - _Solution:_ Standardized all models/pages to PascalCase.
- **Database Handshake (SSL):** Cloud DBs require encrypted connections.
  - _Solution:_ Implemented DialectOptions with `rejectUnauthorized: false` in the Sequelize config to allow secure Render-to-Railway communication.

---

## 💻 Local Setup

1. Clone: `git clone https://github.com/sijan2006/momoexpress.git`
2. Backend: `cd server && npm install && npm run dev`
3. Frontend: `cd client && npm install && npm run dev`

---

_Developed with ❤️ by Sijan Sapkota_
