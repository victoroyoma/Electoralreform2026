import React from 'react';
import { AlertTriangle, Map, Navigation, ExternalLink, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Anomaly } from '../types';
interface AnomalyMapSectionProps {
  anomalies: Anomaly[];
  isLoaded: boolean;
}
export function AnomalyMapSection({
  anomalies,
  isLoaded
}: AnomalyMapSectionProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Anomalies List */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:col-span-1 bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden flex flex-col h-full">
        <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-red-50 to-orange-50 flex justify-between items-center">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <div className="p-2 bg-red-100 rounded-xl">
              <AlertTriangle className="w-4 h-4 text-red-600" />
            </div>
            Detected Anomalies
          </h3>
          {isLoaded &&
          <span className="badge badge-danger">
              {anomalies.length} New
            </span>
          }
        </div>

        <div className="p-4 flex-1 overflow-y-auto max-h-[400px]">
          {isLoaded ?
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-3">
              {anomalies.map((anomaly) =>
            <motion.div
              key={anomaly.id}
              variants={item}
              whileHover={{ x: 4, scale: 1.01 }}
              className="p-4 bg-gradient-to-r from-red-50 to-red-50/30 border-l-4 border-red-500 rounded-xl hover:shadow-md transition-all cursor-pointer group">

                  <div className="flex justify-between items-start mb-2">
                    <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${anomaly.severity === 'High' ? 'bg-red-100 text-red-700 ring-1 ring-red-500/20' : 'bg-amber-100 text-amber-700 ring-1 ring-amber-500/20'}`}>

                      {anomaly.severity} Priority
                    </span>
                    <span className="text-xs text-gray-500 font-medium">
                      {anomaly.timestamp}
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm mt-2 group-hover:text-red-700 transition-colors">
                    {anomaly.type}
                  </h4>
                  <p className="text-xs text-gray-600 mt-2 flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5 text-gray-400" />
                    {anomaly.location}
                  </p>
                </motion.div>
            )}
            </motion.div> :

          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-gray-400">
              <AlertTriangle className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-sm font-medium">Load demo data to view anomalies</p>
              <p className="text-xs mt-1 text-gray-400">Real-time anomaly detection will appear here</p>
            </div>
          }
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50/50">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full text-sm text-blue-600 font-semibold hover:text-blue-700 flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-blue-50 transition-colors">
            View All Reports
            <ExternalLink className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>

      {/* Map Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="lg:col-span-2 bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden flex flex-col min-h-[400px]">
        <div className="p-5 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <div className="p-2 bg-blue-50 rounded-xl">
              <Map className="w-4 h-4 text-blue-600" />
            </div>
            Electoral Map
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex gap-3">
              {[
                { name: 'APC', color: 'bg-blue-500' },
                { name: 'PDP', color: 'bg-red-500' },
                { name: 'LP', color: 'bg-emerald-500' },
              ].map((party) => (
                <span key={party.name} className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                  <span className={`w-2.5 h-2.5 rounded-full ${party.color} shadow-sm`}></span>
                  {party.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 bg-gradient-to-br from-slate-50 to-blue-50/30 relative flex items-center justify-center p-8">
          {isLoaded ?
          <div className="w-full h-full flex items-center justify-center relative">
              {/* Abstract Nigeria Map Representation */}
              <svg
              viewBox="0 0 400 300"
              className="w-full h-full max-w-lg drop-shadow-xl">

                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                <path
                d="M50,150 Q80,50 150,40 T250,30 T350,80 T380,180 T300,280 T150,270 T40,220 Z"
                fill="#fff"
                stroke="#e2e8f0"
                strokeWidth="2" />


                {/* Zones */}
                <g className="opacity-85 hover:opacity-100 transition-opacity cursor-pointer" filter="url(#glow)">
                  <path
                  d="M50,150 Q80,50 150,40 L150,150 Z"
                  fill="url(#blueGradient)"
                  title="North West - APC" />

                  <text
                  x="100"
                  y="100"
                  fontSize="11"
                  fill="white"
                  fontWeight="bold"
                  textAnchor="middle">

                    NW
                  </text>
                </g>
                <g className="opacity-85 hover:opacity-100 transition-opacity cursor-pointer" filter="url(#glow)">
                  <path
                  d="M150,40 T250,30 L150,150 Z"
                  fill="url(#redGradient)"
                  title="North East - PDP" />

                  <text
                  x="200"
                  y="60"
                  fontSize="11"
                  fill="white"
                  fontWeight="bold"
                  textAnchor="middle">

                    NE
                  </text>
                </g>
                <g className="opacity-85 hover:opacity-100 transition-opacity cursor-pointer" filter="url(#glow)">
                  <path
                  d="M50,150 L150,150 L150,270 T40,220 Z"
                  fill="url(#blueGradient)"
                  title="South West - APC" />

                  <text
                  x="100"
                  y="200"
                  fontSize="11"
                  fill="white"
                  fontWeight="bold"
                  textAnchor="middle">

                    SW
                  </text>
                </g>
                <g className="opacity-85 hover:opacity-100 transition-opacity cursor-pointer" filter="url(#glow)">
                  <path
                  d="M150,150 L250,150 L300,280 T150,270 Z"
                  fill="url(#redGradient)"
                  title="South South - PDP" />

                  <text
                  x="200"
                  y="220"
                  fontSize="11"
                  fill="white"
                  fontWeight="bold"
                  textAnchor="middle">

                    SS
                  </text>
                </g>
                <g className="opacity-85 hover:opacity-100 transition-opacity cursor-pointer" filter="url(#glow)">
                  <path
                  d="M250,30 T350,80 T380,180 L250,150 Z"
                  fill="url(#redGradient)"
                  title="North Central - PDP" />

                  <text
                  x="300"
                  y="100"
                  fontSize="11"
                  fill="white"
                  fontWeight="bold"
                  textAnchor="middle">

                    NC
                  </text>
                </g>
                <g className="opacity-85 hover:opacity-100 transition-opacity cursor-pointer" filter="url(#glow)">
                  <path
                  d="M250,150 L380,180 T300,280 Z"
                  fill="url(#greenGradient)"
                  title="South East - LP" />

                  <text
                  x="320"
                  y="200"
                  fontSize="11"
                  fill="white"
                  fontWeight="bold"
                  textAnchor="middle">

                    SE
                  </text>
                </g>

                {/* Gradients */}
                <defs>
                  <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#2563eb" />
                  </linearGradient>
                  <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#dc2626" />
                  </linearGradient>
                  <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
              </svg>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-xl p-4 rounded-xl shadow-lg border border-gray-100 text-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Radio className="w-4 h-4 text-emerald-600" />
                  <p className="font-bold text-gray-900">Live Reporting</p>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs">Incoming Data Stream</span>
                </div>
              </motion.div>
            </div> :

          <div className="text-center text-gray-400">
              <Map className="w-20 h-20 mx-auto mb-4 opacity-20" />
              <p className="text-sm font-medium">Map visualization requires data</p>
              <p className="text-xs mt-1">Enable demo data to see the electoral map</p>
            </div>
          }
        </div>
      </motion.div>
    </div>);

}