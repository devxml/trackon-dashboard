# Trackon Couriers — Internal Dashboard
A simple internal courier operations dashboard built to streamline shipment tracking and customer management for a local courier office.

The application allows staff to manage shipment records, update delivery statuses, search shipments by tracking ID, and maintain customer information through a centralized dashboard.

## Tech Stack

* React.js
* Node.js
* Express.js
* MongoDB
* JWT Authentication

---

## 📸 Screenshots


### Dashboard
![Dashboard](.github/assets/dashboard.png)

### Shipments
![Shipments](.github/assets/shipments.png)

### Tracking
![Tracking](.github/assets/tracking.png)

### Reports
![Reports](.github/assets/reports.png)

---

## 📁 Project Structure

```
trackon/
├── frontend/            # React 19 + Vite + TypeScript + Tailwind
└── backend/             # Node.js + Express + MongoDB
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or MongoDB installed locally)

### Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Fill in your MongoDB URI and JWT secret
npm run dev
# → http://localhost:5000
```

## 🔑 Demo Login

| Email | Password | Role |
|-------|----------|------|
| admin@trackon.in | admin123 | Admin |
| ravi@trackon.in | admin123 | Operator |
| suresh@trackon.in | admin123 | Delivery Staff |


---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| GET | `/api/shipments` | List shipments (paginated, filtered) |
| POST | `/api/shipments` | Create shipment |
| PUT | `/api/shipments/:id` | Update shipment |
| DELETE | `/api/shipments/:id` | Delete shipment |
| GET | `/api/shipments/search?awb=` | Track by AWB |
| GET | `/api/customers` | List customers |
| POST | `/api/customers` | Add customer |
| GET | `/api/reports/dashboard` | Dashboard stats |
| GET | `/api/reports/monthly` | Monthly data |
| GET | `/api/reports/by-city` | City breakdown |
| GET | `/api/users` | List users (admin only) |
| POST | `/api/users` | Create user (admin only) |

---

## ✨ Features

- ✅ JWT Authentication with role-based access (Admin / Operator / Delivery Staff)
- ✅ Dashboard with live stats, donut chart, quick actions, performance metrics
- ✅ Shipments: full CRUD, search, filter by status/city, pagination, CSV export
- ✅ Customers: directory with search and shipment count
- ✅ Tracking: AWB lookup with full timeline view and status update
- ✅ Reports: monthly trend charts, city breakdown, summary table
- ✅ User Management: create, activate/deactivate, role assignment (admin only)
- ✅ Settings: branch info, notifications, account, API config
- ✅ Fully responsive (desktop, tablet, mobile)

---

## Purpose

This project was developed as an internal tool to reduce manual spreadsheet-based tracking and improve shipment record management within a courier office environment.
