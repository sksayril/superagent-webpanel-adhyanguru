import { useState, useEffect } from 'react';
import { X, Users, Mail, DollarSign, UserCheck, BookOpen, Target as TargetIcon, CheckCircle } from 'lucide-react';
import { API_BASE_URL, getAuthHeaders } from '../config/api';
import { AgentTargetsResponse } from '../types';

interface AgentTargetsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AgentTargetsModal({ isOpen, onClose }: AgentTargetsModalProps) {
  const [agentTargets, setAgentTargets] = useState<AgentTargetsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const fetchAgentTargets = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '10',
      });

      const response = await fetch(`${API_BASE_URL}/agents/targets?${params}`, {
        headers: getAuthHeaders(),
      });

      const result = await response.json();

      if (result.success) {
        setAgentTargets(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch agent targets:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchAgentTargets();
    }
  }, [isOpen, page]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-50 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-sky-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Agent Targets & Performance</h2>
              <p className="text-sm text-gray-600">Track individual agent target completion</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {agentTargets?.summary && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gradient-to-br from-sky-50 to-blue-50 rounded-lg border border-sky-100">
              <div>
                <p className="text-xs text-gray-600 mb-1">Total Agents</p>
                <p className="text-lg font-bold text-gray-900">{agentTargets.summary.totalAgents}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Assigned Target</p>
                <p className="text-lg font-bold text-sky-600">
                  {agentTargets.summary.targetType === 'revenue_amount' 
                    ? `₹${agentTargets.summary.totalAssignedTarget.toLocaleString()}`
                    : agentTargets.summary.totalAssignedTarget.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Achieved</p>
                <p className="text-lg font-bold text-green-600">
                  {agentTargets.summary.targetType === 'revenue_amount'
                    ? `₹${agentTargets.summary.totalAchievedTarget.toLocaleString()}`
                    : agentTargets.summary.totalAchievedTarget.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Completion</p>
                <p className="text-lg font-bold text-purple-600">
                  {agentTargets.summary.overallCompletionPercentage.toFixed(1)}%
                </p>
              </div>
            </div>
          )}

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-500"></div>
            </div>
          ) : !agentTargets || agentTargets.items.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No agent targets found</h3>
              <p className="text-gray-600">Distribute targets to agents to see their progress here.</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Agent</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Assigned</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Achieved</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Remaining</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Progress</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Performance</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {agentTargets.items.map((agentTarget) => (
                      <tr key={agentTarget.agentId} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-semibold text-gray-900">{agentTarget.agentName}</p>
                            <p className="text-sm text-gray-500">{agentTarget.agentCode}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <Mail className="w-3 h-3 text-gray-400" />
                              <p className="text-xs text-gray-500">{agentTarget.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-medium text-gray-900">
                            {agentTarget.targetType === 'revenue_amount'
                              ? `₹${agentTarget.assignedTarget.toLocaleString()}`
                              : agentTarget.assignedTarget.toLocaleString()}
                          </p>
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-medium text-green-600">
                            {agentTarget.targetType === 'revenue_amount'
                              ? `₹${agentTarget.achievedTarget.toLocaleString()}`
                              : agentTarget.achievedTarget.toLocaleString()}
                          </p>
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-medium text-orange-600">
                            {agentTarget.targetType === 'revenue_amount'
                              ? `₹${agentTarget.remainingTarget.toLocaleString()}`
                              : agentTarget.remainingTarget.toLocaleString()}
                          </p>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden min-w-[60px]">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  agentTarget.completionPercentage >= 100
                                    ? 'bg-green-500'
                                    : agentTarget.completionPercentage >= 50
                                    ? 'bg-sky-500'
                                    : 'bg-orange-500'
                                }`}
                                style={{ width: `${Math.min(agentTarget.completionPercentage, 100)}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-700 min-w-[45px]">
                              {agentTarget.completionPercentage.toFixed(1)}%
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex flex-col gap-1 text-xs">
                            <div className="flex items-center gap-1">
                              <UserCheck className="w-3 h-3 text-gray-400" />
                              <span className="text-gray-600">{agentTarget.performance.studentCount} Students</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <BookOpen className="w-3 h-3 text-gray-400" />
                              <span className="text-gray-600">{agentTarget.performance.subscriptionCount} Subs</span>
                            </div>
                            {agentTarget.performance.revenue > 0 && (
                              <div className="flex items-center gap-1">
                                <DollarSign className="w-3 h-3 text-gray-400" />
                                <span className="text-gray-600">₹{agentTarget.performance.revenue.toLocaleString()}</span>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          {agentTarget.isTargetCompleted ? (
                            <div className="flex items-center gap-1 text-green-600">
                              <CheckCircle className="w-4 h-4" />
                              <span className="text-sm font-medium">Completed</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 text-orange-600">
                              <TargetIcon className="w-4 h-4" />
                              <span className="text-sm font-medium">Pending</span>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {agentTargets.pagination.pages > 1 && (
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, agentTargets.pagination.total)} of {agentTargets.pagination.total} agents
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-sm font-medium"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-gray-600">
                      Page {page} of {agentTargets.pagination.pages}
                    </span>
                    <button
                      onClick={() => setPage(p => Math.min(agentTargets.pagination.pages, p + 1))}
                      disabled={page === agentTargets.pagination.pages}
                      className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-sm font-medium"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

