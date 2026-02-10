export interface PollingUnit {
  id: string;
  code: string;
  name: string;
  lga: string;
  state: string;
  region: string;
  electionType: string;
  registeredVoters: number;
  accreditedVoters: number;
  votesCast: number;
  validVotes: number;
  turnout: number;
  results: {
    party: string;
    votes: number;
    color: string;
  }[];
  status: 'Verified' | 'Published' | 'Anomaly';
  isVerified: boolean; // Keep for backward compatibility, derived from status
  transmittedAt: string;
  timestamp: string; // Keep for backward compatibility
  notes?: string;
}

export interface Anomaly {
  id: string;
  location: string;
  type: string;
  severity: 'High' | 'Medium' | 'Low';
  timestamp: string;
}

export interface RegionResult {
  region: string;
  leadingParty: string;
  totalVotes: number;
  reportingPercentage: number;
}

export interface DashboardMetrics {
  totalPollingUnits: number;
  resultsReported: number;
  verifiedResults: number;
  anomaliesDetected: number;
}

export interface DemoData {
  metrics: DashboardMetrics;
  anomalies: Anomaly[];
  recentResults: PollingUnit[];
  regionResults: RegionResult[];
  lastUpdated: string;
}