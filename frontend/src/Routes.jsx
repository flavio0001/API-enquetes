import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
// Páginas
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EnquetesListPage from './pages/EnquetesListPage';
import EnqueteDetailPage from './pages/EnqueteDetailPage';
import CreateEnquetePage from './pages/CreateEnquetePage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import Layout from './components/layout/Layout';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import UserManagementPage from './pages/admin/UserManagementPage';
import AdminEnquetesPage from './pages/admin/AdminEnquetesPage';  // Adicione esta importação

// Componente para rotas protegidas
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) {
    return <div>Carregando...</div>;
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  return children;
};

// Componente para rotas administrativas protegidas
const AdminRoute = ({ children }) => {
  const { user, isAuthenticated, loading } = useAuth();
  if (loading) {
    return <div>Carregando...</div>;
  }
  if (!isAuthenticated || !user.isAdmin) {
    return <Navigate to="/login" />;
  }
  return children;
};

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout><HomePage /></Layout>} />
      <Route path="/login" element={<Layout><LoginPage /></Layout>} />
      <Route path="/register" element={<Layout><RegisterPage /></Layout>} />
      <Route path="/enquetes" element={<Layout><EnquetesListPage /></Layout>} />
      <Route path="/enquetes/:id" element={<Layout><EnqueteDetailPage /></Layout>} />
      
      <Route 
        path="/enquetes/criar" 
        element={
          <ProtectedRoute>
            <Layout><CreateEnquetePage /></Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <Layout><ProfilePage /></Layout>
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/admin" 
        element={
          <AdminRoute>
            <AdminDashboardPage />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/users" 
        element={
          <AdminRoute>
            <UserManagementPage />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/enquetes" 
        element={
          <AdminRoute>
            <AdminEnquetesPage />
          </AdminRoute>
        } 
      />
      
      <Route path="/termos" element={<Layout><TermsPage /></Layout>} />
      <Route path="/privacidade" element={<Layout><PrivacyPage /></Layout>} />
      <Route path="/contato" element={<Layout><ContactPage /></Layout>} />
      <Route path="*" element={<Layout><NotFoundPage /></Layout>} />
    </Routes>
  );
}