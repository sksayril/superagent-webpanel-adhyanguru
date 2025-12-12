import { useEffect, useState } from 'react';
import { Users, Search, MapPin, Phone, Mail, CheckCircle, XCircle, Plus, UserCheck, BookOpen, Lock, Eye, EyeOff, Copy, Target, TrendingUp, DollarSign, Calendar, Clock, UserCog } from 'lucide-react';
import { Agent } from '../types';
import { API_BASE_URL, getAuthHeaders } from '../config/api';
import { AgentsSkeleton } from '../components/SkeletonLoader';
import CreateAgentModal from '../components/CreateAgentModal';

export default function Agents() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterActive, setFilterActive] = useState<string>('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [includePassword, setIncludePassword] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [copiedPassword, setCopiedPassword] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetchAgents();
  }, [page, filterActive, includePassword]);

  const fetchAgents = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '10',
        includePassword: includePassword.toString(),
      });

      if (filterActive !== 'all') {
        params.append('isActive', filterActive);
      }

      const response = await fetch(`${API_BASE_URL}/agents?${params}`, {
        headers: getAuthHeaders(),
      });

      const result = await response.json();

      if (result.success) {
        setAgents(result.data.items || []);
        setTotalPages(result.data.pagination?.pages || 1);
      }
    } catch (error) {
      console.error('Failed to fetch agents:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAgents = agents.filter(agent =>
    agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.agentCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAgentCreated = () => {
    fetchAgents();
  };

  const togglePasswordVisibility = (agentId: string) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [agentId]: !prev[agentId],
    }));
  };

  const copyPassword = (password: string, agentId: string) => {
    navigator.clipboard.writeText(password);
    setCopiedPassword(agentId);
    setTimeout(() => setCopiedPassword(null), 2000);
  };

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return 'Never';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'Invalid date';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Agents</h1>
          <p className="text-gray-600 mt-2">Manage and track your agents</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg font-medium hover:bg-sky-600 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Create Agent
        </button>
      </div>

      {loading ? (
        <AgentsSkeleton />
      ) : (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name, email, or agent code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setFilterActive('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterActive === 'all'
                    ? 'bg-sky-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterActive('true')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterActive === 'true'
                    ? 'bg-sky-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setFilterActive('false')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filterActive === 'false'
                    ? 'bg-sky-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Inactive
              </button>
              <label className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors">
                <input
                  type="checkbox"
                  checked={includePassword}
                  onChange={(e) => setIncludePassword(e.target.checked)}
                  className="w-4 h-4 text-sky-500 border-gray-300 rounded focus:ring-sky-500"
                />
                <Lock className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Show Passwords</span>
              </label>
            </div>
          </div>

          {filteredAgents.length === 0 ? (
          <div className="text-center py-16">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No agents found</h3>
            <p className="text-gray-600">Your agents will appear here once they sign up.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAgents.map((agent) => (
              <div
                key={agent._id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start gap-4">
                  {/* Profile Image */}
                  <div className="flex-shrink-0">
                    {agent.image && !imageErrors[agent._id] ? (
                      <img
                        src={agent.image}
                        alt={agent.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                        onError={() => {
                          setImageErrors((prev) => ({ ...prev, [agent._id]: true }));
                        }}
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gradient-to-br from-sky-400 to-sky-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        {agent.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* Header Section */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg mb-1">{agent.name}</h3>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {agent.agentCode}
                          </span>
                          {agent.isActive ? (
                            <span className="inline-flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                              <CheckCircle className="w-3 h-3" />
                              Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded">
                              <XCircle className="w-3 h-3" />
                              Inactive
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Main Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                      {/* Contact Information */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Contact</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          <span className="truncate">{agent.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          <span>{agent.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          <span>{agent.area.city}, {agent.area.pincode}</span>
                        </div>
                      </div>

                      {/* Super Agent Information */}
                      {agent.superAgentDetails && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Super Agent</h4>
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <UserCog className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <div>
                              <div className="font-medium">{agent.superAgentDetails.name}</div>
                              <div className="text-xs text-gray-500">{agent.superAgentDetails.agentCode}</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Statistics */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Statistics</h4>
                        {agent.studentCount !== undefined && (
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <UserCheck className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <span>{agent.studentCount} Students</span>
                          </div>
                        )}
                        {agent.subscriptionCount !== undefined && (
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <BookOpen className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <span>{agent.subscriptionCount} Subscriptions</span>
                          </div>
                        )}
                      </div>

                      {/* Target Information */}
                      {(agent.assignedTarget !== undefined || agent.achievedTarget !== undefined) && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Targets</h4>
                          {agent.assignedTarget !== undefined && (
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                              <Target className="w-4 h-4 text-gray-400 flex-shrink-0" />
                              <span>Assigned: {agent.assignedTarget}</span>
                            </div>
                          )}
                          {agent.achievedTarget !== undefined && (
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                              <TrendingUp className="w-4 h-4 text-gray-400 flex-shrink-0" />
                              <span>Achieved: {agent.achievedTarget}</span>
                            </div>
                          )}
                          {agent.targetCompletionPercentage !== undefined && (
                            <div className="mt-2">
                              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                                <span>Completion</span>
                                <span className="font-medium">{agent.targetCompletionPercentage.toFixed(1)}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full transition-all ${
                                    agent.targetCompletionPercentage >= 100
                                      ? 'bg-green-500'
                                      : agent.targetCompletionPercentage >= 50
                                      ? 'bg-yellow-500'
                                      : 'bg-red-500'
                                  }`}
                                  style={{ width: `${Math.min(100, agent.targetCompletionPercentage)}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Commission Information */}
                      {agent.commission && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Commission</h4>
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <DollarSign className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <span>Total: {formatCurrency(agent.commission.totalEarned)}</span>
                          </div>
                          {agent.commission.avgPerSubscription > 0 && (
                            <div className="text-xs text-gray-600">
                              Avg/Subscription: {formatCurrency(agent.commission.avgPerSubscription)}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Timestamps */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Activity</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          <span className="text-xs">Created: {formatDate(agent.createdAt)}</span>
                        </div>
                        {agent.updatedAt && (
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <span className="text-xs">Updated: {formatDate(agent.updatedAt)}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          <span className="text-xs">Last Login: {formatDate(agent.lastLogin)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Password Section */}
                    {includePassword && agent.password && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Lock className="w-4 h-4 text-gray-400" />
                          <span className="font-medium">Password:</span>
                          <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                            <span className="font-mono text-sm">
                              {visiblePasswords[agent._id] ? agent.password : '••••••••'}
                            </span>
                            <button
                              type="button"
                              onClick={() => togglePasswordVisibility(agent._id)}
                              className="text-gray-500 hover:text-gray-700 transition-colors"
                              title={visiblePasswords[agent._id] ? 'Hide password' : 'Show password'}
                            >
                              {visiblePasswords[agent._id] ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => copyPassword(agent.password!, agent._id)}
                              className="text-gray-500 hover:text-sky-600 transition-colors"
                              title="Copy password"
                            >
                              {copiedPassword === agent._id ? (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>
              <span className="text-gray-600">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      <CreateAgentModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleAgentCreated}
      />
    </div>
  );
}
