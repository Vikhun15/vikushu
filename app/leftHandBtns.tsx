"use client";
import { Dispatch, SetStateAction} from "react";
import { motion} from "framer-motion";

interface ActiveProps {
  setActiveTab: Dispatch<SetStateAction<string>>;
}

export default function LHBtn({ setActiveTab, activeTab }: ActiveProps & { activeTab: string }) {
    return(
        <div>
            {/* --- DESKTOP VIEW (768px+) --- */}
            <div className="hidden md:flex gap-2">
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
            {/* --- MOBILE VIEW (< 768px) --- */}
            <div className="flex md:hidden gap-2">
            </div> 
        </div>
    )
}