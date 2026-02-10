import React, { Children } from 'react';
import {
  CheckCircle,
  AlertOctagon,
  FileText,
  BarChart3,
  Info,
  TrendingUp,
  TrendingDown } from
'lucide-react';
import { motion } from 'framer-motion';
import { DashboardMetrics } from '../types';
interface MetricsDashboardProps {
  metrics: DashboardMetrics;
  isLoaded: boolean;
}
export function MetricsDashboard({ metrics, isLoaded }: MetricsDashboardProps) {
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };

  const metricCards = [
    {
      title: 'Total Polling Units',
      value: isLoaded ? metrics.totalPollingUnits.toLocaleString() : '0',
      subtitle: 'Registered units',
      icon: FileText,
      badge: 'National',
      badgeColor: 'bg-slate-100 text-slate-600',
      accentColor: 'from-blue-500 to-blue-600',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      trend: null
    },
    {
      title: 'Results Reported',
      value: isLoaded ? metrics.resultsReported.toLocaleString() : '0',
      subtitle: 'Units submitted',
      icon: BarChart3,
      badge: isLoaded ? '80.5%' : '0%',
      badgeColor: 'bg-blue-50 text-blue-700',
      accentColor: 'from-indigo-500 to-indigo-600',
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      trend: { value: '+2.3%', up: true }
    },
    {
      title: 'Verified Results',
      value: isLoaded ? metrics.verifiedResults.toLocaleString() : '0',
      subtitle: 'Of reported results',
      icon: CheckCircle,
      badge: isLoaded ? '90.0%' : '0%',
      badgeColor: 'bg-emerald-50 text-emerald-700',
      accentColor: 'from-emerald-500 to-emerald-600',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      trend: { value: '+5.2%', up: true }
    },
    {
      title: 'Anomalies Detected',
      value: isLoaded ? metrics.anomaliesDetected.toLocaleString() : '0',
      subtitle: 'Flagged for review',
      icon: AlertOctagon,
      badge: 'Action Req.',
      badgeColor: 'bg-red-50 text-red-700',
      accentColor: 'from-red-500 to-red-600',
      iconBg: 'bg-red-50',
      iconColor: 'text-red-600',
      trend: { value: '-1.8%', up: false }
    }
  ];

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-900">Live Metrics</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent"></div>
        {isLoaded && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full border border-emerald-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-emerald-700">Live</span>
          </div>
        )}
      </div>

      {/* Metrics Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {metricCards.map((card, index) => (
          <motion.div
            key={card.title}
            variants={item}
            whileHover={{ y: -4, scale: 1.02 }}
            className="group relative bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden hover:shadow-lg hover:border-gray-200 transition-all duration-300">

            {/* Accent top bar */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.accentColor}`}></div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 ${card.iconBg} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className={`w-6 h-6 ${card.iconColor}`} />
                </div>
                <span className={`text-xs font-semibold ${card.badgeColor} px-2.5 py-1 rounded-full`}>
                  {card.badge}
                </span>
              </div>
              
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                {card.title}
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gray-900">
                  {card.value}
                </span>
                {isLoaded && card.trend && (
                  <span className={`flex items-center text-xs font-semibold ${card.trend.up ? 'text-emerald-600' : 'text-red-600'}`}>
                    {card.trend.up ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                    {card.trend.value}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-gray-400">{card.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* National Vote Share Chart */}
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
          delay: 0.4
        }}
        className="bg-white rounded-2xl shadow-soft border border-gray-100 p-8 hover:shadow-lg transition-shadow duration-300">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3">
            National Vote Share
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
              <span className="relative flex h-1.5 w-1.5 mr-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
              </span>
              Live Estimate
            </span>
          </h3>
        </div>

        {isLoaded ?
        <div className="space-y-8">
            <div className="h-10 w-full bg-gray-100 rounded-xl overflow-hidden flex shadow-inner">
              <motion.div
              initial={{
                width: 0
              }}
              animate={{
                width: '37%'
              }}
              transition={{
                duration: 1,
                delay: 0.5,
                ease: "easeOut"
              }}
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600 relative group cursor-pointer"
              title="APC: 37%">
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
              <motion.div
              initial={{
                width: 0
              }}
              animate={{
                width: '29%'
              }}
              transition={{
                duration: 1,
                delay: 0.7,
                ease: "easeOut"
              }}
              className="h-full bg-gradient-to-r from-red-500 to-red-600 relative group cursor-pointer"
              title="PDP: 29%">
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
              <motion.div
              initial={{
                width: 0
              }}
              animate={{
                width: '25%'
              }}
              transition={{
                duration: 1,
                delay: 0.9,
                ease: "easeOut"
              }}
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 relative group cursor-pointer"
              title="LP: 25%">
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
              <motion.div
              initial={{
                width: 0
              }}
              animate={{
                width: '6%'
              }}
              transition={{
                duration: 1,
                delay: 1.1,
                ease: "easeOut"
              }}
              className="h-full bg-gradient-to-r from-orange-500 to-orange-600 relative group cursor-pointer"
              title="NNPP: 6%">
            </motion.div>
              <motion.div
              initial={{
                width: 0
              }}
              animate={{
                width: '3%'
              }}
              transition={{
                duration: 1,
                delay: 1.3,
                ease: "easeOut"
              }}
              className="h-full bg-gray-400"
              title="Others: 3%">
            </motion.div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
              {[
                { name: 'APC', pct: '37%', color: 'bg-blue-500', tag: 'Leading' },
                { name: 'PDP', pct: '29%', color: 'bg-red-500', tag: null },
                { name: 'LP', pct: '25%', color: 'bg-emerald-500', tag: null },
                { name: 'NNPP', pct: '6%', color: 'bg-orange-500', tag: null },
                { name: 'Others', pct: '3%', color: 'bg-gray-400', tag: null },
              ].map((party) => (
                <div key={party.name} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className={`w-4 h-4 rounded-full ${party.color} shadow-sm`}></div>
                  <div>
                    <span className="block text-sm font-bold text-gray-900">
                      {party.name}
                    </span>
                    <span className="block text-xs text-gray-500">
                      {party.pct} {party.tag && <span className="text-emerald-600 font-medium">({party.tag})</span>}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div> :

        <div className="h-40 flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-xl border-2 border-dashed border-gray-200">
            <Info className="w-10 h-10 text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">
              Waiting for live data stream...
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Enable demo data above to visualize
            </p>
          </div>
        }
      </motion.div>
    </div>);

}