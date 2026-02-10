import React from 'react';
import { RegionResult } from '../types';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart3, Clock } from 'lucide-react';

interface DataSectionsProps {
  regionResults: RegionResult[];
  isLoaded: boolean;
}
export function DataSections({ regionResults, isLoaded }: DataSectionsProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-12">
      {/* Results by Region */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Results by Region
          </h2>
          <div className="h-px bg-gradient-to-r from-gray-200 to-transparent flex-1 ml-6"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
          {/* Desktop Header */}
          <div className="hidden sm:grid grid-cols-12 gap-4 p-5 bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
            <div className="col-span-3">Region</div>
            <div className="col-span-3">Leading Party</div>
            <div className="col-span-3 text-right">Total Votes</div>
            <div className="col-span-3">Reporting Progress</div>
          </div>
          {/* Mobile Header */}
          <div className="sm:hidden p-4 bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-gray-100">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Region Results</span>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            animate={isLoaded ? "show" : "hidden"}
            className="divide-y divide-gray-50">
            {isLoaded ?
            regionResults.map((region, index) =>
            <motion.div
              key={region.region}
              variants={item}
              className="p-4 sm:p-5 hover:bg-blue-50/30 transition-colors group cursor-pointer">
              {/* Desktop Layout */}
              <div className="hidden sm:grid grid-cols-12 gap-4 items-center">
                <div className="col-span-3 font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  {region.region}
                </div>
                <div className="col-span-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${region.leadingParty === 'APC' ? 'bg-blue-100 text-blue-700 ring-1 ring-blue-500/20' : region.leadingParty === 'PDP' ? 'bg-red-100 text-red-700 ring-1 ring-red-500/20' : 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-500/20'}`}>
                    {region.leadingParty}
                  </span>
                </div>
                <div className="col-span-3 text-right font-mono text-gray-600 font-medium">
                  {region.totalVotes.toLocaleString()}
                </div>
                <div className="col-span-3">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${region.reportingPercentage}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className={`h-full rounded-full ${region.reportingPercentage >= 90 ? 'bg-emerald-500' : region.reportingPercentage >= 70 ? 'bg-blue-500' : 'bg-amber-500'}`}>
                      </motion.div>
                    </div>
                    <span className="text-xs font-semibold text-gray-600 w-10 text-right">
                      {region.reportingPercentage}%
                    </span>
                  </div>
                </div>
              </div>
              {/* Mobile Layout */}
              <div className="sm:hidden space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                      {region.region}
                    </div>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold mt-1 ${region.leadingParty === 'APC' ? 'bg-blue-100 text-blue-700' : region.leadingParty === 'PDP' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {region.leadingParty}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-gray-600 font-medium text-sm">
                      {region.totalVotes.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-400">votes</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${region.reportingPercentage}%` }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className={`h-full rounded-full ${region.reportingPercentage >= 90 ? 'bg-emerald-500' : region.reportingPercentage >= 70 ? 'bg-blue-500' : 'bg-amber-500'}`}>
                    </motion.div>
                  </div>
                  <span className="text-xs font-semibold text-gray-600">
                    {region.reportingPercentage}%
                  </span>
                </div>
              </div>
            </motion.div>
            ) :
            // Skeletons
            Array.from({
              length: 6
            }).map((_, i) =>
            <div
              key={i}
              className="grid grid-cols-12 gap-4 p-5 items-center">
                    <div className="col-span-3 h-4 bg-gray-100 rounded-lg shimmer"></div>
                    <div className="col-span-3 h-6 bg-gray-100 rounded-full w-16 shimmer"></div>
                    <div className="col-span-3 h-4 bg-gray-100 rounded-lg w-24 ml-auto shimmer"></div>
                    <div className="col-span-3 h-2.5 bg-gray-100 rounded-full shimmer"></div>
                  </div>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Party Vote Totals */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-soft border border-gray-100 p-8 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-blue-50 rounded-xl">
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Party Vote Totals
            </h3>
          </div>
          {isLoaded ?
          <div className="space-y-6">
              {[
            {
              name: 'APC',
              votes: 8792300,
              color: 'from-blue-500 to-blue-600',
              bgColor: 'bg-blue-100',
              pct: '37%'
            },
            {
              name: 'PDP',
              votes: 6890120,
              color: 'from-red-500 to-red-600',
              bgColor: 'bg-red-100',
              pct: '29%'
            },
            {
              name: 'LP',
              votes: 5940500,
              color: 'from-emerald-500 to-emerald-600',
              bgColor: 'bg-emerald-100',
              pct: '25%'
            },
            {
              name: 'NNPP',
              votes: 1490200,
              color: 'from-orange-500 to-orange-600',
              bgColor: 'bg-orange-100',
              pct: '6%'
            }].
            map((party, index) =>
            <div key={party.name} className="group">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-bold text-gray-700">
                      {party.name}
                    </span>
                    <span className="text-gray-500 font-medium">
                      {party.votes.toLocaleString()} <span className="text-gray-400">({party.pct})</span>
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: party.pct }}
                      transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                      className={`h-full rounded-full bg-gradient-to-r ${party.color} group-hover:shadow-lg transition-shadow`}>
                    </motion.div>
                  </div>
                </div>
            )}
            </div> :

          <div className="h-64 flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-xl border-2 border-dashed border-gray-200">
              <BarChart3 className="w-10 h-10 text-gray-300 mb-3" />
              <p className="text-gray-500 font-medium">Waiting for data...</p>
            </div>
          }
        </motion.section>

        {/* Coverage Progress */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-soft border border-gray-100 p-8 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-emerald-50 rounded-xl">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Coverage Progress Over Time
            </h3>
          </div>
          {isLoaded ?
          <div className="h-64 flex items-end justify-between gap-2 px-2">
              {[20, 35, 45, 52, 60, 68, 75, 80].map((height, i) =>
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="flex flex-col items-center flex-1 group cursor-pointer">
                  <div
                    className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg group-hover:from-blue-600 group-hover:to-blue-500 transition-all relative shadow-sm group-hover:shadow-lg"
                    style={{ height: '100%' }}>
                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-all shadow-lg whitespace-nowrap">
                      {height}%
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 transform rotate-45 -mt-1"></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-3 font-medium">
                    <Clock className="w-3 h-3" />
                    {i * 2 + 8}:00
                  </div>
                </motion.div>
            )}
            </div> :

          <div className="h-64 flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-xl border-2 border-dashed border-gray-200">
              <TrendingUp className="w-10 h-10 text-gray-300 mb-3" />
              <p className="text-gray-500 font-medium">Waiting for data...</p>
            </div>
          }
        </motion.section>
      </div>
    </div>);

}