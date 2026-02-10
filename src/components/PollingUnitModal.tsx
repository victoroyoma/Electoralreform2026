import React from 'react';
import {
  X,
  CheckCircle,
  AlertTriangle,
  Clock,
  MapPin,
  FileText,
  Users,
  Vote,
  Percent } from
'lucide-react';
import { PollingUnit } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
interface PollingUnitModalProps {
  unit: PollingUnit | null;
  isOpen: boolean;
  onClose: () => void;
}
export function PollingUnitModal({
  unit,
  isOpen,
  onClose
}: PollingUnitModalProps) {
  if (!isOpen || !unit) return null;
  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 overflow-y-auto"
        aria-labelledby="modal-title"
        role="dialog"
        aria-modal="true">

        <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity backdrop-blur-sm"
            aria-hidden="true"
            onClick={onClose}>
          </motion.div>

          <span
            className="hidden sm:inline-block sm:align-middle sm:h-screen"
            aria-hidden="true">

            &#8203;
          </span>

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 20
            }}
            className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">

            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1 pr-4">
                  <h3
                    className="text-xl leading-6 font-bold text-gray-900"
                    id="modal-title">

                    {unit.name}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center text-sm text-gray-500 gap-2">
                    <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-xs font-medium text-gray-700">
                      {unit.code}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {unit.lga}, {unit.state}
                    </span>
                    <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                      {unit.region}
                    </span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="bg-white rounded-full p-1 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500">

                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </div>

              {/* Status Badge */}
              <div
                className={`flex items-center justify-between p-3 rounded-lg border mb-6 ${unit.status === 'Verified' ? 'bg-green-50 border-green-100' : unit.status === 'Anomaly' ? 'bg-red-50 border-red-100' : 'bg-blue-50 border-blue-100'}`}>

                <div className="flex items-center">
                  {unit.status === 'Verified' &&
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  }
                  {unit.status === 'Published' &&
                  <FileText className="w-5 h-5 text-blue-600 mr-2" />
                  }
                  {unit.status === 'Anomaly' &&
                  <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                  }

                  <span
                    className={`text-sm font-bold ${unit.status === 'Verified' ? 'text-green-800' : unit.status === 'Anomaly' ? 'text-red-800' : 'text-blue-800'}`}>

                    {unit.status === 'Verified' ?
                    'Verified Result' :
                    unit.status === 'Anomaly' ?
                    'Anomaly Detected' :
                    'Result Published'}
                  </span>
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Clock className="w-3 h-3 mr-1" />
                  {unit.transmittedAt}
                </div>
              </div>

              {/* Key Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div className="flex items-center text-xs text-gray-500 mb-1">
                    <Users className="w-3 h-3 mr-1" /> Registered
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {unit.registeredVoters.toLocaleString()}
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div className="flex items-center text-xs text-gray-500 mb-1">
                    <Vote className="w-3 h-3 mr-1" /> Votes Cast
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {unit.votesCast.toLocaleString()}
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div className="flex items-center text-xs text-gray-500 mb-1">
                    <CheckCircle className="w-3 h-3 mr-1" /> Valid Votes
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {unit.validVotes.toLocaleString()}
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div className="flex items-center text-xs text-gray-500 mb-1">
                    <Percent className="w-3 h-3 mr-1" /> Turnout
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {unit.turnout}%
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2">
                  Vote Breakdown ({unit.electionType})
                </h4>

                {unit.results.map((result) =>
                <div key={result.party} className="relative">
                    <div className="flex justify-between items-end mb-1">
                      <span className="font-bold text-gray-900 text-base">
                        {result.party}
                      </span>
                      <span className="font-mono text-gray-700 font-medium">
                        {result.votes.toLocaleString()}{' '}
                        <span className="text-gray-400 text-xs ml-1">
                          votes
                        </span>
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div
                      className="h-3 rounded-full"
                      style={{
                        width: `${result.votes / unit.validVotes * 100}%`,
                        backgroundColor: result.color
                      }}>
                    </div>
                    </div>
                  </div>
                )}
              </div>

              {unit.notes &&
              <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="flex items-start">
                    <FileText className="w-4 h-4 text-blue-500 mr-2 mt-0.5" />
                    <p className="text-sm text-blue-800">{unit.notes}</p>
                  </div>
                </div>
              }
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse border-t border-gray-200">
              <button
                type="button"
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-900 text-base font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm transition-colors"
                onClick={onClose}>

                View Original Scan
              </button>
              <button
                type="button"
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors"
                onClick={onClose}>

                Close
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>);

}