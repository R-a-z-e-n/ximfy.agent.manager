
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import OnboardingFlow from './pages/Onboarding/OnboardingFlow';
import Dashboard from './pages/Dashboard/Dashboard';
import DeliveriesPage from './pages/Deliveries/DeliveriesPage';
import EarningsPage from './pages/Earnings/EarningsPage';
import ProfilePage from './pages/Profile/ProfilePage';
import AuthPage from './pages/Auth/AuthPage';
import ManagerDashboard from './pages/Manager/ManagerDashboard';
import ManagerAuth from './pages/Manager/ManagerAuth';
import ManagerProfile from './pages/Manager/ManagerProfile';
import ManagerAnalytics from './pages/Manager/ManagerAnalytics';
import SplashScreen from './components/SplashScreen';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'agent' | 'manager' | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (role: 'agent' | 'manager') => {
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
  };

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <Router>
      <Routes>
        {/* Role-based Auth Gateways */}
        <Route 
          path="/login" 
          element={!isAuthenticated ? <AuthPage onAuth={() => handleLogin('agent')} /> : <Navigate to="/dashboard" replace />} 
        />
        <Route 
          path="/manager/auth" 
          element={!isAuthenticated ? <ManagerAuth onAuth={() => handleLogin('manager')} /> : <Navigate to="/manager/dashboard" replace />} 
        />
        
        {/* Agent Onboarding flow */}
        <Route path="/signup" element={<OnboardingFlow />} />
        
        {/* Manager Dedicated Workspace */}
        <Route 
          path="/manager/dashboard" 
          element={isAuthenticated && userRole === 'manager' ? <ManagerDashboard onLogout={handleLogout} /> : <Navigate to="/manager/auth" replace />} 
        />
        <Route 
          path="/manager/profile" 
          element={isAuthenticated && userRole === 'manager' ? <ManagerProfile onLogout={handleLogout} /> : <Navigate to="/manager/auth" replace />} 
        />
        <Route 
          path="/manager/analytics" 
          element={isAuthenticated && userRole === 'manager' ? <ManagerAnalytics /> : <Navigate to="/manager/auth" replace />} 
        />

        {/* Protected Agent Pages */}
        <Route 
          path="/dashboard" 
          element={isAuthenticated && userRole === 'agent' ? <Dashboard /> : <Navigate to="/login" replace />} 
        />
        <Route 
          path="/deliveries" 
          element={isAuthenticated && userRole === 'agent' ? <DeliveriesPage /> : <Navigate to="/login" replace />} 
        />
        <Route 
          path="/earnings" 
          element={isAuthenticated && userRole === 'agent' ? <EarningsPage /> : <Navigate to="/login" replace />} 
        />
        <Route 
          path="/profile" 
          element={isAuthenticated && userRole === 'agent' ? <ProfilePage /> : <Navigate to="/login" replace />} 
        />
        
        {/* Navigation Logic */}
        <Route path="/" element={<Navigate to={isAuthenticated ? (userRole === 'manager' ? "/manager/dashboard" : "/dashboard") : "/login"} replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
