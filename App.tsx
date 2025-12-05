import React, { useState } from 'react';
import { LayoutDashboard } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { IssueForm } from './components/IssueForm';
import { AuditLog } from './components/AuditLog';

export default function App() {
  const [activeTab, setActiveTab] = useState('issue');

  const renderContent = () => {
    switch (activeTab) {
      case 'issue':
        return <IssueForm />;
      case 'audit':
        return <AuditLog />;
      case 'dashboard':
      case 'directory':
      case 'settings':
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[70vh] text-slate-400 animate-fade-in">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
              <LayoutDashboard size={48} className="opacity-40" />
            </div>
            <h2 className="text-xl font-semibold text-slate-600 mb-2">Coming Soon</h2>
            <p className="text-lg text-slate-400">Select "Issue Credential" or "Audit Log" to view the demo.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
