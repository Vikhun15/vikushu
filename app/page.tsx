"use client";

import { useState } from "react";
import RHBtn from "./rightHandBtns";
import LHBtn from "./leftHandBtns";
import MainContent from "./mainContent";


  
export default function Home() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <header className="fixed top-0 left-0 w-full z-50">
        <div className="flex bg-zinc-50 dark:bg-black justify-between items-center px-16 py-8">
          <LHBtn setActiveTab={setActiveTab} activeTab={activeTab} />
          <RHBtn setActiveTab={setActiveTab} />
        </div>      
      </header>

      <MainContent activeTab={activeTab} />
    </div>
  );
}