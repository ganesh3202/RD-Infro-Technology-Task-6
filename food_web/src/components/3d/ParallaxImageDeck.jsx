import React from 'react';
import { motion } from 'framer-motion';

const DECK_IMAGES_COL1 = [
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80', // Salad
  'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80', // Pasta
  'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80', // Pizza
];

const DECK_IMAGES_COL2 = [
  'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80', // Chicken
  'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=400&q=80', // Soup
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=400&q=80', // Dessert
];

export default function ParallaxImageDeck() {
  return (
    <div className="w-full h-full relative overflow-hidden flex items-center justify-center p-6 bg-[#0b0f19]/30">
      
      {/* 3D Tilted container */}
      <div 
        className="w-[120%] h-[120%] flex gap-4 justify-center items-center"
        style={{
          transform: "perspective(1000px) rotateX(15deg) rotateY(-15deg) rotateZ(4deg)",
          transformStyle: "preserve-3d"
        }}
      >
        
        {/* Column 1: Scrolls Up */}
        <motion.div 
          animate={{ y: [0, -250, 0] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="flex flex-col gap-4 w-1/2"
        >
          {[...DECK_IMAGES_COL1, ...DECK_IMAGES_COL1].map((src, idx) => (
            <motion.div
              whileHover={{ scale: 1.05, z: 20, transition: { duration: 0.3 } }}
              key={idx}
              className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-premium cursor-pointer relative group"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img 
                src={src} 
                alt="Leftover recipe element" 
                className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100 transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="font-space font-bold text-xs text-white">LeftoverAI Recipe</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Column 2: Scrolls Down */}
        <motion.div 
          animate={{ y: [-250, 0, -250] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="flex flex-col gap-4 w-1/2"
        >
          {[...DECK_IMAGES_COL2, ...DECK_IMAGES_COL2].map((src, idx) => (
            <motion.div
              whileHover={{ scale: 1.05, z: 20, transition: { duration: 0.3 } }}
              key={idx}
              className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-premium cursor-pointer relative group"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img 
                src={src} 
                alt="Leftover recipe element" 
                className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100 transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="font-space font-bold text-xs text-white">LeftoverAI Recipe</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Lighting highlight layer */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-secondary/10 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_60%)] pointer-events-none" />
      
    </div>
  );
}
