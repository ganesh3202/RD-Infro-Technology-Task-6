import React, { useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiAlertTriangle, FiCheckCircle, FiInfo, FiZap } from 'react-icons/fi';
import { RecipeContext } from '../context/RecipeContext';

export default function AiRecommendation() {
  const { recipes, leftovers, getAiDetails, loading } = useContext(RecipeContext);
  const [typedReason, setTypedReason] = useState('');
  const [bestMatch, setBestMatch] = useState(null);
  
  useEffect(() => {
    if (recipes.length > 0) {
      // Find recipe with highest match percentage
      const evaluated = recipes.map(r => ({
        recipe: r,
        ai: getAiDetails(r)
      }));
      evaluated.sort((a, b) => b.ai.matchPercentage - a.ai.matchPercentage);
      setBestMatch(evaluated[0]);
    } else {
      setBestMatch(null);
    }
  }, [recipes, leftovers]);

  // Typing animation for the AI reason
  useEffect(() => {
    if (!bestMatch) {
      setTypedReason("Welcome to LeftoverAI! Add your refrigerator leftovers above, and I'll analyze recipes to find the perfect match with the least waste.");
      return;
    }

    const fullReason = bestMatch.ai.reason;
    setTypedReason('');
    let i = 0;
    const interval = setInterval(() => {
      setTypedReason(prev => prev + fullReason.charAt(i));
      i++;
      if (i >= fullReason.length) {
        clearInterval(interval);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [bestMatch]);

  const matchScore = bestMatch ? bestMatch.ai.matchPercentage : 0;
  const confidenceScore = bestMatch ? bestMatch.ai.confidenceScore : 0;
  
  // Circumference for circular progress (r = 40, C = 2 * pi * r = 251.3)
  const strokeDashoffsetMatch = 251.3 - (251.3 * matchScore) / 100;
  const strokeDashoffsetConfidence = 251.3 - (251.3 * confidenceScore) / 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto glass-card rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden shadow-premium"
    >
      {/* Decorative neon blur blob */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-10" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-secondary/20 rounded-full blur-3xl -z-10" />

      {/* Left side: AI Assistant Icon and typing text */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30 relative">
            <FiCpu className="text-white text-2xl animate-pulse" />
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-[#09090B] rounded-full" />
          </div>
          <div>
            <h3 className="font-space font-bold text-lg text-white flex items-center gap-1.5">
              LeftoverAI Chef <FiZap className="text-secondary animate-bounce text-sm" />
            </h3>
            <p className="text-xs text-slate-400">Low-Waste Assistant • Online</p>
          </div>
        </div>

        {/* AI Typing Box */}
        <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-2xl p-5 min-h-[120px] flex items-start text-sm text-slate-300 leading-relaxed font-mono relative">
          {loading ? (
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 rounded-full bg-primary animate-bounce" />
              <span className="text-xs text-slate-400 font-sans ml-2">Calculating leftover overlap ratios...</span>
            </div>
          ) : (
            <p>
              {typedReason}
              <span className="inline-block w-1.5 h-4 bg-primary ml-1 animate-pulse" />
            </p>
          )}
        </div>
      </div>

      {/* Right side: AI Metrics dashboard (only shown if a match exists) */}
      <div className="md:w-72 flex flex-col gap-6 items-center justify-center border-t md:border-t-0 md:border-l border-white/5 pt-6 md:pt-0 md:pl-8">
        <div className="grid grid-cols-2 gap-6 w-full">
          {/* Match Score Ring */}
          <div className="flex flex-col items-center gap-2">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="48" cy="48" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                <circle 
                  cx="48" cy="48" r="40" 
                  stroke="url(#matchGrad)" strokeWidth="6" fill="transparent" 
                  strokeDasharray="251.3"
                  strokeDashoffset={strokeDashoffsetMatch}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="matchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute text-center">
                <span className="text-xl font-bold font-space text-white">{matchScore}%</span>
                <p className="text-[9px] text-slate-500 font-space uppercase">Match</p>
              </div>
            </div>
          </div>

          {/* Confidence Score Ring */}
          <div className="flex flex-col items-center gap-2">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="48" cy="48" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                <circle 
                  cx="48" cy="48" r="40" 
                  stroke="url(#confGrad)" strokeWidth="6" fill="transparent" 
                  strokeDasharray="251.3"
                  strokeDashoffset={strokeDashoffsetConfidence}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="confGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#EF4444" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute text-center">
                <span className="text-xl font-bold font-space text-white">{confidenceScore}%</span>
                <p className="text-[9px] text-slate-500 font-space uppercase">Confidence</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Highlight Info */}
        {bestMatch ? (
          <div className="w-full bg-white/[0.01] border border-white/5 rounded-xl p-3 flex flex-col gap-1.5 text-xs text-slate-400">
            <div className="flex justify-between items-center text-slate-300">
              <span className="font-semibold">Recommended Dish:</span>
              <span className="text-secondary font-semibold font-space text-right line-clamp-1">{bestMatch.recipe.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Ingredients matched:</span>
              <span className="text-green-400 font-bold">{bestMatch.ai.matchingIngredients.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Missing/Shopping list:</span>
              <span className="text-red-400 font-bold">{bestMatch.ai.missingIngredients.length}</span>
            </div>
          </div>
        ) : (
          <div className="w-full bg-white/[0.01] border border-white/5 rounded-xl p-3 flex items-center gap-2 text-xs text-slate-400">
            <FiInfo className="text-primary text-base shrink-0" />
            <span>I'm ready to find recipes when you add ingredients.</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
