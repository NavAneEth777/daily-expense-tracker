# 💰 Daily Expense Tracker

A full-stack web application to track your daily expenses by category with a monthly spending summary dashboard.

## 🚀 Features
- Add, edit, delete expenses
- 8 categories: Food, Travel, Bills, Shopping, Health, Education, Entertainment, Other
- Filter expenses by category
- Monthly spending summary with per-category breakdown
- Sample data loaded automatically on startup

## 🛠️ Tech Stack
| Layer | Technology |
|-------|-----------|
| Language | Java 17 |
| Framework | Spring Boot 3.2, Spring MVC, Spring Core (IoC/DI) |
| ORM | Spring Data JPA |
| Database | H2 (in-memory, no install needed) |
| Frontend | React 18, Axios |
| Build | Maven (backend), Vite (frontend) |

---

## ⚙️ How to Run Locally

### Prerequisites
- Java 17+
- Maven 3.6+
- Node.js 18+

### Step 1 — Run Backend
```bash
cd backend
mvn spring-boot:run
```
Backend starts at: **http://localhost:8081**

> H2 Console (view DB): http://localhost:8081/h2-console
> - JDBC URL: `jdbc:h2:mem:expensedb`
> - Username: `sa` | Password: *(leave blank)*

### Step 2 — Run Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend starts at: **http://localhost:5174**

---

## 📦 Push to GitHub

```bash
# In the root project folder
git init
git add .
git commit -m "Initial commit: Daily Expense Tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/daily-expense-tracker.git
git push -u origin main
```

---

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/expenses | Get all expenses |
| GET | /api/expenses/{id} | Get expense by ID |
| POST | /api/expenses | Add expense |
| PUT | /api/expenses/{id} | Update expense |
| DELETE | /api/expenses/{id} | Delete expense |
| GET | /api/expenses/category/{cat} | Filter by category |
| GET | /api/expenses/summary?month=&year= | Monthly summary |

### Sample POST Request Body
```json
{
  "title": "Lunch at canteen",
  "amount": 120.00,
  "category": "FOOD",
  "note": "Rice and curry",
  "date": "2026-05-28"
}
```

### Categories
`FOOD` `TRAVEL` `BILLS` `SHOPPING` `HEALTH` `EDUCATION` `ENTERTAINMENT` `OTHER`

---

## 📁 Project Structure
```
daily-expense-tracker/
├── backend/
│   ├── src/main/java/com/expense/tracker/
│   │   ├── controller/   ExpenseController.java
│   │   ├── service/      ExpenseService.java
│   │   ├── repository/   ExpenseRepository.java
│   │   ├── model/        Expense.java
│   │   └── exception/    GlobalExceptionHandler.java
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── data.sql       (sample data)
│   └── pom.xml
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── services/api.js
    ├── index.html
    ├── vite.config.js
    └── package.json
```
