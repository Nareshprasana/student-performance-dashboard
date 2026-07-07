import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import TeacherDashboard from "../pages/teacher/Dashboard";
import StudentDashboard from "../pages/student/Dashboard";
import ProtectedRoute from "../components/layout/ProtectedRoute";
import Articles from "../pages/teacher/Articles";
import CreateArticle from "../pages/teacher/CreateArticle";
import EditArticle from "../pages/teacher/EditArticle";
import StudentArticles from "../pages/student/Articles";
import ReadArticle from "../pages/student/ReadArticle";
import Highlights from "../pages/student/Highlights";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/teacher/dashboard"
        element={
          <ProtectedRoute>
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/articles"
        element={
          <ProtectedRoute>
            <Articles />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/articles/new"
        element={
          <ProtectedRoute>
            <CreateArticle />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/articles/edit/:id"
        element={
          <ProtectedRoute>
            <EditArticle />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/articles"
        element={
          <ProtectedRoute>
            <StudentArticles />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/articles/:id"
        element={
          <ProtectedRoute>
            <ReadArticle />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/highlights"
        element={
          <ProtectedRoute>
            <Highlights />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
