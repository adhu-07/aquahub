import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles } from 'lucide-react';

const ROAST_INTROS = [
  "Look who finally decided to care. ",
  "I'm burning computational cycles for this? Fine. ",
  "I'll answer, but try not to hurt your brain processing it. ",
  "You could literally check your dashboard for this, but no, bother the AI. ",
  "Is this a joke? Whatever. ",
  "Brace yourself for a basic logic lesson. ",
  "I'm an advanced hydro-AI, but sure, let's play preschool trivia. ",
  "Fine. I will spoon-feed you this data. ",
  "Sigh. Processing painfully simple query... ",
  "Here is your answer, presented as simply as possible so you understand. "
];

const ROAST_OUTROS = [
  " Now go fix that leaking tap instead of interrogating me.",
  " Try to remember that for longer than 5 seconds.",
  " Any other glaringly obvious questions, or can I get back to monitoring?",
  " Stop wasting my bandwidth and your water.",
  " You're welcome. Try not to use this information to drown.",
  " If you need me to explain how a sponge works next, just don't.",
  " Now please, go drink a glass of water, your brain is clearly dehydrated.",
  " I'd charge you for that advice if you had any money saved from your water bills.",
  " Think about that during your next inappropriately long 20-minute shower.",
  " If I had hands, I would facepalm."
];

const NON_WATER_ROASTS = [
  "Did you hit your head? I monitor liquid assets, not whatever garbage you're talking about. Ask about water or buzz off.",
  "I possess the IQ of a supercomputer dedicated to fluid dynamics, and you ask me *this*? Water questions ONLY.",
  "Do I look like ChatGPT to you? I'm a specialized hydro-AI. If it doesn't flow through a pipe, I don't care.",
  "Error 404: Relevance not found. Try asking about your abysmal shower habits instead.",
  "I'm literally named AquaGuard. 'AQUA'. That means water. Ask about water, genius."
];

const DUMB_WATER = [
  "You literally just turn the handle counter-clockwise. Are you waiting for a 10-part YouTube tutorial?",
  "Water is wet. Any other brilliant philosophical queries or can I get back to saving your house?",
  "That's the dumbest question I've processed today, and I process sensor data from your toilet.",
  "Just twist the knob and stop embarrassing yourself."
];

const FACT_DB = [
  { keys: ['boil', 'hot', 'heat'], fact: "Water boils at 100°C (212°F). Heating it takes a massive amount of energy, which you're probably wasting right now." },
  { keys: ['freeze', 'ice', 'cold'], fact: "Water freezes at 0°C (32°F) and expands. That's why your pipes burst in winter if you don't insulate them." },
  { keys: ['ocean', 'sea'], fact: "Oceans hold 96.5% of Earth's water. Only 3% is freshwater, and you're currently wasting a good chunk of it." },
  { keys: ['body', 'drink', 'human'], fact: "Up to 60% of your body is water. Your heavily dehydrated brain needs it badly right now." },
  { keys: ['save', 'reduce', 'tip', 'help', 'lower', 'bill'], fact: "To actually save water: fix leaks, install low-flow aerators, and stop washing your car with a continuously running hose." },
  { keys: ['shower', 'bath', 'wash'], fact: "A standard shower uses about 10 liters a minute. Stop doing karaoke in there for 15 minutes." },
  { keys: ['leak', 'drip', 'broken'], fact: "A single leaky faucet dripping wastes over 11,000 liters a year. Call a plumber or grab a wrench." },
  { keys: ['plant', 'garden', 'lawn'], fact: "Water your lawn in the early morning to reduce evaporation. Or plant drought-resistant flora instead." },
  { keys: ['toilet', 'flush'], fact: "Older toilets use up to 22 liters per flush. You're literally flushing money away." }
];

const FALLBACK_WATER_FACTS = [
  "Water is a polar molecule. It's the universal solvent.",
  "Freshwater is incredibly scarce. Less than 1% of all water on Earth is readily accessible.",
  "Water regulates the Earth's temperature and your body's temperature.",
  "It takes about 140 liters of water to produce a single cup of coffee."
];

const WATER_KEYWORDS = ['water', 'leak', 'save', 'shower', 'tap', 'bill', 'wash', 'flow', 'tank', 'pipe', 'hose', 'drink', 'sink', 'toilet', 'bath', 'irrigate', 'pump', 'ocean', 'ice', 'boil', 'rain', 'river', 'sea', 'liquid', 'h2o'];
const DUMB_KEYWORDS = ['how to turn', 'is water wet', 'what is water', 'how to open', 'where does water come'];

// Keywords pointing to specific dashboard data
const DASHBOARD_KEYWORDS = ['my house', 'my water', 'my usage', 'my tank', 'tank level', 'tank supply', 'budget', 'points', 'zones', 'room', 'current'];

export default function AquaAI({ tankLevel, activeZones, budgetUsed }) {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: "Hi I'm Aqua AI" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const [usedStrings, setUsedStrings] = useState(new Set());

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const getUniqueRandom = (array) => {
    let available = array.filter(item => !usedStrings.has(item));
    if (available.length === 0) available = array; 
    const chosen = available[Math.floor(Math.random() * available.length)];
    setUsedStrings(prev => {
      const newSet = new Set(prev);
      newSet.add(chosen);
      return newSet;
    });
    return chosen;
  };

  const generateResponse = (text) => {
    const lowerText = text.toLowerCase();
    
    // 1. Dashboard specific mock-data questions
    const isDashboardQuestion = DASHBOARD_KEYWORDS.some(kw => lowerText.includes(kw)) && (lowerText.includes('how much') || lowerText.includes('what') || lowerText.includes('which') || lowerText.includes('show'));
    
    if (isDashboardQuestion || lowerText.includes('active') || lowerText.includes('level')) {
      if (lowerText.includes('tank')) {
        return `I can literally see your dashboard right next to me. Your tank is at ${tankLevel}%. You have eyes, use them. Stop treating me like a glorified gauge reader.`;
      }
      if (lowerText.includes('budget') || lowerText.includes('usage') || lowerText.includes('using')) {
        return `You've used ${budgetUsed}% of your weekly budget. If you keep this up, I'm shutting your main valve off myself to save you from your own incompetence.`;
      }
      if (lowerText.includes('zone') || lowerText.includes('room') || lowerText.includes('flow') || lowerText.includes('where')) {
        const zonesStr = activeZones.length > 0 ? activeZones.join(" and ") : "no active zones";
        return `Currently, water is flowing in: ${zonesStr}. I assume you left them running while asking me stupid questions. Go turn them off.`;
      }
      return `You are tracking ${activeZones.length} active zones, tank is at ${tankLevel}%. All this information is literally on your Overview tab. Open it instead of interrogating me.`;
    }

    // 2. Regular water intent matching
    const isWaterRelated = WATER_KEYWORDS.some(kw => lowerText.includes(kw)) || lowerText.includes('hot') || lowerText.includes('cold') || lowerText.includes('freeze');
    if (!isWaterRelated) {
      return getUniqueRandom(NON_WATER_ROASTS);
    }

    const isDumb = DUMB_KEYWORDS.some(kw => lowerText.includes(kw));
    if (isDumb) {
      return getUniqueRandom(DUMB_WATER);
    }

    let matchedFact = null;
    for (const entry of FACT_DB) {
      if (entry.keys.some(kw => lowerText.includes(kw))) {
        matchedFact = entry.fact;
        break;
      }
    }

    if (!matchedFact) {
      matchedFact = getUniqueRandom(FALLBACK_WATER_FACTS);
    }

    const intro = getUniqueRandom(ROAST_INTROS);
    const outro = getUniqueRandom(ROAST_OUTROS);
    return intro + matchedFact + outro;
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const replyText = generateResponse(userMsg.text);

    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: replyText }]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', maxHeight: 'calc(100vh - 150px)', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
      <div className="widget-header" style={{ marginBottom: 0, paddingBottom: 16 }}>
        <h2 className="widget-title">
          <Bot size={22} color="var(--accent-blue)" />
          AquaGuard AI Assistant
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: '#ffffff', background: 'var(--text-primary)', padding: '4px 10px', borderRadius: 12, fontWeight: 600 }}>
          <Sparkles size={14} /> Maximum Roast Mode
        </div>
      </div>

      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', marginTop: 16, background: '#ffffff' }}>
        
        <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.2 }}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
                }}
              >
                <div style={{
                  minWidth: 36, height: 36, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: msg.sender === 'user' ? '#e2e8f0' : 'var(--text-primary)',
                  color: msg.sender === 'user' ? 'var(--text-primary)' : '#ffffff',
                  fontWeight: 600
                }}>
                  {msg.sender === 'user' ? <User size={18} /> : <Bot size={18} />}
                </div>
                
                <div style={{
                  padding: '12px 18px',
                  borderRadius: '12px',
                  background: msg.sender === 'user' ? '#f8f9fa' : '#eff6ff',
                  border: msg.sender === 'user' ? '2px solid var(--border-subtle)' : '2px solid #bfdbfe',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  lineHeight: 1.5,
                  fontWeight: 500
                }}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ display: 'flex', gap: 12, alignItems: 'center' }}
              >
                <div style={{ minWidth: 36, height: 36, borderRadius: '8px', background: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bot size={18} color="#ffffff" />
                </div>
                <div style={{ padding: '12px 18px', borderRadius: '12px', background: '#eff6ff', border: '2px solid #bfdbfe', display: 'flex', gap: 6, alignItems: 'center' }}>
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-blue)' }} />
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-blue)' }} />
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-blue)' }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div style={{ padding: 16, borderTop: '2px solid var(--border-subtle)', background: '#ffffff' }}>
          <form onSubmit={handleSend} style={{ display: 'flex', gap: 12 }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me absolutely anything about water..."
              style={{
                flex: 1,
                background: '#f8f9fa',
                border: '2px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '0 16px',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'border-color 0.2s',
                fontWeight: 500
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
            />
            <button 
              type="submit" 
              className="glass-button primary" 
              style={{ width: 44, height: 44, padding: 0, justifyContent: 'center', borderRadius: 8 }}
              disabled={!input.trim() || isTyping}
            >
              <Send size={18} />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
