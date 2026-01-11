import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './layouts/DashboardLayout';
import ClientDashboard from './pages/ClientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import DriverDashboard from './pages/DriverDashboard';
import TransportsPage from './pages/TransportsPage';
import FleetPage from './pages/FleetPage';
import TrackingPage from './pages/TrackingPage';
import AnalyticsPage from './pages/AnalyticsPage';
import DriversPage from './pages/DriversPage';
import InvoicesPage from './pages/InvoicesPage';
import SettingsPage from './pages/SettingsPage';
import LandingPage from './pages/LandingPage';

// Simple wrapper to handle role-based redirection
const DashboardRedirect = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>; // Or a proper loading spinner
  if (!user) return <Navigate to="/login" replace />;

  return user.role === 'admin' ? <AdminDashboard /> :
    user.role === 'chauffeur' ? <DriverDashboard /> :
      <ClientDashboard />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background text-text-main font-sans">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardRedirect />} />
              {/* Admin Routes */}
              <Route path="transports" element={<TransportsPage />} />
              <Route path="fleet" element={<FleetPage />} />
              <Route path="tracking" element={<TrackingPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="drivers" element={<DriversPage />} />
              <Route path="invoices" element={<InvoicesPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
