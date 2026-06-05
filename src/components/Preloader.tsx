import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 800);
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50, filter: "blur(20px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#030610] overflow-hidden"
        >
          {/* Animated Background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#00D9FF] to-[#8B5CF6] blur-[150px]"
            />
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="w-24 h-24 flex items-center justify-center relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-br from-[#00D9FF] to-[#8B5CF6] rounded-full blur-xl opacity-60"
              />
              <motion.img
                src="/logo seul.png"
                alt="Degitalina Logo"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-10 w-20 h-20 object-contain drop-shadow-[0_0_20px_rgba(0,217,255,0.6)] animate-float"
              />
            </div>
            
            <motion.div className="mt-8 flex gap-1">
              {['L', 'O', 'A', 'D', 'I', 'N', 'G'].map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="font-display font-medium text-xs tracking-widest text-[#00D9FF]"
                >
                  {letter}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 150 }}
              transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
              className="mt-4 h-[2px] bg-white/10 rounded-full overflow-hidden relative"
            >
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6]"
              />
            </motion.div>
          </motion.div>

          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] mix-blend-screen pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
