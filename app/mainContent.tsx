import HomeBody from "./homeBody"
import { AnimatePresence, motion } from "framer-motion";
import ScrollSection from "./scrollSection";
import AboutBody from "./aboutBody";
import ContactBody from "./contactBody";
import ProjectsBody from "./projectsBody";

export default function MainContent({ activeTab }: { activeTab: string }) {
    return(
        <div>
            {/* --- DESKTOP VIEW (768px+) --- */}
            <main className="pt-40 hidden md:flex justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="w-full max-w-3xl px-16"
                  >
                    {activeTab === "home" && <HomeBody />}
                    {activeTab === "about" && <AboutBody />}
                    {activeTab === "contact" && <ContactBody />}
                    {activeTab === "projects" && <ProjectsBody />}
                  </motion.div>
                </AnimatePresence>
            </main>

            {/* --- MOBILE VIEW (< 768px) --- */}
            <main className="pt-40 md:hidden flex justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="w-full max-w-3xl px-16"
                  >
                    {activeTab !== "projects" &&(
                        <div>
                            <section className="min-h-screen">
                              <HomeBody />
                            </section>
                            <ScrollSection>
                                <AboutBody />
                            </ScrollSection>
                            <ScrollSection>
                                <ContactBody />
                            </ScrollSection>
                        </div>
                    )}
                    

                    {activeTab === "projects" && <ProjectsBody />}
                  </motion.div>
                </AnimatePresence>
            </main>
        </div>
    )
}