import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Map, ShieldAlert, Target, Bell, Settings, User, Bot } from 'lucide-react';

export default function Layout({ children, activeTab, setActiveTab }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const TABS = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'zones', label: 'Zones Map', icon: Map },
    { id: 'safety', label: 'Safety', icon: ShieldAlert },
    { id: 'conservation', label: 'Coach', icon: Target },
    { id: 'aqua-ai', label: 'Aqua AI', icon: Bot },
  ];

  return (
    <div className="app-container">
      {/* Tablet/Desktop Sidebar */}
      <aside className="app-sidebar">
        <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 40 }}>
          <span style={{ fontWeight: 'bold', color: '#fff', fontSize: '1.2rem' }}>AQ</span>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          {TABS.map(tab => (
            <button 
              key={tab.id} 
              className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={24} />
              <span className="nav-label">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <button className="nav-item" style={{ height: 40 }}>
            <Settings size={20} />
          </button>
        </div>
      </aside>

      {/* Main App Canvas */}
      <main className="app-main">
        {/* Top Header */}
        <header className="app-header">
          <div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 600, margin: 0 }} className="text-gradient">
              {TABS.find(t => t.id === activeTab)?.label}
            </h1>
            <div className="text-sm">Smart Home Hub &middot; Kochi</div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 600, fontSize: '1.2rem' }}>
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
              </div>
              <div className="text-sm">{time.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}</div>
            </div>
            <div style={{ width: '1px', height: '30px', background: 'var(--border-subtle)' }} />
            <button className="glass-button" style={{ padding: 8, borderRadius: '50%' }}>
              <Bell size={20} />
            </button>
            <button className="glass-button" style={{ padding: 8, borderRadius: '50%' }}>
              <User size={20} />
            </button>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="app-content">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="mobile-bottom-nav">
        {TABS.map(tab => (
          <div 
            key={tab.id}
            className={`mobile-nav-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon size={22} />
            <span>{tab.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
