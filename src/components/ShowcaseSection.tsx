import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/portfolioData';

// Gather all images from projects to use in the collage
const allImages = PROJECTS.flatMap((p) => [
  p.col1TopImage,
  p.col1BottomImage,
  p.col2Image,
  p.col2BottomImage,
]).filter(Boolean) as string[];

// We will create 4 columns. We repeat the images so they fill up long columns.
const col1 = [...allImages.slice(0, 4), ...allImages.slice(0, 4), ...allImages.slice(0, 4)];
const col2 = [...allImages.slice(4, 8), ...allImages.slice(4, 8), ...allImages.slice(4, 8)];
const col3 = [...allImages.slice(8, 12), ...allImages.slice(8, 12), ...allImages.slice(8, 12)];
const col4 = [...allImages.slice(2, 6), ...allImages.slice(2, 6), ...allImages.slice(2, 6)];

// If we don't have enough images, just fallback to repeating everything
const safeCol1 = col1.length > 5 ? col1 : [...allImages, ...allImages, ...allImages];
const safeCol2 = col2.length > 5 ? col2 : [...allImages, ...allImages, ...allImages].reverse();
const safeCol3 = col3.length > 5 ? col3 : [...allImages, ...allImages, ...allImages];
const safeCol4 = col4.length > 5 ? col4 : [...allImages, ...allImages, ...allImages].reverse();

export const ShowcaseSection: React.FC = () => {
  return (
    <section className="relative w-full h-screen bg-[#050505] overflow-hidden flex items-center justify-center select-none">
      
      {/* Overlay Text */}
      <div className="absolute z-20 left-6 sm:left-12 md:left-24 top-1/3 md:top-1/2 -translate-y-1/2 max-w-2xl pointer-events-none">
        <h2 className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-[90px] font-bold leading-[1.1] tracking-tight">
          A Developer <br />
          <span className="text-white/90">You Can Trust.</span>
        </h2>
      </div>

      {/* Grid Container rotated for isometric effect */}
      <div className="absolute inset-0 flex items-center justify-center z-10 opacity-60">
        <div className="flex gap-4 sm:gap-6 w-[200vw] sm:w-[150vw] h-[200vh] rotate-[-15deg] scale-110 items-center justify-center pointer-events-none">
          
          {/* Column 1 (Scrolls Up) */}
          <motion.div 
            className="flex flex-col gap-4 sm:gap-6 w-[240px] sm:w-[320px]"
            animate={{ y: ['0%', '-50%'] }}
            transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
          >
            {safeCol1.map((src, i) => (
              <img key={`c1-${i}`} src={src} className="w-full h-auto rounded-3xl object-cover" alt="" />
            ))}
          </motion.div>

          {/* Column 2 (Scrolls Down) */}
          <motion.div 
            className="flex flex-col gap-4 sm:gap-6 w-[240px] sm:w-[320px]"
            animate={{ y: ['-50%', '0%'] }}
            transition={{ duration: 35, ease: 'linear', repeat: Infinity }}
          >
            {safeCol2.map((src, i) => (
              <img key={`c2-${i}`} src={src} className="w-full h-auto rounded-3xl object-cover" alt="" />
            ))}
          </motion.div>

          {/* Column 3 (Scrolls Up) */}
          <motion.div 
            className="flex flex-col gap-4 sm:gap-6 w-[240px] sm:w-[320px]"
            animate={{ y: ['0%', '-50%'] }}
            transition={{ duration: 45, ease: 'linear', repeat: Infinity }}
          >
            {safeCol3.map((src, i) => (
              <img key={`c3-${i}`} src={src} className="w-full h-auto rounded-3xl object-cover" alt="" />
            ))}
          </motion.div>

          {/* Column 4 (Scrolls Down) */}
          <motion.div 
            className="flex flex-col gap-4 sm:gap-6 w-[240px] sm:w-[320px] hidden md:flex"
            animate={{ y: ['-50%', '0%'] }}
            transition={{ duration: 42, ease: 'linear', repeat: Infinity }}
          >
            {safeCol4.map((src, i) => (
              <img key={`c4-${i}`} src={src} className="w-full h-auto rounded-3xl object-cover" alt="" />
            ))}
          </motion.div>

        </div>
      </div>

      {/* Gradient overlays for smooth fading edges */}
      <div className="absolute inset-0 z-15 pointer-events-none bg-gradient-to-t from-[#050505] via-transparent to-[#050505] opacity-80" />
      <div className="absolute inset-0 z-15 pointer-events-none bg-gradient-to-r from-[#050505] via-transparent to-[#050505] opacity-80" />
      
    </section>
  );
};
