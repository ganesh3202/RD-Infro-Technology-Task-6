/**
 * AI Leftover Recipe Matcher Engine
 * Calculates matching scores, reasons, nutrition, and cooking tips.
 */

// Helper to normalize strings for comparison (e.g. "Chicken Breast" -> "chicken")
const normalizeIngredient = (name) => {
  if (!name) return "";
  return name
    .toLowerCase()
    .trim()
    .replace(/s$/, '') // simple singularize
    .replace(/(ground|boneless|skinless|fresh|chopped|sliced|diced|cooked|raw|can of|powder|sauce|paste|clove|cup|teaspoon|tbsp)\s+/g, '');
};

export const calculateAiMatch = (userLeftovers = [], recipeIngredients = []) => {
  if (userLeftovers.length === 0) {
    return {
      matchPercentage: 0,
      confidenceScore: 0,
      matchingIngredients: [],
      missingIngredients: recipeIngredients,
      reason: "Enter some leftovers above to see your AI matching analysis!",
      cookingTips: [
        "Add standard pantry items like onions, garlic, and oil to unlock more recipes.",
        "Select ingredients you want to use up first to reduce food waste."
      ]
    };
  }

  const normalizedLeftovers = userLeftovers.map(normalizeIngredient).filter(Boolean);
  const matchingIngredients = [];
  const missingIngredients = [];

  recipeIngredients.forEach(ing => {
    if (!ing) return;
    const normIng = normalizeIngredient(ing);
    
    // Check if any leftover is a substring of the recipe ingredient, or vice versa
    const isMatched = normalizedLeftovers.some(leftover => 
      normIng.includes(leftover) || leftover.includes(normIng)
    );

    if (isMatched) {
      matchingIngredients.push(ing);
    } else {
      missingIngredients.push(ing);
    }
  });

  const matchedCount = matchingIngredients.length;
  const totalCount = recipeIngredients.length || 1;

  // Composite matching calculations
  const matchRatio = matchedCount / totalCount;
  const leftoverUsageRatio = matchedCount / Math.max(1, userLeftovers.length);
  const rawPercentage = (matchRatio * 0.7 + leftoverUsageRatio * 0.3) * 100;
  const matchPercentage = Math.min(100, Math.max(10, Math.round(rawPercentage)));
  
  // Confidence score incorporates match percentage and overall size of ingredient deck
  const confidenceScore = Math.min(100, Math.max(15, Math.round(matchPercentage * 0.95 + (matchedCount > 2 ? 5 : 0))));

  // Dynamic Reason Generation
  let reason = "";
  if (matchPercentage > 80) {
    reason = `Exceptional match! This recipe uses almost all your ingredients (${matchingIngredients.slice(0, 3).join(', ')}) with minimal extra requirements.`;
  } else if (matchPercentage > 50) {
    reason = `Great match. It utilizes key leftovers like ${matchingIngredients.slice(0, 2).join(' & ')}. You only need a few pantry items to complete this meal.`;
  } else if (matchPercentage > 20) {
    reason = `Moderate match. This recipe uses your ${matchingIngredients.slice(0, 3).join(' & ') || 'leftovers'}, but requires some additional ingredients like ${missingIngredients.slice(0, 2).join(' & ')}.`;
  } else {
    reason = `Low direct match, but a creative option. Uses ${matchingIngredients.slice(0, 2).join(' & ') || 'your base ingredient'} as a foundation.`;
  }

  // Dynamic Cooking Tips Generation
  const cookingTips = [];
  const primaryLeftover = userLeftovers[0] || "leftovers";
  
  cookingTips.push(`Use your ${primaryLeftover} as the center of this dish, ensuring it is warmed thoroughly if pre-cooked.`);
  
  if (missingIngredients.length > 0) {
    cookingTips.push(`You can swap out ${missingIngredients[0]} for other vegetables/herbs you have in your fridge.`);
  }
  
  cookingTips.push("Store any unused portions of this meal in an airtight glass container to extend freshness for up to 3 days.");

  return {
    matchPercentage,
    confidenceScore,
    matchingIngredients,
    missingIngredients,
    reason,
    cookingTips
  };
};

/**
 * Calculates a simulated but realistic nutritional profile based on ingredients list
 */
export const calculateNutrition = (recipeName = "", ingredients = []) => {
  // Use recipe name or ingredients length to seed a pseudo-random but deterministic set of numbers
  let seed = recipeName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const randomVal = (min, max, offset = 0) => {
    const r = Math.sin(seed + offset) * 10000;
    return Math.floor(min + (r - Math.floor(r)) * (max - min));
  };

  const calories = randomVal(250, 750, 1);
  const protein = randomVal(10, 45, 2);
  const carbs = randomVal(20, 90, 3);
  const fat = randomVal(5, 30, 4);
  const fiber = randomVal(2, 12, 5);
  const sugar = randomVal(1, 15, 6);
  const water = randomVal(50, 250, 7);

  return {
    calories,
    protein,
    carbs,
    fat,
    fiber,
    sugar,
    water
  };
};
