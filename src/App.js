import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Balloons from "./components/Balloons";
import HeroSection from "./components/HeroSection";
import PhotoGallery from "./components/PhotoGallery";
import BirthdayMessage from "./components/BirthdayMessage";
import Confetti from "./components/Confetti";

function App() {
  const [showConfetti, setShowConfetti] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-confetti-pattern opacity-10"></div>

      {/* Balloons */}
      <Balloons />

      {/* Confetti */}
      <AnimatePresence>{showConfetti && <Confetti />}</AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <HeroSection onCelebrate={() => setShowConfetti(true)} />
        <BirthdayMessage />
        <PhotoGallery />
      </div>

      {/* Floating Elements */}
      <div className="fixed top-10 left-10 animate-float">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="text-4xl"
        >
          🎂
        </motion.div>
      </div>

      <div className="fixed bottom-10 right-10 animate-bounce-slow">
        <div className="text-4xl">🎉</div>
      </div>
    </div>
  );
}

export default App;
