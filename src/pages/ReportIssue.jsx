import React, { useState } from 'react';
import { Camera, MapPin, UploadCloud, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';

const ReportIssue = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [aiStatus, setAiStatus] = useState(null); // 'analyzing', 'verified', 'fake'

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        simulateAiAnalysis();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateAiAnalysis = () => {
    setAiStatus('analyzing');
    // Simulate AI verification delay
    setTimeout(() => {
      // 90% chance it's verified as real
      const isReal = Math.random() > 0.1;
      setAiStatus(isReal ? 'verified' : 'fake');
    }, 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (aiStatus === 'fake') {
      alert("AI has detected this image as potentially fake or AI-generated. Submission blocked.");
      return;
    }
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="animate-fade-in card p-8 text-center" style={{ maxWidth: '600px', margin: '4rem auto' }}>
        <CheckCircle size={64} color="#10b981" style={{ margin: '0 auto 1.5rem' }} />
        <h2>Issue Reported Successfully</h2>
        <p className="text-gray-600 mt-2 mb-6">
          Thank you for reporting this issue. Our AI has prioritized it and notified the municipal authorities.
        </p>
        <button className="btn btn-primary" onClick={() => { setIsSubmitted(false); setImagePreview(null); setAiStatus(null); }}>
          Report Another Issue
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="mb-6 text-center">
        <h2>Report Civic Issue</h2>
        <p className="text-gray-500">Help improve your community by reporting problems</p>
      </div>

      <form onSubmit={handleSubmit} className="card p-6 glass-panel">
        <div className="grid gap-6 grid-cols-2">
          <div style={{ gridColumn: 'span 1 / span 1' }}>
            <div className="form-group">
              <label className="form-label">Issue Title</label>
              <input type="text" className="form-input" placeholder="E.g., Broken pipe on Main St" required />
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-input" required>
                <option value="">Select Category</option>
                <option value="Roads">Roads & Transport</option>
                <option value="Water">Water & Plumbing</option>
                <option value="Sanitation">Sanitation & Garbage</option>
                <option value="Electricity">Electricity & Lighting</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-input" placeholder="Provide detailed description..." required></textarea>
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <div className="flex gap-2">
                <input type="text" className="form-input" value="Lat: 17.3850, Lng: 78.4867 (Auto-detected)" readOnly />
                <button type="button" className="btn btn-secondary"><MapPin size={18} /></button>
              </div>
              <p className="text-xs text-gray-500 mt-1">GPS location captured automatically</p>
            </div>
          </div>

          <div style={{ gridColumn: 'span 1 / span 1' }}>
            <div className="form-group" style={{ height: '100%' }}>
              <label className="form-label">Upload Evidence Image (Mandatory)</label>
              
              {!imagePreview ? (
                <label className="file-upload-zone flex flex-col items-center justify-center" style={{ height: '12rem' }}>
                  <UploadCloud size={48} color="#9ca3af" className="mb-4" />
                  <span className="font-medium text-primary-600">Click to upload</span>
                  <span className="text-sm text-gray-500">or drag and drop</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} required />
                </label>
              ) : (
                <div className="relative border rounded-lg overflow-hidden" style={{ height: '12rem', position: 'relative' }}>
                  <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <button 
                    type="button" 
                    style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', backgroundColor: 'white', borderRadius: '9999px', padding: '0.25rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: 'none', cursor: 'pointer' }}
                    onClick={() => { setImagePreview(null); setAiStatus(null); }}
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* AI Verification Status */}
              {aiStatus && (
                <div className={`mt-4 p-4 rounded-lg flex items-center gap-3 ${
                  aiStatus === 'analyzing' ? 'bg-blue-50 text-blue-700' :
                  aiStatus === 'verified' ? 'bg-green-50 text-green-700' :
                  'bg-red-50 text-red-700'
                }`} style={{
                  backgroundColor: aiStatus === 'analyzing' ? '#eff6ff' : aiStatus === 'verified' ? '#ecfdf5' : '#fef2f2',
                  color: aiStatus === 'analyzing' ? '#1d4ed8' : aiStatus === 'verified' ? '#047857' : '#b91c1c'
                }}>
                  {aiStatus === 'analyzing' && <Loader2 className="animate-spin" size={20} />}
                  {aiStatus === 'verified' && <CheckCircle size={20} />}
                  {aiStatus === 'fake' && <AlertTriangle size={20} />}
                  
                  <div className="text-sm font-medium">
                    {aiStatus === 'analyzing' && 'AI Model analyzing image authenticity...'}
                    {aiStatus === 'verified' && 'AI Verification Passed: Image appears authentic'}
                    {aiStatus === 'fake' && 'AI Warning: Image may be manipulated or generated'}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 flex justify-end">
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '200px' }}
            disabled={isSubmitting || !imagePreview || aiStatus === 'analyzing' || aiStatus === 'fake'}
          >
            {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : 'Submit Report'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReportIssue;
