import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiInstagram, FiMail, FiHeart } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="w-full bg-[#0b0b0e] border-t border-white/5 pt-16 pb-8 px-4 md:px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        
        {/* About LeftoverAI */}
        <div className="flex flex-col gap-4">
          <span className="font-space font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Leftover<span className="text-primary font-extrabold font-poppins">AI</span>
          </span>
          <p className="text-sm text-slate-400 leading-relaxed">
            Reducing global food waste through intelligent AI-powered culinary engineering. Cook smarter, eat better, save the planet.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all">
              <FiGithub className="text-base" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all">
              <FiTwitter className="text-base" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all">
              <FiInstagram className="text-base" />
            </a>
            <a href="mailto:info@leftoverai.com" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all">
              <FiMail className="text-base" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h4 className="font-space font-bold text-white tracking-wide uppercase text-xs">Navigation</h4>
          <ul className="flex flex-col gap-2 text-sm text-slate-400">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/favorites" className="hover:text-primary transition-colors">Saved Recipes</Link></li>
            <li><Link to="/meal-planner" className="hover:text-primary transition-colors">Meal Planner</Link></li>
            <li><Link to="/shopping-list" className="hover:text-primary transition-colors">Shopping Checklist</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">About Mission</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-4">
          <h4 className="font-space font-bold text-white tracking-wide uppercase text-xs">Top Categories</h4>
          <ul className="flex flex-col gap-2 text-sm text-slate-400">
            <li><span className="hover:text-primary transition-colors cursor-pointer">Pantry Staples</span></li>
            <li><span className="hover:text-primary transition-colors cursor-pointer">Quick & Easy</span></li>
            <li><span className="hover:text-primary transition-colors cursor-pointer">High Protein</span></li>
            <li><span className="hover:text-primary transition-colors cursor-pointer">Vegetarian Options</span></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4">
          <h4 className="font-space font-bold text-white tracking-wide uppercase text-xs">Join our Newsletter</h4>
          <p className="text-sm text-slate-400">Subscribe for weekly low-waste recipes and kitchen sustainability tips.</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="px-4 py-2 text-xs rounded-xl glass-input flex-1 text-white" 
            />
            <button className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-lg hover:shadow-primary/30 transition-all cursor-pointer">
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div>
          &copy; {new Date().getFullYear()} LeftoverAI Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
