export interface SuperAgent {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  agentCode: string;
  level: {
    _id: string;
    levelNumber: number;
    levelName: string;
  };
  currentTarget: number;
  achievedTarget: number;
  isActive: boolean;
  lastLogin?: string;
  area: {
    areaname: string;
    city: string;
    pincode: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  image?: string;
  walletBalance?: number;
  totalEarned?: number;
  agentCount?: number;
}

export interface Agent {
  _id: string;
  name: string;
  email: string;
  phone: string;
  agentCode: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
  studentCount?: number;
  subscriptionCount?: number;
  password?: string;
  lastLogin?: string | null;
  area: {
    areaname: string;
    city: string;
    pincode: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  image?: string;
  superAgentId?: {
    _id: string;
    name: string;
    email: string;
    agentCode: string;
  };
  superAgentName?: string;
  superAgentDetails?: {
    _id: string;
    name: string;
    email: string;
    agentCode: string;
  };
  parentAgent?: string | null;
  parentAgentName?: string | null;
  assignedTarget?: number;
  achievedTarget?: number;
  targetCompletionPercentage?: number;
  commission?: {
    totalEarned: number;
    avgPerSubscription: number;
    commissionPercentages: number[];
  };
}

export interface Commission {
  id: string;
  amount: number;
  status: string;
  createdAt: string;
  student: {
    _id: string;
    name: string;
    email: string;
    studentId: string;
  };
  transactionId: string;
}

export interface Wallet {
  balance: number;
  totalEarned: number;
  pendingWithdrawal: number;
  availableBalance: number;
  currency: string;
  lastTransactionAt?: string;
}

export interface Target {
  currentTarget: number;
  achievedTarget: number;
  totalFromAgents?: number;
  remainingTarget: number;
  targetCompletionPercentage: number;
  isTargetCompleted?: boolean;
  agentCount?: number;
  level: {
    _id: string;
    levelNumber: number;
    levelName: string;
    target: number;
    targetType: string;
    targetPeriod: string;
  };
}

export interface AgentTarget {
  agentId: string;
  agentName: string;
  agentCode: string;
  email: string;
  assignedTarget: number;
  achievedTarget: number;
  remainingTarget: number;
  completionPercentage: number;
  isTargetCompleted: boolean;
  targetType: string;
  performance: {
    studentCount: number;
    subscriptionCount: number;
    revenue: number;
  };
}

export interface AgentTargetsSummary {
  totalAgents: number;
  totalAssignedTarget: number;
  totalAchievedTarget: number;
  totalRemainingTarget: number;
  overallCompletionPercentage: number;
  completedAgents: number;
  pendingAgents: number;
  superAgentTarget: number;
  targetType: string;
}

export interface AgentTargetsResponse {
  items: AgentTarget[];
  summary: AgentTargetsSummary;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
