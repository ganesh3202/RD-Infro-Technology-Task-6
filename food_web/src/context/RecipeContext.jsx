import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { calculateAiMatch, calculateNutrition } from '../utils/aiEngine';

export const RecipeContext = createContext();

const formatRecipe = (meal) => {
  if (!meal) return null;
  const ingredients = [];
  const measurements = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const meas = meal[`strMeasure${i}`];
    if (ing && ing.trim() !== "") {
      ingredients.push(ing.trim());
      measurements.push(meas ? meas.trim() : "");
    }
  }

  // Generate difficulty, prep time, and rating deterministically
  const seed = meal.strMeal.length;
  const rating = (4.0 + (seed % 10) / 10).toFixed(1);
  const prepTime = 15 + (seed % 4) * 15; // 15, 30, 45, 60 mins
  const difficulties = ["Easy", "Medium", "Hard"];
  const difficulty = difficulties[seed % 3];

  const formatted = {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory || "Uncategorized",
    area: meal.strArea || "International",
    instructions: meal.strInstructions,
    image: meal.strMealThumb,
    youtube: meal.strYoutube,
    ingredients,
    measurements,
    rating: parseFloat(rating),
    time: prepTime,
    difficulty,
  };

  // Add nutrition
  formatted.nutrition = calculateNutrition(formatted.name, formatted.ingredients);
  return formatted;
};

export const RecipeProvider = ({ children }) => {
  // State
  const [leftovers, setLeftovers] = useState(() => {
    const stored = localStorage.getItem('leftovers');
    return stored ? JSON.parse(stored) : ['Rice', 'Chicken', 'Tomato'];
  });
  
  const [recentSearches, setRecentSearches] = useState(() => {
    const stored = localStorage.getItem('recentSearches');
    return stored ? JSON.parse(stored) : [['Chicken', 'Tomato'], ['Pasta', 'Garlic']];
  });

  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem('favorites');
    return stored ? JSON.parse(stored) : [];
  });

  const [shoppingList, setShoppingList] = useState(() => {
    const stored = localStorage.getItem('shoppingList');
    return stored ? JSON.parse(stored) : [];
  });

  const [mealPlanner, setMealPlanner] = useState(() => {
    const stored = localStorage.getItem('mealPlanner');
    return stored ? JSON.parse(stored) : {
      Monday: { Breakfast: null, Lunch: null, Dinner: null },
      Tuesday: { Breakfast: null, Lunch: null, Dinner: null },
      Wednesday: { Breakfast: null, Lunch: null, Dinner: null },
      Thursday: { Breakfast: null, Lunch: null, Dinner: null },
      Friday: { Breakfast: null, Lunch: null, Dinner: null },
      Saturday: { Breakfast: null, Lunch: null, Dinner: null },
      Sunday: { Breakfast: null, Lunch: null, Dinner: null }
    };
  });

  const [recipes, setRecipes] = useState([]);
  const [trendingRecipes, setTrendingRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('leftovers', JSON.stringify(leftovers));
  }, [leftovers]);

  useEffect(() => {
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('shoppingList', JSON.stringify(shoppingList));
  }, [shoppingList]);

  useEffect(() => {
    localStorage.setItem('mealPlanner', JSON.stringify(mealPlanner));
  }, [mealPlanner]);

  // Load Initial Categories & Trending Recipes
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        // Categories
        const catRes = await axios.get('https://www.themealdb.com/api/json/v1/1/categories.php');
        setCategories(catRes.data.categories || []);

        // Load 6 random recipes as trending
        const trendingList = [];
        for (let i = 0; i < 6; i++) {
          const randRes = await axios.get('https://www.themealdb.com/api/json/v1/1/random.php');
          if (randRes.data.meals && randRes.data.meals[0]) {
            const formatted = formatRecipe(randRes.data.meals[0]);
            if (formatted) trendingList.push(formatted);
          }
        }
        setTrendingRecipes(trendingList);
        
        // Search default recipes
        await searchByLeftovers(leftovers);
      } catch (err) {
        console.error("Error loading initial data", err);
        setError("Could not connect to recipe server. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  // Leftover chip actions
  const addLeftover = (ingredient) => {
    if (!ingredient) return;
    const cleanIng = ingredient.trim();
    if (cleanIng && !leftovers.some(item => item.toLowerCase() === cleanIng.toLowerCase())) {
      setLeftovers(prev => [...prev, cleanIng]);
    }
  };

  const removeLeftover = (ingredient) => {
    setLeftovers(prev => prev.filter(item => item !== ingredient));
  };

  const clearLeftovers = () => setLeftovers([]);

  // Search recipes by active leftovers
  const searchByLeftovers = async (chipsToSearch = leftovers) => {
    if (chipsToSearch.length === 0) {
      setRecipes([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      // Parallel searches for up to the first 3 leftovers to ensure cross-relevance matches
      const mealCounts = {}; // Track frequency of each meal across different searches
      const mealObjects = {}; // Cache the meal references by ID

      await Promise.all(
        chipsToSearch.slice(0, 3).map(async (chip) => {
          try {
            const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(chip)}`);
            if (res.data.meals) {
              res.data.meals.forEach(meal => {
                const id = meal.idMeal;
                mealCounts[id] = (mealCounts[id] || 0) + 1;
                mealObjects[id] = meal;
              });
            }
          } catch (err) {
            console.error("Error fetching for chip:", chip, err);
          }
        })
      );

      // Prioritize meals that match MULTIPLE leftover ingredients first
      const sortedMealIds = Object.keys(mealCounts).sort((a, b) => mealCounts[b] - mealCounts[a]);
      const allFetchedMeals = sortedMealIds.map(id => mealObjects[id]);

      if (allFetchedMeals.length === 0) {
        setRecipes([]);
        setLoading(false);
        return;
      }

      // Limit detail fetches to top 18 for performance
      const mealsToFetch = allFetchedMeals.slice(0, 18);
      const detailedMeals = await Promise.all(
        mealsToFetch.map(async (m) => {
          try {
            const detailsRes = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${m.idMeal}`);
            return detailsRes.data.meals ? formatRecipe(detailsRes.data.meals[0]) : null;
          } catch {
            return null;
          }
        })
      );

      const formattedRecipes = detailedMeals.filter(Boolean);

      // Rank recipes dynamically: those matching MORE of the active leftovers rank higher
      formattedRecipes.sort((a, b) => {
        const scoreA = calculateAiMatch(chipsToSearch, a.ingredients).matchPercentage;
        const scoreB = calculateAiMatch(chipsToSearch, b.ingredients).matchPercentage;
        return scoreB - scoreA;
      });

      // Save searches in history
      const searchTerms = [...chipsToSearch];
      setRecentSearches(prev => {
        const filtered = prev.filter(s => JSON.stringify(s) !== JSON.stringify(searchTerms));
        return [searchTerms, ...filtered].slice(0, 6);
      });

      setRecipes(formattedRecipes);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch recipes. Please try different ingredients.");
    } finally {
      setLoading(false);
    }
  };

  // Recipe Details Look Up
  const getRecipeDetails = async (id) => {
    try {
      setLoading(true);
      const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      if (res.data.meals && res.data.meals[0]) {
        const formatted = formatRecipe(res.data.meals[0]);
        setSelectedRecipe(formatted);
        return formatted;
      }
      return null;
    } catch (err) {
      console.error("Error getting recipe details", err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Favorites
  const toggleFavorite = (recipe) => {
    setFavorites(prev => {
      const isFav = prev.some(r => r.id === recipe.id);
      if (isFav) {
        return prev.filter(r => r.id !== recipe.id);
      } else {
        return [...prev, recipe];
      }
    });
  };

  // Shopping List
  const addShoppingItem = (item) => {
    if (!item) return;
    const cleanItem = item.trim();
    if (!shoppingList.some(i => i.name.toLowerCase() === cleanItem.toLowerCase())) {
      setShoppingList(prev => [...prev, { name: cleanItem, completed: false }]);
    }
  };

  const toggleShoppingItem = (name) => {
    setShoppingList(prev => prev.map(item => 
      item.name === name ? { ...item, completed: !item.completed } : item
    ));
  };

  const removeShoppingItem = (name) => {
    setShoppingList(prev => prev.filter(item => item.name !== name));
  };

  const clearShoppingList = () => setShoppingList([]);

  const addMissingIngredientsToShoppingList = (recipe) => {
    if (!recipe) return;
    const matchAnalysis = calculateAiMatch(leftovers, recipe.ingredients);
    matchAnalysis.missingIngredients.forEach(item => {
      addShoppingItem(item);
    });
  };

  // Meal Planner
  const addToMealPlan = (day, mealType, recipe) => {
    setMealPlanner(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [mealType]: recipe
      }
    }));
  };

  const removeFromMealPlan = (day, mealType) => {
    setMealPlanner(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [mealType]: null
      }
    }));
  };

  const getAiDetails = (recipe) => {
    return calculateAiMatch(leftovers, recipe.ingredients);
  };

  return (
    <RecipeContext.Provider value={{
      leftovers,
      recentSearches,
      recipes,
      trendingRecipes,
      categories,
      favorites,
      shoppingList,
      mealPlanner,
      loading,
      error,
      selectedRecipe,
      setSelectedRecipe,
      addLeftover,
      removeLeftover,
      clearLeftovers,
      searchByLeftovers,
      getRecipeDetails,
      toggleFavorite,
      addShoppingItem,
      toggleShoppingItem,
      removeShoppingItem,
      clearShoppingList,
      addMissingIngredientsToShoppingList,
      addToMealPlan,
      removeFromMealPlan,
      getAiDetails
    }}>
      {children}
    </RecipeContext.Provider>
  );
};
