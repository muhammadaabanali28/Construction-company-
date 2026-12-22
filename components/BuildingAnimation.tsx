'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function BuildingAnimation() {
  const shouldReduceMotion = useReducedMotion();

  const floorVariants = {
    hidden: { opacity: 0, scaleY: 0, originY: 1 },
    visible: (i: number) => ({
      opacity: 1,
      scaleY: 1,
      transition: {
        delay: shouldReduceMotion ? 0 : 0.7 + i * 0.25,
        duration: shouldReduceMotion ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const windowVariants = {
    hidden: { opacity: 0.15, fill: '#1E293B' },
    visible: (i: number) => ({
      opacity: 1,
      fill: '#F59E0B',
      transition: {
        delay: shouldReduceMotion ? 0 : 1.7 + i * 0.08,
        duration: shouldReduceMotion ? 0 : 0.35,
      },
    }),
  };

  return (
    <div className="relative w-full max-w-md mx-auto select-none" aria-hidden="true">
      <div className="absolute -inset-4 bg-gold/10 blur-3xl rounded-full pointer-events-none" />
      <svg
        viewBox="0 0 400 380"
        className="w-full h-auto drop-shadow-2xl relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Blueprint grid & frame */}
        <motion.rect
          x="20"
          y="20"
          width="360"
          height="340"
          rx="16"
          stroke="#F59E0B"
          strokeOpacity="0.25"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />

        {/* Blueprint dimension lines */}
        <motion.line
          x1="50"
          y1="325"
          x2="350"
          y2="325"
          stroke="#94A3B8"
          strokeWidth="1.5"
          initial={{ opacity: shouldReduceMotion ? 1 : 0, scaleX: shouldReduceMotion ? 1 : 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />

        {/* Foundation */}
        <motion.rect
          x="70"
          y="302"
          width="260"
          height="18"
          rx="3"
          fill="#334155"
          stroke="#F59E0B"
          strokeWidth="1.5"
          initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.45 }}
        />

        {/* Ground Floor */}
        <motion.g custom={0} variants={floorVariants} initial="hidden" animate="visible">
          <rect x="85" y="242" width="230" height="60" fill="#131E33" stroke="#64748B" strokeWidth="1.5" />
          <rect x="182" y="260" width="36" height="42" fill="#0B1220" stroke="#F59E0B" strokeWidth="1.2" />
        </motion.g>

        {/* First Floor */}
        <motion.g custom={1} variants={floorVariants} initial="hidden" animate="visible">
          <rect x="95" y="182" width="210" height="60" fill="#16233B" stroke="#64748B" strokeWidth="1.5" />
        </motion.g>

        {/* Second Floor */}
        <motion.g custom={2} variants={floorVariants} initial="hidden" animate="visible">
          <rect x="105" y="122" width="190" height="60" fill="#1A2945" stroke="#64748B" strokeWidth="1.5" />
        </motion.g>

        {/* Roof Parapet */}
        <motion.g custom={3} variants={floorVariants} initial="hidden" animate="visible">
          <rect x="98" y="106" width="204" height="16" rx="2" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.5" />
        </motion.g>

        {/* Windows lighting up in gold */}
        {[
          { x: 105, y: 258, w: 30, h: 24 },
          { x: 145, y: 258, w: 26, h: 24 },
          { x: 229, y: 258, w: 26, h: 24 },
          { x: 265, y: 258, w: 30, h: 24 },
          { x: 115, y: 198, w: 34, h: 26 },
          { x: 165, y: 198, w: 70, h: 26 },
          { x: 251, y: 198, w: 34, h: 26 },
          { x: 125, y: 138, w: 36, h: 26 },
          { x: 182, y: 138, w: 36, h: 26 },
          { x: 239, y: 138, w: 36, h: 26 },
        ].map((win, idx) => (
          <motion.rect
            key={idx}
            x={win.x}
            y={win.y}
            width={win.w}
            height={win.h}
            rx="3"
            custom={idx}
            variants={windowVariants}
            initial="hidden"
            animate="visible"
          />
        ))}
      </svg>
    </div>
  );
}
