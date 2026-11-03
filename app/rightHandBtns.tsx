"use client";
import { Dispatch, SetStateAction, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

interface ActiveProps {
  setActiveTab: Dispatch<SetStateAction<string>>;
}

export default function RHBtn({ setActiveTab }: ActiveProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      {/* --- DESKTOP VIEW (768px+) --- */}
      <div className="hidden md:flex gap-4">
        <button onClick={() => setActiveTab("projects")} className="headBtn projBtn">
          Projects
        </button>
        <a href="https://www.hit.bme.hu/~ghorvath/bop/index/" className="headBtn bop1Btn">
          BoP1
        </a>
        <Link
          to="/bop3" className="headBtn bop3Btn">
          BoP3
        </Link>
        <a href="/DigitalCAC" className="headBtn dcacBtn">
          DigitalCAC
        </a>
        <a href="/bszjegyzet" className="headBtn">
          BSZ Jegyzet
        </a>
      </div>

      {/* --- MOBILE VIEW (< 768px) --- */}
      <div className="flex md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="headBtn projBtn inline-flex items-center justify-center gap-2 px-4 py-2.5 active:scale-95 transition-transform"
          type="button"
        >
          <motion.svg
            animate={{ rotate: isOpen ? 180 : 0 }}
            className="w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
          </motion.svg>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 top-full mt-2 z-50 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl w-48 overflow-hidden"
            >
              <ul className="p-2 flex flex-col gap-1">
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("home");
                      setIsOpen(false);
                    }}
                    className="cursor-pointer w-full text-left px-4 py-3 rounded-lg hover:bg-blue-300 dark:hover:bg-blue-900 transition-colors text-sm font-semibold dark:text-zinc-200 bg-blue-500 text-white">
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      setActiveTab("projects");
                      setIsOpen(false);
                    }}
                    className="cursor-pointer w-full text-left px-4 py-3 rounded-lg hover:bg-red-300 dark:hover:bg-red-900 transition-colors text-sm font-semibold dark:text-zinc-200 bg-red-500 text-white"
                  >
                    Projects
                  </button>
                </li>
                <li>
                  <a
                    href="https://www.hit.bme.hu/~ghorvath/bop/index/"
                    className="block w-full text-left px-4 py-3 rounded-lg hover:bg-purple-300 dark:hover:bg-purple-900 transition-colors text-sm font-semibold dark:text-zinc-200 bg-purple-500 text-white"
                  >
                    BoP1
                  </a>
                </li>
                <li>
                  <Link
                    to="/bop3"
                    className="block w-full text-left px-4 py-3 rounded-lg hover:bg-green-300 dark:hover:bg-green-900 transition-colors text-sm font-semibold dark:text-zinc-200 bg-green-500 text-white"
                  >
                    BoP3
                  </Link>
                </li>
                <li>
                  <a
                    href="/DigitalCAC"
                    className="block w-full text-left px-4 py-3 rounded-lg hover:bg-pink-300 dark:hover:bg-pink-900 transition-colors text-sm font-semibold dark:text-zinc-200 bg-pink-500 text-white"
                  >
                    DigitalCAC
                  </a>
                </li>
                <li>
                  <a
                    href="/bszjegyzet"
                    className="block w-full text-left px-4 py-3 rounded-lg hover:bg-emerald-300 dark:hover:bg-emerald-900 transition-colors text-sm font-semibold dark:text-zinc-200 bg-emerald-500 text-white"
                  >
                    BSZ Jegyzet
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}