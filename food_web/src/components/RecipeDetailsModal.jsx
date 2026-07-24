import React, { useState, useEffect, useRef, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiX, FiHeart, FiShare2, FiClock, FiStar, FiChevronRight, 
  FiPlay, FiPause, FiRotateCcw, FiCheckSquare, FiAlertCircle,
  FiPrinter, FiYoutube, FiCpu, FiPlus, FiSmile, FiPercent
} from 'react-icons/fi';
import QRCode from 'qrcode';
import { RecipeContext } from '../context/RecipeContext';
import toast from 'react-hot-toast';

export default function RecipeDetailsModal({ recipe, onClose }) {
  if (!recipe) return null;

  const { 
    favorites, toggleFavorite, leftovers, getAiDetails, 
    addMissingIngredientsToShoppingList, shoppingList, addShoppingItem 
  } = useContext(RecipeContext);

  const [activeTab, setActiveTab] = useState('overview'); // overview, instructions, nutrition, timer
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [checkedIngredients, setCheckedIngredients] = useState({});
  
  // Timer States
  const [timerDuration, setTimerDuration] = useState(5 * 60); // 5 minutes default
  const [timeLeft, setTimeLeft] = useState(5 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerIntervalRef = useRef(null);

  const isFav = favorites.some(r => r.id === recipe.id);
  const aiDetails = getAiDetails(recipe);
  const nutrition = recipe.nutrition;

  // Generate QR Code on Load
  useEffect(() => {
    const url = `${window.location.origin}/recipe/${recipe.id}`;
    QRCode.toDataURL(url, { width: 120, margin: 1, color: { dark: '#09090b', light: '#ffffff' } }, (err, dataUrl) => {
      if (!err) setQrCodeUrl(dataUrl);
    });
  }, [recipe]);

  // Clean instructions into individual steps
  const instructionSteps = recipe.instructions
    ? recipe.instructions
        .split(/(?:\r?\n)+/)
        .map(step => step.trim())
        .filter(step => step.length > 5 && !step.toLowerCase().startsWith('step'))
    : [];

  // Timer Effect
  useEffect(() => {
    if (timerRunning) {
      timerIntervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setTimerRunning(false);
            clearInterval(timerIntervalRef.current);
            // Play alarm sound
            try {
              const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
              const osc = audioCtx.createOscillator();
              const gain = audioCtx.createGain();
              osc.connect(gain);
              gain.connect(audioCtx.destination);
              osc.type = 'sine';
              osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
              gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
              osc.start();
              osc.stop(audioCtx.currentTime + 1.5); // beep for 1.5s
            } catch (e) {
              console.log("Audio not supported or allowed", e);
            }
            toast.success("Timer finished! Food is ready!", { icon: '🔔', duration: 5000 });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [timerRunning]);

  const handleStartPause = () => {
    setTimerRunning(!timerRunning);
  };

  const handleReset = () => {
    setTimerRunning(false);
    setTimeLeft(timerDuration);
  };

  const adjustTimer = (amount) => {
    setTimerDuration(prev => {
      const next = Math.max(60, prev + amount);
      setTimeLeft(next);
      return next;
    });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleIngredientCheck = (ing) => {
    setCheckedIngredients(prev => ({
      ...prev,
      [ing]: !prev[ing]
    }));
  };

  const handleAddMissing = () => {
    addMissingIngredientsToShoppingList(recipe);
    toast.success("Missing ingredients added to Shopping List!", { icon: '🛒' });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    const url = `${window.location.origin}/recipe/${recipe.id}`;
    if (navigator.share) {
      navigator.share({
        title: recipe.name,
        text: `Look at this recipe: ${recipe.name}!`,
        url: url,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(url);
      toast.success("Recipe link copied!");
    }
  };

  const toggleFavoriteState = () => {
    toggleFavorite(recipe);
    if (!isFav) {
      toast.success(`Saved to Favorites!`, { icon: '❤️' });
    } else {
      toast.error(`Removed from Favorites.`);
    }
  };

  // Timer Circular progress bar ring calculation
  const timerCircleProgress = timerDuration > 0 ? (timeLeft / timerDuration) * 282.7 : 0; // r=45, C=2*pi*r=282.7

  // YouTube embed ID extractor
  const getYoutubeEmbedUrl = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  const youtubeEmbedUrl = getYoutubeEmbedUrl(recipe.youtube);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-lg flex items-center justify-center p-4 md:p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        transition={{ type: 'spring', damping: 25, stiffness: 180 }}
        className="w-full max-w-5xl bg-[#0d0d12] border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col print:border-0 print:shadow-none print:max-h-none print:bg-white print:text-black"
      >
        
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer no-print"
        >
          <FiX className="text-xl" />
        </button>

        {/* Print Card Layout Wrapper */}
        <div className="overflow-y-auto flex-1 p-0 print:overflow-visible">
          <div className="flex flex-col md:flex-row print:flex-col">
            
            {/* Left Column: Image, Quick Stats, AI Insight */}
            <div className="md:w-2/5 p-6 border-b md:border-b-0 md:border-r border-white/10 flex flex-col gap-6 print:w-full print:border-0">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-inner border border-white/5">
                <img 
                  src={recipe.image} 
                  alt={recipe.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12]/90 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h2 className="font-space font-bold text-2xl text-white tracking-tight">{recipe.name}</h2>
                  <p className="text-sm text-slate-400 font-medium">{recipe.category} • {recipe.area}</p>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="flex justify-between items-center gap-2 no-print">
                <button
                  onClick={toggleFavoriteState}
                  className={`flex-1 py-3 px-4 rounded-xl border flex items-center justify-center gap-2 text-sm font-semibold transition-all cursor-pointer ${
                    isFav 
                      ? 'bg-red-500/10 border-red-500/40 text-red-500 hover:bg-red-500/20' 
                      : 'bg-white/5 border-white/10 hover:border-white/20 text-slate-300 hover:text-white'
                  }`}
                >
                  <FiHeart className={isFav ? 'fill-red-500 text-red-500' : ''} />
                  {isFav ? 'Favorited' : 'Save'}
                </button>
                <button
                  onClick={handleShare}
                  className="w-12 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 hover:text-white text-slate-300 flex items-center justify-center cursor-pointer"
                  title="Share Link"
                >
                  <FiShare2 />
                </button>
                <button
                  onClick={handlePrint}
                  className="w-12 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 hover:text-white text-slate-300 flex items-center justify-center cursor-pointer"
                  title="Print Recipe"
                >
                  <FiPrinter />
                </button>
              </div>

              {/* Recipe metadata */}
              <div className="grid grid-cols-2 gap-4 bg-white/[0.01] border border-white/5 rounded-2xl p-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Prep Duration</span>
                  <span className="text-sm font-bold text-white flex items-center gap-1 font-mono">
                    <FiClock className="text-primary" /> {recipe.time} min
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Rating Score</span>
                  <span className="text-sm font-bold text-white flex items-center gap-1 font-mono">
                    <FiStar className="text-amber-400 fill-amber-400" /> {recipe.rating} / 5
                  </span>
                </div>
              </div>

              {/* QR Code and low waste indicator for print output */}
              <div className="hidden print:flex items-center gap-6 border-t border-slate-200 pt-6 mt-4">
                {qrCodeUrl && (
                  <img src={qrCodeUrl} alt="Recipe URL Link" className="w-24 h-24 border border-slate-200 rounded" />
                )}
                <div>
                  <h4 className="font-bold text-sm">Scan to view recipe online</h4>
                  <p className="text-xs text-slate-500">Includes interactive voice instructions, smart nutrition charts, and live cooking timer.</p>
                </div>
              </div>
            </div>

            {/* Right Column: Tabbed Information Area */}
            <div className="flex-1 p-6 flex flex-col gap-6 print:w-full">
              
              {/* Tab selector */}
              <div className="flex border-b border-white/10 no-print">
                {['overview', 'instructions', 'nutrition', 'timer'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 px-4 font-space text-sm font-semibold capitalize relative cursor-pointer ${
                      activeTab === tab ? 'text-primary' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div 
                        layoutId="activeModalTabIndicator"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-primary"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Contents */}
              <div className="flex-1 min-h-[300px]">

                {/* Tab: Overview (Ingredients & AI Match details) */}
                {activeTab === 'overview' && (
                  <div className="flex flex-col gap-6">
                    {/* AI Matching Info */}
                    {aiDetails.matchPercentage > 0 && (
                      <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-4 relative overflow-hidden">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shrink-0">
                          <FiCpu className="text-white text-xl" />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                          <h4 className="text-sm font-bold text-white font-space flex items-center gap-1.5 justify-center md:justify-start">
                            AI Leftover Match Analysis <span className="text-xs text-secondary font-mono">({aiDetails.matchPercentage}% Score)</span>
                          </h4>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{aiDetails.reason}</p>
                        </div>
                        <button
                          onClick={handleAddMissing}
                          className="px-4 py-2 text-xs font-semibold rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white shrink-0 cursor-pointer"
                        >
                          Add Missing Ingredients
                        </button>
                      </div>
                    )}

                    {/* Ingredients list */}
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-space font-bold text-white text-base">Required Ingredients</h3>
                        <span className="text-xs text-slate-500 font-medium">Check off leftovers you have</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-2">
                        {recipe.ingredients.map((ing, idx) => {
                          const isLeftover = leftovers.some(l => l.toLowerCase() === ing.toLowerCase() || ing.toLowerCase().includes(l.toLowerCase()));
                          const isChecked = checkedIngredients[ing] || isLeftover;
                          return (
                            <div 
                              key={idx}
                              onClick={() => toggleIngredientCheck(ing)}
                              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                                isChecked 
                                  ? 'bg-green-500/5 border-green-500/20 text-white' 
                                  : 'bg-white/[0.01] border-white/5 hover:bg-white/[0.02] text-slate-400'
                              }`}
                            >
                              <div className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all ${
                                isChecked ? 'bg-green-500 text-white' : 'border-2 border-white/15'
                              }`}>
                                {isChecked && <span className="text-xs">✓</span>}
                              </div>
                              <div className="flex-1 text-sm flex justify-between gap-2">
                                <span className={`font-semibold ${isChecked ? 'line-through opacity-70 text-slate-400' : ''}`}>
                                  {ing}
                                </span>
                                <span className="text-xs text-slate-500 font-medium font-mono">
                                  {recipe.measurements[idx]}
                                </span>
                              </div>
                              {isLeftover && (
                                <span className="px-1.5 py-0.5 rounded bg-green-500/10 text-[9px] text-green-400 font-bold border border-green-500/20">
                                  Matched
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* AI Cooking Tips */}
                    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col gap-2">
                      <h4 className="text-xs font-bold text-accent uppercase tracking-wider font-space">
                        LeftoverAI Chef's Recommendation Tips:
                      </h4>
                      <ul className="text-xs text-slate-400 flex flex-col gap-1.5 list-disc pl-4 leading-relaxed">
                        {aiDetails.cookingTips.map((tip, idx) => (
                          <li key={idx}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Tab: Instructions */}
                {activeTab === 'instructions' && (
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-2">
                      {instructionSteps.length > 0 ? (
                        instructionSteps.map((step, idx) => (
                          <div key={idx} className="flex gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/5">
                            <span className="w-6 h-6 rounded-lg bg-primary/20 border border-primary/30 text-primary flex items-center justify-center text-xs font-bold font-mono shrink-0">
                              {idx + 1}
                            </span>
                            <p className="text-sm text-slate-300 leading-relaxed flex-1">{step}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-slate-400 leading-relaxed p-4 bg-white/[0.01] border border-white/5 rounded-xl">
                          {recipe.instructions}
                        </p>
                      )}
                    </div>

                    {/* YouTube Video link */}
                    {youtubeEmbedUrl && (
                      <div className="no-print">
                        <h4 className="font-space font-bold text-white text-sm flex items-center gap-1.5 mb-2">
                          <FiYoutube className="text-red-500" /> Watch Video Tutorial
                        </h4>
                        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10">
                          <iframe
                            title={recipe.name}
                            src={youtubeEmbedUrl}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Tab: Nutrition */}
                {activeTab === 'nutrition' && (
                  <div className="flex flex-col gap-6">
                    <h3 className="font-space font-bold text-white text-base">Estimated Nutrition Dashboard</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      
                      {/* Calories */}
                      <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 text-center">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Calories</span>
                        <h4 className="text-2xl font-bold font-mono text-white mt-1">{nutrition.calories}</h4>
                        <span className="text-[10px] text-slate-400 mt-0.5">kcal / serving</span>
                      </div>

                      {/* Protein */}
                      <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 text-center">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Protein</span>
                        <h4 className="text-2xl font-bold font-mono text-accent mt-1">{nutrition.protein}g</h4>
                        <div className="w-full bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
                          <div className="bg-accent h-full rounded-full" style={{ width: `${Math.min(100, (nutrition.protein / 50) * 100)}%` }} />
                        </div>
                      </div>

                      {/* Carbs */}
                      <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 text-center">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Carbs</span>
                        <h4 className="text-2xl font-bold font-mono text-secondary mt-1">{nutrition.carbs}g</h4>
                        <div className="w-full bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
                          <div className="bg-secondary h-full rounded-full" style={{ width: `${Math.min(100, (nutrition.carbs / 120) * 100)}%` }} />
                        </div>
                      </div>

                      {/* Fat */}
                      <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 text-center">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Fat</span>
                        <h4 className="text-2xl font-bold font-mono text-primary mt-1">{nutrition.fat}g</h4>
                        <div className="w-full bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
                          <div className="bg-primary h-full rounded-full" style={{ width: `${Math.min(100, (nutrition.fat / 40) * 100)}%` }} />
                        </div>
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Progress Metrics for Fiber, Sugar, Water */}
                      {[['Fiber', nutrition.fiber, 'g', 'bg-green-500'], ['Sugar', nutrition.sugar, 'g', 'bg-amber-500'], ['Hydration', nutrition.water, 'ml', 'bg-cyan-500']].map(([label, val, unit, color]) => (
                        <div key={label} className="bg-white/[0.01] border border-white/5 rounded-xl p-3 flex justify-between items-center text-xs">
                          <span className="text-slate-400 font-semibold">{label}</span>
                          <span className="font-bold text-white font-mono">{val} {unit}</span>
                        </div>
                      ))}
                    </div>
                    
                    <p className="text-[10px] text-slate-500 leading-relaxed italic text-center">
                      *Nutritional values are calculated by LeftoverAI analysis model and are approximations based on ingredients list. Consult a professional nutritionist if checking strict dietary limits.
                    </p>
                  </div>
                )}

                {/* Tab: Cooking Timer */}
                {activeTab === 'timer' && (
                  <div className="flex flex-col items-center justify-center gap-6 p-4">
                    
                    {/* Modern circular timer visualizer */}
                    <div className="relative w-44 h-44 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="88" cy="88" r="45" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="6" fill="transparent" />
                        <circle 
                          cx="88" cy="88" r="45" 
                          stroke="#7C3AED" strokeWidth="6" fill="transparent" 
                          strokeDasharray="282.7"
                          strokeDashoffset={282.7 - timerCircleProgress}
                          strokeLinecap="round"
                          className="transition-all duration-300"
                        />
                      </svg>
                      <div className="absolute text-center">
                        <span className="text-3xl font-bold font-mono text-white tracking-wide">{formatTime(timeLeft)}</span>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">Time remaining</p>
                      </div>
                    </div>

                    {/* Adjust buttons */}
                    <div className="flex gap-2">
                      <button 
                        onClick={() => adjustTimer(-60)} 
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-300 cursor-pointer"
                      >
                        -1 min
                      </button>
                      <button 
                        onClick={() => adjustTimer(60)} 
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-300 cursor-pointer"
                      >
                        +1 min
                      </button>
                    </div>

                    {/* Controls */}
                    <div className="flex gap-4">
                      {/* Play/Pause */}
                      <button
                        onClick={handleStartPause}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-white transition-all shadow-lg cursor-pointer ${
                          timerRunning 
                            ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/10' 
                            : 'bg-primary hover:bg-primary-hover shadow-primary/20'
                        }`}
                      >
                        {timerRunning ? <FiPause className="text-xl" /> : <FiPlay className="text-xl ml-0.5" />}
                      </button>

                      {/* Reset */}
                      <button
                        onClick={handleReset}
                        className="w-12 h-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white cursor-pointer"
                      >
                        <FiRotateCcw className="text-lg" />
                      </button>
                    </div>

                  </div>
                )}

              </div>

            </div>

          </div>
        </div>

      </motion.div>
    </motion.div>
  );
}
