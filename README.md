# 💸 Smart Expense Tracker

A modern, clean, and intuitive web application built to help individuals monitor their personal finances, set spending boundaries, visualize expense distribution, and manage financial records efficiently.

---

## 📌 Problem Statement
Managing personal finances can often feel overwhelming due to scattered receipts, unstructured tracking logs, and a lack of visual insights. Many existing platforms use overly complex financial terms or lack simple, real-time alert systems. This project bridges that gap by offering a user-friendly tracking portal that speaks plain language, making budget monitoring effortless and transparent for regular people.

## ✨ Core Features
* **User Authentication:** Secure and clean user registration and login access portals.
* **Dynamic Balance KPIs:** Real-time updates of Net Savings, Income Streams, and total Outflow indicators.
* **Visual Spending Charts:** Native animated progress charts that display category-wise spending tracking instantly.
* **Live Budget Limit Alarms:** Real-time red header alert banners triggered automatically whenever monthly expenses exceed a preset limit (e.g., ₹30,000).
* **Category Filter Matrix:** One-click filter tags (`Food`, `Housing`, `Transportation`, etc.) to narrow down historic transactional timelines.
* **CSV Data Pipeline Engine:** Fully functional local simulation arrays for importing raw external datasets or downloading explicit spreadsheet logs natively (`.csv` files).

---

## 🛠️ Tech Stack & Architecture

### Frontend
* **React.js (Vite)** – Core UI View Layer
* **CSS Style Matrix** – Clean design interfaces with optimized dark configurations

### Backend
* **Node.js & Express** – Scalable API routing architectures
* **MongoDB** – Document-oriented transactional dataset mapping

---

## 📁 Project Folder Structure

```text
Smart-Expense-Tracker-Web-App/
├── client/                 # Frontend Application Root
│   ├── public/
│   ├── src/
│   │   ├── components/     # UI Sub-cards
│   │   ├── App.jsx         # Main layout wrapper
│   │   └── main.jsx        # App mounting entry node
│   ├── index.html          # Vite base html template
│   └── vite.config.js      # Server proxy routing setups
└── server/                 # Backend Application Root
    ├── config/             # DB Connection handlers
    ├── controllers/        # Logical middleware routines
    ├── models/             # Schema definitions
    ├── routes/             # Endpoint architectures
    ├── .env.example        # Reference environment configuration
    └── server.js           # Server application engine entry