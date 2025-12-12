import { useEffect, useState } from 'react';
import { Wallet as WalletIcon, DollarSign, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { Wallet } from '../types';
import { API_BASE_URL, getAuthHeaders } from '../config/api';
import { WalletSkeleton } from '../components/SkeletonLoader';

export default function WalletPage() {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWallet();
  }, []);

  const fetchWallet = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/wallet`, {
        headers: getAuthHeaders(),
      });

      const result = await response.json();

      if (result.success) {
        setWallet(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch wallet:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <WalletSkeleton />;
  }

  if (!wallet) {
    return (
      <div className="text-center py-16">
        <WalletIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No wallet data available</h3>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Wallet</h1>
        <p className="text-gray-600 mt-2">Manage your earnings and balance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-sky-500 via-sky-600 to-sky-700 rounded-xl shadow-lg p-8 text-white">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <WalletIcon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sky-100 text-sm">Total Balance</p>
                  <h2 className="text-4xl font-bold">₹{wallet.balance.toLocaleString()}</h2>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sky-100 text-sm">{wallet.currency}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <p className="text-sky-100 text-sm">Available</p>
                </div>
                <p className="text-2xl font-bold">₹{wallet.availableBalance.toLocaleString()}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5" />
                  <p className="text-sky-100 text-sm">Pending</p>
                </div>
                <p className="text-2xl font-bold">₹{wallet.pendingWithdrawal.toLocaleString()}</p>
              </div>
            </div>

            {wallet.lastTransactionAt && (
              <div className="mt-6 pt-6 border-t border-white/20">
                <p className="text-sky-100 text-sm">Last Transaction</p>
                <p className="text-white font-medium">
                  {new Date(wallet.lastTransactionAt).toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total Earned</p>
                <p className="text-2xl font-bold text-gray-900">₹{wallet.totalEarned.toLocaleString()}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500">Lifetime earnings from all commissions</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-sky-50 rounded-full flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-sky-500" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Currency</p>
                <p className="text-xl font-bold text-gray-900">{wallet.currency}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Wallet Summary</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-sky-50 rounded-lg">
            <WalletIcon className="w-8 h-8 text-sky-500 mx-auto mb-2" />
            <p className="text-gray-600 text-sm mb-1">Current Balance</p>
            <p className="text-xl font-bold text-gray-900">₹{wallet.balance.toLocaleString()}</p>
          </div>

          <div className="text-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
            <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="text-gray-600 text-sm mb-1">Available Balance</p>
            <p className="text-xl font-bold text-green-600">₹{wallet.availableBalance.toLocaleString()}</p>
          </div>

          <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg">
            <Clock className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <p className="text-gray-600 text-sm mb-1">Pending Withdrawal</p>
            <p className="text-xl font-bold text-yellow-600">₹{wallet.pendingWithdrawal.toLocaleString()}</p>
          </div>

          <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
            <TrendingUp className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <p className="text-gray-600 text-sm mb-1">Total Earned</p>
            <p className="text-xl font-bold text-purple-600">₹{wallet.totalEarned.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
