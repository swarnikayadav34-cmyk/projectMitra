import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';

import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import ExploreProjectsPage from './pages/ExploreProjectsPage';
import FindTeammatesPage from './pages/FindTeammatesPage';
import CreateProjectPage from './pages/CreateProjectPage';
import MyTeamsPage from './pages/MyTeamsPage';
import ApplicationsPage from './pages/ApplicationsPage';
import AiIdeaGeneratorPage from './pages/AiIdeaGeneratorPage';
import NotFoundPage from './pages/NotFoundPage';

import ProtectedRoute from './components/common/ProtectedRoute';

export function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/projects" element={<ExploreProjectsPage />} />
      <Route path="/teammates" element={<FindTeammatesPage />} />
      <Route path="/ai-generator" element={<AiIdeaGeneratorPage />} />

      {/* Authenticated Protected Pages */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/create-project"
        element={
          <ProtectedRoute>
            <CreateProjectPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-teams"
        element={
          <ProtectedRoute>
            <MyTeamsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/applications"
        element={
          <ProtectedRoute>
            <ApplicationsPage />
          </ProtectedRoute>
        }
      />

      {/* Fallback 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
