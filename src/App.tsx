/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cake, Gift, PartyPopper, Heart, Star, Music, Camera, Sparkles } from 'lucide-react';

interface FloatingElementProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  xOffset?: number;
}

const FloatingElement: React.FC<FloatingElementProps> = ({ children, delay = 0, duration = 5, xOffset = 0 }) => (
  <motion.div
    initial={{ y: '110vh', x: `${xOffset}vw`, opacity: 0 }}
    animate={{ 
      y: '-10vh', 
      opacity: [0, 1, 1, 0],
      x: [`${xOffset}vw`, `${xOffset + 2}vw`, `${xOffset - 2}vw`, `${xOffset}vw`]
    }}
    transition={{ 
      duration, 
      delay, 
      repeat: Infinity, 
      ease: "linear" 
    }}
    className="absolute pointer-events-none"
  >
    {children}
  </motion.div>
);

const Confetti = () => {
  const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF9F1C', '#2AB7CA'];
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(20)].map((_, i) => (
        <FloatingElement 
          key={i} 
          delay={Math.random() * 10} 
          duration={6 + Math.random() * 4}
          xOffset={Math.random() * 100}
        >
          <div 
            className="w-3 h-3 rounded-full" 
            style={{ backgroundColor: colors[i % colors.length] }}
          />
        </FloatingElement>
      ))}
    </div>
  );
};

export default function App() {
  const [wishIndex, setWishIndex] = useState(0);
  const [showGift, setShowGift] = useState(false);

  const wishes = [
    "May your day be as bright as your smile!",
    "Wishing you a year full of adventure and joy.",
    "You're not getting older, you're just becoming a classic!",
    "Cheers to another trip around the sun!",
    "May all your dreams come true this year."
  ];

  const nextWish = () => {
    setWishIndex((prev) => (prev + 1) % wishes.length);
  };

  return (
    <div className="min-h-screen bg-[#FFF5F5] font-sans text-slate-800 overflow-x-hidden relative">
      <Confetti />
      
      {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="z-10"
        >
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-xl mb-6 text-pink-500">
            <PartyPopper size={32} />
          </div>
          <h1 className="font-display text-6xl md:text-8xl font-extrabold tracking-tight text-slate-900 mb-4">
            HAPPY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">
              BIRTHDAY!
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-md mx-auto font-medium">
            Today is all about celebrating YOU and the amazing person you are.
          </p>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400"
        >
          <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-slate-300 rounded-full"
            />
          </div>
        </motion.div>
      </header>

      {/* Celebration Grid */}
      <main className="max-w-6xl mx-auto px-6 py-24 space-y-32">
        
        {/* Wishes Section */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-display text-4xl font-bold text-slate-900">A Special Wish</h2>
            <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-pink-100 border border-pink-50 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 text-pink-100">
                <Sparkles size={64} />
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={wishIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-2xl font-medium text-slate-700 italic leading-relaxed"
                >
                  "{wishes[wishIndex]}"
                </motion.p>
              </AnimatePresence>
              <button 
                onClick={nextWish}
                className="mt-8 px-6 py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors flex items-center gap-2 group"
              >
                Next Wish
                <Star size={18} className="group-hover:rotate-45 transition-transform" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="aspect-square bg-orange-100 rounded-3xl flex items-center justify-center text-orange-500">
                <Cake size={48} />
              </div>
              <div className="aspect-[4/5] bg-blue-100 rounded-3xl flex items-center justify-center text-blue-500">
                <Music size={48} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[4/5] bg-pink-100 rounded-3xl flex items-center justify-center text-pink-500">
                <Heart size={48} />
              </div>
              <div className="aspect-square bg-teal-100 rounded-3xl flex items-center justify-center text-teal-500">
                <Camera size={48} />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Gift Section */}
        <section className="text-center space-y-8">
          <h2 className="font-display text-4xl font-bold text-slate-900">Surprise Inside?</h2>
          <div className="flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowGift(!showGift)}
              className="relative"
            >
              <div className={`w-48 h-48 bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl shadow-2xl flex items-center justify-center transition-transform duration-500 ${showGift ? 'rotate-12 scale-110' : ''}`}>
                <Gift size={80} className="text-white" />
                {/* Ribbon */}
                <div className="absolute inset-0 border-4 border-white/20 rounded-3xl pointer-events-none" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-white/30" />
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 w-full bg-white/30" />
              </div>
              
              <AnimatePresence>
                {showGift && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: -100, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.8 }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 bg-white px-8 py-4 rounded-2xl shadow-2xl border border-slate-100 whitespace-nowrap z-20"
                  >
                    <p className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      🎁 Virtual Cake for You! 🎂
                    </p>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r border-b border-slate-100" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
          <p className="text-slate-500 font-medium">Click the gift box to open it!</p>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 text-center">
        <div className="flex items-center justify-center gap-2 text-slate-400 mb-4">
          <Heart size={16} className="fill-current text-pink-400" />
          <span className="text-sm font-medium uppercase tracking-widest">Made with love</span>
        </div>
        <p className="text-slate-500 text-sm">© 2026 Birthday Celebration. All rights reserved.</p>
      </footer>
    </div>
  );
}
