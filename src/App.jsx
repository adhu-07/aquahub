import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity } from 'lucide-react';
import Layout from './components/Layout';
import ZoneMap from './components/ZoneMap';
import SupplyWidget from './components/SupplyWidget';
import SafetyAlerts from './components/SafetyAlerts';
import ConservationEngine from './components/ConservationEngine';
import HubStatus from './components/HubStatus';
import AquaAI from './components/AquaAI';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // App State Data
  const [activeZones, setActiveZones] = useState(['Bathroom 2', 'Kitchen']);
  const [tankLevel, setTankLevel] = useState(68);
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'critical', title: 'Forgotten Tap Detected', message: 'High flow in Kitchen for 15+ mins. No motion detected.', action: 'Shut Off' },
    { id: 2, type: 'warning', title: 'Micro-Leak Possible', message: 'Continuous 0.5L/hr flow detected in Outdoor Pipe.', action: 'Inspect' }
  ]);
  const [mainValveOpen, setMainValveOpen] = useState(true);

  // Tab View Rendering
  const renderView = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="dashboard-grid"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="glass-panel" style={{ flex: 1, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between' }}>
                  <h3 style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Activity size={18} color="var(--accent-cyan)" /> Live Flow Heatmap
                  </h3>
                  <button className="glass-button" style={{ padding: '4px 12px', fontSize: '0.8rem' }} onClick={() => setActiveTab('zones')}>
                    Expand Map
                  </button>
                </div>
                <div style={{ flex: 1, position: 'relative' }}>
                  <ZoneMap activeZones={activeZones} setActiveZones={setActiveZones} />
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <SupplyWidget tankLevel={tankLevel} setTankLevel={setTankLevel} />
              <HubStatus />
            </div>
          </motion.div>
        );

      case 'zones':
        return (
          <motion.div 
            key="zones"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            style={{ height: '100%', width: '100%' }}
            className="glass-panel"
          >
            <ZoneMap activeZones={activeZones} setActiveZones={setActiveZones} />
          </motion.div>
        );

      case 'safety':
        return (
          <motion.div 
            key="safety"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            style={{ maxWidth: 800, margin: '0 auto', width: '100%' }}
          >
            <SafetyAlerts 
              alerts={alerts} 
              mainValveOpen={mainValveOpen} 
              setMainValveOpen={setMainValveOpen} 
              setAlerts={setAlerts}
            />
          </motion.div>
        );

      case 'conservation':
        return (
          <motion.div 
            key="conservation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ maxWidth: 600, margin: '0 auto', width: '100%' }}
          >
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <h2 className="heading-lg">Sustainability Coach</h2>
              <p className="text-secondary">Turn efficiency into a high score.</p>
            </div>
            <ConservationEngine />
          </motion.div>
        );

      case 'aqua-ai':
        return (
          <motion.div 
            key="aqua-ai"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{ height: '100%', width: '100%' }}
          >
            <AquaAI tankLevel={tankLevel} activeZones={activeZones} budgetUsed={78} />
          </motion.div>
        );
        
      default:
        return null;
    }
  };

  return (
    <>
      <div className="bg-animation"></div>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        <AnimatePresence mode="wait">
          {renderView()}
        </AnimatePresence>
      </Layout>
    </>
  );
}

export default App;
