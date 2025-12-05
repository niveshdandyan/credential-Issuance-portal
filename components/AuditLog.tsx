import React from 'react';
import { Filter, Download, CheckCircle, ShieldAlert } from 'lucide-react';
import { ActivityLog } from '../types';

const RECENT_ACTIVITY: ActivityLog[] = [
  { id: 1, action: "Credential Issued", recipient: "Maria Santos", type: "Contract Completion", date: "2 mins ago", hash: "0x7f...3a9", status: "Committed" },
  { id: 2, action: "Profile Verified", recipient: "Lina Indah", type: "Identity Check", date: "4 hours ago", hash: "0x1b...9cc", status: "Committed" },
  { id: 3, action: "Reference Revoked", recipient: "Unknown User", type: "Dispute", date: "1 day ago", hash: "0x8a...1dd", status: "Revoked" },
  { id: 4, action: "Credential Issued", recipient: "John Doe", type: "Skill Verification", date: "2 days ago", hash: "0x9c...2aa", status: "Committed" },
  { id: 5, action: "Credential Issued", recipient: "Sarah Smith", type: "Employment Reference", date: "3 days ago", hash: "0x4d...1ee", status: "Committed" },
];

export const AuditLog: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Audit Log</h1>
          <p className="text-slate-500">Immutable record of all credential activities on the ledger.</p>
        </div>
        <div className="flex space-x-2">
          <button className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter size={20} />
          </button>
          <button className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
            <Download size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                <th className="p-4 font-semibold text-slate-600 text-sm">Transaction Hash</th>
                <th className="p-4 font-semibold text-slate-600 text-sm">Action</th>
                <th className="p-4 font-semibold text-slate-600 text-sm">Recipient</th>
                <th className="p-4 font-semibold text-slate-600 text-sm">Status</th>
                <th className="p-4 font-semibold text-slate-600 text-sm">Timestamp</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {RECENT_ACTIVITY.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-mono text-sm text-blue-600 cursor-pointer hover:underline">{item.hash}</td>
                    <td className="p-4">
                    <div className="font-medium text-slate-800">{item.action}</div>
                    <div className="text-xs text-slate-400">{item.type}</div>
                    </td>
                    <td className="p-4 text-slate-600">{item.recipient}</td>
                    <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.status === 'Committed' 
                        ? 'bg-green-100 text-green-800 border border-green-200' 
                        : 'bg-red-100 text-red-800 border border-red-200'
                    }`}>
                        {item.status === 'Committed' ? (
                            <CheckCircle size={12} className="mr-1" />
                        ) : (
                            <ShieldAlert size={12} className="mr-1" />
                        )}
                        {item.status}
                    </span>
                    </td>
                    <td className="p-4 text-slate-500 text-sm">{item.date}</td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};
