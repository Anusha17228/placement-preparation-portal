import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/student/Dashboard";
import Companies from "./pages/student/Companies";
import CompanyDetail from "./pages/student/CompanyDetail";
import AptitudePractice from "./pages/student/AptitudePractice";
import CSPractice from "./pages/student/CSPractice";
import CodingPractice from "./pages/student/CodingPractice";
import HRPractice from "./pages/student/HRPractice";
import GDPractice from "./pages/student/GDPractice";
import MockTests from "./pages/student/MockTests";
import TakeTest from "./pages/student/TakeTest";
import TestResult from "./pages/student/TestResult";
import Progress from "./pages/student/Progress";
import Recommendations from "./pages/student/Recommendations";
import Profile from "./pages/student/Profile";
import ResumeAnalyzer from "./pages/student/ResumeAnalyzer";
import CompanyMockTests from "./pages/student/CompanyMockTests";
import TakeCompanyTest from "./pages/student/TakeCompanyTest";
import Leaderboard from "./pages/student/Leaderboard";
import Bookmarks from "./pages/student/Bookmarks";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageCompanies from "./pages/admin/ManageCompanies";
import ManageQuestions from "./pages/admin/ManageQuestions";
import ManageTests from "./pages/admin/ManageTests";
import ManageStudents from "./pages/admin/ManageStudents";

function HomeRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === "admin" ? "/admin/dashboard" : "/dashboard"} replace />;
}

function withLayout(element) {
  return <Layout>{element}</Layout>;
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Student routes */}
            <Route path="/dashboard" element={<ProtectedRoute role="student">{withLayout(<Dashboard />)}</ProtectedRoute>} />
            <Route path="/companies" element={<ProtectedRoute role="student">{withLayout(<Companies />)}</ProtectedRoute>} />
            <Route path="/companies/:id" element={<ProtectedRoute role="student">{withLayout(<CompanyDetail />)}</ProtectedRoute>} />
            <Route path="/practice/aptitude" element={<ProtectedRoute role="student">{withLayout(<AptitudePractice />)}</ProtectedRoute>} />
            <Route path="/practice/cs" element={<ProtectedRoute role="student">{withLayout(<CSPractice />)}</ProtectedRoute>} />
            <Route path="/practice/coding" element={<ProtectedRoute role="student">{withLayout(<CodingPractice />)}</ProtectedRoute>} />
            <Route path="/practice/hr" element={<ProtectedRoute role="student">{withLayout(<HRPractice />)}</ProtectedRoute>} />
            <Route path="/practice/gd" element={<ProtectedRoute role="student">{withLayout(<GDPractice />)}</ProtectedRoute>} />
            <Route path="/mock-test" element={<ProtectedRoute role="student">{withLayout(<MockTests />)}</ProtectedRoute>} />
            <Route path="/mock-test/:testId" element={<ProtectedRoute role="student">{withLayout(<TakeTest />)}</ProtectedRoute>} />
            <Route path="/company-test" element={<ProtectedRoute role="student">{withLayout(<CompanyMockTests />)}</ProtectedRoute>} />
            <Route path="/company-test/:patternId" element={<ProtectedRoute role="student">{withLayout(<TakeCompanyTest />)}</ProtectedRoute>} />
            <Route path="/results/:resultId" element={<ProtectedRoute role="student">{withLayout(<TestResult />)}</ProtectedRoute>} />
            <Route path="/progress" element={<ProtectedRoute role="student">{withLayout(<Progress />)}</ProtectedRoute>} />
            <Route path="/recommendations" element={<ProtectedRoute role="student">{withLayout(<Recommendations />)}</ProtectedRoute>} />
            <Route path="/resume-analyzer" element={<ProtectedRoute role="student">{withLayout(<ResumeAnalyzer />)}</ProtectedRoute>} />
            <Route path="/leaderboard" element={<ProtectedRoute role="student">{withLayout(<Leaderboard />)}</ProtectedRoute>} />
            <Route path="/bookmarks" element={<ProtectedRoute role="student">{withLayout(<Bookmarks />)}</ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute role="student">{withLayout(<Profile />)}</ProtectedRoute>} />

            {/* Admin routes */}
            <Route path="/admin/dashboard" element={<ProtectedRoute role="admin">{withLayout(<AdminDashboard />)}</ProtectedRoute>} />
            <Route path="/admin/companies" element={<ProtectedRoute role="admin">{withLayout(<ManageCompanies />)}</ProtectedRoute>} />
            <Route path="/admin/questions" element={<ProtectedRoute role="admin">{withLayout(<ManageQuestions />)}</ProtectedRoute>} />
            <Route path="/admin/tests" element={<ProtectedRoute role="admin">{withLayout(<ManageTests />)}</ProtectedRoute>} />
            <Route path="/admin/students" element={<ProtectedRoute role="admin">{withLayout(<ManageStudents />)}</ProtectedRoute>} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
