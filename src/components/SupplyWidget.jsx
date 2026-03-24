import React from 'react';
import { motion } from 'framer-motion';
import { Database, Clock, RefreshCw } from 'lucide-react';

export default function SupplyWidget({ tankLevel, setTankLevel }) {
  // Mock remaining time based on level
  const hoursRemaining = Math.max(0, Math.floor((tankLevel / 100) * 48)); // Assuming 100% = 48 hours
  const isCritical = tankLevel < 20;

  return (
    <motion.div 
      className="glass-panel"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="widget-header">
        <h2 className="widget-title">
          <Database size={20} color={isCritical ? "var(--text-primary)" : "var(--accent-blue)"} />
          Tank Supply
        </h2>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '24px' }}>
        
        {/* Tank Visualizer */}
         <div style={{ position: 'relative', width: '80px', height: '140px', background: 'var(--bg-main)', borderRadius: '8px', border: '2px solid var(--border-subtle)', overflow: 'hidden' }}>
          {/* Fluid Fill - Flat Colors */}
          <motion.div 
            style={{ 
              position: 'absolute', 
              bottom: 0, 
              left: 0, 
              width: '100%', 
              background: isCritical ? 'var(--text-primary)' : 'var(--accent-blue)',
              height: `${tankLevel}%`,
              transition: 'height 1s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: 'none'
            }}
          >
            {/* Animated Wave Surface */}
            <div style={{ position: 'absolute', top: '-10px', left: '0', width: '200%', height: '20px', background: 'inherit', borderRadius: '50%', opacity: 1, animation: 'wave 3s infinite linear' }} />
          </motion.div>
          
          {/* Percentage Text overlapping */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontWeight: '800', fontSize: '1.2rem', color: isCritical ? '#ffffff' : (tankLevel > 50 ? '#ffffff' : 'var(--text-primary)'), zIndex: 10 }}>
            {tankLevel}%
          </div>
        </div>

        {/* Info Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <div className="text-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={14} /> Est. Depletion Timer
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: isCritical ? 'var(--text-primary)' : 'var(--text-primary)', marginTop: '4px' }}>
              {hoursRemaining} <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>hrs</span>
            </div>
            <div className="text-sm">Based on Hist. Sunday Usage</div>
          </div>
          
          <div style={{ height: '2px', background: 'var(--border-subtle)' }} />
          
          <div>
            <div className="text-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <RefreshCw size={14} /> Smart Refill
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '4px', color: 'var(--text-primary)' }}>
              Scheduled Off-Peak (2:00 AM)
            </div>
          </div>
        </div>

      </div>

      <button 
        className={`glass-button ${isCritical ? 'primary' : ''}`} 
        style={{ width: '100%', justifyContent: 'center' }}
        onClick={() => setTankLevel(100)}
      >
        <RefreshCw size={16} /> Force Pump Refill Now
      </button>
      
    </motion.div>
  );
}
