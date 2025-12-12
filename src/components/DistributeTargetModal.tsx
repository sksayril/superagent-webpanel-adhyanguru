import { useState, useEffect } from 'react';
import { X, Target, DollarSign, AlertCircle, CheckCircle, Users } from 'lucide-react';
import { API_BASE_URL, getAuthHeaders } from '../config/api';
import { Agent } from '../types';

interface DistributeTargetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  remainingTarget: number;
}

export default function DistributeTargetModal({
  isOpen,
  onClose,
  onSuccess,
  remainingTarget,
}: DistributeTargetModalProps) {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchingAgents, setFetchingAgents] = useState(true);
  const [distribution, setDistribution] = useState<Record<string, number>>({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchAgents();
    }
  }, [isOpen]);

  const fetchAgents = async () => {
    setFetchingAgents(true);
    try {
      const response = await fetch(`${API_BASE_URL}/agents?limit=100`, {
        headers: getAuthHeaders(),
      });
      const result = await response.json();
      if (result.success) {
        setAgents(result.data.items || []);
      }
    } catch (error) {
      console.error('Failed to fetch agents:', error);
    } finally {
      setFetchingAgents(false);
    }
  };

  const handleAmountChange = (agentId: string, amount: number) => {
    setDistribution((prev) => ({
      ...prev,
      [agentId]: amount,
    }));
  };

  const totalDistributed = Object.values(distribution).reduce((sum, amount) => sum + (amount || 0), 0);
  const remaining = remainingTarget - totalDistributed;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (totalDistributed > remainingTarget) {
      setError(`Total distribution (₹${totalDistributed.toLocaleString()}) exceeds remaining target (₹${remainingTarget.toLocaleString()})`);
      return;
    }

    if (totalDistributed <= 0) {
      setError('Please distribute at least some amount to agents');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/targets/distribute`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ distribution }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to distribute target');
      }

      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        handleClose();
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to distribute target');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setDistribution({});
    setError('');
    setSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Target className="w-6 h-6 text-sky-500" />
              Distribute Target to Agents
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Remaining Target: <span className="font-semibold text-sky-600">₹{remainingTarget.toLocaleString()}</span>
            </p>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-700">Target distributed successfully!</p>
            </div>
          )}

          {fetchingAgents ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-500"></div>
            </div>
          ) : agents.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No agents available to distribute target</p>
            </div>
          ) : (
            <>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {agents.map((agent) => (
                  <div
                    key={agent._id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-sky-600 rounded-full flex items-center justify-center text-white font-bold">
                          {agent.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{agent.name}</h3>
                          <p className="text-sm text-gray-500">{agent.agentCode}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <input
                          type="number"
                          min="0"
                          step="100"
                          value={distribution[agent._id] || ''}
                          onChange={(e) => handleAmountChange(agent._id, parseFloat(e.target.value) || 0)}
                          className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none text-right"
                          placeholder="0"
                        />
                      </div>
                    </div>
                    {agent.studentCount !== undefined && (
                      <div className="text-xs text-gray-500 flex items-center gap-4">
                        <span>{agent.studentCount} Students</span>
                        {agent.subscriptionCount !== undefined && (
                          <span>{agent.subscriptionCount} Subscriptions</span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700 font-medium">Total Distributed:</span>
                  <span className="text-lg font-bold text-gray-900">₹{totalDistributed.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Remaining:</span>
                  <span className={`text-lg font-bold ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{remaining.toLocaleString()}
                  </span>
                </div>
              </div>
            </>
          )}

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || success || fetchingAgents || agents.length === 0}
              className="flex-1 px-4 py-2 bg-sky-500 text-white rounded-lg font-medium hover:bg-sky-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Distributing...</span>
                </>
              ) : success ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>Distributed!</span>
                </>
              ) : (
                'Distribute Target'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

