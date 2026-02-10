import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { HeroSection } from '../components/HeroSection';
import { MetricsDashboard } from '../components/MetricsDashboard';
import { AnomalyMapSection } from '../components/AnomalyMapSection';
import { FilterControls } from '../components/FilterControls';
import { DataSections } from '../components/DataSections';
import { RecentResultsFeed } from '../components/RecentResultsFeed';
import { FloatingRefreshButton } from '../components/FloatingRefreshButton';
import { useDemoData } from '../hooks/useDemoData';
interface ElectionDashboardProps {
  onNavigate: (page: string) => void;
}
export function ElectionDashboard({ onNavigate }: ElectionDashboardProps) {
  const { data, isLoading, isLoaded, loadDemoData, refreshData } = useDemoData();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 font-sans text-gray-900 flex flex-col">
      <Header onNavigate={onNavigate} activePage="dashboard" />

      <main className="flex-grow">
        <HeroSection
          onLoadData={loadDemoData}
          isLoading={isLoading}
          isLoaded={isLoaded}
          onNavigate={onNavigate} />


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
          <MetricsDashboard metrics={data.metrics} isLoaded={isLoaded} />

          <AnomalyMapSection anomalies={data.anomalies} isLoaded={isLoaded} />

          <div>
            <FilterControls />
            <DataSections
              regionResults={data.regionResults}
              isLoaded={isLoaded} />

          </div>

          <RecentResultsFeed
            results={data.recentResults}
            isLoaded={isLoaded}
            onNavigate={onNavigate} />

        </div>
      </main>

      <Footer />

      {isLoaded && <FloatingRefreshButton onRefresh={refreshData} />}
    </div>);

}