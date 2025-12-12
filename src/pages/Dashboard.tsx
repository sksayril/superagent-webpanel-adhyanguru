import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, DollarSign, Target, Wallet, TrendingUp, Award } from 'lucide-react';
import { API_BASE_URL, getAuthHeaders } from '../config/api';
import { DashboardSkeleton } from '../components/SkeletonLoader';

export default function Dashboard() {
  const { superAgent } = useAuth();
  const [stats, setStats] = useState({
    agentCount: 0,
    walletBalance: 0,
    totalEarned: 0,
    targetProgress: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [walletRes, targetRes] = await Promise.all([
        fetch(`${API_BASE_URL}/wallet`, { headers: getAuthHeaders() }),
        fetch(`${API_BASE_URL}/targets`, { headers: getAuthHeaders() }),
      ]);

      const walletData = await walletRes.json();
      const targetData = await targetRes.json();

      if (walletData.success && targetData.success) {
        setStats({
          agentCount: superAgent?.agentCount || 0,
          walletBalance: walletData.data.balance || 0,
          totalEarned: walletData.data.totalEarned || 0,
          targetProgress: targetData.data.targetCompletionPercentage || 0,
        });
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'My Agents',
      value: stats.agentCount,
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'Wallet Balance',
      value: `₹${stats.walletBalance.toLocaleString()}`,
      icon: Wallet,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
    },
    {
      title: 'Total Earned',
      value: `₹${stats.totalEarned.toLocaleString()}`,
      icon: DollarSign,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
    },
    {
      title: 'Target Progress',
      value: `${stats.targetProgress}%`,
      icon: Target,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
    },
  ];

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {superAgent?.name}!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${card.color}`}></div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${card.bgColor} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${card.textColor}`} />
                  </div>
                  <TrendingUp className="w-5 h-5 text-gray-400" />
                </div>
                <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
                <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Profile Overview</h2>
            <Award className="w-6 h-6 text-sky-500" />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">Agent Code</span>
              <span className="font-semibold text-gray-900">{superAgent?.agentCode}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">Level</span>
              <span className="font-semibold text-sky-600">{superAgent?.level?.levelName}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">Current Target</span>
              <span className="font-semibold text-gray-900">₹{superAgent?.currentTarget?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-600">Achieved</span>
              <span className="font-semibold text-green-600">₹{superAgent?.achievedTarget?.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-xl shadow-sm p-6 text-white">
          <h2 className="text-xl font-bold mb-4">Target Progress</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sky-100">Progress</span>
                <span className="font-bold">{stats.targetProgress}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(stats.targetProgress, 100)}%` }}
                ></div>
              </div>
            </div>
            <div className="pt-4">
              <p className="text-sky-100 text-sm mb-2">Remaining to achieve target</p>
              <p className="text-3xl font-bold">
                ₹{((superAgent?.currentTarget || 0) - (superAgent?.achievedTarget || 0)).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
