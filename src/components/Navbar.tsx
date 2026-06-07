import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../LanguageContext';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '#hero' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.about'), href: '#presentation' },
    { name: t('nav.portfolio'), href: '#portfolio' },
    { name: t('nav.blog'), href: '#blog' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'px-6 md:px-10 py-4 glass-dark lg:glass border-x-0 border-t-0' : 'px-6 md:px-10 py-6 border-b border-white/10 backdrop-blur-md bg-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <img 
            src="/logo seul.png" 
            alt="Degitalina" 
            className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-110" 
          />
          <span className="font-display font-bold text-2xl tracking-tighter uppercase hidden sm:block">
            degitalina
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide text-white/70">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              className={`hover:text-white transition-colors uppercase ${idx === 0 ? 'text-white border-b-2 border-[#00D9FF] pb-1' : ''}`}
            >
              {link.name}
            </a>
          ))}
          
          {/* Language Toggle */}
          <div className="flex items-center text-xs opacity-50 px-2 py-1 rounded border border-white/20 hover:opacity-100 transition-opacity">
            <button onClick={() => setLang('en')} className={`hover:text-white ${lang === 'en' ? 'text-white' : ''}`}>EN</button>
            <span className="mx-1">|</span>
            <button onClick={() => setLang('fr')} className={`hover:text-white ${lang === 'fr' ? 'text-white' : ''}`}>FR</button>
          </div>
        </div>

        {/* Right Nav Options */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href="#contact"
            className="px-6 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-sm font-semibold transition-all backdrop-blur-xl uppercase"
          >
            {t('nav.cta')}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-dark lg:glass border-t border-gray-800 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
              
              <div className="h-px w-full bg-gray-800 my-2" />
              
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-400">Language:</span>
                <button onClick={() => setLang('fr')} className={`font-bold ${lang === 'fr' ? 'text-white' : 'text-gray-600'}`}>FR</button>
                <button onClick={() => setLang('en')} className={`font-bold ${lang === 'en' ? 'text-white' : 'text-gray-600'}`}>EN</button>
              </div>

              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full text-center py-3 rounded-xl font-bold mt-4"
              >
                {t('nav.cta')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
