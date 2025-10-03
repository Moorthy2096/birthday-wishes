import React from "react";
import { motion } from "framer-motion";
import { Heart, Star } from "lucide-react";

const HeroSection = ({ onCelebrate }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-center text-white mb-12"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mb-6"
      >
        <h1 className="text-6xl md:text-8xl font-bold gradient-text bg-clip-text text-transparent mb-4">
          Happy Birthday!
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto"
      >
        Wishing you a day filled with love, laughter, and wonderful surprises!
        🎉
      </motion.p>

      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="inline-block"
      >
        <button
          onClick={onCelebrate}
          className="bg-white text-pink-600 px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center gap-2 group"
        >
          <Heart className="w-6 h-6 group-hover:scale-125 transition-transform" />
          Celebrate Together!
          <Star className="w-6 h-6 group-hover:scale-125 transition-transform" />
        </button>
      </motion.div>
    </motion.div>
  );
};

export default HeroSection;
