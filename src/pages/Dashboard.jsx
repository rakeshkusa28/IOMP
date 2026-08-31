import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { mockIssues } from '../data/mockData';
import { 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  Loader2, 
  Search, 
  Shield, 
  MapPin, 
  Calendar
} from 'lucide-react';

// Custom Map Controller to pan/zoom dynamically
function MapController({ center, zoom }) {
  const map = useMap();
  
  React.useEffect(() => {
    // Invalidate size after layout completes to avoid invisible/grey map issue
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 250);
    return () => clearTimeout(timer);
  }, [map]);

  React.useEffect(() => {
    if (center) {
      map.setView(center, zoom, {
        animate: true,
        duration: 1.0
      });
    }
  }, [center, zoom, map]);
  return null;
}

// Leaflet custom div icon to avoid marker image asset loading issues in Vite
const createCustomIcon = (status) => {
  const color = status === 'Completed' ? '#10b981' : (status === 'In Progress' ? '#f59e0b' : '#ef4444');
  return L.divIcon({
    html: `<div style="
      background-color: ${color}; 
      width: 18px; 
      height: 18px; 
      border-radius: 50%; 
      border: 3px solid white; 
      box-shadow: 0 0 10px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    "></div>`,
    className: 'custom-leaflet-marker',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
};

const Dashboard = () => {
  const [issues] = useState(mockIssues);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date'); // 'date', 'severity', 'complaints'
  
  // Map positioning state
  const [mapCenter, setMapCenter] = useState([17.376, 78.369]);
  const [mapZoom, setMapZoom] = useState(11);
  const [selectedIssueId, setSelectedIssueId] = useState(null);

  // Statistics calculations
  const totalIssues = issues.length;
  const pendingIssues = issues.filter(i => i.status === 'Pending').length;
  const inProgressIssues = issues.filter(i => i.status === 'In Progress').length;
  const completedIssues = issues.filter(i => i.status === 'Completed').length;
  const verifiedIssuesCount = issues.filter(i => i.aiVerified === 'Verified').length;
  const verificationRate = totalIssues > 0 ? Math.round((verifiedIssuesCount / totalIssues) * 100) : 0;

  // Filter and sort logic
  const filteredIssues = issues
    .filter(issue => {
      const matchesSearch = issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            issue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            issue.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || issue.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || issue.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'severity') {
        return b.aiSeverityScore - a.aiSeverityScore;
      }
      if (sortBy === 'complaints') {
        return b.complaintCount - a.complaintCount;
      }
      // default: date (newest first)
      return new Date(b.dateReported) - new Date(a.dateReported);
    });

  const handleIssueClick = (issue) => {
    setMapCenter([issue.location.lat, issue.location.lng]);
    setMapZoom(13);
    setSelectedIssueId(issue.id);
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 id="dashboard-title" style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>Civic Intel Dashboard</h1>
          <p className="text-gray-500" style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>Real-time civic monitoring and AI-verified complaints dispatch</p>
        </div>
        <div className="flex gap-2">
          <div className="glass-panel px-4 py-2 flex items-center gap-2 text-sm font-semibold" style={{ borderRadius: 'var(--radius-md)' }}>
            <span className="status-indicator active"></span>
            <span>Live System Updates</span>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="card p-4 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500 font-semibold mb-1">Total Reported</div>
            <div className="text-2xl font-bold">{totalIssues}</div>
          </div>
          <div className="p-3 rounded-lg text-primary-600" style={{ backgroundColor: 'var(--primary-50)' }}>
            <AlertTriangle size={24} />
          </div>
        </div>

        <div className="card p-4 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500 font-semibold mb-1">Pending Review</div>
            <div className="text-2xl font-bold text-red-600" style={{ color: 'var(--danger-600)' }}>{pendingIssues}</div>
          </div>
          <div className="p-3 rounded-lg text-red-600" style={{ backgroundColor: 'var(--danger-50)' }}>
            <Clock size={24} />
          </div>
        </div>

        <div className="card p-4 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500 font-semibold mb-1">In Progress</div>
            <div className="text-2xl font-bold text-yellow-600" style={{ color: 'var(--warning-600)' }}>{inProgressIssues}</div>
          </div>
          <div className="p-3 rounded-lg text-yellow-600" style={{ backgroundColor: 'var(--warning-50)' }}>
            <Loader2 size={24} className="animate-spin" />
          </div>
        </div>

        <div className="card p-4 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500 font-semibold mb-1">Resolved</div>
            <div className="text-2xl font-bold text-green-600" style={{ color: 'var(--success-600)' }}>{completedIssues}</div>
          </div>
          <div className="p-3 rounded-lg text-green-600" style={{ backgroundColor: 'var(--success-50)' }}>
            <CheckCircle size={24} />
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left: Map Card & Details */}
        <div style={{ gridColumn: 'span 2 / span 2', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card p-4 flex flex-col" style={{ height: '550px' }}>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <MapPin size={20} className="text-primary-600" /> Civic Issue Map (Hyderabad)
            </h3>
            <div className="flex-1 rounded-lg overflow-hidden border" style={{ position: 'relative', minHeight: '300px' }}>
              <MapContainer 
                center={mapCenter} 
                zoom={mapZoom} 
                style={{ width: '100%', height: '100%' }}
                scrollWheelZoom={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                <MapController center={mapCenter} zoom={mapZoom} />

                {issues.map(issue => (
                  <Marker 
                    key={issue.id} 
                    position={[issue.location.lat, issue.location.lng]}
                    icon={createCustomIcon(issue.status)}
                    eventHandlers={{
                      click: () => {
                        setSelectedIssueId(issue.id);
                      }
                    }}
                  >
                    <Popup>
                      <div style={{ maxWidth: '240px', fontFamily: 'Inter, sans-serif' }}>
                        <img 
                          src={issue.image} 
                          alt={issue.title} 
                          style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '4px', marginBottom: '8px' }} 
                        />
                        <h4 style={{ margin: '0 0 4px', fontSize: '14px', fontWeight: 'bold' }}>{issue.title}</h4>
                        <div style={{ display: 'flex', gap: '4px', marginBottom: '6px' }}>
                          <span className={`badge badge-${issue.priority.toLowerCase()}`} style={{ fontSize: '10px', padding: '2px 6px' }}>
                            {issue.priority}
                          </span>
                          <span style={{ 
                            fontSize: '10px', 
                            padding: '2px 6px', 
                            borderRadius: '9999px',
                            backgroundColor: issue.status === 'Completed' ? '#ecfdf5' : (issue.status === 'In Progress' ? '#fffbeb' : '#fef2f2'),
                            color: issue.status === 'Completed' ? '#047857' : (issue.status === 'In Progress' ? '#b45309' : '#b91c1c'),
                            fontWeight: '600'
                          }}>
                            {issue.status}
                          </span>
                        </div>
                        <p style={{ margin: '0 0 6px', fontSize: '12px', color: '#6b7280' }}>
                          {issue.description.substring(0, 80)}...
                        </p>
                        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '6px', display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
                          <span style={{ fontWeight: '500' }}>AI Severity: <strong style={{ color: '#4f46e5' }}>{issue.aiSeverityScore}%</strong></span>
                          <span style={{ color: '#9ca3af', marginLeft: 'auto' }}>{issue.category}</span>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
          
          {/* AI Verification Rate Panel */}
          <div className="card p-6 glass-panel flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-full text-indigo-700" style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)' }}>
                <Shield size={32} />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">AI-Powered Verification & Auditing</h3>
                <p className="text-sm text-gray-500">
                  Every issue is analyzed using computer vision and metadata filtering to identify duplicates, deepfakes, and spam reports.
                </p>
              </div>
            </div>
            <div className="text-center bg-white p-4 rounded-xl shadow-sm border" style={{ minWidth: '150px' }}>
              <div className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">AI Accuracy Rating</div>
              <div className="text-3xl font-extrabold text-indigo-600">{verificationRate}%</div>
              <div className="text-xs text-gray-400 mt-1">Verified Real Complaints</div>
            </div>
          </div>
        </div>

        {/* Right: Issues Sidebar Panel */}
        <div style={{ gridColumn: 'span 1 / span 1' }} className="flex flex-col gap-4">
          <div className="card p-4 flex flex-col" style={{ height: '708px' }}>
            <h3 className="text-lg font-bold mb-4">Issues & Dispatch</h3>
            
            {/* Search & Filters */}
            <div className="flex flex-col gap-3 mb-4">
              <div style={{ position: 'relative' }}>
                <input 
                  id="search-input"
                  type="text" 
                  className="form-input" 
                  placeholder="Search issues..." 
                  style={{ paddingLeft: '2.5rem' }}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search size={16} className="text-gray-400" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              </div>

              <div className="flex gap-2">
                <div className="flex-1">
                  <select 
                    id="category-filter"
                    className="form-input text-xs" 
                    style={{ padding: '0.5rem 2rem 0.5rem 0.75rem' }}
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    <option value="All">All Categories</option>
                    <option value="Roads">Roads</option>
                    <option value="Water">Water</option>
                    <option value="Sanitation">Sanitation</option>
                    <option value="Electricity">Electricity</option>
                  </select>
                </div>
                
                <div className="flex-1">
                  <select 
                    id="status-filter"
                    className="form-input text-xs" 
                    style={{ padding: '0.5rem 2rem 0.5rem 0.75rem' }}
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between border-t pt-2 mt-1">
                <span className="text-xs text-gray-500 font-medium">Sort by:</span>
                <div className="flex gap-2">
                  <button 
                    id="sort-date"
                    className={`btn text-xs px-2 py-1 rounded ${sortBy === 'date' ? 'btn-primary' : 'btn-outline'}`}
                    style={{ padding: '0.25rem 0.5rem' }}
                    onClick={() => setSortBy('date')}
                  >
                    Date
                  </button>
                  <button 
                    id="sort-severity"
                    className={`btn text-xs px-2 py-1 rounded ${sortBy === 'severity' ? 'btn-primary' : 'btn-outline'}`}
                    style={{ padding: '0.25rem 0.5rem' }}
                    onClick={() => setSortBy('severity')}
                  >
                    Severity
                  </button>
                  <button 
                    id="sort-complaints"
                    className={`btn text-xs px-2 py-1 rounded ${sortBy === 'complaints' ? 'btn-primary' : 'btn-outline'}`}
                    style={{ padding: '0.25rem 0.5rem' }}
                    onClick={() => setSortBy('complaints')}
                  >
                    Complaints
                  </button>
                </div>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto pr-1" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {filteredIssues.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-sm">
                  No issues match the search criteria.
                </div>
              ) : (
                filteredIssues.map(issue => (
                  <div 
                    key={issue.id} 
                    id={`issue-card-${issue.id}`}
                    className={`card p-3 cursor-pointer transition-all border-l-4 ${selectedIssueId === issue.id ? 'border-primary-500 shadow-md bg-gray-50' : 'hover:bg-gray-50'}`}
                    style={{ 
                      borderLeftColor: issue.status === 'Completed' ? '#10b981' : (issue.status === 'In Progress' ? '#f59e0b' : '#ef4444')
                    }}
                    onClick={() => handleIssueClick(issue)}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs text-gray-400 font-bold">{issue.id}</span>
                      <span className={`badge badge-${issue.priority.toLowerCase()}`} style={{ fontSize: '10px', padding: '2px 6px' }}>
                        {issue.priority}
                      </span>
                    </div>
                    
                    <h4 className="text-sm font-bold text-gray-900 mb-1" style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{issue.title}</h4>
                    <p className="text-xs text-gray-500 mb-2" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{issue.description}</p>
                    
                    <div className="flex justify-between items-center text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {new Date(issue.dateReported).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-primary-600">
                        Severity: {issue.aiSeverityScore}%
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
