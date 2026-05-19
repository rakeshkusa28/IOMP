import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, AlertTriangle, ShieldCheck, PieChart, Info, Map as MapIcon } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside style={{
      width: '280px',
      backgroundColor: '#111827',
      color: 'white',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '4px 0 10px rgba(0,0,0,0.1)',
      zIndex: 100
    }}>
      <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid #374151' }}>
        <h1 style={{ color: 'white', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ShieldCheck className="text-primary-500" size={28} color="#6366f1" />
          Civic<span style={{ color: '#6366f1' }}>Intel</span>
        </h1>
        <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.5rem' }}>
          AI-Powered Issue & Response System
        </p>
      </div>

      <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <NavLink 
          to="/" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
            borderRadius: '0.5rem', color: isActive ? 'white' : '#d1d5db',
            backgroundColor: isActive ? '#374151' : 'transparent',
            transition: 'all 0.2s'
          })}
        >
          <LayoutDashboard size={20} /> Dashboard
        </NavLink>
        
        <NavLink 
          to="/report" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
            borderRadius: '0.5rem', color: isActive ? 'white' : '#d1d5db',
            backgroundColor: isActive ? '#374151' : 'transparent',
            transition: 'all 0.2s'
          })}
        >
          <AlertTriangle size={20} /> Report Issue
        </NavLink>
        
        <NavLink 
          to="/admin" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
            borderRadius: '0.5rem', color: isActive ? 'white' : '#d1d5db',
            backgroundColor: isActive ? '#374151' : 'transparent',
            transition: 'all 0.2s'
          })}
        >
          <MapIcon size={20} /> Municipal Panel
        </NavLink>
        
        <NavLink 
          to="/budget" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', 
            borderRadius: '0.5rem', color: isActive ? 'white' : '#d1d5db',
            backgroundColor: isActive ? '#374151' : 'transparent',
            transition: 'all 0.2s'
          })}
        >
          <PieChart size={20} /> Budget Transparency
        </NavLink>
      </nav>

      <div style={{ padding: '1.5rem', borderTop: '1px solid #374151' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9ca3af', fontSize: '0.875rem' }}>
          <Info size={16} /> <span>Public Portal (No Login)</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
