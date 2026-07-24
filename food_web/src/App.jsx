import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { RecipeProvider } from './context/RecipeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import MealPlanner from './pages/MealPlanner';
import ShoppingList from './pages/ShoppingList';
import About from './pages/About';

export default function App() {
  return (
    <ThemeProvider>
      <RecipeProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-[#09090B] text-white overflow-x-hidden relative animate-gradient-bg">
            {/* Ambient decorative glowing circles for AI Startup look */}
            <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-primary/10 blur-[120px] pointer-events-none -z-10" />
            <div className="absolute top-[40%] right-[10%] w-[350px] h-[350px] rounded-full bg-secondary/15 blur-[100px] pointer-events-none -z-10" />
            <div className="absolute bottom-[20%] left-[15%] w-[500px] h-[500px] rounded-full bg-accent/5 blur-[150px] pointer-events-none -z-10" />

            <Navbar />
            
            {/* Main Application Container */}
            <main className="flex-1 w-full flex flex-col">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/meal-planner" element={<MealPlanner />} />
                <Route path="/shopping-list" element={<ShoppingList />} />
                <Route path="/about" element={<About />} />
                {/* Fallback to Home */}
                <Route path="*" element={<Home />} />
              </Routes>
            </main>

            <Footer />

            {/* Premium Theme Toaster notification */}
            <Toaster 
              position="bottom-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'rgba(15, 15, 20, 0.85)',
                  color: '#fff',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '13px',
                  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
                }
              }}
            />
          </div>
        </Router>
      </RecipeProvider>
    </ThemeProvider>
  );
}
