import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'motion/react';
import { useLanguage } from '../LanguageContext';
import { useEffect } from 'react';

export function Hero() {
  const { t } = useLanguage();
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const rotateX = useTransform(useSpring(mouseY, { damping: 30, stiffness: 100 }), [0, 1], ["15deg", "-15deg"]);
  const rotateY = useTransform(useSpring(mouseX, { damping: 30, stiffness: 100 }), [0, 1], ["-15deg", "15deg"]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-12 overflow-hidden perspective-1000">

      {/* Background Effects */}
      <motion.div style={{ y: y1 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-gradient-glow rounded-full mix-blend-screen pointer-events-none opacity-50" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] pointer-events-none mix-blend-color-dodge animate-pulse" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050B18]/50 to-[#050B18] pointer-events-none" />

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-[1px] ${i % 2 === 0 ? 'bg-[#00D9FF] w-1 h-1' : 'bg-[#8B5CF6] w-2 h-2'}`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100 - Math.random() * 100],
            x: [0, (Math.random() - 0.5) * 50],
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
        />
      ))}

      <motion.div style={{ opacity: heroOpacity, y: y2 }} className="relative z-10 max-w-7xl mx-auto px-6 mt-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Section: Headlines */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-6 text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#00D9FF]/30 text-[#00D9FF] text-xs font-bold w-max shadow-[0_0_15px_rgba(0,217,255,0.2)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#00D9FF] animate-pulse"></span>
            L'AGENCE DIGITALE DU FUTUR
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="display-font text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.15] text-white overflow-hidden"
          >
            {t('hero.title1')}
            <br />
            <motion.span
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6, type: 'spring' }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] block mt-2"
            >
              {t('hero.title2')}
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-sm sm:text-base md:text-lg text-white/60 font-light leading-relaxed max-w-md italic"
          >
            {t('hero.sub')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-wrap items-center gap-6 mt-4"
          >
            <a href="#services" className="relative group px-8 py-4 rounded-xl font-bold text-white overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] transition-transform duration-500 group-hover:scale-110"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-sweep pointer-events-none"></div>
              <span className="relative z-10 flex items-center gap-2">
                {t('hero.btn1')}
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
            </a>
            <a href="#contact" className="group p-4 glass border border-white/10 text-white rounded-xl hover:border-[#00D9FF]/50 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-[#00D9FF]/0 group-hover:bg-[#00D9FF]/10 transition-colors"></div>
              <svg className="relative z-10 group-hover:scale-110 transition-transform text-[#00D9FF]" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
          </motion.div>
        </div>

        {/* Right Section: Animated Central Logo / 3D Element Sim */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, x: 20 }}
          animate={{ scale: 1, opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
          className="lg:col-span-5 relative hidden md:block"
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-br from-[#00D9FF] via-[#8B5CF6] to-[#EC4899] rounded-3xl blur-2xl opacity-50"
          />
          <div
            style={{ transform: "translateZ(50px)" }}
            className="relative w-full aspect-square max-w-md mx-auto glass border border-[#00D9FF]/20 rounded-3xl flex items-center justify-center shadow-[0_0_80px_rgba(139,92,246,0.3)] animate-border-glow overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>
            <motion.img
              src="/logo seul.png"
              alt="Degitalina Logo"
              animate={{ 
                rotateY: [0, 12, -12, 0],
                y: [0, -15, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-full h-full object-cover rounded-3xl drop-shadow-[0_0_35px_rgba(0,217,255,0.5)]"
            />
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-[30px] h-[50px] border-2 border-white/20 rounded-full flex justify-center p-2 backdrop-blur-sm"
          >
            <div className="w-1 h-3 bg-gradient-to-b from-[#00D9FF] to-[#8B5CF6] rounded-full"></div>
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
}
