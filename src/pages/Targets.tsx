import { useEffect, useState } from 'react';
import { Target as TargetIcon, TrendingUp, Award, Calendar, Share2, CheckCircle, Eye } from 'lucide-react';
import { Target } from '../types';
import { API_BASE_URL, getAuthHeaders } from '../config/api';
import { TargetsSkeleton } from '../components/SkeletonLoader';
import DistributeTargetModal from '../components/DistributeTargetModal';
import AgentTargetsModal from '../components/AgentTargetsModal';

export default function Targets() {
  const [target, setTarget] = useState<Target | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDistributeModalOpen, setIsDistributeModalOpen] = useState(false);
  const [isAgentTargetsModalOpen, setIsAgentTargetsModalOpen] = useState(false);

  const fetchTargets = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/targets`, {
        headers: getAuthHeaders(),
      });

      const result = await response.json();

      if (result.success) {
        setTarget(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch targets:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTargets();
  }, []);

  if (loading) {
    return <TargetsSkeleton />;
  }

  if (!target) {
    return (
      <div className="text-center py-16">
        <TargetIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No target data available</h3>
      </div>
    );
  }

  const progressPercentage = Math.min(target.targetCompletionPercentage, 100);

  const handleTargetDistributed = () => {
    fetchTargets();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Targets</h1>
          <p className="text-gray-600 mt-2">Track your progress towards your goals</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setIsAgentTargetsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors shadow-sm"
          >
            <Eye className="w-5 h-5" />
            View Agent Targets
          </button>
          {target && target.remainingTarget > 0 && (
            <button
              onClick={() => setIsDistributeModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-lg font-medium hover:bg-sky-600 transition-colors shadow-sm"
            >
              <Share2 className="w-5 h-5" />
              Distribute Target
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-xl shadow-lg p-8 text-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <TargetIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Target Progress</h2>
              <p className="text-sky-100 text-sm">{target.level.levelName} Level</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sky-100">Overall Progress</span>
                <span className="text-2xl font-bold">{progressPercentage}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500 shadow-lg"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sky-100 text-sm mb-1">Achieved</p>
                <p className="text-2xl font-bold">₹{target.achievedTarget.toLocaleString()}</p>
                {target.totalFromAgents !== undefined && (
                  <p className="text-sky-200 text-xs mt-1">From Agents: ₹{target.totalFromAgents.toLocaleString()}</p>
                )}
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <p className="text-sky-100 text-sm mb-1">Remaining</p>
                <p className="text-2xl font-bold">₹{target.remainingTarget.toLocaleString()}</p>
                {target.isTargetCompleted && (
                  <div className="flex items-center gap-1 mt-1">
                    <CheckCircle className="w-4 h-4 text-green-300" />
                    <p className="text-green-200 text-xs">Target Completed</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-sky-50 rounded-full flex items-center justify-center">
              <Award className="w-6 h-6 text-sky-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Level Details</h2>
              <p className="text-gray-600 text-sm">Current tier information</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">Level Name</span>
              <span className="font-semibold text-sky-600 text-lg">{target.level.levelName}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">Level Number</span>
              <span className="font-semibold text-gray-900">{target.level.levelNumber}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">Target Amount</span>
              <span className="font-semibold text-gray-900">₹{target.level.target.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">Target Type</span>
              <span className="font-semibold text-gray-900 capitalize">
                {target.level.targetType.replace('_', ' ')}
              </span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-600 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Target Period
              </span>
              <span className="font-semibold text-gray-900 capitalize">{target.level.targetPeriod}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-sky-500" />
          <h2 className="text-xl font-bold text-gray-900">Performance Summary</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-sky-50 rounded-lg">
            <p className="text-gray-600 mb-2">Current Target</p>
            <p className="text-3xl font-bold text-gray-900">₹{target.currentTarget.toLocaleString()}</p>
            {target.agentCount !== undefined && (
              <p className="text-sm text-gray-500 mt-2">{target.agentCount} Agents</p>
            )}
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
            <p className="text-gray-600 mb-2">Achieved So Far</p>
            <p className="text-3xl font-bold text-green-600">₹{target.achievedTarget.toLocaleString()}</p>
            {target.totalFromAgents !== undefined && (
              <p className="text-sm text-gray-500 mt-2">₹{target.totalFromAgents.toLocaleString()} from agents</p>
            )}
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg">
            <p className="text-gray-600 mb-2">Still to Achieve</p>
            <p className="text-3xl font-bold text-orange-600">₹{target.remainingTarget.toLocaleString()}</p>
            {target.isTargetCompleted && (
              <div className="flex items-center justify-center gap-1 mt-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <p className="text-sm text-green-600 font-medium">Completed</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <AgentTargetsModal
        isOpen={isAgentTargetsModalOpen}
        onClose={() => setIsAgentTargetsModalOpen(false)}
      />

      <DistributeTargetModal
        isOpen={isDistributeModalOpen}
        onClose={() => setIsDistributeModalOpen(false)}
        onSuccess={handleTargetDistributed}
        remainingTarget={target.remainingTarget}
      />
    </div>
  );
}
