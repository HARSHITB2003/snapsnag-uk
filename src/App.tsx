import { useEffect, useState } from 'react';
import { Navigation } from './components/sections/Navigation';
import { Hero } from './components/sections/Hero';
import { StatsBar } from './components/sections/StatsBar';
import { HowItWorks } from './components/sections/HowItWorks';
import { Demo } from './components/sections/Demo';
import { DefectLibrary } from './components/sections/DefectLibrary';
import { ReportPreview } from './components/sections/ReportPreview';
import { Comparison } from './components/sections/Comparison';
import { FAQ } from './components/sections/FAQ';
import { CTA } from './components/sections/CTA';
import { Footer } from './components/sections/Footer';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [showOpeningScan, setShowOpeningScan] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOpeningScan(false);
    }, 1500); // 1.2s scan + 0.3s buffer
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-void min-h-screen selection:bg-scanner selection:text-white">
      {/* CRT Scanline Overlay */}
      <div className="crt-scanline" />

      {/* Opening Scan Animation */}
      <AnimatePresence>
        {showOpeningScan && (
          <motion.div
            initial={{ top: 0 }}
            animate={{ top: '100%' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="fixed left-0 w-full h-[2px] bg-electric shadow-[0_0_15px_var(--color-electric)] z-[100]"
          >
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-electric/30 w-full h-[40px] -top-[40px]" />
          </motion.div>
        )}
      </AnimatePresence>

      <Navigation />
      
      <main>
        <Hero />
        <StatsBar />
        <HowItWorks />
        <Demo />
        <DefectLibrary />
        <ReportPreview />
        <Comparison />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
