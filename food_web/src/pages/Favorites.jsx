import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiSearch, FiArrowRight } from 'react-icons/fi';
import { RecipeContext } from '../context/RecipeContext';
import RecipeCard from '../components/RecipeCard';
import RecipeDetailsModal from '../components/RecipeDetailsModal';
import { Link } from 'react-router-dom';

export default function Favorites() {
  const { favorites, selectedRecipe, setSelectedRecipe } = useContext(RecipeContext);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-28 flex flex-col gap-10 min-h-[80vh]">
      
      {/* Page Header */}
      <div className="flex flex-col gap-2">
        <span className="text-xs text-primary font-bold uppercase tracking-widest flex items-center gap-1.5 font-space">
          <FiHeart className="fill-primary" /> Curated Collection
        </span>
        <h1 className="font-space font-extrabold text-3xl sm:text-4xl text-white">Your Saved Recipes</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          You have bookmarked {favorites.length} {favorites.length === 1 ? 'recipe' : 'recipes'} for later.
        </p>
      </div>

      {/* Grid or Empty state */}
      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((recipe) => (
            <RecipeCard 
              key={recipe.id} 
              recipe={recipe} 
              onOpenDetails={() => setSelectedRecipe(recipe)} 
            />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full glass-card rounded-3xl p-16 text-center flex flex-col items-center justify-center gap-4 border border-white/5 shadow-premium"
        >
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-4xl shadow-inner mb-2">
            ❤️
          </div>
          <h3 className="font-space font-bold text-xl text-white">Your Bookmarks list is Empty</h3>
          <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
            Start exploring and tap the heart icon on any recipe card to save it here for quick access.
          </p>
          <Link to="/">
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold uppercase tracking-widest hover:scale-[1.02] shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2 cursor-pointer">
              Explore Recipes <FiArrowRight />
            </button>
          </Link>
        </motion.div>
      )}

      {/* Details modal overlay */}
      <AnimatePresence>
        {selectedRecipe && (
          <RecipeDetailsModal 
            recipe={selectedRecipe} 
            onClose={() => setSelectedRecipe(null)} 
          />
        )}
      </AnimatePresence>

    </div>
  );
}
