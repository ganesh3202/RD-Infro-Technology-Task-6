import React, { useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiMic, FiMicOff, FiPlus, FiX, FiTrash2, FiAlertCircle } from 'react-icons/fi';
import { RecipeContext } from '../context/RecipeContext';
import toast from 'react-hot-toast';

const POPULAR_INGREDIENTS = [
  'Rice', 'Chicken', 'Egg', 'Tomato', 'Onion', 
  'Garlic', 'Pasta', 'Cheese', 'Beef', 'Potato',
  'Broccoli', 'Carrot', 'Lemon', 'Spinach', 'Mushroom'
];

export default function SearchSection() {
  const { 
    leftovers, 
    addLeftover, 
    removeLeftover, 
    clearLeftovers, 
    searchByLeftovers, 
    loading 
  } = useContext(RecipeContext);

  const [inputVal, setInputVal] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsListening(true);
        toast.success("Listening for ingredients...", { icon: '🎙️' });
      };

      rec.onend = () => {
        setIsListening(false);
      };

      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        // Split speech by spaces, commas, or "and"
        const words = transcript
          .replace(/\band\b/gi, ' ')
          .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, ' ')
          .split(/\s+/)
          .map(w => w.trim())
          .filter(w => w.length > 2);
        
        if (words.length > 0) {
          words.forEach(word => addLeftover(word));
          toast.success(`Added: ${words.join(', ')}`);
        } else {
          toast.error("Could not understand. Try saying ingredients clearly.");
        }
      };

      setRecognition(rec);
    }
  }, []);

  const handleVoiceSearch = () => {
    if (!recognition) {
      toast.error("Voice search is not supported on this browser.");
      return;
    }
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const handleAddIngredient = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    addLeftover(inputVal.trim());
    setInputVal('');
  };

  const handleSearchSubmit = () => {
    if (leftovers.length === 0) {
      toast.error("Please add at least one leftover ingredient to search.");
      return;
    }
    searchByLeftovers(leftovers);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6">
      {/* Search Input Bar */}
      <form onSubmit={handleAddIngredient} className="relative flex items-center gap-3">
        <div className="relative flex-1 group">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type a leftover ingredient (e.g., Rice, Tomato, Beef)..."
            className="w-full pl-12 pr-12 py-4 rounded-2xl glass-input text-white text-base shadow-premium"
          />
          <button
            type="button"
            onClick={handleVoiceSearch}
            className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
              isListening 
                ? 'bg-red-500/20 text-red-500 border border-red-500/40 animate-pulse' 
                : 'text-slate-400 hover:text-white bg-white/5 hover:bg-white/10'
            }`}
            title="Search with Voice"
          >
            {isListening ? <FiMicOff className="text-base" /> : <FiMic className="text-base" />}
          </button>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="px-5 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white flex items-center justify-center gap-2 font-medium cursor-pointer"
        >
          <FiPlus className="text-lg" />
          Add
        </motion.button>
      </form>

      {/* Chips Area */}
      <div className="w-full glass-card rounded-2xl p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-300 font-space flex items-center gap-2">
            Your Leftovers ({leftovers.length})
            {leftovers.length === 0 && (
              <span className="text-xs text-amber-500 font-normal flex items-center gap-1">
                <FiAlertCircle /> Pantry is empty
              </span>
            )}
          </span>
          {leftovers.length > 0 && (
            <button 
              type="button" 
              onClick={clearLeftovers} 
              className="text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <FiTrash2 /> Clear All
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 min-h-12 border border-dashed border-white/5 rounded-xl p-3 bg-white/[0.01]">
          <AnimatePresence>
            {leftovers.map((chip) => (
              <motion.div
                key={chip}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -10 }}
                className="pl-4 pr-2 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 flex items-center gap-2 text-sm font-medium text-white shadow-lg"
              >
                {chip}
                <button
                  type="button"
                  onClick={() => removeLeftover(chip)}
                  className="w-5 h-5 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-red-400 cursor-pointer"
                >
                  <FiX className="text-xs" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Action button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSearchSubmit}
          disabled={loading || leftovers.length === 0}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold tracking-wide uppercase text-xs shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? 'Searching Recipes...' : 'Generate Recipes with Leftovers'}
        </motion.button>
      </div>

      {/* Popular Suggestions */}
      <div className="flex flex-col gap-2">
        <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider font-space">
          Popular Ingredients
        </span>
        <div className="flex flex-wrap gap-2">
          {POPULAR_INGREDIENTS.map((item) => {
            const exists = leftovers.some(l => l.toLowerCase() === item.toLowerCase());
            return (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                key={item}
                type="button"
                onClick={() => exists ? removeLeftover(item) : addLeftover(item)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                  exists 
                    ? 'bg-primary/25 border-primary text-white shadow-md' 
                    : 'bg-white/5 border-white/10 hover:border-white/20 text-slate-400 hover:text-white'
                }`}
              >
                {item}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
