import React from "react";
import { motion } from "framer-motion";

const Balloons = () => {
  const balloons = [
    { id: 1, emoji: "🎈", color: "text-red-400", delay: 0, x: "10%" },
    { id: 2, emoji: "🎈", color: "text-blue-400", delay: 1, x: "25%" },
    { id: 3, emoji: "🎈", color: "text-green-400", delay: 2, x: "40%" },
    { id: 4, emoji: "🎈", color: "text-yellow-400", delay: 3, x: "60%" },
    { id: 5, emoji: "🎈", color: "text-purple-400", delay: 4, x: "75%" },
    { id: 6, emoji: "🎈", color: "text-pink-400", delay: 5, x: "90%" },
    { id: 7, emoji: "🎈", color: "text-indigo-400", delay: 6, x: "15%" },
    { id: 8, emoji: "🎈", color: "text-teal-400", delay: 7, x: "50%" },
    { id: 9, emoji: "🎈", color: "text-orange-400", delay: 8, x: "85%" },
  ];

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
      {balloons.map((balloon) => (
        <motion.div
          key={balloon.id}
          className={`absolute text-4xl ${balloon.color}`}
          style={{ left: balloon.x, bottom: "-100px" }}
          animate={{
            y: [-100, -1200],
            x: [0, Math.random() * 100 - 50],
            rotate: [0, 360],
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            delay: balloon.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {balloon.emoji}
        </motion.div>
      ))}
    </div>
  );
};

export default Balloons;
