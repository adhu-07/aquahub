import React from 'react';
import { motion } from 'framer-motion';
import { Target, Award, Gift, Lightbulb } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export default function ConservationEngine() {
  const budgetUsed = 78; // %
  const currentUsage = 430; // Liters
  const budgetTotal = 550; // Liters
  
  return (
    <motion.div 
      style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="glass-panel">
        <div className="widget-header">
          <h2 className="widget-title">
            <Target size={20} color="var(--text-primary)" />
            Water Budget
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-primary)', fontWeight: 800 }}>
            <Award size={16} /> 2,450 Pts
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '80px', height: '80px' }}>
            <CircularProgressbar 
              value={budgetUsed} 
              text={`${budgetUsed}%`} 
              styles={buildStyles({
                pathColor: 'var(--accent-blue)',
                textColor: 'var(--text-primary)',
                trailColor: 'var(--border-subtle)',
                textSize: '24px'
              })}
            />
          </div>
          <div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{currentUsage} L</div>
            <div className="text-sm">of {budgetTotal} L weekly goal</div>
            <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#ffffff', background: 'var(--accent-blue)', padding: '4px 8px', borderRadius: '4px', display: 'inline-block', fontWeight: 600 }}>
              Beat Last Week (-12%)
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel">
        <h3 className="widget-title" style={{ fontSize: '1.1rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Lightbulb size={18} color="var(--accent-blue)" />
          AI Recommendations
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ background: 'var(--bg-main)', padding: '12px', borderLeft: '4px solid var(--text-primary)', borderRadius: '0 8px 8px 0' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: '4px', color: 'var(--text-primary)' }}>KITCHEN EFFICIENCY</h4>
            <p className="text-sm">You use 40L/day for dishes. Switching to a 'fill-and-rinse' method could save 15L.</p>
          </div>
          
          <div style={{ background: 'var(--bg-main)', padding: '12px', borderLeft: '4px solid var(--accent-blue)', borderRadius: '0 8px 8px 0' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: '4px', color: 'var(--text-primary)' }}>SHOWER LIMITS</h4>
            <p className="text-sm">Showers averaging 12 mins. Reducing to 10 mins saves 500L/month.</p>
          </div>
        </div>
      </div>

      <button className="glass-button" style={{ justifyContent: 'center', background: '#ffffff', borderColor: 'var(--text-primary)' }}>
        <Gift size={18} color="var(--text-primary)" />
        Redeem Green Points
      </button>

    </motion.div>
  );
}
