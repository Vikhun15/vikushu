"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import HomeBody from "./homeBody";


  
export default function Home() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <header className="fixed top-0 left-0 w-full z-50">
        <div className="flex justify-between items-center px-16 py-8">
          
          <div className="flex gap-2">
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About me" },
              { id: "contact", label: "Contact" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`headBtn relative px-4 py-2 transition-colors ${
                  activeTab === tab.id ? "text-blue-600" : "text-zinc-500"
                }`}
              >
                <span className="relative z-10">{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="bubble"
                    className="absolute inset-0 z-0 bg-blue-100 dark:bg-zinc-800 rounded-lg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="flex gap-4">
            <button onClick={() => setActiveTab("projects")} className="headBtn projBtn">Projects</button>
            <a href="/DigitalCAC" className="headBtn dcacBtn">DigitalCAC</a>
          </div>
          
        </div>      
      </header>

      <main className="pt-40 flex justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-3xl px-16"
          >
            {activeTab === "home" && (<HomeBody />)}
            {activeTab === "about" && <section><h1>I am a Programmer</h1></section>}
            {activeTab === "contact" && <section><h1>Get in touch</h1></section>}
            {activeTab === "projects" && <section><h1>My Projects</h1></section>}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}