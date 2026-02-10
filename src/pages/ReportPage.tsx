import React, { useState } from 'react';
import {
  AlertTriangle,
  Upload,
  Send,
  CheckCircle,
  MapPin,
  ChevronDown } from
'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { motion } from 'framer-motion';
import { NIGERIA_STATES } from '../data/nigeriaStatesLgas';
interface ReportPageProps {
  onNavigate: (page: string) => void;
}
export function ReportPage({ onNavigate }: ReportPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [selectedState, setSelectedState] = useState('');
  const [selectedLga, setSelectedLga] = useState('');
  const currentStateLgas =
  NIGERIA_STATES.find((s) => s.name === selectedState)?.lgas || [];
  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedState(e.target.value);
    setSelectedLga(''); // Reset LGA when state changes
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <Header onNavigate={onNavigate} activePage="report" />

      <main className="flex-grow max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        <div className="text-center mb-8 sm:mb-10">
          <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
            <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Report an Anomaly
          </h1>
          <p className="text-gray-600 mt-2 max-w-lg mx-auto text-sm sm:text-base px-2">
            Help us maintain election integrity. If you witness any
            irregularities, violence, or technical issues, please report them
            immediately.
          </p>
        </div>

        {submitted ?
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-green-100 text-center">

            <div className="mx-auto w-14 h-14 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
              <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Report Submitted
            </h2>
            <p className="text-gray-600 mb-2 text-sm sm:text-base">
              Thank you for your vigilance. Your report (ID: #REF-2023-
              {Math.floor(Math.random() * 9000 + 1000)}) has been received and
              will be reviewed by our verification team shortly.
            </p>
            {selectedState &&
          <p className="text-sm text-gray-500 mb-6">
                <MapPin className="w-3 h-3 inline mr-1" />
                Location: {selectedLga ? `${selectedLga}, ` : ''}
                {selectedState}
              </p>
          }
            <button
            onClick={() => {
              setSubmitted(false);
              setSelectedState('');
              setSelectedLga('');
            }}
            className="text-blue-600 font-medium hover:text-blue-800">

              Submit another report
            </button>
          </motion.div> :

        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 sm:p-8 rounded-xl shadow-sm border border-gray-200 space-y-5 sm:space-y-6">

            {/* State & LGA */}
            <div className="grid grid-cols-1 gap-5 sm:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  State <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                  required
                  value={selectedState}
                  onChange={handleStateChange}
                  className="block w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base p-3 border appearance-none bg-white">

                    <option value="">Select State</option>
                    {NIGERIA_STATES.map((state) =>
                  <option key={state.name} value={state.name}>
                        {state.name}
                      </option>
                  )}
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
                {selectedState &&
              <p className="text-xs text-gray-400 mt-1.5">
                    {currentStateLgas.length} LGAs in {selectedState}
                  </p>
              }
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Local Government Area <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                  required
                  value={selectedLga}
                  onChange={(e) => setSelectedLga(e.target.value)}
                  disabled={!selectedState}
                  className="block w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base p-3 border appearance-none bg-white disabled:bg-gray-100 disabled:text-gray-400">

                    <option value="">
                      {selectedState ? 'Select LGA' : 'Select a State first'}
                    </option>
                    {currentStateLgas.map((lga) =>
                  <option key={lga} value={lga}>
                        {lga}
                      </option>
                  )}
                  </select>
                  <ChevronDown className="absolute right-3 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Ward & Polling Unit */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Ward (Optional)
                </label>
                <input
                type="text"
                className="block w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base p-3 border"
                placeholder="e.g. Ward 5" />

              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Polling Unit (Optional)
                </label>
                <input
                type="text"
                className="block w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base p-3 border"
                placeholder="e.g. PU-004" />

              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Category <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                required
                className="block w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base p-3 border appearance-none bg-white">

                  <option value="">Select Issue Type</option>
                  <option>BVAS Malfunction</option>
                  <option>Violence / Intimidation</option>
                  <option>Result Sheet Alteration</option>
                  <option>Late Arrival of Materials</option>
                  <option>Vote Buying</option>
                  <option>Ballot Box Snatching</option>
                  <option>Underage Voting</option>
                  <option>Multiple Voting</option>
                  <option>Disruption of Voting Process</option>
                  <option>Falsification of Results</option>
                  <option>Other</option>
                </select>
                <ChevronDown className="absolute right-3 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Severity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Severity <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                <label className="flex items-center justify-center p-3 sm:p-4 border border-gray-300 rounded-xl cursor-pointer hover:bg-yellow-50 hover:border-yellow-300 transition-colors has-[:checked]:bg-yellow-50 has-[:checked]:border-yellow-400 has-[:checked]:ring-1 has-[:checked]:ring-yellow-400 touch-active">
                  <input
                  type="radio"
                  name="severity"
                  value="low"
                  className="sr-only" />

                  <span className="text-sm font-medium text-gray-700">Low</span>
                </label>
                <label className="flex items-center justify-center p-3 sm:p-4 border border-gray-300 rounded-xl cursor-pointer hover:bg-orange-50 hover:border-orange-300 transition-colors has-[:checked]:bg-orange-50 has-[:checked]:border-orange-400 has-[:checked]:ring-1 has-[:checked]:ring-orange-400 touch-active">
                  <input
                  type="radio"
                  name="severity"
                  value="medium"
                  className="sr-only"
                  defaultChecked />

                  <span className="text-sm font-medium text-gray-700">
                    Medium
                  </span>
                </label>
                <label className="flex items-center justify-center p-3 sm:p-4 border border-gray-300 rounded-xl cursor-pointer hover:bg-red-50 hover:border-red-300 transition-colors has-[:checked]:bg-red-50 has-[:checked]:border-red-400 has-[:checked]:ring-1 has-[:checked]:ring-red-400 touch-active">
                  <input
                  type="radio"
                  name="severity"
                  value="high"
                  className="sr-only" />

                  <span className="text-sm font-medium text-gray-700">
                    High
                  </span>
                </label>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
              rows={4}
              className="block w-full border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base p-3 border"
              placeholder="Please describe what you witnessed in detail..."
              required>
            </textarea>
            </div>

            {/* Evidence Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Evidence (Photo/Video)
              </label>
              <div className="mt-1 flex justify-center px-4 sm:px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:bg-gray-50 transition-colors cursor-pointer touch-active">
                <div className="space-y-2 text-center">
                  <Upload className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-gray-400" />
                  <div className="text-sm text-gray-600">
                    <span className="font-medium text-blue-600">Upload a file</span>
                    <span className="hidden sm:inline"> or drag and drop</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    PNG, JPG, MP4 up to 10MB
                  </p>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-2 sm:pt-4">
              <button
              type="submit"
              className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-base font-semibold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors min-h-[48px] touch-active">

                <Send className="w-4 h-4 mr-2" />
                Submit Report
              </button>
            </div>
          </form>
        }
      </main>

      <Footer />
    </div>);

}