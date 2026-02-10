import React, { useEffect, useState } from 'react';
import { Search, Filter, Download, BarChart2 } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { RecentResultsFeed } from '../components/RecentResultsFeed';
import { useDemoData } from '../hooks/useDemoData';
interface PollingUnitsPageProps {
  onNavigate: (page: string) => void;
}
export function PollingUnitsPage({ onNavigate }: PollingUnitsPageProps) {
  const { data, isLoaded, loadDemoData } = useDemoData();
  const [searchTerm, setSearchTerm] = useState('');
  // Auto-load data on mount instead of during render
  useEffect(() => {
    if (!isLoaded) {
      loadDemoData();
    }
  }, []);
  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <Header onNavigate={onNavigate} activePage="polling-units" />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full">
        <div className="flex flex-col gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-blue-900">
              Polling Unit Results
            </h1>
            <p className="text-gray-600 mt-1 text-sm sm:text-base">
              Search and verify results from 176,846 polling units
            </p>
          </div>
          <button className="inline-flex items-center px-4 py-2.5 border border-gray-300 shadow-sm text-sm font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 touch-active w-full sm:w-auto justify-center sm:justify-start">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 sm:mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="sm:col-span-2 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2.5 sm:py-2 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-base"
                placeholder="Search by PU Code, Ward, or LGA..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />

            </div>

            <div>
              <select className="block w-full pl-3 pr-10 py-2.5 sm:py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-xl border">
                <option>All States</option>
                <option>Lagos</option>
                <option>Kano</option>
                <option>Rivers</option>
                <option>FCT</option>
              </select>
            </div>

            <div>
              <select className="block w-full pl-3 pr-10 py-2.5 sm:py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-xl border">
                <option>All Statuses</option>
                <option>Verified</option>
                <option>Pending</option>
                <option>Flagged</option>
              </select>
            </div>
          </div>
        </div>

        {/* Analytics Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-500">
                Reporting Progress
              </h3>
              <BarChart2 className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-2xl font-bold text-gray-900">80.5%</div>
            <div className="w-full bg-gray-100 rounded-full h-2 mt-3">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{
                  width: '80.5%'
                }}>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-500">
                Verification Rate
              </h3>
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">90.0%</div>
            <p className="text-xs text-green-600 mt-1">↑ 2.4% from last hour</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-500">
                Missing Results
              </h3>
              <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">34,545</div>
            <p className="text-xs text-gray-500 mt-1">Across 12 states</p>
          </div>
        </div>

        {/* Results Feed */}
        <RecentResultsFeed results={data.recentResults} isLoaded={true} />

        {/* Pagination */}
        <div className="mt-8 flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 rounded-lg shadow-sm">
          <div className="flex flex-1 justify-between sm:hidden">
            <button className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              Previous
            </button>
            <button className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              Next
            </button>
          </div>
          <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">1</span> to{' '}
                <span className="font-medium">6</span> of{' '}
                <span className="font-medium">176,846</span> results
              </p>
            </div>
            <div>
              <nav
                className="isolate inline-flex -space-x-px rounded-md shadow-sm"
                aria-label="Pagination">

                <button className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0">
                  <span className="sr-only">Previous</span>←
                </button>
                <button
                  aria-current="page"
                  className="relative z-10 inline-flex items-center bg-blue-600 px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">

                  1
                </button>
                <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0">
                  2
                </button>
                <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0">
                  3
                </button>
                <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 ring-1 ring-inset ring-gray-300 focus:outline-offset-0">
                  ...
                </span>
                <button className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0">
                  <span className="sr-only">Next</span>→
                </button>
              </nav>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>);

}