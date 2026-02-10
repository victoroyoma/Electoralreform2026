import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AdminLogin } from '../components/AdminLogin';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  FileText,
  CheckCircle,
  AlertTriangle,
  Plus,
  Trash2,
  ChevronDown,
  MapPin,
  Users,
  Clock,
  Send,
  Eye,
  XCircle,
  Shield,
  Activity,
  BarChart3,
  X,
  Search,
  MessageSquare,
  FileCheck,
  Download,
  Printer,
  Flag,
  CheckCheck,
  Loader2
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

// Pending result item type
interface PendingResult {
  id: number;
  puCode: string;
  ward: string;
  agent: number;
  uploadTime: string;
  status: 'pending' | 'verified' | 'rejected';
  votes: { party: string; votes: number; color: string }[];
  accredited: number;
  totalVotes: number;
  imageUrl?: string;
}

// Anomaly item type
interface AnomalyItem {
  id: number;
  type: string;
  severity: 'high' | 'medium' | 'low';
  location: string;
  description: string;
  status: 'open' | 'investigating' | 'resolved';
  reportedAt: string;
  evidence: string[];
}

// Predefined Nigerian political parties
const PREDEFINED_PARTIES = [
  { value: 'APC', label: 'All Progressives Congress (APC)', color: '#008751' },
  { value: 'PDP', label: "Peoples Democratic Party (PDP)", color: '#E31B23' },
  { value: 'LP', label: 'Labour Party (LP)', color: '#FF0000' },
  { value: 'NNPP', label: 'New Nigeria Peoples Party (NNPP)', color: '#00008B' },
  { value: 'ADC', label: 'African Democratic Congress (ADC)', color: '#800080' },
  { value: 'SDP', label: 'Social Democratic Party (SDP)', color: '#FF6600' },
  { value: 'APGA', label: 'All Progressives Grand Alliance (APGA)', color: '#228B22' },
  { value: 'YPP', label: 'Young Progressives Party (YPP)', color: '#FFD700' },
  { value: 'AAC', label: 'African Action Congress (AAC)', color: '#4169E1' },
  { value: 'PRP', label: "Peoples Redemption Party (PRP)", color: '#DC143C' },
  { value: 'CUSTOM', label: '+ Add Custom Party', color: '#6B7280' },
];

interface PartyEntry {
  id: string;
  party: string;
  customName?: string;
  votes: string;
  color: string;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('upload');
  const [pollingUnitCode, setPollingUnitCode] = useState('');
  const [accreditedVoters, setAccreditedVoters] = useState('');
  const [partyEntries, setPartyEntries] = useState<PartyEntry[]>([
    { id: '1', party: 'APC', votes: '', color: '#008751' },
    { id: '2', party: 'PDP', votes: '', color: '#E31B23' },
    { id: '3', party: 'LP', votes: '', color: '#FF0000' },
  ]);
  const [showCustomInput, setShowCustomInput] = useState<string | null>(null);

  // Demo data for pending results
  const [pendingResults, setPendingResults] = useState<PendingResult[]>([
    {
      id: 1,
      puCode: '001/04/12',
      ward: 'Ikeja Ward A',
      agent: 101,
      uploadTime: '2 mins ago',
      status: 'pending',
      votes: [
        { party: 'APC', votes: 245, color: '#008751' },
        { party: 'PDP', votes: 198, color: '#E31B23' },
        { party: 'LP', votes: 156, color: '#FF0000' },
        { party: 'NNPP', votes: 23, color: '#00008B' },
      ],
      accredited: 650,
      totalVotes: 622,
    },
    {
      id: 2,
      puCode: '002/04/12',
      ward: 'Ikeja Ward B',
      agent: 102,
      uploadTime: '8 mins ago',
      status: 'pending',
      votes: [
        { party: 'APC', votes: 312, color: '#008751' },
        { party: 'PDP', votes: 287, color: '#E31B23' },
        { party: 'LP', votes: 201, color: '#FF0000' },
      ],
      accredited: 820,
      totalVotes: 800,
    },
    {
      id: 3,
      puCode: '003/04/12',
      ward: 'Surulere Ward C',
      agent: 103,
      uploadTime: '15 mins ago',
      status: 'pending',
      votes: [
        { party: 'APC', votes: 178, color: '#008751' },
        { party: 'PDP', votes: 356, color: '#E31B23' },
        { party: 'LP', votes: 289, color: '#FF0000' },
      ],
      accredited: 850,
      totalVotes: 823,
    },
    {
      id: 4,
      puCode: '004/04/12',
      ward: 'Alimosho Ward D',
      agent: 104,
      uploadTime: '22 mins ago',
      status: 'pending',
      votes: [
        { party: 'APC', votes: 423, color: '#008751' },
        { party: 'PDP', votes: 234, color: '#E31B23' },
        { party: 'LP', votes: 167, color: '#FF0000' },
      ],
      accredited: 900,
      totalVotes: 824,
    },
  ]);

  // Demo data for anomalies
  const [anomalies, setAnomalies] = useState<AnomalyItem[]>([
    {
      id: 1,
      type: 'Over-voting',
      severity: 'high',
      location: 'Kano - Nasarawa LGA',
      description: 'Total votes cast (1,245) exceeds accredited voters (980). Discrepancy of 265 votes detected.',
      status: 'open',
      reportedAt: '10 mins ago',
      evidence: ['Result sheet shows 1,245 total', 'BVAS log shows 980 accredited', 'Agent confirmed 980 voters'],
    },
    {
      id: 2,
      type: 'Suspicious Pattern',
      severity: 'medium',
      location: 'Lagos - Surulere LGA',
      description: 'Unusual voting pattern detected. 98% votes for single party in high-diversity urban area.',
      status: 'open',
      reportedAt: '25 mins ago',
      evidence: ['Historical data shows mixed results', 'Neighboring units show diverse voting', 'Statistical anomaly flagged'],
    },
    {
      id: 3,
      type: 'Duplicate Entry',
      severity: 'low',
      location: 'Abuja - AMAC',
      description: 'Same result sheet uploaded twice with minor vote count differences.',
      status: 'open',
      reportedAt: '45 mins ago',
      evidence: ['First upload: APC 234, PDP 198', 'Second upload: APC 234, PDP 196', 'Same timestamp on both'],
    },
  ]);

  // Modal states
  const [selectedResult, setSelectedResult] = useState<PendingResult | null>(null);
  const [selectedAnomaly, setSelectedAnomaly] = useState<AnomalyItem | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showInvestigateModal, setShowInvestigateModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [investigationNotes, setInvestigationNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Toast helper
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Preview result handler
  const handlePreview = (result: PendingResult) => {
    setSelectedResult(result);
    setShowPreviewModal(true);
  };

  // Verify result handler
  const handleVerify = (resultId: number) => {
    setIsProcessing(true);
    setTimeout(() => {
      setPendingResults(prev => prev.filter(r => r.id !== resultId));
      setShowPreviewModal(false);
      setSelectedResult(null);
      setIsProcessing(false);
      showToast('Result verified and published successfully!', 'success');
    }, 1000);
  };

  // Reject result handler
  const handleReject = (resultId: number) => {
    if (!rejectReason.trim()) {
      showToast('Please provide a reason for rejection', 'error');
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setPendingResults(prev => prev.filter(r => r.id !== resultId));
      setShowRejectModal(false);
      setShowPreviewModal(false);
      setSelectedResult(null);
      setRejectReason('');
      setIsProcessing(false);
      showToast('Result rejected and agent notified', 'info');
    }, 1000);
  };

  // Investigate anomaly handler
  const handleInvestigate = (anomaly: AnomalyItem) => {
    setSelectedAnomaly(anomaly);
    setShowInvestigateModal(true);
    setAnomalies(prev => prev.map(a => 
      a.id === anomaly.id ? { ...a, status: 'investigating' } : a
    ));
  };

  // Resolve anomaly handler
  const handleResolve = (anomalyId: number) => {
    setIsProcessing(true);
    setTimeout(() => {
      setAnomalies(prev => prev.filter(a => a.id !== anomalyId));
      setShowInvestigateModal(false);
      setSelectedAnomaly(null);
      setInvestigationNotes('');
      setIsProcessing(false);
      showToast('Anomaly resolved and documented', 'success');
    }, 1000);
  };

  const addPartyEntry = () => {
    const newId = Date.now().toString();
    setPartyEntries([...partyEntries, { id: newId, party: '', votes: '', color: '#6B7280' }]);
  };

  const removePartyEntry = (id: string) => {
    if (partyEntries.length > 1) {
      setPartyEntries(partyEntries.filter(entry => entry.id !== id));
    }
  };

  const updatePartyEntry = (id: string, field: keyof PartyEntry, value: string) => {
    setPartyEntries(partyEntries.map(entry => {
      if (entry.id === id) {
        if (field === 'party') {
          if (value === 'CUSTOM') {
            setShowCustomInput(id);
            return { ...entry, party: value, customName: '', color: '#6B7280' };
          } else {
            setShowCustomInput(null);
            const selectedParty = PREDEFINED_PARTIES.find(p => p.value === value);
            return { ...entry, party: value, customName: undefined, color: selectedParty?.color || '#6B7280' };
          }
        }
        return { ...entry, [field]: value };
      }
      return entry;
    }));
  };

  const getUsedParties = () => partyEntries.map(e => e.party).filter(p => p && p !== 'CUSTOM');
  
  const getAvailableParties = (currentParty: string) => {
    const usedParties = getUsedParties();
    return PREDEFINED_PARTIES.filter(p => 
      p.value === currentParty || 
      p.value === 'CUSTOM' || 
      !usedParties.includes(p.value)
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 font-sans flex flex-col">
        <Header onNavigate={onNavigate} activePage="admin" />
        <AdminLogin onLogin={() => setIsAuthenticated(true)} />
        <Footer />
      </div>
    );
  }

  const tabs = [
    { id: 'upload', label: 'Upload Results', icon: Upload, count: null },
    { id: 'verify', label: 'Pending Verification', icon: Clock, count: pendingResults.length },
    { id: 'anomalies', label: 'Anomaly Reports', icon: AlertTriangle, count: anomalies.length },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 font-sans flex flex-col">
      <Header onNavigate={onNavigate} activePage="admin" />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-xl shadow-lg ${
              toast.type === 'success' 
                ? 'bg-green-500 text-white' 
                : toast.type === 'error'
                ? 'bg-red-500 text-white'
                : 'bg-blue-500 text-white'
            } flex items-center gap-2`}
          >
            {toast.type === 'success' && <CheckCircle className="h-5 w-5" />}
            {toast.type === 'error' && <XCircle className="h-5 w-5" />}
            {toast.type === 'info' && <Flag className="h-5 w-5" />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
            </div>
            <p className="text-gray-500">
              Manage election data and verify results in real-time
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium bg-green-50 text-green-700 border border-green-100">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              System Operational
            </span>
          </div>
        </motion.div>

        {/* Stats Overview */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'Results Today', value: (1247 + (4 - pendingResults.length)).toLocaleString(), icon: BarChart3, color: 'blue' },
            { label: 'Pending Review', value: pendingResults.length.toString(), icon: Clock, color: 'amber' },
            { label: 'Anomalies', value: anomalies.length.toString(), icon: AlertTriangle, color: 'red' },
            { label: 'Verified', value: (1235 + (4 - pendingResults.length)).toLocaleString(), icon: CheckCircle, color: 'green' },
          ].map((stat, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-100 shadow-soft">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl bg-${stat.color}-50`}>
                  <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Main Content Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-soft-lg border border-gray-100 overflow-hidden min-h-[500px] sm:min-h-[600px]"
        >
          {/* Tabs - Horizontally scrollable on mobile */}
          <div className="flex border-b border-gray-100 bg-gray-50/50 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap flex-shrink-0 touch-active ${
                  activeTab === tab.id 
                    ? 'border-blue-500 text-blue-600 bg-white' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span className="hidden xs:inline">{tab.label}</span>
                <span className="xs:hidden">{tab.label.split(' ')[0]}</span>
                {tab.count && (
                  <span className={`px-1.5 sm:px-2 py-0.5 text-xs rounded-full ${
                    activeTab === tab.id 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-8">
            <AnimatePresence mode="wait">
              {activeTab === 'upload' && (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="max-w-3xl mx-auto"
                >
                  {/* Upload Zone */}
                  <div className="border-2 border-dashed border-gray-200 rounded-2xl p-10 text-center hover:border-blue-300 hover:bg-blue-50/30 transition-all duration-300 cursor-pointer mb-10 group">
                    <div className="p-4 bg-gray-100 group-hover:bg-blue-100 rounded-2xl inline-flex mb-4 transition-colors">
                      <Upload className="h-10 w-10 text-gray-400 group-hover:text-blue-500 transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Upload Result Sheet (EC8A)
                    </h3>
                    <p className="text-gray-500 mt-1">
                      Drag and drop or click to select files
                    </p>
                    <p className="text-xs text-gray-400 mt-3">
                      Supported formats: PDF, JPG, PNG (Max 10MB)
                    </p>
                  </div>

                  {/* Manual Entry Form */}
                  <div className="space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="h-px flex-1 bg-gray-200" />
                      <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                        Or Enter Manually
                      </span>
                      <div className="h-px flex-1 bg-gray-200" />
                    </div>

                    {/* Polling Unit Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <MapPin className="h-4 w-4 inline mr-1 opacity-50" />
                          Polling Unit Code
                        </label>
                        <input
                          type="text"
                          value={pollingUnitCode}
                          onChange={(e) => setPollingUnitCode(e.target.value)}
                          className="block w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50/50 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all text-sm"
                          placeholder="e.g. 024/12/001"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          <Users className="h-4 w-4 inline mr-1 opacity-50" />
                          Accredited Voters
                        </label>
                        <input
                          type="number"
                          value={accreditedVoters}
                          onChange={(e) => setAccreditedVoters(e.target.value)}
                          className="block w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50/50 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all text-sm"
                          placeholder="Enter total accredited"
                        />
                      </div>
                    </div>

                    {/* Party Results Section */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                          Party Results
                        </label>
                        <button
                          onClick={addPartyEntry}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add Party
                        </button>
                      </div>

                      <div className="space-y-3">
                        <AnimatePresence>
                          {partyEntries.map((entry, index) => (
                            <motion.div
                              key={entry.id}
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="flex items-start gap-3 p-4 bg-gray-50/80 rounded-xl border border-gray-100"
                            >
                              {/* Color Indicator */}
                              <div
                                className="w-2 h-12 rounded-full flex-shrink-0 mt-1"
                                style={{ backgroundColor: entry.color }}
                              />

                              {/* Party Selection */}
                              <div className="flex-1 space-y-3">
                                <div className="flex items-center gap-3">
                                  <div className="relative flex-1">
                                    <select
                                      value={entry.party}
                                      onChange={(e) => updatePartyEntry(entry.id, 'party', e.target.value)}
                                      className="block w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm appearance-none cursor-pointer"
                                    >
                                      <option value="">Select Party</option>
                                      {getAvailableParties(entry.party).map((party) => (
                                        <option key={party.value} value={party.value}>
                                          {party.label}
                                        </option>
                                      ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                                  </div>

                                  <input
                                    type="number"
                                    value={entry.votes}
                                    onChange={(e) => updatePartyEntry(entry.id, 'votes', e.target.value)}
                                    className="w-32 px-4 py-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm text-center font-medium"
                                    placeholder="Votes"
                                    min="0"
                                  />

                                  <button
                                    onClick={() => removePartyEntry(entry.id)}
                                    disabled={partyEntries.length <= 1}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                  >
                                    <Trash2 className="h-5 w-5" />
                                  </button>
                                </div>

                                {/* Custom Party Name Input */}
                                {entry.party === 'CUSTOM' && (
                                  <motion.input
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    type="text"
                                    value={entry.customName || ''}
                                    onChange={(e) => updatePartyEntry(entry.id, 'customName', e.target.value)}
                                    className="block w-full px-4 py-3 border border-blue-200 rounded-xl bg-blue-50/30 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
                                    placeholder="Enter custom party name (e.g. ACCORD, APP, etc.)"
                                  />
                                )}
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <motion.button 
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-semibold shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30 transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Submit Results for Verification
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'verify' && (
                <motion.div
                  key="verify"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  {pendingResults.length === 0 ? (
                    <div className="text-center py-16">
                      <div className="p-4 bg-green-50 rounded-2xl inline-flex mb-4">
                        <CheckCheck className="h-12 w-12 text-green-500" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">All caught up!</h3>
                      <p className="text-gray-500 mt-1">No pending results to verify</p>
                    </div>
                  ) : (
                    pendingResults.map((result, i) => (
                      <motion.div
                        key={result.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white border border-gray-100 rounded-2xl hover:shadow-md transition-all group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 bg-amber-50 rounded-xl flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                            <FileText className="h-6 w-6 text-amber-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">
                              PU {result.puCode} - {result.ward}
                            </h4>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-xs text-gray-500">
                                Uploaded by Agent {result.agent}
                              </span>
                              <span className="text-xs text-gray-300">•</span>
                              <span className="text-xs text-gray-500 flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {result.uploadTime}
                              </span>
                              <span className="text-xs text-gray-300">•</span>
                              <span className="text-xs text-gray-500">
                                {result.totalVotes} votes
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-auto sm:ml-0">
                          <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handlePreview(result)}
                            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                          >
                            <Eye className="h-4 w-4" />
                            Preview
                          </motion.button>
                          <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => { setSelectedResult(result); setShowRejectModal(true); }}
                            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
                          >
                            <XCircle className="h-4 w-4" />
                            Reject
                          </motion.button>
                          <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleVerify(result.id)}
                            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-green-600 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
                          >
                            <CheckCircle className="h-4 w-4" />
                            Verify
                          </motion.button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </motion.div>
              )}

              {activeTab === 'anomalies' && (
                <motion.div
                  key="anomalies"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  {anomalies.length === 0 ? (
                    <div className="text-center py-16">
                      <div className="p-4 bg-green-50 rounded-2xl inline-flex mb-4">
                        <Shield className="h-12 w-12 text-green-500" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">No active anomalies</h3>
                      <p className="text-gray-500 mt-1">All flagged issues have been resolved</p>
                    </div>
                  ) : (
                    anomalies.map((anomaly, i) => (
                      <motion.div
                        key={anomaly.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border transition-all ${
                          anomaly.severity === 'high' 
                            ? 'bg-red-50/50 border-red-100' 
                            : anomaly.severity === 'medium'
                            ? 'bg-amber-50/50 border-amber-100'
                            : 'bg-yellow-50/50 border-yellow-100'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            anomaly.severity === 'high' 
                              ? 'bg-red-100' 
                              : anomaly.severity === 'medium'
                              ? 'bg-amber-100'
                              : 'bg-yellow-100'
                          }`}>
                            <AlertTriangle className={`h-6 w-6 ${
                              anomaly.severity === 'high' 
                                ? 'text-red-600' 
                                : anomaly.severity === 'medium'
                                ? 'text-amber-600'
                                : 'text-yellow-600'
                            }`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-medium text-gray-900">{anomaly.type}</h4>
                              <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                                anomaly.severity === 'high' 
                                  ? 'bg-red-100 text-red-700' 
                                  : anomaly.severity === 'medium'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              }`}>
                                {anomaly.severity.toUpperCase()}
                              </span>
                              {anomaly.status === 'investigating' && (
                                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-700 flex items-center gap-1">
                                  <Search className="h-3 w-3" />
                                  Investigating
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-500 mt-0.5">{anomaly.location}</p>
                            <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Reported {anomaly.reportedAt}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-auto sm:ml-0">
                          <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleInvestigate(anomaly)}
                            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-600 bg-white rounded-xl hover:bg-gray-50 transition-colors border border-gray-200"
                          >
                            <Activity className="h-4 w-4" />
                            Investigate
                          </motion.button>
                          <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleResolve(anomaly.id)}
                            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-green-600 bg-white rounded-xl hover:bg-green-50 transition-colors border border-green-200"
                          >
                            <CheckCircle className="h-4 w-4" />
                            Resolve
                          </motion.button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </main>

      {/* Preview Modal */}
      <AnimatePresence>
        {showPreviewModal && selectedResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowPreviewModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-xl">
                    <FileCheck className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Result Preview</h3>
                    <p className="text-sm text-gray-500">PU {selectedResult.puCode} - {selectedResult.ward}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowPreviewModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X className="h-5 w-5 text-gray-400" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-500">Accredited Voters</p>
                    <p className="text-2xl font-bold text-gray-900">{selectedResult.accredited.toLocaleString()}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-500">Total Votes Cast</p>
                    <p className="text-2xl font-bold text-gray-900">{selectedResult.totalVotes.toLocaleString()}</p>
                  </div>
                </div>

                {/* Vote Breakdown */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Vote Breakdown</h4>
                  <div className="space-y-3">
                    {selectedResult.votes.map((vote, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div 
                          className="w-3 h-10 rounded-full"
                          style={{ backgroundColor: vote.color }}
                        />
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-medium text-gray-900">{vote.party}</span>
                            <span className="font-bold text-gray-900">{vote.votes.toLocaleString()}</span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${(vote.votes / selectedResult.totalVotes) * 100}%` }}
                              transition={{ delay: 0.2 + i * 0.1 }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: vote.color }}
                            />
                          </div>
                        </div>
                        <span className="text-sm text-gray-500 w-12 text-right">
                          {((vote.votes / selectedResult.totalVotes) * 100).toFixed(1)}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Meta Info */}
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-800">Uploaded {selectedResult.uploadTime}</p>
                      <p className="text-xs text-amber-600 mt-0.5">By Agent {selectedResult.agent}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-100 bg-gray-50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Download className="h-4 w-4" />
                    Download
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Printer className="h-4 w-4" />
                    Print
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setShowPreviewModal(false); setShowRejectModal(true); }}
                    className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-xl hover:bg-red-100 transition-colors"
                  >
                    <XCircle className="h-4 w-4" />
                    Reject
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isProcessing}
                    onClick={() => handleVerify(selectedResult.id)}
                    className="flex items-center gap-1.5 px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl shadow-lg shadow-green-500/25 hover:shadow-xl transition-all disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CheckCircle className="h-4 w-4" />
                    )}
                    Verify & Publish
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reject Modal */}
      <AnimatePresence>
        {showRejectModal && selectedResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => { setShowRejectModal(false); setRejectReason(''); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full"
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-50 rounded-xl">
                    <XCircle className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Reject Result</h3>
                    <p className="text-sm text-gray-500">PU {selectedResult.puCode}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for Rejection
                </label>
                <textarea
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm resize-none"
                  placeholder="Describe the issue with this result..."
                />
              </div>
              <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-3xl flex justify-end gap-3">
                <button
                  onClick={() => { setShowRejectModal(false); setRejectReason(''); }}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isProcessing}
                  onClick={() => handleReject(selectedResult.id)}
                  className="flex items-center gap-1.5 px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-red-600 to-red-700 rounded-xl shadow-lg shadow-red-500/25 hover:shadow-xl transition-all disabled:opacity-50"
                >
                  {isProcessing ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}
                  Reject Result
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Investigate Modal */}
      <AnimatePresence>
        {showInvestigateModal && selectedAnomaly && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => { setShowInvestigateModal(false); setInvestigationNotes(''); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            >
              {/* Modal Header */}
              <div className={`p-6 border-b ${
                selectedAnomaly.severity === 'high' 
                  ? 'bg-red-50 border-red-100' 
                  : selectedAnomaly.severity === 'medium'
                  ? 'bg-amber-50 border-amber-100'
                  : 'bg-yellow-50 border-yellow-100'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${
                      selectedAnomaly.severity === 'high' 
                        ? 'bg-red-100' 
                        : selectedAnomaly.severity === 'medium'
                        ? 'bg-amber-100'
                        : 'bg-yellow-100'
                    }`}>
                      <AlertTriangle className={`h-5 w-5 ${
                        selectedAnomaly.severity === 'high' 
                          ? 'text-red-600' 
                          : selectedAnomaly.severity === 'medium'
                          ? 'text-amber-600'
                          : 'text-yellow-600'
                      }`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-900">{selectedAnomaly.type}</h3>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                          selectedAnomaly.severity === 'high' 
                            ? 'bg-red-100 text-red-700' 
                            : selectedAnomaly.severity === 'medium'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {selectedAnomaly.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{selectedAnomaly.location}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => { setShowInvestigateModal(false); setInvestigationNotes(''); }}
                    className="p-2 hover:bg-white/50 rounded-xl transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6 max-h-[50vh] overflow-y-auto">
                {/* Description */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                  <p className="text-gray-600">{selectedAnomaly.description}</p>
                </div>

                {/* Evidence */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Evidence</h4>
                  <div className="space-y-2">
                    {selectedAnomaly.evidence.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 p-3 bg-gray-50 rounded-xl">
                        <span className="text-xs font-bold text-gray-400 mt-0.5">#{i + 1}</span>
                        <p className="text-sm text-gray-700">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Investigation Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MessageSquare className="h-4 w-4 inline mr-1 opacity-50" />
                    Investigation Notes
                  </label>
                  <textarea
                    value={investigationNotes}
                    onChange={(e) => setInvestigationNotes(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm resize-none"
                    placeholder="Document your investigation findings..."
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-3xl flex justify-between gap-3">
                <button
                  onClick={() => { setShowInvestigateModal(false); setInvestigationNotes(''); }}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  Keep Investigating
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isProcessing}
                  onClick={() => handleResolve(selectedAnomaly.id)}
                  className="flex items-center gap-1.5 px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 rounded-xl shadow-lg shadow-green-500/25 hover:shadow-xl transition-all disabled:opacity-50"
                >
                  {isProcessing ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <CheckCircle className="h-4 w-4" />
                  )}
                  Mark as Resolved
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}