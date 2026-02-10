import React, { useEffect, useState } from 'react';
import {
  Search,
  Filter,
  Download,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  FileText } from
'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useDemoData } from '../hooks/useDemoData';
import { PollingUnitModal } from '../components/PollingUnitModal';
import { PollingUnit } from '../types';
interface ResultsDatabasePageProps {
  onNavigate: (page: string) => void;
}
export function ResultsDatabasePage({ onNavigate }: ResultsDatabasePageProps) {
  const { data, isLoaded, loadDemoData } = useDemoData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [selectedUnit, setSelectedUnit] = useState<PollingUnit | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Auto-load data on mount
  useEffect(() => {
    if (!isLoaded) {
      loadDemoData();
    }
  }, []);
  const filteredResults = data.recentResults.filter((unit) => {
    const matchesSearch =
    unit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    unit.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    unit.lga.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType =
    selectedType === 'All Types' ||
    unit.electionType.toLowerCase() === selectedType.toLowerCase();
    const matchesRegion =
    selectedRegion === 'All Regions' || unit.region === selectedRegion;
    const matchesStatus =
    selectedStatus === 'All Status' || unit.status === selectedStatus;
    return matchesSearch && matchesType && matchesRegion && matchesStatus;
  });
  const handleUnitClick = (unit: PollingUnit) => {
    setSelectedUnit(unit);
    setIsModalOpen(true);
  };
  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <Header onNavigate={onNavigate} activePage="results" />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-900">Results Database</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">
            Search, filter, and export election results from all polling units
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-gray-200 mb-5 sm:mb-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between items-start sm:items-center mb-4">
            <div className="flex items-center text-gray-700 font-medium">
              <Filter className="w-5 h-5 mr-2 text-gray-500" />
              <span>Filter Results</span>
            </div>
            <button className="inline-flex items-center px-4 py-2.5 border border-gray-300 shadow-sm text-sm font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 touch-active w-full sm:w-auto justify-center sm:justify-start">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="relative sm:col-span-2 lg:col-span-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2.5 sm:py-2 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />

            </div>

            <select
              className="block w-full pl-3 pr-10 py-2.5 sm:py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-xl border"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}>

              <option>All Types</option>
              <option>Presidential</option>
              <option>Gubernatorial</option>
              <option>Senate</option>
            </select>

            <select
              className="block w-full pl-3 pr-10 py-2.5 sm:py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-xl border"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}>

              <option>All Regions</option>
              <option>North-Central</option>
              <option>North-East</option>
              <option>North-West</option>
              <option>South-East</option>
              <option>South-South</option>
              <option>South-West</option>
            </select>

            <select
              className="block w-full pl-3 pr-10 py-2.5 sm:py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-xl border"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}>

              <option>All Status</option>
              <option>Verified</option>
              <option>Published</option>
              <option>Anomaly</option>
            </select>
          </div>
        </div>

        <div className="mb-3 sm:mb-4 text-sm text-gray-500 font-medium">
          Showing {filteredResults.length} results
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {isLoaded ?
          filteredResults.map((unit) =>
          <div
            key={unit.id}
            onClick={() => handleUnitClick(unit)}
            className={`bg-white rounded-xl shadow-sm border border-gray-200 p-5 cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1 ${unit.status === 'Verified' ? 'border-l-4 border-l-green-500' : unit.status === 'Anomaly' ? 'border-l-4 border-l-red-500' : 'border-l-4 border-l-blue-400'}`}>

                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">
                        {unit.name}
                      </h3>
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {unit.code} • {unit.region} • {unit.lga}
                      </div>
                    </div>

                    {unit.status === 'Verified' &&
              <span className="flex items-center text-xs text-green-700 font-bold bg-green-100 px-2 py-1 rounded-full">
                        Verified
                      </span>
              }
                    {unit.status === 'Published' &&
              <span className="flex items-center text-xs text-blue-700 font-bold bg-blue-100 px-2 py-1 rounded-full">
                        Published
                      </span>
              }
                    {unit.status === 'Anomaly' &&
              <span className="flex items-center text-xs text-red-700 font-bold bg-red-100 px-2 py-1 rounded-full">
                        Anomaly
                      </span>
              }
                  </div>

                  <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-4 text-sm">
                    <div>
                      <span className="block text-xs text-gray-500 uppercase tracking-wide">
                        Election
                      </span>
                      <span className="font-medium text-gray-900 capitalize">
                        {unit.electionType}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500 uppercase tracking-wide">
                        Votes Cast
                      </span>
                      <span className="font-medium text-gray-900">
                        {unit.votesCast.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500 uppercase tracking-wide">
                        Valid Votes
                      </span>
                      <span className="font-medium text-gray-900">
                        {unit.validVotes.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500 uppercase tracking-wide">
                        Turnout
                      </span>
                      <span className="font-medium text-gray-900">
                        {unit.turnout}%
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                    <div className="flex items-center text-xs text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      Transmitted {unit.transmittedAt}
                    </div>
                  </div>
                </div>
          ) :
          // Skeletons
          Array.from({
            length: 9
          }).map((_, i) =>
          <div
            key={i}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 h-64 animate-pulse">

                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-100 rounded w-1/2 mb-6"></div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="h-10 bg-gray-100 rounded"></div>
                    <div className="h-10 bg-gray-100 rounded"></div>
                    <div className="h-10 bg-gray-100 rounded"></div>
                    <div className="h-10 bg-gray-100 rounded"></div>
                  </div>
                </div>
          )}
        </div>
      </main>

      <PollingUnitModal
        unit={selectedUnit}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)} />


      <Footer />
    </div>);

}