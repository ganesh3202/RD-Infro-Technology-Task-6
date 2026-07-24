import React, { useContext, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiZap, FiSearch, FiHeart, FiTrendingUp, FiArrowRight, FiGrid, FiList, FiClock } from 'react-icons/fi';
import { RecipeContext } from '../context/RecipeContext';
import ParallaxImageDeck from '../components/3d/ParallaxImageDeck';
import SearchSection from '../components/SearchSection';
import AiRecommendation from '../components/AiRecommendation';
import RecipeCard from '../components/RecipeCard';
import RecipeDetailsModal from '../components/RecipeDetailsModal';
import toast from 'react-hot-toast';
import axios from 'axios';

export default function Home() {
  const { 
    recipes, 
    trendingRecipes, 
    categories, 
    recentSearches, 
    searchByLeftovers,
    loading, 
    selectedRecipe, 
    setSelectedRecipe,
    getRecipeDetails
  } = useContext(RecipeContext);

  const searchSectionRef = useRef(null);

  const scrollToSearch = () => {
    searchSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSurpriseMe = async () => {
    try {
      toast.loading("Finding a culinary surprise...", { id: 'surprise' });
      const res = await axios.get('https://www.themealdb.com/api/json/v1/1/random.php');
      if (res.data.meals && res.data.meals[0]) {
        const details = await getRecipeDetails(res.data.meals[0].idMeal);
        setSelectedRecipe(details);
        toast.success(`Voila! How about some ${res.data.meals[0].strMeal}?`, { id: 'surprise', icon: '🍽️' });
      }
    } catch {
      toast.error("Failed to fetch surprise recipe. Try again.", { id: 'surprise' });
    }
  };

  const handleRecentSearchClick = (searchTerms) => {
    toast.success(`Loading search context: ${searchTerms.join(', ')}`);
    searchByLeftovers(searchTerms);
    scrollToSearch();
  };

  return (
    <div className="w-full flex flex-col gap-20 pb-20 pt-24">
      
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[75vh]">
        {/* Left text */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary self-center lg:self-start w-fit shadow-inner"
          >
            <FiZap className="animate-pulse" /> Next-Generation Low-Waste Cooking
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-space font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none"
          >
            Transform Leftovers <br />
            Into Delicious Recipes <br />
            With <span className="text-gradient-cyan">AI Matchmaking</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-400 font-medium max-w-xl mx-auto lg:mx-0 flex justify-center lg:justify-start gap-4"
          >
            <span>Save food.</span>
            <span className="text-slate-600">•</span>
            <span>Reduce waste.</span>
            <span className="text-slate-600">•</span>
            <span>Cook smarter.</span>
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-2"
          >
            <button
              onClick={scrollToSearch}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-primary/30 transition-all hover:scale-[1.02] cursor-pointer flex items-center gap-2"
            >
              <FiSearch /> Find Recipes
            </button>
            <button
              onClick={handleSurpriseMe}
              className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-white font-bold text-sm tracking-wide hover:bg-white/10 transition-all hover:scale-[1.02] cursor-pointer"
            >
              Surprise Me
            </button>
          </motion.div>
        </div>

        {/* Right side: 3D Parallax Image Deck */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 h-[400px] sm:h-[450px] lg:h-[500px] w-full rounded-3xl overflow-hidden glass-panel border border-white/5 shadow-2xl relative"
        >
          <ParallaxImageDeck />
        </motion.div>
      </section>

      {/* 2. RECENT SEARCHES */}
      {recentSearches.length > 0 && (
        <section className="max-w-7xl mx-auto w-full px-4 md:px-8">
          <div className="flex flex-col gap-4">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-space">
              Recent searches
            </span>
            <div className="flex flex-wrap gap-3">
              {recentSearches.map((searchArr, idx) => (
                <motion.button
                  whileHover={{ y: -2 }}
                  key={idx}
                  onClick={() => handleRecentSearchClick(searchArr)}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 hover:bg-primary/5 text-slate-300 hover:text-white transition-all text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <FiClock className="text-slate-500" />
                  {searchArr.join(' + ')}
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. TRENDING SLIDER */}
      {trendingRecipes.length > 0 && (
        <section className="max-w-7xl mx-auto w-full px-4 md:px-8 flex flex-col gap-6">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-xs text-primary font-bold uppercase tracking-widest flex items-center gap-1.5 font-space">
                <FiTrendingUp /> Hot this week
              </span>
              <h2 className="font-space font-bold text-2xl text-white mt-1">Trending Recipes</h2>
            </div>
          </div>
          
          {/* Custom horizontal slider */}
          <div className="flex gap-6 overflow-x-auto pb-4 pt-1 snap-x scrollbar-thin scroll-smooth select-none">
            {trendingRecipes.map((recipe) => (
              <div key={recipe.id} className="min-w-[280px] sm:min-w-[320px] max-w-[320px] snap-start">
                <RecipeCard recipe={recipe} onOpenDetails={() => setSelectedRecipe(recipe)} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. SEARCH & AI RECOMMENDATION SECTION */}
      <section ref={searchSectionRef} className="max-w-7xl mx-auto w-full px-4 md:px-8 flex flex-col gap-12 pt-12 border-t border-white/5">
        <div className="text-center flex flex-col gap-3">
          <h2 className="font-space font-extrabold text-3xl text-white">Find Low-Waste Recipes</h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            Input the ingredients you currently have. LeftoverAI will calculate the matches and recommend dishes.
          </p>
        </div>
        
        <SearchSection />
        
        <AiRecommendation />
      </section>

      {/* 5. RECIPE GRID */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8 flex flex-col gap-8">
        <div className="flex justify-between items-end border-b border-white/5 pb-4">
          <div>
            <h2 className="font-space font-bold text-2xl text-white">Recommended Match Results</h2>
            <p className="text-xs text-slate-400 mt-1">Found {recipes.length} matching recipes based on your leftovers</p>
          </div>
        </div>

        {loading ? (
          /* Skeleton Loader */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="glass-card rounded-2xl overflow-hidden h-[380px] animate-pulse flex flex-col gap-4 border border-white/5 p-5">
                <div className="w-full h-44 bg-white/5 rounded-xl" />
                <div className="h-5 bg-white/5 rounded-md w-2/3" />
                <div className="h-4 bg-white/5 rounded-md w-1/2" />
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <div className="h-10 bg-white/5 rounded-lg" />
                  <div className="h-10 bg-white/5 rounded-lg" />
                  <div className="h-10 bg-white/5 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        ) : recipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map(recipe => (
              <RecipeCard 
                key={recipe.id} 
                recipe={recipe} 
                onOpenDetails={() => setSelectedRecipe(recipe)} 
              />
            ))}
          </div>
        ) : (
          /* Empty state */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full glass-card rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-4 border border-white/5"
          >
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-4xl shadow-inner mb-2">
              👨‍🍳
            </div>
            <h3 className="font-space font-bold text-xl text-white">No Recipes Found</h3>
            <p className="text-sm text-slate-400 max-w-sm">
              We couldn't find matching recipes for your leftovers. Try adding generic base ingredients like **Chicken**, **Tomato**, or **Rice**!
            </p>
            <button
              onClick={scrollToSearch}
              className="px-6 py-3 rounded-xl bg-primary text-white text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-primary/30 transition-all cursor-pointer"
            >
              Adjust Ingredients
            </button>
          </motion.div>
        )}
      </section>

      {/* 6. CATEGORIES BROWSER */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto w-full px-4 md:px-8 flex flex-col gap-6">
          <h2 className="font-space font-bold text-2xl text-white">Explore Categories</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x select-none">
            {categories.map((cat) => (
              <motion.div
                whileHover={{ scale: 1.05, borderColor: 'rgba(124, 58, 237, 0.4)' }}
                key={cat.idCategory}
                className="min-w-[160px] max-w-[160px] glass-card rounded-2xl p-4 flex flex-col items-center gap-3 snap-start border border-white/5 text-center cursor-pointer"
                onClick={() => {
                  toast.success(`Browsing category: ${cat.strCategory}`);
                  // search recipes of category
                  searchByLeftovers([cat.strCategory]);
                  scrollToSearch();
                }}
              >
                <div className="w-16 h-16 rounded-full overflow-hidden bg-white/5 flex items-center justify-center">
                  <img src={cat.strCategoryThumb} alt={cat.strCategory} className="w-full h-full object-cover" />
                </div>
                <span className="font-space font-bold text-sm text-slate-200">{cat.strCategory}</span>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Details Modal overlay */}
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
