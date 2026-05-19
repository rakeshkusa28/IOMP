import React, { useState } from 'react';
import { mockIssues } from '../data/mockData';
import { UploadCloud, CheckCircle, Clock, CheckSquare } from 'lucide-react';

const AdminPanel = () => {
  const [issues, setIssues] = useState(mockIssues);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [remarks, setRemarks] = useState('');

  const handleStatusUpdate = (id, newStatus) => {
    setIssues(issues.map(issue => 
      issue.id === id ? { ...issue, status: newStatus } : issue
    ));
    setSelectedIssue(null);
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h2>Municipal Response System</h2>
        <p className="text-gray-500">Manage and update civic issue resolutions</p>
      </div>

      <div className="grid gap-6 grid-cols-3">
        {/* Issues List */}
        <div style={{ gridColumn: 'span 1 / span 1', display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '800px', overflowY: 'auto', paddingRight: '0.5rem' }}>
          {issues.map(issue => (
            <div 
              key={issue.id} 
              className={`card p-4 cursor-pointer transition-all ${selectedIssue?.id === issue.id ? 'border-primary-500 shadow-md' : ''}`}
              onClick={() => setSelectedIssue(issue)}
            >
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-sm">{issue.id}</span>
                <span className={`text-xs px-2 py-1 rounded font-medium ${
                  issue.status === 'Completed' ? 'bg-green-100 text-green-700' :
                  issue.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {issue.status}
                </span>
              </div>
              <h4 className="text-sm font-bold mb-1">{issue.title}</h4>
              <p className="text-xs text-gray-500">{new Date(issue.dateReported).toLocaleDateString()}</p>
            </div>
          ))}
        </div>

        {/* Issue Details & Actions */}
        <div style={{ gridColumn: 'span 2 / span 2' }}>
          {selectedIssue ? (
            <div className="card p-6">
              <div className="flex justify-between items-start mb-6 border-b pb-4">
                <div>
                  <h3 className="mb-1">{selectedIssue.title}</h3>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span>Reported by: {selectedIssue.reporter}</span>
                    <span>Category: {selectedIssue.category}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium mb-1">AI Priority Score</div>
                  <div className="text-2xl font-bold text-primary-600">{selectedIssue.aiSeverityScore}/100</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-2">Before (Reported Image)</h4>
                  <img src={selectedIssue.image} alt="Before" style={{ width: '100%', height: '12rem', objectFit: 'cover', borderRadius: '0.5rem' }} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2">After (Resolution Proof)</h4>
                  {selectedIssue.afterImage ? (
                    <img src={selectedIssue.afterImage} alt="After" style={{ width: '100%', height: '12rem', objectFit: 'cover', borderRadius: '0.5rem' }} />
                  ) : (
                    <div style={{ width: '100%', height: '12rem', border: '2px dashed #d1d5db', borderRadius: '0.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb', color: '#6b7280' }}>
                      <UploadCloud size={32} className="mb-2" />
                      <span className="text-sm">Upload Proof of Work</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-2">Description</h4>
                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">{selectedIssue.description}</p>
              </div>

              {selectedIssue.status !== 'Completed' && (
                <div className="border-t pt-4">
                  <h4 className="text-sm font-semibold mb-4">Update Status</h4>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="form-group">
                      <label className="form-label">Remarks</label>
                      <textarea 
                        className="form-input" 
                        placeholder="Add municipal remarks..." 
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                      ></textarea>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Budget Used (₹)</label>
                      <input type="number" className="form-input" placeholder="e.g. 5000" />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    {selectedIssue.status === 'Pending' && (
                      <button className="btn btn-primary" onClick={() => handleStatusUpdate(selectedIssue.id, 'In Progress')}>
                        <Clock size={16} /> Mark In Progress
                      </button>
                    )}
                    {(selectedIssue.status === 'Pending' || selectedIssue.status === 'In Progress') && (
                      <button className="btn btn-primary" style={{ backgroundColor: '#10b981' }} onClick={() => handleStatusUpdate(selectedIssue.id, 'Completed')}>
                        <CheckSquare size={16} /> Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="card p-12 flex flex-col items-center justify-center text-gray-500" style={{ height: '100%', minHeight: '400px' }}>
              <CheckCircle size={48} className="mb-4 text-gray-300" />
              <h3>Select an issue</h3>
              <p>Click on an issue from the list to view details and manage status.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
