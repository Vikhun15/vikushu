"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const tabs = [
  { id: "home", label: "Home" },
  { id: "about", label: "About me" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <div className="flex gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`headBtn regBtn relative px-4 py-2 transition-colors ${
            activeTab === tab.id ? "text-blue-600" : "text-zinc-500"
          }`}
        >
          {tab.label}
          {activeTab === tab.id && (
            <motion.div
              layoutId="bubble"
              className="absolute inset-0 z-[-1] bg-blue-100 dark:bg-zinc-800 rounded-lg"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}