import React, { useState } from 'react';
import { ElectionDashboard } from './pages/ElectionDashboard';
import { LiveMapPage } from './pages/LiveMapPage';
import { ResultsDatabasePage } from './pages/ResultsDatabasePage';
import { AnalysisPage } from './pages/AnalysisPage';
import { ReportPage } from './pages/ReportPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { VerifyPage } from './pages/VerifyPage';
export function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <ElectionDashboard onNavigate={setCurrentPage} />;
      case 'map':
        return <LiveMapPage onNavigate={setCurrentPage} />;
      case 'results':
        return <ResultsDatabasePage onNavigate={setCurrentPage} />;
      case 'verify':
        return <VerifyPage onNavigate={setCurrentPage} />;
      case 'analysis':
        return <AnalysisPage onNavigate={setCurrentPage} />;
      case 'report':
        return <ReportPage onNavigate={setCurrentPage} />;
      case 'admin':
        return <AdminDashboard onNavigate={setCurrentPage} />;
      default:
        return <ElectionDashboard onNavigate={setCurrentPage} />;
    }
  };
  return <>{renderPage()}</>;
}