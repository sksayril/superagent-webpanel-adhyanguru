import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  DollarSign,
  Target,
  Wallet,
  QrCode,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { logout, superAgent } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'agents', label: 'My Agents', icon: Users },
    { id: 'commissions', label: 'Commissions', icon: DollarSign },
    { id: 'targets', label: 'Targets', icon: Target },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'agent-code', label: 'Agent Code', icon: QrCode },
  ];

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to logout?')) {
      await logout();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-sky-500 text-white rounded-lg shadow-lg hover:bg-sky-600 transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <div
        className={`fixed inset-y-0 left-0 z-40 w-72 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          <div className="bg-gradient-to-r from-sky-500 to-sky-600 px-6 py-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                <LayoutDashboard className="w-7 h-7 text-sky-500" />
              </div>
              <div>
                <h2 className="text-white font-bold text-lg">Super Agent</h2>
                <p className="text-sky-100 text-xs">Portal</p>
              </div>
            </div>

            {superAgent && (
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 mt-4">
                <p className="text-white font-medium text-sm truncate">{superAgent.name}</p>
                <p className="text-sky-100 text-xs mt-0.5 truncate">{superAgent.email}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded">
                    {superAgent.agentCode}
                  </span>
                  <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded">
                    {superAgent.level?.levelName || 'N/A'}
                  </span>
                </div>
              </div>
            )}
          </div>

          <nav className="flex-1 px-4 py-6 overflow-y-auto">
            <div className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                      isActive
                        ? 'bg-sky-50 text-sky-600 shadow-sm'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-sky-600'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-sky-500' : ''}`} />
                    <span className="font-medium flex-1 text-left">{item.label}</span>
                    {isActive && <ChevronRight className="w-4 h-4 text-sky-500" />}
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 group"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-30 transition-opacity duration-300"
        />
      )}
    </>
  );
}
