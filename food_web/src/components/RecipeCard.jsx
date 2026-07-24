import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiClock, FiStar, FiShare2, FiArrowRight, FiSmile } from 'react-icons/fi';
import { RecipeContext } from '../context/RecipeContext';
import toast from 'react-hot-toast';

export default function RecipeCard({ recipe, onOpenDetails }) {
  const { favorites, toggleFavorite, getAiDetails } = useContext(RecipeContext);
  
  const isFav = favorites.some(r => r.id === recipe.id);
  const aiDetails = getAiDetails(recipe);

  const handleShare = (e) => {
    e.stopPropagation();
    const url = `${window.location.origin}/recipe/${recipe.id}`;
    if (navigator.share) {
      navigator.share({
        title: recipe.name,
        text: `Check out this delicious recipe: ${recipe.name}!`,
        url: url,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(url);
      toast.success("Recipe link copied to clipboard!");
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(recipe);
    if (!isFav) {
      toast.success(`Saved ${recipe.name} to Favorites!`, { icon: '❤️' });
    } else {
      toast.error(`Removed ${recipe.name} from Favorites.`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, cubicBezier: [0.25, 1, 0.5, 1] }}
      className="glass-card rounded-2xl overflow-hidden flex flex-col h-full group relative cursor-pointer shadow-lg border border-white/5 hover:border-primary/20 hover:shadow-primary/10 transition-all duration-300"
      onClick={onOpenDetails}
    >
      {/* Recipe Image with Badge overlay */}
      <div className="relative aspect-video w-full overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        {/* Glow vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
        
        {/* Category & Area Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[10px] font-bold text-slate-300 uppercase tracking-wider border border-white/10">
            {recipe.category}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[10px] font-bold text-slate-300 uppercase tracking-wider border border-white/10">
            {recipe.area}
          </span>
        </div>

        {/* Favorite Action Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 hover:border-red-500/40 flex items-center justify-center text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
        >
          <FiHeart className={`text-base ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
        </motion.button>

        {/* Match score bar for Leftover relevance */}
        {aiDetails.matchPercentage > 0 && (
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-primary/20 backdrop-blur-md border border-primary/30 rounded-xl px-3 py-1.5 text-xs text-white">
            <span className="font-space font-semibold flex items-center gap-1.5">
              <FiSmile className="text-secondary animate-bounce" /> Match Ratio
            </span>
            <span className="font-bold text-secondary font-mono">{aiDetails.matchPercentage}%</span>
          </div>
        )}
      </div>

      {/* Details Area */}
      <div className="p-5 flex-1 flex flex-col gap-4">
        {/* Title */}
        <div className="flex-1">
          <div className="flex items-center gap-1.5 mb-1.5">
            {/* Stars */}
            <div className="flex items-center text-amber-400 text-xs">
              <FiStar className="fill-amber-400 text-amber-400 mr-1" />
              <span className="font-bold text-white text-xs">{recipe.rating}</span>
            </div>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className={`text-[10px] font-bold uppercase ${
              recipe.difficulty === 'Easy' ? 'text-green-400' : recipe.difficulty === 'Medium' ? 'text-amber-400' : 'text-red-400'
            }`}>
              {recipe.difficulty}
            </span>
          </div>
          <h4 className="font-space font-bold text-white text-lg group-hover:text-primary transition-colors line-clamp-1 leading-snug">
            {recipe.name}
          </h4>
        </div>

        {/* Nutritional & Prep Stats */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/5 text-center bg-white/[0.01] rounded-xl">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-medium">Prep Time</span>
            <span className="text-xs font-bold text-slate-200 flex items-center justify-center gap-1 mt-0.5 font-mono">
              <FiClock className="text-slate-400 text-[10px]" /> {recipe.time}m
            </span>
          </div>
          <div className="flex flex-col border-x border-white/5">
            <span className="text-[10px] text-slate-400 font-medium">Calories</span>
            <span className="text-xs font-bold text-secondary mt-0.5 font-mono">
              {recipe.nutrition.calories} kcal
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 font-medium">Protein</span>
            <span className="text-xs font-bold text-accent mt-0.5 font-mono">
              {recipe.nutrition.protein}g
            </span>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="flex items-center justify-between mt-auto">
          {/* Share */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
            className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Share Recipe"
          >
            <FiShare2 className="text-sm" />
          </motion.button>

          {/* Details CTA */}
          <span className="text-xs font-semibold text-slate-300 group-hover:text-primary flex items-center gap-1.5 transition-colors font-space">
            View Details <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
