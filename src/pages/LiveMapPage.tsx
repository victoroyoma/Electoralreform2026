import React, { useState } from 'react';
import {
  Map,
  Layers,
  ZoomIn,
  ZoomOut,
  Maximize,
  ChevronRight,
  Users,
  BarChart3,
  Info,
  X } from
'lucide-react';
import { Header } from '../components/Header';
import { motion, AnimatePresence } from 'framer-motion';
interface LiveMapPageProps {
  onNavigate: (page: string) => void;
}
interface ZoneData {
  id: string;
  name: string;
  states: string[];
  leadingParty: 'APC' | 'PDP' | 'LP' | 'NNPP';
  voteCount: string;
  percentage: number;
  reporting: number;
  color: string;
  turnoutColor: string; // Color for turnout view mode
  path: string; // SVG path data
  labelX: number;
  labelY: number;
}
const ZONES: ZoneData[] = [
{
  id: 'nw',
  name: 'North West',
  states: [
  'Sokoto',
  'Zamfara',
  'Katsina',
  'Kano',
  'Jigawa',
  'Kaduna',
  'Kebbi'],

  leadingParty: 'APC',
  voteCount: '6.2M',
  percentage: 45,
  reporting: 78,
  color: '#3b82f6',
  turnoutColor: '#1e3a8a',
  // Improved NW Path
  path: 'M 150,50 L 300,30 L 380,60 L 420,50 L 450,120 L 400,180 L 350,220 L 250,240 L 180,200 L 120,150 L 140,80 Z',
  labelX: 280,
  labelY: 140
},
{
  id: 'ne',
  name: 'North East',
  states: ['Borno', 'Yobe', 'Bauchi', 'Gombe', 'Adamawa', 'Taraba'],
  leadingParty: 'PDP',
  voteCount: '3.8M',
  percentage: 38,
  reporting: 92,
  color: '#ef4444',
  turnoutColor: '#ef4444',
  // Improved NE Path
  path: 'M 420,50 L 600,20 L 680,80 L 650,250 L 550,300 L 480,250 L 450,120 Z',
  labelX: 550,
  labelY: 150
},
{
  id: 'nc',
  name: 'North Central',
  states: ['Niger', 'Kwara', 'Kogi', 'Benue', 'Plateau', 'Nasarawa', 'FCT'],
  leadingParty: 'APC',
  voteCount: '4.5M',
  percentage: 41,
  reporting: 85,
  color: '#3b82f6',
  turnoutColor: '#3b82f6',
  // Improved NC Path (Middle Belt)
  path: 'M 180,200 L 250,240 L 350,220 L 400,180 L 450,120 L 480,250 L 550,300 L 520,380 L 400,400 L 300,380 L 220,350 L 150,300 Z',
  labelX: 350,
  labelY: 300
},
{
  id: 'sw',
  name: 'South West',
  states: ['Lagos', 'Ogun', 'Oyo', 'Osun', 'Ondo', 'Ekiti'],
  leadingParty: 'LP',
  voteCount: '5.5M',
  percentage: 42,
  reporting: 90,
  color: '#22c55e',
  turnoutColor: '#22c55e',
  // Improved SW Path
  path: 'M 50,320 L 150,300 L 220,350 L 300,380 L 280,450 L 200,480 L 100,450 L 50,400 Z',
  labelX: 180,
  labelY: 400
},
{
  id: 'ss',
  name: 'South South',
  states: ['Edo', 'Delta', 'Bayelsa', 'Rivers', 'Cross River', 'Akwa Ibom'],
  leadingParty: 'PDP',
  voteCount: '4.1M',
  percentage: 44,
  reporting: 82,
  color: '#ef4444',
  turnoutColor: '#ef4444',
  // Improved SS Path (Coastal/Delta)
  path: 'M 280,450 L 300,380 L 400,400 L 450,480 L 520,450 L 550,520 L 450,580 L 350,550 L 250,500 Z',
  labelX: 400,
  labelY: 500
},
{
  id: 'se',
  name: 'South East',
  states: ['Abia', 'Anambra', 'Ebonyi', 'Enugu', 'Imo'],
  leadingParty: 'LP',
  voteCount: '3.1M',
  percentage: 61,
  reporting: 88,
  color: '#22c55e',
  turnoutColor: '#22c55e',
  // Improved SE Path (Small, tucked in)
  path: 'M 400,400 L 520,380 L 550,420 L 520,450 L 450,480 Z',
  labelX: 480,
  labelY: 420
}];

export function LiveMapPage({ onNavigate }: LiveMapPageProps) {
  const [selectedZone, setSelectedZone] = useState<ZoneData | null>(null);
  const [electionType, setElectionType] = useState('Presidential 2023');
  const [viewMode, setViewMode] = useState<'party' | 'turnout'>('party');
  const [hoveredZone, setHoveredZone] = useState<ZoneData | null>(null);
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans overflow-hidden">
      <Header onNavigate={onNavigate} activePage="map" />

      <main className="flex-grow flex flex-col h-[calc(100vh-64px)] relative">
        {/* Map Toolbar & Stats */}
        <div className="bg-white border-b border-gray-200 shadow-sm z-20 sticky top-0">
          <div className="px-3 sm:px-4 py-2.5 sm:py-3 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <div className="flex items-center w-full sm:w-auto justify-between sm:justify-start">
              <h1 className="text-lg sm:text-xl font-bold text-blue-900 flex items-center mr-4 sm:mr-6">
                <Map className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
                <span className="hidden xs:inline">Live Electoral Map</span>
                <span className="xs:hidden">Live Map</span>
              </h1>

              <div className="hidden md:flex items-center space-x-6 text-sm">
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs uppercase tracking-wider">
                    Total Votes
                  </span>
                  <span className="font-bold text-gray-900">27.2M</span>
                </div>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs uppercase tracking-wider">
                    Reporting
                  </span>
                  <span className="font-bold text-gray-900">80.5%</span>
                </div>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs uppercase tracking-wider">
                    Leading
                  </span>
                  <span className="font-bold text-blue-600">APC (37%)</span>
                </div>
                <div className="flex items-center ml-4">
                  <span className="relative flex h-3 w-3 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-medium text-green-600">
                    Live Updates
                  </span>
                </div>
              </div>
            </div>

            <div className="flex space-x-1.5 sm:space-x-2 w-full sm:w-auto justify-end">
              <button
                className="p-2 sm:p-2.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors touch-active"
                title="Layers">

                <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <div className="h-6 w-px bg-gray-300 mx-1.5 sm:mx-2 self-center hidden sm:block"></div>
              <button
                className="p-2 sm:p-2.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors touch-active"
                title="Zoom In">

                <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                className="p-2 sm:p-2.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors touch-active"
                title="Zoom Out">

                <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                className="p-2 sm:p-2.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors touch-active"
                title="Fullscreen">

                <Maximize className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-grow relative overflow-hidden">
          {/* Sidebar Filters */}
          <div className="absolute top-4 left-4 z-10 w-72 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 max-h-[calc(100%-2rem)] overflow-y-auto hidden lg:block transition-all">
            <div className="p-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900 flex items-center">
                <BarChart3 className="w-4 h-4 mr-2 text-blue-600" />
                Map Filters
              </h2>
            </div>
            <div className="p-4 space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Election Type
                </label>
                <select
                  className="w-full border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500 py-2.5 bg-gray-50 transition-colors hover:bg-white"
                  value={electionType}
                  onChange={(e) => setElectionType(e.target.value)}>

                  <option>Presidential 2023</option>
                  <option>Gubernatorial 2023</option>
                  <option>Senate 2023</option>
                  <option>House of Representatives 2023</option>
                  <option>State House of Assembly 2023</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  View Mode
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-lg">
                  <button
                    onClick={() => setViewMode('party')}
                    className={`px-3 py-2 text-xs font-bold rounded-md transition-all ${viewMode === 'party' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>

                    Winning Party
                  </button>
                  <button
                    onClick={() => setViewMode('turnout')}
                    className={`px-3 py-2 text-xs font-bold rounded-md transition-all ${viewMode === 'turnout' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>

                    Turnout %
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                  Party Legend
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm group cursor-pointer hover:bg-blue-50 p-1 rounded transition-colors">
                    <div className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-blue-500 mr-2 ring-2 ring-blue-100"></span>
                      <span className="font-medium text-gray-700">APC</span>
                    </div>
                    <span className="text-xs text-gray-500 font-mono">37%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm group cursor-pointer hover:bg-red-50 p-1 rounded transition-colors">
                    <div className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-red-500 mr-2 ring-2 ring-red-100"></span>
                      <span className="font-medium text-gray-700">PDP</span>
                    </div>
                    <span className="text-xs text-gray-500 font-mono">29%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm group cursor-pointer hover:bg-green-50 p-1 rounded transition-colors">
                    <div className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-green-500 mr-2 ring-2 ring-green-100"></span>
                      <span className="font-medium text-gray-700">LP</span>
                    </div>
                    <span className="text-xs text-gray-500 font-mono">25%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm group cursor-pointer hover:bg-orange-50 p-1 rounded transition-colors">
                    <div className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-orange-500 mr-2 ring-2 ring-orange-100"></span>
                      <span className="font-medium text-gray-700">NNPP</span>
                    </div>
                    <span className="text-xs text-gray-500 font-mono">6%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Area */}
          <div className="flex-grow bg-blue-50/30 relative flex items-center justify-center overflow-hidden">
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                'radial-gradient(#1E3A8A 1px, transparent 1px)',
                backgroundSize: '24px 24px'
              }}>
            </div>

            <div className="w-full h-full flex items-center justify-center p-4 sm:p-8">
              <svg
                viewBox="0 0 800 650"
                className="w-full h-full max-w-5xl drop-shadow-xl transition-all duration-500">

                <defs>
                  <filter
                    id="glow"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%">

                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feComposite
                      in="SourceGraphic"
                      in2="blur"
                      operator="over" />

                  </filter>
                </defs>

                {/* Nigeria Outline Shadow/Border */}
                <g className="filter drop-shadow-lg">
                  {ZONES.map((zone) =>
                  <motion.path
                    key={zone.id}
                    d={zone.path}
                    initial={{
                      opacity: 0
                    }}
                    animate={{
                      opacity: 1,
                      fill:
                      viewMode === 'party' ? zone.color : zone.turnoutColor,
                      fillOpacity: selectedZone?.id === zone.id ? 0.9 : 0.7,
                      strokeWidth: selectedZone?.id === zone.id ? 3 : 1.5,
                      scale: selectedZone?.id === zone.id ? 1.02 : 1
                    }}
                    transition={{
                      duration: 0.3
                    }}
                    stroke="white"
                    className="cursor-pointer hover:fill-opacity-90 hover:stroke-2 outline-none"
                    onClick={() => setSelectedZone(zone)}
                    onMouseEnter={() => setHoveredZone(zone)}
                    onMouseLeave={() => setHoveredZone(null)}
                    style={{
                      transformOrigin: 'center'
                    }} />

                  )}
                </g>

                {/* Labels */}
                {ZONES.map((zone) =>
                <g
                  key={`label-${zone.id}`}
                  className="pointer-events-none"
                  style={{
                    transform: `translate(${zone.labelX}px, ${zone.labelY}px)`
                  }}>

                    <text
                    textAnchor="middle"
                    className="text-sm font-bold fill-white drop-shadow-md"
                    y="0">

                      {zone.name}
                    </text>
                    <rect
                    x="-24"
                    y="6"
                    width="48"
                    height="16"
                    rx="8"
                    fill="white"
                    fillOpacity="0.9" />

                    <text
                    textAnchor="middle"
                    className="text-[10px] font-bold fill-gray-900"
                    y="18">

                      {viewMode === 'party' ?
                    `${zone.leadingParty}: ${zone.percentage}%` :
                    `${zone.reporting}% Rep.`}
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Tooltip */}
            <AnimatePresence>
              {hoveredZone && !selectedZone &&
              <motion.div
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                exit={{
                  opacity: 0,
                  y: 10
                }}
                className="absolute z-50 pointer-events-none bg-gray-900 text-white px-3 py-2 rounded shadow-lg text-sm"
                style={{
                  left: '50%',
                  top: '10%',
                  transform: 'translateX(-50%)'
                }}>

                  <span className="font-bold">{hoveredZone.name}</span>
                  <div className="text-xs text-gray-300 mt-1">
                    {viewMode === 'party' ?
                  `Leading: ${hoveredZone.leadingParty} (${hoveredZone.percentage}%)` :
                  `Turnout: ${hoveredZone.reporting}%`}
                  </div>
                </motion.div>
              }
            </AnimatePresence>

            {/* Mobile Filter Toggle (visible only on small screens) */}
            <button className="lg:hidden absolute top-4 left-4 bg-white p-3 rounded-xl shadow-lg border border-gray-200 text-blue-900 hover:bg-gray-50 transition-colors touch-active">
              <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Detail Panel (Right Side Desktop / Bottom Sheet Mobile) */}
          <AnimatePresence>
            {selectedZone &&
            <motion.div
              initial={{
                x: '100%',
                opacity: 0
              }}
              animate={{
                x: 0,
                opacity: 1
              }}
              exit={{
                x: '100%',
                opacity: 0
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30
              }}
              className="absolute inset-y-0 right-0 w-full sm:w-96 bg-white shadow-2xl border-l border-gray-200 z-30 flex flex-col h-full">

                <div className="p-4 sm:p-5 border-b border-gray-100 flex justify-between items-start bg-gray-50">
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Geopolitical Zone
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                      {selectedZone.name}
                    </h2>
                  </div>
                  <button
                  onClick={() => setSelectedZone(null)}
                  className="p-2 hover:bg-gray-200 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500">

                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                <div className="p-6 flex-grow overflow-y-auto">
                  {/* Key Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                      <span className="block text-xs text-blue-600 font-bold uppercase mb-1">
                        Leading Party
                      </span>
                      <span className="block text-2xl font-black text-blue-900">
                        {selectedZone.leadingParty}
                      </span>
                      <span className="text-xs text-blue-700 font-medium">
                        {selectedZone.percentage}% of votes
                      </span>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <span className="block text-xs text-gray-500 font-bold uppercase mb-1">
                        Total Votes
                      </span>
                      <span className="block text-2xl font-black text-gray-900">
                        {selectedZone.voteCount}
                      </span>
                      <span className="text-xs text-gray-500 font-medium">
                        {selectedZone.reporting}% reporting
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-gray-700">
                        Reporting Progress
                      </span>
                      <span className="font-bold text-gray-900">
                        {selectedZone.reporting}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                      <motion.div
                      initial={{
                        width: 0
                      }}
                      animate={{
                        width: `${selectedZone.reporting}%`
                      }}
                      transition={{
                        duration: 1,
                        ease: 'easeOut'
                      }}
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: selectedZone.color
                      }}>
                    </motion.div>
                    </div>
                  </div>

                  {/* States List */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                      <Users className="w-4 h-4 mr-2 text-gray-500" />
                      States in {selectedZone.name}
                    </h3>
                    <div className="space-y-2">
                      {selectedZone.states.map((state, idx) =>
                    <motion.div
                      key={state}
                      initial={{
                        opacity: 0,
                        x: -10
                      }}
                      animate={{
                        opacity: 1,
                        x: 0
                      }}
                      transition={{
                        delay: idx * 0.05
                      }}
                      className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-100 transition-all cursor-pointer group">

                          <span className="font-medium text-gray-700 group-hover:text-blue-700">
                            {state}
                          </span>
                          <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-400" />
                        </motion.div>
                    )}
                    </div>
                  </div>
                </div>

                <div className="p-4 border-t border-gray-100 bg-gray-50">
                  <button className="w-full py-3 bg-blue-900 text-white font-bold rounded-lg hover:bg-blue-800 transition-colors shadow-md flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    View Full Analysis
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </main>
    </div>);

}