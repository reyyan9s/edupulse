import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function AnimatedStars({ count = 150, className = "opacity-40" }) {
  const stars = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage string
      y: Math.random() * 100, // percentage string
      size: Math.random() * 2 + 1, // 1px to 3px
      duration: Math.random() * 4 + 3, // 3s to 7s
      delay: Math.random() * 2, // 0s to 2s
      initialOpacity: Math.random() * 0.3 + 0.1,
      targetOpacity: Math.random() * 0.6 + 0.4,
      moveX: (Math.random() - 0.5) * 60, // drift up to 30px horizontally
      moveY: (Math.random() - 0.5) * 60, // drift up to 30px vertically
    }));
  }, [count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-white rounded-full"
          initial={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.initialOpacity,
            x: 0,
            y: 0,
          }}
          animate={{
            opacity: [star.initialOpacity, star.targetOpacity, star.initialOpacity],
            x: [0, star.moveX, 0],
            y: [0, star.moveY, 0],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
