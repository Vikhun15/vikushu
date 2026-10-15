"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function HomeBody() {
  const titlesPrefix = ["a", "an", "a", "a", "a", "a", "a", "a", "a", "a", "a", "a"];
  const titles = ["Programmer", "Educator", "Full-stack Developer", "Problem Solver", "Lifelong Learner", "Team Player", "Coder", "Friend", "Cameraman", "Student", "Photographer", "Gamer"];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => Math.round(Math.random() * titles.length));
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h1 className="relative w-[max-content] font-mono before:absolute before:inset-0 before:animate-typewriter before:bg-black font-bold sm:text-xl md:text-3xl lg:text-4xl after:absolute after:inset-0 after:w-[0.125em] after:animate-caret after:bg-white">
        Hi! My name is Vikus.
      </h1>
      <div className="mt-10 flex gap-2 sm:text-lg md:text-2xl text-zinc-600 dark:text-zinc-400  font-mono">
        <span>I'm </span>
        <AnimatePresence mode="wait">
          <motion.span
            key={titlesPrefix[index]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            {titlesPrefix[index]}
          </motion.span>
          <motion.span
            key={titles[index]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="font-bold text-yellow-600 dark:text-yellow-400"
          >
            {titles[index]}
          </motion.span>
        </AnimatePresence>
      </div>
   </div>
  );
}