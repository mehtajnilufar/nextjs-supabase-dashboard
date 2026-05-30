"use client";

import { motion } from "framer-motion";

export default function HeroCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02 }}
      className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:col-span-2 overflow-hidden"
    >
      <p className="text-zinc-400 text-lg mb-3">
        Welcome back, Nilufar 👋
      </p>

      <h1 className="text-3xl md:text-6xl font-bold mb-8 leading-tight">
        Continue Your <br />
        Learning Journey
      </h1>

      <div className="flex items-center gap-3">
        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>

        <span className="text-zinc-300 text-lg">
          12 day learning streak
        </span>
      </div>
    </motion.section>
  );
}