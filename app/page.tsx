"use client";

import { useState } from "react";
import RHBtn from "./rightHandBtns";
import LHBtn from "./leftHandBtns";
import MainContent from "./mainContent";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Labor05ThreadsPage } from "@/prog3_labor_poc/src/Labor05ThreadsPage";

  
export function Home() {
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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/bop3" element={<Labor05ThreadsPage />} />
      </Routes>
    </BrowserRouter>
  );
}