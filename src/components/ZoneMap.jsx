import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplet, RefreshCcw } from 'lucide-react';

const ZONES = [
  { id: 'Kitchen', x: 20, y: 30, width: 30, height: 40, baseFlow: 15 },
  { id: 'Bathroom 1', x: 60, y: 15, width: 25, height: 25, baseFlow: 45 },
  { id: 'Bathroom 2', x: 60, y: 45, width: 25, height: 25, baseFlow: 45 },
  { id: 'Bathroom 3', x: 20, y: 75, width: 20, height: 20, baseFlow: 40 },
  { id: 'Laundry', x: 60, y: 75, width: 25, height: 20, baseFlow: 60 },
  { id: 'Outdoor', x: 85, y: 40, width: 15, height: 55, baseFlow: 30 }
];

export default function ZoneMap({ activeZones, setActiveZones }) {
  const [hoveredZone, setHoveredZone] = useState(null);

  const toggleZone = (id) => {
    setActiveZones(prev => 
      prev.includes(id) ? prev.filter(z => z !== id) : [...prev, id]
    );
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', background: 'var(--bg-main)', borderRadius: '8px', border: '2px solid var(--border-subtle)', overflow: 'hidden' }}>
      
      {/* Floor Plan Background grid */}
      <svg width="100%" height="100%" style={{ position: 'absolute', opacity: 0.05 }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--text-primary)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Simulated Floor Plan */}
      <div style={{ position: 'absolute', top: '10%', left: '10%', right: '10%', bottom: '10%', border: '2px solid var(--border-subtle)', borderRadius: '8px', background: '#ffffff' }}>
        {ZONES.map((zone) => {
          const isActive = activeZones.includes(zone.id);
          const isHovered = hoveredZone === zone.id;
          
          return (
            <motion.div
              key={zone.id}
              onClick={() => toggleZone(zone.id)}
              onMouseEnter={() => setHoveredZone(zone.id)}
              onMouseLeave={() => setHoveredZone(null)}
              style={{
                position: 'absolute',
                left: `${zone.x}%`,
                top: `${zone.y}%`,
                width: `${zone.width}%`,
                height: `${zone.height}%`,
                border: isActive ? '2px solid var(--accent-blue)' : '2px solid var(--border-subtle)',
                background: isActive ? '#eff6ff' : '#ffffff',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'none',
                transition: 'all 0.2s ease'
              }}
              whileHover={{ scale: 1.02 }}
            >
              <div style={{ fontWeight: 700, color: isActive ? 'var(--accent-blue)' : 'var(--text-secondary)' }}>
                {zone.id}
              </div>
              
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', color: 'var(--accent-blue)' }}
                  >
                    <Droplet size={14} fill="currentColor" />
                    <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>{zone.baseFlow} L/m</span>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {isActive && (
                <div style={{ position: 'absolute', bottom: '8px', fontSize: '0.7rem', color: 'var(--accent-blue)', background: '#dbeafe', padding: '2px 6px', borderRadius: '4px', fontWeight: 600 }}>
                  Attribution: {zone.id === 'Kitchen' ? 'Dishwashing' : zone.id.includes('Bathroom') ? 'Shower Active' : 'Operation'}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', bottom: '20px', left: '20px', display: 'flex', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600 }}>
          <div style={{ width: 12, height: 12, borderRadius: '2px', background: 'var(--accent-blue)' }}></div>
          <span>Active Flow</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
          <div style={{ width: 12, height: 12, borderRadius: '2px', background: '#ffffff', border: '2px solid var(--border-subtle)' }}></div>
          <span>Idle</span>
        </div>
      </div>
      
      <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
        <button className="glass-button" onClick={() => setActiveZones([])} style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
          <RefreshCcw size={14} /> Clear All
        </button>
      </div>

    </div>
  );
}
