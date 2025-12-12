import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Agents from './pages/Agents';
import Commissions from './pages/Commissions';
import Targets from './pages/Targets';
import WalletPage from './pages/Wallet';
import AgentCode from './pages/AgentCode';
import DashboardLayout from './components/DashboardLayout';
import { AppSkeleton } from './components/SkeletonLoader';

function AppContent() {
  const { superAgent, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (loading) {
    return <AppSkeleton />;
  }

  if (!superAgent) {
    return <Login />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'agents':
        return <Agents />;
      case 'commissions':
        return <Commissions />;
      case 'targets':
        return <Targets />;
      case 'wallet':
        return <WalletPage />;
      case 'agent-code':
        return <AgentCode />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <DashboardLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </DashboardLayout>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
