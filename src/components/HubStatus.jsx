import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Wifi, Radio } from 'lucide-react';

export default function HubStatus() {
  return (
    <motion.div 
      className="glass-panel"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      style={{ marginTop: 'auto' }}
    >
      <div className="widget-header" style={{ marginBottom: '12px', paddingBottom: '8px' }}>
        <h2 className="widget-title" style={{ fontSize: '1rem' }}>
          <Cpu size={16} /> Hub Diagnostics
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="text-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Radio size={14} color="var(--accent-cyan)" /> Zigbee Mesh
          </div>
          <div style={{ display: 'flex', gap: '2px' }}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} style={{ width: 4, height: i * 3 + 4, background: i <= 4 ? 'var(--accent-cyan)' : 'var(--border-subtle)', borderRadius: 2 }} />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="text-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Wifi size={14} color="var(--accent-cyan)" /> LoRaWAN
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-green)' }}>Online</div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="text-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Cpu size={14} color="var(--accent-cyan)" /> Edge Processing
          </div>
          <div style={{ fontSize: '0.8rem' }}>14ms Latency</div>
        </div>
        
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '4px' }}>
          100% Local Processing &middot; Privacy Engaged
        </div>

      </div>
    </motion.div>
  );
}
