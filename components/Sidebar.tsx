import React from 'react';
import { 
  LayoutDashboard, 
  UserPlus, 
  Users, 
  History, 
  Settings, 
  LogOut, 
  Shield 
} from 'lucide-react';
import { SidebarItemProps } from '../types';

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, id, active, onClick }) => (
  <button 
    onClick={() => onClick(id)}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
      active 
      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col p-4 h-full border-r border-slate-800">
      <div className="mb-10 px-4 pt-4 flex items-center space-x-2">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
          <Shield size={20} className="text-white" />
        </div>
        <span className="font-bold text-lg tracking-tight">HireSure</span>
      </div>
      
      <div className="flex-1 space-y-2">
        <SidebarItem 
          icon={LayoutDashboard} 
          label="Dashboard" 
          id="dashboard" 
          active={activeTab === 'dashboard'} 
          onClick={setActiveTab} 
        />
        <SidebarItem 
          icon={UserPlus} 
          label="Issue Credential" 
          id="issue" 
          active={activeTab === 'issue'} 
          onClick={setActiveTab} 
        />
        <SidebarItem 
          icon={Users} 
          label="Worker Directory" 
          id="directory" 
          active={activeTab === 'directory'} 
          onClick={setActiveTab} 
        />
        <SidebarItem 
          icon={History} 
          label="Audit Log" 
          id="audit" 
          active={activeTab === 'audit'} 
          onClick={setActiveTab} 
        />
      </div>

      <div className="mt-auto pt-8 border-t border-slate-800 space-y-2">
        <SidebarItem 
          icon={Settings} 
          label="Settings" 
          id="settings" 
          active={activeTab === 'settings'} 
          onClick={setActiveTab} 
        />
        <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-white transition-colors">
          <LogOut size={20} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
};
