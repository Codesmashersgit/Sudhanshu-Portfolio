import React from 'react';
import { motion } from 'framer-motion';

export const FeaturedProjectsSection: React.FC = () => {
  return (
    <section className="w-full bg-[#050505] py-24 sm:py-32 px-4 sm:px-8 flex flex-col items-center overflow-hidden">
      
      {/* Header */}
      <div className="w-full max-w-6xl mb-16 sm:mb-20 z-10 flex flex-col items-center text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-pink-500 uppercase tracking-widest text-sm font-semibold mb-4"
        >
          Exclusive Showcase
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Our Featured Projects
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/60 max-w-2xl text-lg"
        >
          A curated collection of visually stunning interfaces and high-performance digital experiences.
        </motion.p>
      </div>

      {/* 5-Image Bento Grid */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 auto-rows-[300px] sm:auto-rows-[350px] md:auto-rows-[400px]">
        
        {/* Item 1 - Wide (Pallet Ross) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:col-span-8 rounded-3xl overflow-hidden relative group border border-white/10"
        >
          <img src="/featured/4.png" alt="Featured 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>
        
        {/* Item 2 - Square (Luxora App) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:col-span-4 rounded-3xl overflow-hidden relative group border border-white/10"
        >
          <img src="/featured/2.png" alt="Featured 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>

        {/* Item 3 - Square (Mac Desktop) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="md:col-span-4 rounded-3xl overflow-hidden relative group border border-white/10"
        >
          <img src="/featured/5.png" alt="Featured 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>

        {/* Item 4 - Square (Gas Masks) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:col-span-4 rounded-3xl overflow-hidden relative group border border-white/10"
        >
          <img src="/featured/1.png" alt="Featured 4" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>

        {/* Item 5 - Square (Game UI) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="md:col-span-4 rounded-3xl overflow-hidden relative group border border-white/10"
        >
          <img src="/featured/3.png" alt="Featured 5" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>

      </div>
    </section>
  );
};
