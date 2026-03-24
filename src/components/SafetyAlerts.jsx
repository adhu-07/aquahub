import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ShieldCheck, Power, Info, BellRing } from 'lucide-react';

export default function SafetyAlerts({ alerts, mainValveOpen, setMainValveOpen, setAlerts }) {
  
  const dismissAlert = (id) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Main Valve Control Widget */}
      <motion.div 
        className="glass-panel"
        style={{ borderColor: mainValveOpen ? 'var(--border-subtle)' : 'var(--text-primary)', background: mainValveOpen ? 'var(--bg-panel)' : 'var(--bg-main)' }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="widget-header" style={{ marginBottom: '12px' }}>
          <h2 className="widget-title">
            <ShieldCheck size={20} color="var(--text-primary)" />
            Safety Master
          </h2>
          <div style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 800, background: mainValveOpen ? 'var(--bg-main)' : 'var(--text-primary)', color: mainValveOpen ? 'var(--text-primary)' : '#ffffff', border: '1px solid var(--border-subtle)' }}>
            {mainValveOpen ? 'SYSTEM ARMED' : 'VALVE CLOSED'}
          </div>
        </div>
        
        <p className="text-sm" style={{ marginBottom: '16px', fontWeight: 600 }}>Automatic shut-off enabled for bursts and leaks.</p>
        
        <button 
          className="glass-button" 
          style={{ width: '100%', justifyContent: 'center', background: mainValveOpen ? '#ffffff' : 'var(--text-primary)', color: mainValveOpen ? 'var(--text-primary)' : '#ffffff', borderColor: 'var(--text-primary)' }}
          onClick={() => setMainValveOpen(!mainValveOpen)}
        >
          <Power size={18} />
          {mainValveOpen ? 'Force Shut-Off Valve' : 'Re-Open Main Valve'}
        </button>
      </motion.div>

      {/* Live AI Alerts */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h3 className="widget-title" style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BellRing size={18} color="var(--accent-blue)" />
          Guardian AI Alerts
        </h3>
        
        <AnimatePresence>
          {alerts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm glass-panel"
              style={{ padding: '16px', textAlign: 'center', color: 'var(--text-secondary)', fontWeight: 600 }}
            >
              No anomalies detected. All secure.
            </motion.div>
          ) : (
            alerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, x: -50 }}
                className={`glass-panel ${alert.type === 'critical' ? 'alert-red' : ''}`}
                style={{ padding: '16px', background: alert.type === 'critical' ? 'var(--bg-main)' : '#ffffff' }}
              >
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div style={{ marginTop: '2px' }}>
                    {alert.type === 'critical' 
                      ? <AlertTriangle size={20} color="var(--text-primary)" />
                      : <Info size={20} color="var(--accent-blue)" />
                    }
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      {alert.title.toUpperCase()}
                    </h4>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: 1.5 }}>
                      {alert.message}
                    </p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {alert.type === 'critical' && (
                        <button className="glass-button primary" onClick={() => { setMainValveOpen(false); dismissAlert(alert.id); }} style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                          Shut Off Valve
                        </button>
                      )}
                      <button className="glass-button" onClick={() => dismissAlert(alert.id)} style={{ padding: '6px 12px', fontSize: '0.85rem', background: '#ffffff', borderColor: 'var(--border-subtle)' }}>
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
