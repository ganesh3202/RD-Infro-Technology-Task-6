import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiPlus, FiTrash2, FiClock, FiActivity, FiArrowRight, FiSmile, FiEye, FiX } from 'react-icons/fi';
import { RecipeContext } from '../context/RecipeContext';
import RecipeDetailsModal from '../components/RecipeDetailsModal';
import toast from 'react-hot-toast';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MEALS = ['Breakfast', 'Lunch', 'Dinner'];

export default function MealPlanner() {
  const { 
    mealPlanner, addToMealPlan, removeFromMealPlan, 
    favorites, recipes, selectedRecipe, setSelectedRecipe 
  } = useContext(RecipeContext);

  const [activeDaySelector, setActiveDaySelector] = useState(null); // { day, mealType }
  
  // Calculate total macros for planned meals
  const calculateTotalPlanMacros = () => {
    let calories = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;
    let mealCount = 0;

    DAYS.forEach(day => {
      MEALS.forEach(meal => {
        const dish = mealPlanner[day]?.[meal];
        if (dish) {
          calories += dish.nutrition.calories;
          protein += dish.nutrition.protein;
          carbs += dish.nutrition.carbs;
          fat += dish.nutrition.fat;
          mealCount++;
        }
      });
    });

    return { calories, protein, carbs, fat, mealCount };
  };

  const macros = calculateTotalPlanMacros();

  const handleSelectRecipe = (recipe) => {
    if (!activeDaySelector) return;
    const { day, mealType } = activeDaySelector;
    addToMealPlan(day, mealType, recipe);
    setActiveDaySelector(null);
    toast.success(`Planned ${recipe.name} for ${day} ${mealType}!`, { icon: '📅' });
  };

  const handleRemoveMeal = (day, mealType, name) => {
    removeFromMealPlan(day, mealType);
    toast.error(`Removed ${name} from ${day} ${mealType}`);
  };

  // Combine favorites and search results to offer as options to plan
  const planOptions = [...favorites];
  recipes.forEach(r => {
    if (!planOptions.some(p => p.id === r.id)) {
      planOptions.push(r);
    }
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-28 flex flex-col gap-10 min-h-[80vh]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs text-secondary font-bold uppercase tracking-widest flex items-center gap-1.5 font-space">
            <FiCalendar /> Meal Calendar
          </span>
          <h1 className="font-space font-extrabold text-3xl sm:text-4xl text-white">Weekly Meal Planner</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Schedule your breakfasts, lunches, and dinners to reduce prep stress and food waste.
          </p>
        </div>

        {/* Macro Summary Dashboard */}
        {macros.mealCount > 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card border border-primary/20 rounded-2xl p-4 flex gap-6 text-center shadow-lg"
          >
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Scheduled Meals</span>
              <span className="text-lg font-bold text-white font-mono">{macros.mealCount} / 21</span>
            </div>
            <div className="border-l border-white/10 pl-6">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Est. Calories</span>
              <span className="text-lg font-bold text-secondary font-mono">{macros.calories} kcal</span>
            </div>
            <div className="border-l border-white/10 pl-6">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Est. Protein</span>
              <span className="text-lg font-bold text-accent font-mono">{macros.protein}g</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Grid Layout of Days */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {DAYS.map((day) => (
          <div key={day} className="glass-card border border-white/5 rounded-2xl p-5 flex flex-col gap-4">
            <h3 className="font-space font-bold text-base text-slate-200 border-b border-white/5 pb-2">
              {day}
            </h3>
            
            <div className="flex flex-col gap-3">
              {MEALS.map((mealType) => {
                const dish = mealPlanner[day]?.[mealType];
                return (
                  <div key={mealType} className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{mealType}</span>
                    
                    {dish ? (
                      <div className="glass-card bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 rounded-xl p-3 flex items-center justify-between gap-3 group relative overflow-hidden">
                        <div className="flex items-center gap-3 min-w-0 cursor-pointer" onClick={() => setSelectedRecipe(dish)}>
                          <img src={dish.image} alt={dish.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-white truncate leading-tight group-hover:text-primary transition-colors">{dish.name}</h4>
                            <span className="text-[9px] text-slate-400 font-medium flex items-center gap-1 mt-1 font-mono">
                              <FiClock /> {dish.time}m
                            </span>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-1.5">
                          <button 
                            onClick={() => handleRemoveMeal(day, mealType, dish.name)}
                            className="w-7 h-7 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 flex items-center justify-center cursor-pointer border border-white/5 hover:border-red-500/30 transition-all"
                            title="Remove meal"
                          >
                            <FiTrash2 className="text-xs" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setActiveDaySelector({ day, mealType })}
                        className="w-full py-4 border border-dashed border-white/10 hover:border-primary/50 hover:bg-primary/5 rounded-xl flex items-center justify-center gap-2 text-slate-500 hover:text-primary transition-all text-xs font-semibold cursor-pointer group"
                      >
                        <FiPlus className="text-sm group-hover:scale-125 transition-transform" />
                        Plan meal
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Select Recipe Popover modal */}
      <AnimatePresence>
        {activeDaySelector && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg bg-[#0d0d12] border border-white/10 rounded-3xl p-6 flex flex-col gap-5 shadow-2xl max-h-[70vh]"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-space font-bold text-lg text-white">Select Recipe</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Planning for {activeDaySelector.day} {activeDaySelector.mealType}</p>
                </div>
                <button
                  onClick={() => setActiveDaySelector(null)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
                >
                  <FiX />
                </button>
              </div>

              {/* Options list */}
              <div className="flex-grow overflow-y-auto pr-1 flex flex-col gap-2">
                {planOptions.length > 0 ? (
                  planOptions.map((recipe) => (
                    <div 
                      key={recipe.id}
                      onClick={() => handleSelectRecipe(recipe)}
                      className="p-3 rounded-xl border border-white/5 hover:border-primary/20 bg-white/[0.01] hover:bg-primary/5 flex items-center justify-between gap-3 cursor-pointer group transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <img src={recipe.image} alt={recipe.name} className="w-11 h-11 rounded-lg object-cover" />
                        <div>
                          <h4 className="text-xs font-bold text-white group-hover:text-primary transition-colors">{recipe.name}</h4>
                          <span className="text-[10px] text-slate-500 font-medium font-mono">{recipe.category} • {recipe.time}m</span>
                        </div>
                      </div>
                      <FiPlus className="text-slate-500 group-hover:text-primary text-base group-hover:scale-125 transition-transform mr-2" />
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-xs text-slate-500 flex flex-col items-center gap-3">
                    <p>No recipes available to schedule. Search some ingredients or save items to Favorites first!</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
