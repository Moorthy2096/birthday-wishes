import React from "react";
import { motion } from "framer-motion";

const Confetti = () => {
  const confettiPieces = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    color: `hsl(${Math.random() * 360}, 70%, 60%)`,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    size: Math.random() * 10 + 5,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute rounded-full"
          style={{
            backgroundColor: piece.color,
            left: piece.left,
            top: "-10px",
            width: `${piece.size}px`,
            height: `${piece.size}px`,
          }}
          animate={{
            y: ["0vh", "100vh"],
            x: [0, Math.random() * 200 - 100],
            rotate: 360,
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            delay: piece.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
