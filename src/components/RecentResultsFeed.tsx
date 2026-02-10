import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle,
  Clock,
  MapPin,
  AlertTriangle,
  FileText,
  Users } from
'lucide-react';
import { motion } from 'framer-motion';
import { PollingUnit } from '../types';
import { PollingUnitModal } from './PollingUnitModal';
interface RecentResultsFeedProps {
  results: PollingUnit[];
  isLoaded: boolean;
  onNavigate?: (page: string) => void;
}
export function RecentResultsFeed({
  results,
  isLoaded,
  onNavigate
}: RecentResultsFeedProps) {
  const [selectedUnit, setSelectedUnit] = useState<PollingUnit | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleUnitClick = (unit: PollingUnit) => {
    setSelectedUnit(unit);
    setIsModalOpen(true);
  };
  const handleViewAll = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) onNavigate('results');
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900">Recent Results</h2>
          <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent w-20"></div>
        </div>
        <motion.a
          whileHover={{ x: 4 }}
          href="#"
          onClick={handleViewAll}
          className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1 px-4 py-2 rounded-xl hover:bg-blue-50 transition-colors">

          View All Results <ArrowRight className="w-4 h-4" />
        </motion.a>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate={isLoaded ? "show" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {isLoaded ?
        results.slice(0, 9).map((unit, index) =>
        <motion.div
          key={unit.id}
          variants={item}
          whileHover={{ y: -4, scale: 1.01 }}
          onClick={() => handleUnitClick(unit)}
          className={`group bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden cursor-pointer hover:shadow-lg hover:border-gray-200 transition-all duration-300`}>

                {/* Status accent bar */}
                <div className={`h-1 ${unit.status === 'Verified' ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : unit.status === 'Anomaly' ? 'bg-gradient-to-r from-red-400 to-red-500' : 'bg-gradient-to-r from-blue-400 to-blue-500'}`}></div>
                
                <div className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 truncate group-hover:text-blue-700 transition-colors">
                        {unit.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1.5">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="truncate">{unit.code} • {unit.region}</span>
                      </div>
                    </div>

                    {unit.status === 'Verified' &&
            <span className="badge badge-success flex-shrink-0 ml-2">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </span>
            }
                    {unit.status === 'Published' &&
            <span className="badge badge-info flex-shrink-0 ml-2">
                      Published
                    </span>
            }
                    {unit.status === 'Anomaly' &&
            <span className="badge badge-danger flex-shrink-0 ml-2">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      Anomaly
                    </span>
            }
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-gray-50 rounded-xl p-3">
                      <span className="block text-xs text-gray-500 mb-0.5">
                        Election
                      </span>
                      <span className="font-semibold text-gray-900 text-sm capitalize">
                        {unit.electionType}
                      </span>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <span className="block text-xs text-gray-500 mb-0.5">
                        Votes Cast
                      </span>
                      <span className="font-semibold text-gray-900 text-sm">
                        {unit.votesCast.toLocaleString()}
                      </span>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <span className="block text-xs text-gray-500 mb-0.5">
                        Turnout
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-gray-900 text-sm">
                          {unit.turnout}%
                        </span>
                        <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${unit.turnout}%` }}></div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <span className="block text-xs text-gray-500 mb-0.5">
                        Transmitted
                      </span>
                      <span className="font-semibold text-gray-900 text-sm">
                        {unit.transmittedAt.split(',')[1]}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                    <div className="flex items-center text-xs text-gray-400">
                      <Clock className="w-3.5 h-3.5 mr-1.5" />
                      {unit.transmittedAt}
                    </div>
                    <span className="text-xs font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      View Details →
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
          className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
                <div className="h-1 bg-gray-200 shimmer"></div>
                <div className="p-5">
                  <div className="h-5 bg-gray-100 rounded-lg w-3/4 mb-3 shimmer"></div>
                  <div className="h-3 bg-gray-100 rounded-lg w-1/2 mb-5 shimmer"></div>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {[1,2,3,4].map(n => (
                      <div key={n} className="bg-gray-50 rounded-xl p-3">
                        <div className="h-2 bg-gray-100 rounded w-12 mb-2 shimmer"></div>
                        <div className="h-4 bg-gray-100 rounded w-16 shimmer"></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between pt-3 border-t border-gray-100">
                    <div className="h-3 bg-gray-100 rounded w-24 shimmer"></div>
                    <div className="h-6 bg-gray-100 rounded w-16 shimmer"></div>
                  </div>
                </div>
              </div>
        )}
      </motion.div>

      <PollingUnitModal
        unit={selectedUnit}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)} />

    </div>);

}