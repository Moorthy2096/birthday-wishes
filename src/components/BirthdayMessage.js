import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Gift, Cake, Sparkles } from "lucide-react";

const MessageCard = ({ icon: Icon, title, description, delay }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.05, rotate: 2 }}
      className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/30"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-white/20 rounded-full">
          <Icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>
      <p className="text-white/90">{description}</p>
    </motion.div>
  );
};

const BirthdayMessage = () => {
  const messages = [
    {
      icon: Cake,
      title: "Sweet Celebrations",
      description:
        "May your birthday be as sweet and wonderful as you are! Enjoy every moment of your special day.",
      delay: 0,
    },
    {
      icon: Gift,
      title: "Special Wishes",
      description:
        "Wishing you all the happiness, joy, and success in the world. You deserve the very best!",
      delay: 0.2,
    },
    {
      icon: Sparkles,
      title: "Magical Moments",
      description:
        "May this year bring you endless opportunities and magical moments that fill your heart with joy.",
      delay: 0.4,
    },
  ];

  return (
    <section className="mb-16">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-bold text-white text-center mb-12"
      >
        Birthday Wishes 🎊
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {messages.map((message, index) => (
          <MessageCard key={index} {...message} />
        ))}
      </div>
    </section>
  );
};

export default BirthdayMessage;
