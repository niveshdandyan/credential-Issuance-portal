import React, { useState } from 'react';
import { 
  Shield, 
  ChevronRight, 
  Lock, 
  Code, 
  CheckCircle, 
  UploadCloud, 
  FileText, 
  X 
} from 'lucide-react';
import { WorkerFormData } from '../types';

const StepIndicator: React.FC<{ currentStep: number }> = ({ currentStep }) => (
  <div className="flex items-center justify-center space-x-4 mb-8">
    <div className={`flex items-center space-x-2 ${currentStep >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${currentStep >= 1 ? 'bg-blue-100 border-2 border-blue-600' : 'bg-gray-100'}`}>1</div>
      <span className="font-medium">Details</span>
    </div>
    <div className={`w-12 h-0.5 transition-colors duration-300 ${currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
    <div className={`flex items-center space-x-2 ${currentStep >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${currentStep >= 2 ? 'bg-blue-100 border-2 border-blue-600' : 'bg-gray-100'}`}>2</div>
      <span className="font-medium">Review & Sign</span>
    </div>
    <div className={`w-12 h-0.5 transition-colors duration-300 ${currentStep >= 3 ? 'bg-green-600' : 'bg-gray-200'}`}></div>
    <div className={`flex items-center space-x-2 ${currentStep >= 3 ? 'text-green-600' : 'text-gray-400'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${currentStep >= 3 ? 'bg-green-100 border-2 border-green-600' : 'bg-gray-100'}`}>3</div>
      <span className="font-medium">Issued</span>
    </div>
  </div>
);

export const IssueForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isSigning, setIsSigning] = useState(false);
  const [showJson, setShowJson] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const [formData, setFormData] = useState<WorkerFormData>({
    workerName: "Maria Santos",
    workerId: "8392-1123",
    credentialType: "Employment Reference",
    startDate: "2023-10-01",
    endDate: "2025-10-01",
    skills: ["Child Care", "Housekeeping", "First Aid"],
    rating: "Excellent",
    comments: "Maria is exceptional with children and very punctual. Highly recommended.",
    files: []
  });

  const handleIssue = () => {
    setIsSigning(true);
    setTimeout(() => {
      setIsSigning(false);
      setStep(3);
    }, 2500);
  };

  const resetForm = () => {
    setStep(1);
    setShowJson(false);
    setFormData(prev => ({ ...prev, files: [] }));
  };

  const handleInputChange = (field: keyof WorkerFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skillToRemove)
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setFormData(prev => ({
        ...prev,
        files: [...prev.files, ...newFiles]
      }));
    }
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="max-w-4xl mx-auto animate-slide-up">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Issue New Credential</h1>
          <p className="text-slate-500">Create a verified digital record for an employee.</p>
        </div>
        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium flex items-center border border-blue-100">
          <Shield size={16} className="mr-2" />
          Authorized Issuer: Chan Tai Man
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <StepIndicator currentStep={step} />

        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Worker Name</label>
                <input 
                  type="text" 
                  value={formData.workerName}
                  readOnly
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none cursor-not-allowed" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Worker ID (Hash)</label>
                <input 
                  type="text" 
                  value={formData.workerId} 
                  readOnly
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg font-mono text-sm text-slate-500 cursor-not-allowed" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Start Date</label>
                <input 
                  type="date" 
                  value={formData.startDate} 
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-shadow" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">End Date</label>
                <input 
                  type="date" 
                  value={formData.endDate} 
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-shadow" 
                />
              </div>
            </div>

            {/* Skills Section */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Verified Skills</label>
              <div className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.skills.map(skill => (
                    <span key={skill} className="bg-white border border-slate-200 text-slate-700 px-3 py-1 rounded-full text-sm font-medium flex items-center shadow-sm">
                      {skill}
                      <button onClick={() => removeSkill(skill)} className="ml-2 text-slate-400 hover:text-red-500">×</button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                    placeholder="Add a new skill..." 
                    className="flex-1 p-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-blue-500"
                  />
                  <button onClick={handleAddSkill} className="text-blue-600 text-sm font-medium px-4 py-2 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors">
                    Add
                  </button>
                </div>
              </div>
            </div>

            {/* File Upload Section */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Supporting Documents</label>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 bg-slate-50 hover:bg-slate-100 transition-colors relative">
                <input 
                  type="file" 
                  multiple 
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="flex flex-col items-center justify-center text-slate-500">
                  <UploadCloud size={32} className="mb-2 text-slate-400" />
                  <p className="text-sm font-medium">Click to upload or drag and drop</p>
                  <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG up to 10MB</p>
                </div>
              </div>
              
              {/* File List */}
              {formData.files.length > 0 && (
                <div className="mt-4 space-y-2">
                  {formData.files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-50 rounded text-blue-600">
                          <FileText size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-700">{file.name}</p>
                          <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
                        </div>
                      </div>
                      <button onClick={() => removeFile(index)} className="text-slate-400 hover:text-red-500 transition-colors">
                        <X size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Performance Comments</label>
              <textarea 
                value={formData.comments}
                onChange={(e) => handleInputChange('comments', e.target.value)}
                rows={3}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              />
            </div>

            <div className="flex justify-end pt-4">
              <button 
                onClick={() => setStep(2)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center shadow-md shadow-blue-200"
              >
                Next: Review & Sign
                <ChevronRight size={20} className="ml-2" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 flex items-start">
              <Lock className="text-amber-600 mt-1 mr-3 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-semibold text-amber-900">Ready to Sign</h4>
                <p className="text-sm text-amber-700 mt-1">
                  This action will digitally sign the credential using your private key and log the hash on the Azure Confidential Ledger. This cannot be undone.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg border border-slate-200 overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-white">
                <h3 className="font-bold text-slate-700">Credential Payload</h3>
                <button 
                  onClick={() => setShowJson(!showJson)}
                  className="text-xs font-mono text-blue-600 flex items-center hover:underline bg-blue-50 px-3 py-1.5 rounded"
                >
                  <Code size={14} className="mr-1" />
                  {showJson ? "Hide Raw Data" : "View W3C VC JSON"}
                </button>
              </div>
              
              <div className="p-6 font-mono text-sm overflow-x-auto bg-slate-900 text-emerald-400">
                {showJson ? (
                  <pre className="whitespace-pre-wrap">
{`{
  "@context": ["https://www.w3.org/2018/credentials/v1"],
  "type": ["VerifiableCredential", "EmploymentReference"],
  "issuer": "did:web:agency.hk",
  "issuanceDate": "2025-11-22T10:30:00Z",
  "credentialSubject": {
    "id": "did:example:maria-santos",
    "employer": "Chan Tai Man",
    "role": "Domestic Helper",
    "performance": "${formData.rating}",
    "attachments": ${JSON.stringify(formData.files.map(f => f.name))}
  },
  "proof": {
    "type": "RsaSignature2018",
    "created": "2025-11-22T10:30:00Z",
    "jws": "eyJhbGciOiJSUzI1NiIsImI2NCI6ZmFsc2V9..."
  }
}`}
                  </pre>
                ) : (
                  <div className="space-y-3 text-slate-300">
                    <div className="flex">
                      <span className="text-slate-500 w-24">Subject:</span> 
                      <span className="text-white">{formData.workerName}</span>
                    </div>
                    <div className="flex">
                      <span className="text-slate-500 w-24">Issuer:</span> 
                      <span className="text-white">Chan Tai Man (Verified)</span>
                    </div>
                    <div className="flex">
                      <span className="text-slate-500 w-24">Type:</span> 
                      <span className="text-white">Employment Reference</span>
                    </div>
                    <div className="flex">
                      <span className="text-slate-500 w-24">Skills:</span> 
                      <span className="text-white">{formData.skills.join(', ')}</span>
                    </div>
                    <div className="flex">
                      <span className="text-slate-500 w-24">Files:</span> 
                      <span className="text-white">{formData.files.length} attachment(s) included</span>
                    </div>
                    <p className="text-slate-500 italic mt-4 border-t border-slate-800 pt-3">// Toggle JSON view to see cryptographic proof</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button 
                onClick={() => setStep(1)}
                className="text-slate-500 font-medium hover:text-slate-700 px-4 transition-colors"
              >
                Back to Edit
              </button>
              <button 
                onClick={handleIssue}
                disabled={isSigning}
                className={`bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-all flex items-center shadow-md shadow-green-200 ${isSigning ? 'opacity-80 cursor-wait' : ''}`}
              >
                {isSigning ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                    Signing & Logging...
                  </>
                ) : (
                  <>
                    <Lock size={18} className="mr-2" />
                    Sign & Issue Credential
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-12 animate-fade-in">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-100">
              <CheckCircle size={48} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Credential Successfully Issued</h2>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">
              The credential has been cryptographically signed and delivered to Maria's wallet. The transaction hash has been logged to the Azure Confidential Ledger.
            </p>
            
            <div className="bg-slate-50 inline-block px-6 py-4 rounded-lg border border-slate-200 mb-8 text-left">
              <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Transaction Hash</p>
              <p className="font-mono text-slate-600 select-all cursor-text hover:text-blue-600">0x7f928a...3a91b2</p>
            </div>

            <div className="flex justify-center space-x-4">
              <button onClick={resetForm} className="text-blue-600 font-medium hover:bg-blue-50 px-6 py-2 rounded-lg transition-colors">
                Issue Another
              </button>
              <button className="bg-slate-800 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-900 transition-colors shadow-lg shadow-slate-300">
                View in Audit Log
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
