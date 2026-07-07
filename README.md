# 📚 Student Performance & Article Analytics Dashboard

A full-stack MERN application that allows teachers to create learning articles and monitor student engagement through interactive analytics dashboards. Students can read articles, highlight important text, add notes, and track their reading progress.

---

## 🚀 Tech Stack

### Frontend
- React.js (Vite)
- React Router DOM
- Tailwind CSS
- Axios
- Recharts
- React Hook Form
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

---

# ✨ Features

## 👨‍🏫 Teacher Portal

- JWT Authentication (Login/Register)
- Create Articles
- Edit Articles
- Delete Articles
- View Articles
- Dashboard Analytics
- View Student Engagement
- Responsive Dashboard

### Article Supports

- Text
- Image URL
- Video URL
- 3D Object URL

### Teacher Dashboard

- Articles Created
- Total Students Read
- Total Views
- Category Distribution
- Articles vs Views Chart

---

## 👨‍🎓 Student Portal

- JWT Authentication
- Browse Articles
- Search Articles
- Filter by Category
- Read Articles
- Track Reading Time
- Highlight Text
- Save Notes
- View Highlights
- Delete Highlights

### Student Dashboard

- Total Articles Read
- Reading Time per Category
- Recent Highlights

---

# 📊 Analytics

Teacher Analytics

- Total Articles Created
- Total Students Read
- Total Article Views
- Category Distribution
- Articles vs Views

Student Analytics

- Reading Time per Category
- Reading History

---

# 🗄 Database Models

## User

```javascript
{
    name,
    email,
    password,
    role
}
```

## Article

```javascript
{
    title,
    category,
    contentBlocks,
    createdBy
}
```

## Analytics

```javascript
{
    articleId,
    studentId,
    views,
    duration
}
```

## Highlight

```javascript
{
    studentId,
    articleId,
    text,
    note,
    timestamp
}
```

---

# 📁 Project Structure

```
student-performance-dashboard/

├── backend/
│
│   ├── src/
│   │
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── config/
│   └── server.js
│
└── frontend/

    ├── src/

    ├── api/
    ├── components/
    ├── layouts/
    ├── pages/
    ├── routes/
    └── App.jsx
```

---

# 🔑 Authentication

JWT Authentication is implemented.

Two Roles are available.

- Teacher
- Student

Private routes are protected using JWT middleware.

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/student-performance-dashboard.git
```

---

## Backend Setup

```bash
cd backend
```

Install packages

```bash
npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_secret_key
```

Run backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
```

Install packages

```bash
npm install
```

Run frontend

```bash
npm run dev
```

---

# 🌐 API Endpoints

## Authentication

```
POST /api/auth/register

POST /api/auth/login
```

---

## Articles

```
GET /api/articles

GET /api/articles/:id

POST /api/articles

PUT /api/articles/:id

DELETE /api/articles/:id
```

---

## Tracking

```
POST /api/tracking
```

---

## Highlights

```
GET /api/student/highlights

POST /api/student/highlights

DELETE /api/student/highlights/:id
```

---

## Analytics

```
GET /api/analytics/teacher

GET /api/analytics/student
```

---

# 📈 Charts

Implemented using Recharts.

- Bar Chart
- Pie Chart


---

# Future Improvements

- File Upload using AWS S3
- Docker Deployment
- Email Verification
- Password Reset
- Rich Text Editor
- Dark Mode

---

# 👨‍💻 Author

**Naresh Prasanna**

Full Stack Developer

Tech Stack:

- React.js
- Next.js
- Node.js
- Express.js
- MongoDB
- PostgreSQL
- Prisma
- Tailwind CSS

---

# 📄 License

This project is created as part of a technical assessment and is intended for educational and evaluation purposes.