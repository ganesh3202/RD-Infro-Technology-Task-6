import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart, FiPlus, FiTrash2, FiDownload, FiCheckSquare, FiSquare, FiList } from 'react-icons/fi';
import { RecipeContext } from '../context/RecipeContext';
import toast from 'react-hot-toast';

export default function ShoppingList() {
  const { 
    shoppingList, toggleShoppingItem, removeShoppingItem, 
    clearShoppingList, addShoppingItem 
  } = useContext(RecipeContext);

  const [inputVal, setInputVal] = useState('');

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    addShoppingItem(inputVal.trim());
    setInputVal('');
    toast.success(`Added ${inputVal.trim()} to Shopping List`);
  };

  const completedCount = shoppingList.filter(i => i.completed).length;
  const totalCount = shoppingList.length;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleDownloadTxt = () => {
    if (shoppingList.length === 0) {
      toast.error("Shopping list is empty.");
      return;
    }
    
    // Construct nice text layout
    let text = `=================================\n`;
    text += `LEFTOVERAI SHOPPING CHECKLIST\n`;
    text += `Generated: ${new Date().toLocaleDateString()}\n`;
    text += `=================================\n\n`;
    
    shoppingList.forEach((item, index) => {
      const mark = item.completed ? '[x]' : '[ ]';
      text += `${index + 1}. ${mark} ${item.name}\n`;
    });
    
    text += `\nProgress: ${completedCount}/${totalCount} items completed (${completionPercentage}%)\n`;
    text += `\nThank you for choosing LeftoverAI to cook smart and reduce waste.`;

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `LeftoverAI-ShoppingList.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Shopping list downloaded successfully!");
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-8 py-28 flex flex-col gap-10 min-h-[80vh]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs text-primary font-bold uppercase tracking-widest flex items-center gap-1.5 font-space">
            <FiShoppingCart /> Pantry Procurement
          </span>
          <h1 className="font-space font-extrabold text-3xl sm:text-4xl text-white">Shopping Checklist</h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Keep track of missing ingredients you need to buy to complete your weekly recipes.
          </p>
        </div>

        {/* Clear & Print buttons */}
        {totalCount > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadTxt}
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer hover:bg-white/10 transition-all"
            >
              <FiDownload /> Download List
            </button>
            <button
              onClick={clearShoppingList}
              className="px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 hover:border-red-500/40 text-xs font-semibold text-red-400 hover:text-red-300 flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <FiTrash2 /> Clear All
            </button>
          </div>
        )}
      </div>

      {/* Main Card container */}
      <div className="glass-card border border-white/5 rounded-3xl p-6 md:p-8 flex flex-col gap-6 shadow-premium relative overflow-hidden">
        
        {/* Progress bar */}
        {totalCount > 0 && (
          <div className="flex flex-col gap-2 bg-white/[0.01] border border-white/5 p-4 rounded-2xl">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-semibold uppercase font-space tracking-wide">Procured Items</span>
              <span className="font-bold text-primary font-mono">{completionPercentage}% ({completedCount}/{totalCount})</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mt-1">
              <div 
                className="bg-gradient-to-r from-primary to-secondary h-full rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        )}

        {/* Manual item form */}
        <form onSubmit={handleAddItem} className="flex gap-3">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Add items manually (e.g. Milk, Eggs, Cilantro)..."
            className="flex-1 px-4 py-3 rounded-xl glass-input text-sm text-white"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-hover shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-1 cursor-pointer shrink-0"
          >
            <FiPlus /> Add
          </button>
        </form>

        {/* Items List */}
        <div className="flex flex-col gap-2 min-h-[200px]">
          <AnimatePresence>
            {totalCount > 0 ? (
              shoppingList.map((item) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                    item.completed 
                      ? 'bg-green-500/[0.02] border-green-500/10 text-slate-500' 
                      : 'bg-white/[0.01] border-white/5 text-slate-200'
                  }`}
                >
                  <div 
                    onClick={() => toggleShoppingItem(item.name)}
                    className="flex items-center gap-3 cursor-pointer select-none flex-1 min-w-0"
                  >
                    <div className="shrink-0 text-lg">
                      {item.completed ? (
                        <FiCheckSquare className="text-green-500" />
                      ) : (
                        <FiSquare className="text-slate-500 hover:text-white" />
                      )}
                    </div>
                    <span className={`text-sm font-semibold truncate ${item.completed ? 'line-through opacity-60' : ''}`}>
                      {item.name}
                    </span>
                  </div>

                  <button
                    onClick={() => removeShoppingItem(item.name)}
                    className="w-7 h-7 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-white/5 hover:border-red-500/30 flex items-center justify-center cursor-pointer transition-all"
                  >
                    <FiTrash2 className="text-xs" />
                  </button>
                </motion.div>
              ))
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-10">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-3xl shadow-inner mb-1">
                  🛒
                </div>
                <h3 className="font-space font-bold text-white text-base">Checklist is Empty</h3>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Your shopping checklist is clear! When viewing recipe details, tap "Add Missing Ingredients" to auto-populate items here.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
