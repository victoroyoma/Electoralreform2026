import { useState, useCallback } from 'react';
import { DemoData, PollingUnit, Anomaly, RegionResult } from '../types';

const INITIAL_DATA: DemoData = {
  metrics: {
    totalPollingUnits: 0,
    resultsReported: 0,
    verifiedResults: 0,
    anomaliesDetected: 0
  },
  anomalies: [],
  recentResults: [],
  regionResults: [],
  lastUpdated: new Date().toISOString()
};

// Helper to create a polling unit with calculated fields
const createPU = (
id: string,
name: string,
code: string,
region: string,
lga: string,
electionType: string,
votesCast: number,
validVotes: number,
turnout: number,
transmittedAt: string,
status: 'Verified' | 'Published' | 'Anomaly',
state: string = 'Lagos' // Default, override as needed based on code/region
): PollingUnit => {
  // Infer state from code if possible, otherwise use default
  let inferredState = state;
  if (code.includes('RIV')) inferredState = 'Rivers';
  if (code.includes('OYO')) inferredState = 'Oyo';
  if (code.includes('KAD')) inferredState = 'Kaduna';
  if (code.includes('LAG')) inferredState = 'Lagos';
  if (code.includes('KAN')) inferredState = 'Kano';
  if (code.includes('FCT')) inferredState = 'FCT';

  const registeredVoters = Math.round(votesCast / turnout * 100);

  // Generate plausible party results summing to validVotes
  const apcVotes = Math.round(validVotes * 0.45);
  const pdpVotes = Math.round(validVotes * 0.3);
  const lpVotes = Math.round(validVotes * 0.2);
  const nnppVotes = validVotes - apcVotes - pdpVotes - lpVotes;

  return {
    id,
    name,
    code,
    region,
    lga,
    state: inferredState,
    electionType,
    votesCast,
    validVotes,
    turnout,
    registeredVoters,
    accreditedVoters: votesCast, // Simplified assumption
    transmittedAt,
    timestamp: transmittedAt, // Backward compat
    status,
    isVerified: status === 'Verified',
    results: [
    { party: 'APC', votes: apcVotes, color: '#33CCFF' },
    { party: 'PDP', votes: pdpVotes, color: '#FF3333' },
    { party: 'LP', votes: lpVotes, color: '#009900' },
    { party: 'NNPP', votes: nnppVotes, color: '#FF9900' }]

  };
};

const MOCK_POLLING_UNITS: PollingUnit[] = [
createPU(
  'pu-1',
  'Eleme Ward C',
  'PU-009-RIV-ELE',
  'South-South',
  'Eleme',
  'presidential',
  546,
  545,
  61.4,
  'Feb 15, 19:50',
  'Verified'
),
createPU(
  'pu-2',
  'Obio/Akpor Ward B',
  'PU-008-RIV-OBG',
  'South-South',
  'Obio/Akpor',
  'presidential',
  765,
  729,
  66.6,
  'Feb 15, 19:34',
  'Verified'
),
createPU(
  'pu-3',
  'Ibadan North Ward A',
  'PU-013-OYO-IBA',
  'South-West',
  'Ibadan North',
  'presidential',
  871,
  856,
  63.2,
  'Feb 15, 19:29',
  'Verified'
),
createPU(
  'pu-4',
  'Eleme Ward C',
  'PU-009-RIV-ELE',
  'South-South',
  'Eleme',
  'presidential',
  657,
  648,
  73.8,
  'Feb 15, 19:23',
  'Verified'
),
createPU(
  'pu-5',
  'Kajuru Ward A',
  'PU-012-KAD-KAJ',
  'North-West',
  'Kajuru',
  'presidential',
  529,
  518,
  55.7,
  'Feb 15, 19:17',
  'Published'
),
createPU(
  'pu-6',
  'Kaduna North Ward A',
  'PU-010-KAD-KAD',
  'North-West',
  'Kaduna North',
  'presidential',
  901,
  863,
  57.0,
  'Feb 15, 19:05',
  'Verified'
),
createPU(
  'pu-7',
  'Oyo Town Ward C',
  'PU-015-OYO-OYO',
  'South-West',
  'Oyo West',
  'presidential',
  785,
  776,
  74.9,
  'Feb 15, 18:43',
  'Verified'
),
createPU(
  'pu-8',
  'Surulere Ward C',
  'PU-003-LAG-SUR',
  'South-West',
  'Surulere',
  'presidential',
  1112,
  1111,
  76.7,
  'Feb 15, 18:35',
  'Published'
),
createPU(
  'pu-9',
  'Municipal Ward A',
  'PU-004-KAN-MUN',
  'North-West',
  'Municipal',
  'presidential',
  1595,
  1583,
  76.0,
  'Feb 15, 18:24',
  'Published'
),
createPU(
  'pu-10',
  'Kaduna North Ward A',
  'PU-010-KAD-KAD',
  'North-West',
  'Kaduna North',
  'presidential',
  1137,
  1097,
  72.0,
  'Feb 15, 18:12',
  'Published'
),
createPU(
  'pu-11',
  'Surulere Ward C',
  'PU-003-LAG-SUR',
  'South-West',
  'Surulere',
  'presidential',
  1159,
  1129,
  79.9,
  'Feb 15, 18:01',
  'Published'
),
createPU(
  'pu-12',
  'Abuja Municipal Ward A',
  'PU-016-FCT-ABJ',
  'North-Central',
  'Abuja Municipal',
  'presidential',
  929,
  926,
  56.3,
  'Feb 15, 17:44',
  'Published'
),
createPU(
  'pu-13',
  'Nassarawa Ward B',
  'PU-005-KAN-NAS',
  'North-West',
  'Nassarawa',
  'presidential',
  1488,
  1455,
  78.8,
  'Feb 15, 17:29',
  'Verified'
),
createPU(
  'pu-14',
  'Gwagwalada Ward B',
  'PU-017-FCT-GWA',
  'North-Central',
  'Gwagwalada',
  'presidential',
  865,
  854,
  77.3,
  'Feb 15, 17:26',
  'Verified'
),
createPU(
  'pu-15',
  'Nassarawa Ward B',
  'PU-005-KAN-NAS',
  'North-West',
  'Nassarawa',
  'presidential',
  1134,
  1096,
  60.0,
  'Feb 15, 17:19',
  'Verified'
),
createPU(
  'pu-16',
  'Port Harcourt City Ward A',
  'PU-007-RIV-PHC',
  'South-South',
  'Port Harcourt',
  'presidential',
  986,
  951,
  74.8,
  'Feb 15, 17:16',
  'Verified'
),
createPU(
  'pu-17',
  'Victoria Island Ward B',
  'PU-002-LAG-VIS',
  'South-West',
  'Eti-Osa',
  'presidential',
  590,
  584,
  60.2,
  'Feb 15, 17:09',
  'Published'
),
createPU(
  'pu-18',
  'Victoria Island Ward B',
  'PU-002-LAG-VIS',
  'South-West',
  'Eti-Osa',
  'presidential',
  571,
  545,
  58.3,
  'Feb 15, 17:07',
  'Anomaly'
),
createPU(
  'pu-19',
  'Gwarzo Ward A',
  'PU-006-KAN-GWA',
  'North-West',
  'Gwarzo',
  'presidential',
  1310,
  1310,
  79.4,
  'Feb 15, 16:23',
  'Verified'
),
createPU(
  'pu-20',
  'Ogbomoso Ward B',
  'PU-014-OYO-OGM',
  'South-West',
  'Ogbomoso North',
  'presidential',
  941,
  920,
  79.1,
  'Feb 15, 16:20',
  'Verified'
),
createPU(
  'pu-21',
  'Municipal Ward A',
  'PU-004-KAN-MUN',
  'North-West',
  'Municipal',
  'presidential',
  1420,
  1407,
  67.7,
  'Feb 15, 15:36',
  'Verified'
),
createPU(
  'pu-22',
  'Gwarzo Ward A',
  'PU-006-KAN-GWA',
  'North-West',
  'Gwarzo',
  'presidential',
  1334,
  1280,
  80.9,
  'Feb 15, 15:33',
  'Verified'
),
createPU(
  'pu-23',
  'Kuje Ward C',
  'PU-018-FCT-KUJ',
  'North-Central',
  'Kuje',
  'presidential',
  737,
  732,
  75.3,
  'Feb 15, 15:15',
  'Verified'
),
createPU(
  'pu-24',
  'Ibadan North Ward A',
  'PU-013-OYO-IBA',
  'South-West',
  'Ibadan North',
  'presidential',
  964,
  921,
  69.9,
  'Feb 15, 15:14',
  'Anomaly'
),
createPU(
  'pu-25',
  'Ikeja GRA Ward A',
  'PU-001-LAG-IKJ',
  'South-West',
  'Ikeja',
  'presidential',
  995,
  965,
  79.7,
  'Feb 15, 15:09',
  'Published'
),
createPU(
  'pu-26',
  'Abuja Municipal Ward A',
  'PU-016-FCT-ABJ',
  'North-Central',
  'Abuja Municipal',
  'presidential',
  1224,
  1206,
  74.2,
  'Feb 15, 15:08',
  'Verified'
),
createPU(
  'pu-27',
  'Gwagwalada Ward B',
  'PU-017-FCT-GWA',
  'North-Central',
  'Gwagwalada',
  'presidential',
  709,
  702,
  63.4,
  'Feb 15, 15:06',
  'Verified'
),
createPU(
  'pu-28',
  'Zaria Ward B',
  'PU-011-KAD-ZAR',
  'North-West',
  'Zaria',
  'presidential',
  956,
  948,
  55.6,
  'Feb 15, 15:02',
  'Verified'
),
createPU(
  'pu-29',
  'Obio/Akpor Ward B',
  'PU-008-RIV-OBG',
  'South-South',
  'Obio/Akpor',
  'presidential',
  718,
  707,
  62.5,
  'Feb 15, 15:02',
  'Verified'
),
createPU(
  'pu-30',
  'Oyo Town Ward C',
  'PU-015-OYO-OYO',
  'South-West',
  'Oyo West',
  'presidential',
  860,
  859,
  82.0,
  'Feb 15, 14:49',
  'Verified'
),
createPU(
  'pu-31',
  'Kuje Ward C',
  'PU-018-FCT-KUJ',
  'North-Central',
  'Kuje',
  'presidential',
  606,
  594,
  61.9,
  'Feb 15, 14:31',
  'Published'
),
createPU(
  'pu-32',
  'Ogbomoso Ward B',
  'PU-014-OYO-OGM',
  'South-West',
  'Ogbomoso North',
  'presidential',
  989,
  977,
  83.2,
  'Feb 15, 14:18',
  'Verified'
),
createPU(
  'pu-33',
  'Zaria Ward B',
  'PU-011-KAD-ZAR',
  'North-West',
  'Zaria',
  'presidential',
  962,
  929,
  55.9,
  'Feb 15, 14:11',
  'Verified'
),
createPU(
  'pu-34',
  'Port Harcourt City Ward A',
  'PU-007-RIV-PHC',
  'South-South',
  'Port Harcourt',
  'presidential',
  972,
  941,
  73.6,
  'Feb 15, 14:10',
  'Verified'
),
createPU(
  'pu-35',
  'Ikeja GRA Ward A',
  'PU-001-LAG-IKJ',
  'South-West',
  'Ikeja',
  'presidential',
  769,
  733,
  61.5,
  'Feb 15, 14:09',
  'Verified'
),
createPU(
  'pu-36',
  'Kajuru Ward A',
  'PU-012-KAD-KAJ',
  'North-West',
  'Kajuru',
  'presidential',
  594,
  584,
  62.6,
  'Feb 15, 14:04',
  'Verified'
)];


const MOCK_DATA: DemoData = {
  metrics: {
    totalPollingUnits: 176846,
    resultsReported: 142301,
    verifiedResults: 128071,
    anomaliesDetected: 847
  },
  anomalies: [
  {
    id: '1',
    location: 'PU 004, Alimosho, Lagos',
    type: 'Voter count exceeds registered',
    severity: 'High',
    timestamp: '10:42 AM'
  },
  {
    id: '2',
    location: 'PU 012, Wuse, FCT',
    type: 'Result sheet missing signature',
    severity: 'Medium',
    timestamp: '11:15 AM'
  },
  {
    id: '3',
    location: 'PU 008, Kano Municipal, Kano',
    type: 'BVAS bypass reported',
    severity: 'High',
    timestamp: '09:30 AM'
  },
  {
    id: '4',
    location: 'PU 021, Port Harcourt, Rivers',
    type: 'Late arrival of materials',
    severity: 'Medium',
    timestamp: '08:45 AM'
  }],

  recentResults: MOCK_POLLING_UNITS,
  regionResults: [
  {
    region: 'North Central',
    leadingParty: 'APC',
    totalVotes: 4500000,
    reportingPercentage: 85
  },
  {
    region: 'North East',
    leadingParty: 'PDP',
    totalVotes: 3800000,
    reportingPercentage: 92
  },
  {
    region: 'North West',
    leadingParty: 'APC',
    totalVotes: 6200000,
    reportingPercentage: 78
  },
  {
    region: 'South East',
    leadingParty: 'LP',
    totalVotes: 3100000,
    reportingPercentage: 88
  },
  {
    region: 'South South',
    leadingParty: 'PDP',
    totalVotes: 4100000,
    reportingPercentage: 82
  },
  {
    region: 'South West',
    leadingParty: 'APC',
    totalVotes: 5500000,
    reportingPercentage: 90
  }],

  lastUpdated: new Date().toISOString()
};

export function useDemoData() {
  const [data, setData] = useState<DemoData>(INITIAL_DATA);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const loadDemoData = useCallback(() => {
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      setData({
        ...MOCK_DATA,
        lastUpdated: new Date().toISOString()
      });
      setIsLoaded(true);
      setIsLoading(false);
    }, 1500);
  }, []);

  const refreshData = useCallback(() => {
    if (!isLoaded) return;
    setIsLoading(true);
    setTimeout(() => {
      // In a real app, this would fetch new data.
      // Here we just update the timestamp to simulate a refresh.
      setData((prev) => ({
        ...prev,
        lastUpdated: new Date().toISOString()
      }));
      setIsLoading(false);
    }, 1000);
  }, [isLoaded]);

  return {
    data,
    isLoading,
    isLoaded,
    loadDemoData,
    refreshData
  };
}