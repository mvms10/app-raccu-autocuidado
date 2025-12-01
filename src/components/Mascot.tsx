"use client";

import { motion } from 'framer-motion';

interface MascotProps {
  animation: string;
  onClick: () => void;
  accessories: any[];
}

export default function Mascot({ animation, onClick, accessories }: MascotProps) {
  const getAnimation = () => {
    switch (animation) {
      case 'happy':
        return { scale: 1.1, rotate: 5 };
      case 'love':
        return { scale: 1.2, rotate: -5 };
      default:
        return { scale: 1, rotate: 0 };
    }
  };

  return (
    <motion.div
      className="cursor-pointer"
      onClick={onClick}
      animate={getAnimation()}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="relative w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center text-6xl">
        🦝 {/* Placeholder para guaxinim */}
        {/* Renderizar accessories aqui, ex: chapéu, etc. */}
        {accessories.map((acc, index) => (
          <div key={index} className="absolute">{acc.sku}</div>
        ))}
      </div>
    </motion.div>
  );
}