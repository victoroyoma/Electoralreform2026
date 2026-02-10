import React from 'react';
import { Filter, ChevronDown, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export function FilterControls() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-soft p-5 mb-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-center gap-3 text-gray-700">
          <div className="p-2.5 bg-blue-50 rounded-xl">
            <Filter className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <span className="font-semibold text-gray-900">Filter Results</span>
            <p className="text-sm text-gray-500">Narrow down by election and region</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 flex-1 lg:max-w-2xl lg:justify-end">
          <div className="relative group flex-1 sm:max-w-[200px]">
            <select className="select-field pr-10 w-full text-sm font-medium">
              <option>2023 Presidential</option>
              <option>2023 Gubernatorial</option>
              <option>2023 Senate</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none group-hover:text-gray-600 transition-colors" />
          </div>

          <div className="relative group flex-1 sm:max-w-[200px]">
            <select className="select-field pr-10 w-full text-sm font-medium">
              <option>All Regions</option>
              <option>North Central</option>
              <option>North East</option>
              <option>North West</option>
              <option>South East</option>
              <option>South South</option>
              <option>South West</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none group-hover:text-gray-600 transition-colors" />
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary text-sm px-6">
            <Search className="w-4 h-4 mr-2" />
            Apply Filters
          </motion.button>
        </div>
      </div>
    </motion.div>);

}