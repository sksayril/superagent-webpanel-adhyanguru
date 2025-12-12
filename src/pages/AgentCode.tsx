import { useEffect, useState } from 'react';
import { QrCode, Copy, Share2, CheckCircle, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { API_BASE_URL, getAuthHeaders } from '../config/api';
import { AgentCodeSkeleton } from '../components/SkeletonLoader';

interface AgentCodeData {
  agentCode: string;
  name: string;
  shareUrl: string;
}

export default function AgentCode() {
  const { superAgent } = useAuth();
  const [codeData, setCodeData] = useState<AgentCodeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchAgentCode();
  }, []);

  const fetchAgentCode = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/my-code`, {
        headers: getAuthHeaders(),
      });

      const result = await response.json();

      if (result.success) {
        setCodeData(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch agent code:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareCode = async () => {
    if (navigator.share && codeData) {
      try {
        await navigator.share({
          title: 'Join as an Agent',
          text: `Use my agent code: ${codeData.agentCode}`,
          url: codeData.shareUrl,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    }
  };

  if (loading) {
    return <AgentCodeSkeleton />;
  }

  if (!codeData) {
    return (
      <div className="text-center py-16">
        <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No agent code available</h3>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Agent Code</h1>
        <p className="text-gray-600 mt-2">Share your unique agent code to recruit new agents</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-sky-500 to-sky-600 rounded-xl shadow-lg p-8 text-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Your Agent Code</h2>
              <p className="text-sky-100 text-sm">{codeData.name}</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-6">
            <p className="text-sky-100 text-sm mb-2">Agent Code</p>
            <p className="text-4xl font-bold tracking-wider text-center py-4">
              {codeData.agentCode}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => copyToClipboard(codeData.agentCode)}
              className="flex-1 bg-white text-sky-600 px-4 py-3 rounded-lg font-medium hover:bg-sky-50 transition-colors flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>

            {navigator.share && (
              <button
                onClick={shareCode}
                className="bg-white/20 text-white px-4 py-3 rounded-lg font-medium hover:bg-white/30 transition-colors flex items-center justify-center gap-2"
              >
                <Share2 className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-sky-50 rounded-full flex items-center justify-center">
              <ExternalLink className="w-6 h-6 text-sky-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Share URL</h2>
              <p className="text-gray-600 text-sm">Direct signup link</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-4 break-all">
            <p className="text-sm text-gray-700">{codeData.shareUrl}</p>
          </div>

          <button
            onClick={() => copyToClipboard(codeData.shareUrl)}
            className="w-full bg-sky-500 text-white px-4 py-3 rounded-lg font-medium hover:bg-sky-600 transition-colors flex items-center justify-center gap-2"
          >
            <Copy className="w-5 h-5" />
            <span>Copy URL</span>
          </button>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-3">How to use</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sky-600 text-xs font-bold">1</span>
                </span>
                <span>Share your agent code with potential agents</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sky-600 text-xs font-bold">2</span>
                </span>
                <span>They will use it during registration</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 bg-sky-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sky-600 text-xs font-bold">3</span>
                </span>
                <span>You earn commissions from their students</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl shadow-sm p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-sky-500 rounded-full flex items-center justify-center flex-shrink-0">
            <QrCode className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">Grow Your Network</h3>
            <p className="text-gray-600 text-sm mb-4">
              Share your unique agent code to invite new agents to join your network. Every agent you recruit contributes to your commission earnings.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-gray-700">Easy to share</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-gray-700">Track your agents</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-gray-700">Earn commissions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
