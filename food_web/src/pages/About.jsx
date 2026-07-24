import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiPieChart, FiGlobe, FiSmile, FiShield, FiSliders } from 'react-icons/fi';

// Custom lightweight CountUp component using requestAnimationFrame for smooth animations
function CountUp({ end, duration = 2.5, decimals = 0 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(progress * end);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count.toFixed(decimals)}</span>;
}

export default function About() {
  const stats = [
    { value: 1.3, suffix: 'B', label: 'Tons of food wasted globally per year' },
    { value: 40, suffix: '%', label: 'Of all food produced is thrown away' },
    { value: 370, suffix: 'M', label: 'Tons of CO2 produced by food waste' },
    { value: 1500, suffix: '+$', label: 'Average yearly household savings' }
  ];

  const technologies = [
    { name: 'Vite React', desc: 'Next-gen lightning-fast dev server and tooling.' },
    { name: 'Tailwind CSS', desc: 'Highly extensible style utilities for glassmorphism UI.' },
    { name: 'Framer Motion', desc: 'Fluid layout states, mounts and transitions.' },
    { name: 'Web Speech API', desc: 'Native browser speech recognition for hands-free search.' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-28 flex flex-col gap-16 min-h-[80vh]">
      
      {/* 1. HERO MISSION */}
      <section className="text-center flex flex-col items-center gap-4 max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary"
        >
          Our Core Mission
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-space font-extrabold text-3xl sm:text-5xl text-white tracking-tight"
        >
          Ending Food Waste, <br />
          One Leftover at a Time
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm sm:text-base text-slate-400 leading-relaxed mt-2"
        >
          LeftoverAI is built on a simple philosophy: your refrigerator is not a graveyard for forgotten ingredients. By combining intelligent recipes, calorie tracking, and weekly planning, we help you save money, protect the planet, and cook delicious food.
        </motion.p>
      </section>

      {/* 2. STATS SECTION */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx}
            className="glass-card border border-white/5 rounded-3xl p-6 text-center shadow-lg relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
            <h2 className="font-space font-extrabold text-4xl text-gradient-purple">
              <CountUp end={stat.value} decimals={stat.value % 1 !== 0 ? 1 : 0} duration={2.5} />
              {stat.suffix}
            </h2>
            <p className="text-xs font-semibold text-slate-400 mt-2 leading-relaxed">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </section>

      {/* 3. BENEFITS GRID */}
      <section className="flex flex-col gap-8 border-t border-white/5 pt-16">
        <div className="text-center flex flex-col gap-2">
          <h2 className="font-space font-bold text-2xl text-white">Why Reduce Waste?</h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto">Sustainable practices create a ripple effect that benefits everyone.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="glass-card border border-white/5 rounded-2xl p-6 flex flex-col gap-4">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
              <FiGlobe className="text-lg" />
            </div>
            <h3 className="font-space font-bold text-base text-slate-200">Environmental Savings</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Decomposing food in landfills produces methane, a greenhouse gas 25x more potent than CO2. Using ingredients reduces farming supply pressure.
            </p>
          </div>

          <div className="glass-card border border-white/5 rounded-2xl p-6 flex flex-col gap-4">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <FiShield className="text-lg" />
            </div>
            <h3 className="font-space font-bold text-base text-slate-200">Economical Utility</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              The average family throws away roughly $1,500 of food yearly. Turning leftover proteins, carbs, and greens into meals preserves your budget.
            </p>
          </div>

          <div className="glass-card border border-white/5 rounded-2xl p-6 flex flex-col gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <FiSmile className="text-lg" />
            </div>
            <h3 className="font-space font-bold text-base text-slate-200">Creative Culinary Joy</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Leftover cooking challenges your creativity, helping you discover new ingredient pairings, quick shortcuts, and delicious custom sauces.
            </p>
          </div>

        </div>
      </section>

      {/* 4. TECH STACK AND DEVELOPER INFO */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-white/5 pt-16">
        {/* Tech list */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div>
            <h3 className="font-space font-bold text-xl text-white">System Technologies</h3>
            <p className="text-xs text-slate-400 mt-1">Built using industry-standard libraries for speed and animation fluidness.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {technologies.map((tech) => (
              <div key={tech.name} className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <FiCpu className="text-primary text-[10px]" /> {tech.name}
                </span>
                <span className="text-xs text-slate-400 leading-relaxed">{tech.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Project info card */}
        <div className="lg:col-span-4 glass-card border border-primary/20 bg-primary/[0.01] rounded-3xl p-6 flex flex-col gap-4 justify-between relative overflow-hidden shadow-lg">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] text-primary font-bold uppercase tracking-wider">LeftoverAI Engine</span>
            <h4 className="font-space font-bold text-lg text-white">Application Architecture</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Crafted as a premium low-waste cooking platform. Designed with dark themes, glassmorphism, responsive planning boards, and custom motion vector animations.
            </p>
          </div>
          <div className="text-[10px] text-slate-500 font-mono mt-4">
            Version 1.0.0 (Production Build)
          </div>
        </div>
      </section>

    </div>
  );
}
