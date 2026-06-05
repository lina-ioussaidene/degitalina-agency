import { LanguageProvider } from './LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Presentation } from './components/presentation';
import { ContactAbout } from './components/ContactAbout';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <LanguageProvider>
      <CustomCursor />
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative min-h-screen bg-[#050B18] text-white selection:bg-[#8B5CF6]/30 selection:text-white overflow-hidden flex flex-col"
        >
          {/* Background Orbs */}
          <div className="fixed top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-[#00D9FF]/20 blur-[120px] pointer-events-none z-0"></div>
          <div className="fixed bottom-[-100px] left-[-100px] w-[400px] h-[400px] rounded-full bg-[#8B5CF6]/20 blur-[100px] pointer-events-none z-0"></div>
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#EC4899]/10 blur-[150px] pointer-events-none z-0"></div>

          {/* Decorative Elements */}
          <div className="fixed top-1/4 right-[5%] w-px h-64 bg-gradient-to-b from-transparent via-[#00D9FF]/30 to-transparent pointer-events-none hidden lg:block z-0"></div>
          <div className="fixed bottom-1/4 left-[5%] w-px h-64 bg-gradient-to-b from-transparent via-[#8B5CF6]/30 to-transparent pointer-events-none hidden lg:block z-0"></div>

          <Navbar />
          <main className="flex-1 relative z-10 w-full overflow-x-hidden">
            <Hero />
            <Presentation />
            <Services />
            <Portfolio />
            <ContactAbout />
          </main>
          <Footer />
        </motion.div>
      )}
    </LanguageProvider>
  );
}
