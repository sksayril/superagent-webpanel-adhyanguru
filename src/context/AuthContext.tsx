import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { SuperAgent } from '../types';
import { API_BASE_URL, getAuthHeaders } from '../config/api';

interface AuthContextType {
  superAgent: SuperAgent | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [superAgent, setSuperAgent] = useState<SuperAgent | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('superAgentToken');
    const storedAgent = localStorage.getItem('superAgent');

    if (storedToken && storedAgent) {
      setToken(storedToken);
      setSuperAgent(JSON.parse(storedAgent));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Login failed');
    }

    const { token: newToken, data } = result;

    setToken(newToken);
    setSuperAgent(data);
    localStorage.setItem('superAgentToken', newToken);
    localStorage.setItem('superAgent', JSON.stringify(data));
  };

  const logout = async () => {
    try {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setToken(null);
      setSuperAgent(null);
      localStorage.removeItem('superAgentToken');
      localStorage.removeItem('superAgent');
    }
  };

  const refreshProfile = async () => {
    if (!token) return;

    try {
      const response = await fetch(`${API_BASE_URL}/profile`, {
        headers: getAuthHeaders(),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSuperAgent(result.data);
        localStorage.setItem('superAgent', JSON.stringify(result.data));
      }
    } catch (error) {
      console.error('Failed to refresh profile:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ superAgent, token, login, logout, loading, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
