import React, { useEffect, useState, Children } from 'react';
import {
  Users,
  Vote,
  Percent,
  CheckCircle,
  TrendingUp,
  MapPin,
  BarChart3,
  PieChart,
  Activity,
  FileText,
  Gavel,
  Clock,
  ChevronDown,
  AlertTriangle } from
'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'framer-motion';
interface AnalysisPageProps {
  onNavigate: (page: string) => void;
}
export function AnalysisPage({ onNavigate }: AnalysisPageProps) {
  const [electionType, setElectionType] = useState('Presidential 2023');
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString()
  );
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  // Animation variants
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      y: 20,
      opacity: 0
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <Header onNavigate={onNavigate} activePage="analysis" />

      <main className="flex-grow w-full">
        {/* Page Header */}
        <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-blue-900 flex items-center">
                <BarChart3 className="w-6 h-6 mr-2 text-blue-600" />
                Election Analysis
              </h1>
              <p className="text-sm text-gray-500">
                Comprehensive data insights and visualization
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <select
                  value={electionType}
                  onChange={(e) => setElectionType(e.target.value)}
                  className="appearance-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-4 pr-10 py-2.5 font-medium">

                  <option>Presidential 2023</option>
                  <option>Gubernatorial 2023</option>
                  <option>Senate 2023</option>
                </select>
                <ChevronDown className="absolute right-3 top-3 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>

              <div className="flex items-center bg-blue-50 px-3 py-2 rounded-lg border border-blue-100">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-xs font-mono font-medium text-blue-800">
                  Live: {currentTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* National Summary Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
            {
              label: 'Total Registered Voters',
              value: '93.4M',
              icon: Users,
              color: 'text-blue-600',
              bg: 'bg-blue-50',
              trend: '+11.3% vs 2019'
            },
            {
              label: 'Total Votes Cast',
              value: '27.2M',
              icon: Vote,
              color: 'text-purple-600',
              bg: 'bg-purple-50',
              trend: '29.1% Turnout'
            },
            {
              label: 'Valid Votes',
              value: '26.8M',
              icon: CheckCircle,
              color: 'text-green-600',
              bg: 'bg-green-50',
              trend: '98.5% Validity'
            },
            {
              label: 'Rejected Votes',
              value: '0.4M',
              icon: AlertTriangle,
              color: 'text-red-600',
              bg: 'bg-red-50',
              trend: '1.5% Rejected'
            }].
            map((card, idx) =>
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">

                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-lg ${card.bg}`}>
                    <card.icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                  <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${idx === 3 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>

                    {card.trend}
                  </span>
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-1">
                  {card.value}
                </h3>
                <p className="text-sm text-gray-500 font-medium">
                  {card.label}
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Party Performance Hero */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.2
            }}
            className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200">

            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-gray-900">
                National Vote Share by Party
              </h2>
              <div className="flex items-center text-sm text-gray-500">
                <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                Official Results
              </div>
            </div>

            <div className="space-y-6">
              {[
              {
                party: 'APC',
                name: 'All Progressives Congress',
                votes: '8.79M',
                pct: 36.6,
                color: 'bg-blue-500',
                width: '36.6%'
              },
              {
                party: 'PDP',
                name: 'Peoples Democratic Party',
                votes: '6.98M',
                pct: 29.1,
                color: 'bg-red-500',
                width: '29.1%'
              },
              {
                party: 'LP',
                name: 'Labour Party',
                votes: '6.10M',
                pct: 25.4,
                color: 'bg-green-500',
                width: '25.4%'
              },
              {
                party: 'NNPP',
                name: 'New Nigeria Peoples Party',
                votes: '1.50M',
                pct: 6.3,
                color: 'bg-orange-500',
                width: '6.3%'
              },
              {
                party: 'Others',
                name: 'Other Parties',
                votes: '0.63M',
                pct: 2.6,
                color: 'bg-gray-400',
                width: '2.6%'
              }].
              map((item, idx) =>
              <div key={item.party} className="relative">
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <div className="flex items-center">
                      <span
                      className={`w-3 h-3 rounded-full mr-2 ${item.color}`}>
                    </span>
                      <span className="text-gray-900 font-bold mr-2">
                        {item.party}
                      </span>
                      <span className="text-gray-500 hidden sm:inline">
                        {item.name}
                      </span>
                      {idx === 0 &&
                    <span className="ml-2 px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded-full font-bold">
                          Winner
                        </span>
                    }
                    </div>
                    <div className="flex items-center">
                      <span className="text-gray-900 font-bold mr-4">
                        {item.votes}
                      </span>
                      <span className="text-gray-500 w-12 text-right">
                        {item.pct}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                    <motion.div
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: item.width
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.5 + idx * 0.1
                    }}
                    className={`h-full rounded-full ${item.color}`}>
                  </motion.div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Regional Analysis Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Turnout by Zone */}
            <motion.div
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: 0.4
              }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">

              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                Voter Turnout by Geopolitical Zone
              </h2>
              <div className="space-y-5">
                {[
                {
                  zone: 'North-West',
                  turnout: 42.3,
                  reg: '8.2M',
                  color: 'bg-blue-500',
                  lead: 'APC'
                },
                {
                  zone: 'South-West',
                  turnout: 38.1,
                  reg: '6.5M',
                  color: 'bg-green-500',
                  lead: 'LP'
                },
                {
                  zone: 'North-Central',
                  turnout: 35.4,
                  reg: '4.1M',
                  color: 'bg-blue-500',
                  lead: 'APC'
                },
                {
                  zone: 'South-South',
                  turnout: 32.0,
                  reg: '3.8M',
                  color: 'bg-red-500',
                  lead: 'PDP'
                },
                {
                  zone: 'North-East',
                  turnout: 30.2,
                  reg: '3.2M',
                  color: 'bg-red-500',
                  lead: 'PDP'
                },
                {
                  zone: 'South-East',
                  turnout: 28.5,
                  reg: '2.9M',
                  color: 'bg-green-500',
                  lead: 'LP'
                }].
                map((item) =>
                <div key={item.zone}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">
                        {item.zone}
                      </span>
                      <span className="text-gray-500 text-xs">
                        {item.reg} Registered •{' '}
                        <span className="font-bold text-gray-900">
                          {item.turnout}%
                        </span>
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div
                      className={`h-2.5 rounded-full ${item.color}`}
                      style={{
                        width: `${item.turnout}%`
                      }}>
                    </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Zone Winner Map (Simplified Grid) */}
            <motion.div
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: 0.4
              }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">

              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                Zone Winners
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 h-full">
                {[
                {
                  zone: 'North-West',
                  party: 'APC',
                  pct: '45%',
                  states: '5/7',
                  color: 'bg-blue-50 border-blue-200 text-blue-700'
                },
                {
                  zone: 'North-Central',
                  party: 'APC',
                  pct: '41%',
                  states: '4/7',
                  color: 'bg-blue-50 border-blue-200 text-blue-700'
                },
                {
                  zone: 'North-East',
                  party: 'PDP',
                  pct: '38%',
                  states: '4/6',
                  color: 'bg-red-50 border-red-200 text-red-700'
                },
                {
                  zone: 'South-West',
                  party: 'LP',
                  pct: '42%',
                  states: '3/6',
                  color: 'bg-green-50 border-green-200 text-green-700'
                },
                {
                  zone: 'South-South',
                  party: 'PDP',
                  pct: '44%',
                  states: '4/6',
                  color: 'bg-red-50 border-red-200 text-red-700'
                },
                {
                  zone: 'South-East',
                  party: 'LP',
                  pct: '61%',
                  states: '4/5',
                  color: 'bg-green-50 border-green-200 text-green-700'
                }].
                map((item) =>
                <div
                  key={item.zone}
                  className={`p-4 rounded-lg border ${item.color} flex flex-col justify-center items-center text-center`}>

                    <span className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">
                      {item.zone}
                    </span>
                    <span className="text-2xl font-black mb-1">
                      {item.party}
                    </span>
                    <span className="text-sm font-medium">{item.pct}</span>
                    <span className="text-xs mt-2 opacity-80">
                      {item.states} States
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Vote Accumulation Timeline */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">

            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-blue-600" />
              Hourly Vote Accumulation (8AM - 8PM)
            </h2>
            <div className="h-64 flex items-end justify-between space-x-1 sm:space-x-3 px-2 border-b border-l border-gray-200 pb-2 relative">
              {/* Y-Axis Grid Lines */}
              <div className="absolute inset-0 pointer-events-none flex flex-col justify-between text-xs text-gray-400 pr-4 pb-6">
                <div className="border-t border-gray-100 w-full h-0"></div>
                <div className="border-t border-gray-100 w-full h-0"></div>
                <div className="border-t border-gray-100 w-full h-0"></div>
                <div className="border-t border-gray-100 w-full h-0"></div>
                <div className="border-t border-gray-100 w-full h-0"></div>
              </div>

              {[10, 20, 35, 45, 55, 65, 75, 82, 88, 92, 96, 100].map((h, i) =>
              <div
                key={i}
                className="w-full flex flex-col justify-end h-full z-10 group relative">

                  <div
                  className="w-full bg-green-500 opacity-90 rounded-t-sm"
                  style={{
                    height: `${h * 0.25}%`
                  }}>
                </div>
                  <div
                  className="w-full bg-red-500 opacity-90"
                  style={{
                    height: `${h * 0.3}%`
                  }}>
                </div>
                  <div
                  className="w-full bg-blue-500 opacity-90 rounded-b-sm"
                  style={{
                    height: `${h * 0.4}%`
                  }}>
                </div>

                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded py-1 px-2 whitespace-nowrap z-20">
                    {(h * 0.27).toFixed(1)}M Votes
                  </div>
                </div>
              )}
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
              <span>08:00</span>
              <span>10:00</span>
              <span>12:00</span>
              <span>14:00</span>
              <span>16:00</span>
              <span>18:00</span>
              <span>20:00</span>
            </div>
            <div className="flex justify-center space-x-6 mt-6">
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-3 h-3 bg-blue-500 rounded-sm mr-2"></span>{' '}
                APC
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-3 h-3 bg-red-500 rounded-sm mr-2"></span> PDP
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <span className="w-3 h-3 bg-green-500 rounded-sm mr-2"></span>{' '}
                LP
              </div>
            </div>
          </motion.div>

          {/* State Results Table */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-blue-600" />
                Top 10 States by Voter Turnout
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Rank
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                      State
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Zone
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Registered
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Votes Cast
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Turnout
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Winner
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {[
                  {
                    rank: 1,
                    state: 'Lagos',
                    zone: 'South-West',
                    reg: '7.06M',
                    cast: '2.1M',
                    turnout: '29.7%',
                    winner: 'LP',
                    color: 'bg-green-100 text-green-800'
                  },
                  {
                    rank: 2,
                    state: 'Kano',
                    zone: 'North-West',
                    reg: '5.46M',
                    cast: '2.3M',
                    turnout: '42.1%',
                    winner: 'NNPP',
                    color: 'bg-orange-100 text-orange-800'
                  },
                  {
                    rank: 3,
                    state: 'Kaduna',
                    zone: 'North-West',
                    reg: '4.21M',
                    cast: '1.5M',
                    turnout: '35.6%',
                    winner: 'APC',
                    color: 'bg-blue-100 text-blue-800'
                  },
                  {
                    rank: 4,
                    state: 'Rivers',
                    zone: 'South-South',
                    reg: '3.22M',
                    cast: '0.9M',
                    turnout: '27.9%',
                    winner: 'PDP',
                    color: 'bg-red-100 text-red-800'
                  },
                  {
                    rank: 5,
                    state: 'Katsina',
                    zone: 'North-West',
                    reg: '3.82M',
                    cast: '1.6M',
                    turnout: '41.9%',
                    winner: 'APC',
                    color: 'bg-blue-100 text-blue-800'
                  },
                  {
                    rank: 6,
                    state: 'Oyo',
                    zone: 'South-West',
                    reg: '2.93M',
                    cast: '0.8M',
                    turnout: '27.3%',
                    winner: 'LP',
                    color: 'bg-green-100 text-green-800'
                  },
                  {
                    rank: 7,
                    state: 'Borno',
                    zone: 'North-East',
                    reg: '2.31M',
                    cast: '0.7M',
                    turnout: '30.3%',
                    winner: 'APC',
                    color: 'bg-blue-100 text-blue-800'
                  },
                  {
                    rank: 8,
                    state: 'Bauchi',
                    zone: 'North-East',
                    reg: '2.65M',
                    cast: '0.9M',
                    turnout: '34.0%',
                    winner: 'PDP',
                    color: 'bg-red-100 text-red-800'
                  },
                  {
                    rank: 9,
                    state: 'Anambra',
                    zone: 'South-East',
                    reg: '2.53M',
                    cast: '0.6M',
                    turnout: '23.7%',
                    winner: 'LP',
                    color: 'bg-green-100 text-green-800'
                  },
                  {
                    rank: 10,
                    state: 'FCT',
                    zone: 'North-Central',
                    reg: '1.65M',
                    cast: '0.6M',
                    turnout: '36.4%',
                    winner: 'LP',
                    color: 'bg-green-100 text-green-800'
                  }].
                  map((row, idx) =>
                  <tr
                    key={row.state}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>

                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {row.rank}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {row.state}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.zone}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                        {row.reg}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">
                        {row.cast}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 text-right">
                        {row.turnout}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span
                        className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${row.color}`}>

                          {row.winner}
                        </span>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Demographics */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">

            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-bold text-gray-900 flex items-center">
                <PieChart className="w-5 h-5 mr-2 text-blue-600" />
                Demographic Breakdown (Accredited Voters)
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Gender Donut */}
              <div className="flex flex-col items-center">
                <div className="relative w-40 h-40 mb-4">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full transform -rotate-90">

                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#ec4899"
                      strokeWidth="12" />

                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#3b82f6"
                      strokeWidth="12"
                      strokeDasharray={`${52 * 2.51} 251`} />

                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-2xl font-bold text-gray-900">
                      52%
                    </span>
                    <span className="text-xs text-gray-500">Male</span>
                  </div>
                </div>
                <h3 className="font-bold text-gray-900">Gender Distribution</h3>
                <div className="flex gap-4 mt-2 text-sm">
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-1"></span>{' '}
                    Male 52%
                  </span>
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-pink-500 rounded-full mr-1"></span>{' '}
                    Female 48%
                  </span>
                </div>
              </div>

              {/* Age Donut */}
              <div className="flex flex-col items-center">
                <div className="relative w-40 h-40 mb-4">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full transform -rotate-90">

                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#e9d5ff"
                      strokeWidth="12" />

                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#a855f7"
                      strokeWidth="12"
                      strokeDasharray={`${(38 + 42) * 2.51} 251`} />

                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#7e22ce"
                      strokeWidth="12"
                      strokeDasharray={`${38 * 2.51} 251`} />

                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-2xl font-bold text-gray-900">
                      38%
                    </span>
                    <span className="text-xs text-gray-500">Youth</span>
                  </div>
                </div>
                <h3 className="font-bold text-gray-900">Age Distribution</h3>
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2 text-sm">
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-purple-700 rounded-full mr-1"></span>{' '}
                    18-35 (38%)
                  </span>
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-1"></span>{' '}
                    36-55 (42%)
                  </span>
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-purple-200 rounded-full mr-1"></span>{' '}
                    56+ (20%)
                  </span>
                </div>
              </div>

              {/* Urban/Rural Donut */}
              <div className="flex flex-col items-center">
                <div className="relative w-40 h-40 mb-4">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full transform -rotate-90">

                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#f59e0b"
                      strokeWidth="12" />

                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#0d9488"
                      strokeWidth="12"
                      strokeDasharray={`${62 * 2.51} 251`} />

                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-2xl font-bold text-gray-900">
                      62%
                    </span>
                    <span className="text-xs text-gray-500">Urban</span>
                  </div>
                </div>
                <h3 className="font-bold text-gray-900">Urban vs Rural</h3>
                <div className="flex gap-4 mt-2 text-sm">
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mr-1"></span>{' '}
                    Urban 62%
                  </span>
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-amber-500 rounded-full mr-1"></span>{' '}
                    Rural 38%
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Compliance Metrics */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
            {
              label: 'BVAS Verification Rate',
              value: '94.2%',
              icon: CheckCircle,
              color: 'text-green-600'
            },
            {
              label: 'Result Sheets Uploaded',
              value: '89.7%',
              icon: FileText,
              color: 'text-blue-600'
            },
            {
              label: 'Collation Completion',
              value: '85.3%',
              icon: Activity,
              color: 'text-purple-600'
            },
            {
              label: 'Tribunal Petitions Filed',
              value: '847',
              icon: Gavel,
              color: 'text-orange-600'
            }].
            map((item, idx) =>
            <div
              key={idx}
              className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center">

                <div className={`p-3 rounded-full bg-gray-50 mr-4`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    {item.label}
                  </p>
                  <p className="text-xl font-bold text-gray-900">
                    {item.value}
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>);

}