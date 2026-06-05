import { useLanguage } from '../LanguageContext';
import { Mail, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  const { t, lang, setLang } = useLanguage();

  return (
    <footer className="border-t border-white/5 bg-black/30 backdrop-blur-lg pt-16 pb-8 relative z-10">
       <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
             <div className="flex items-center gap-3 mb-6">
                <img 
                  src="/logo seul.png" 
                  alt="Degitalina" 
                  className="w-8 h-8 object-contain" 
                />
                <span className="font-display font-bold text-2xl tracking-tight">
                  degitalina
                </span>
             </div>
             <p className="text-gray-400 max-w-sm text-sm leading-relaxed mb-8">
               {t('about.desc')}
             </p>
             <div className="flex items-center gap-4">
               <a href="mailto:degitalina@gmail.com" className="w-10 h-10 rounded-full glass hover:bg-white/10 transition-colors flex items-center justify-center text-gray-400 hover:text-white">
                 <Mail size={18} />
               </a>
               <a href="https://www.facebook.com/people/Digita-lina/61557602471545/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass hover:bg-white/10 transition-colors flex items-center justify-center text-gray-400 hover:text-white">
                 <Facebook size={18} />
               </a>
               <a href="https://www.instagram.com/_degitalina_/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass hover:bg-white/10 transition-colors flex items-center justify-center text-gray-400 hover:text-white">
                 <Instagram size={18} />
               </a>
             </div>
          </div>

          <div>
             <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Liens Utiles</h4>
             <ul className="flex flex-col gap-3 text-sm text-gray-400">
                <li><a href="#hero" className="hover:text-[#00D9FF] transition-colors">{t('nav.home')}</a></li>
                <li><a href="#services" className="hover:text-[#00D9FF] transition-colors">{t('nav.services')}</a></li>
                <li><a href="#portfolio" className="hover:text-[#00D9FF] transition-colors">{t('nav.portfolio')}</a></li>
                <li><a href="#presentation" className="hover:text-[#00D9FF] transition-colors">{t('nav.about')}</a></li>
                <li><a href="#blog" className="hover:text-[#00D9FF] transition-colors">{t('nav.blog')}</a></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Language</h4>
             <div className="flex gap-4">
                <button onClick={() => setLang('fr')} className={`text-sm ${lang === 'fr' ? 'text-white font-bold' : 'text-gray-500 hover:text-gray-300'}`}>Français</button>
                <button onClick={() => setLang('en')} className={`text-sm ${lang === 'en' ? 'text-white font-bold' : 'text-gray-500 hover:text-gray-300'}`}>English</button>
             </div>
          </div>
       </div>

       <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Degitalina. {t('footer.rights')}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
          </div>
       </div>
    </footer>
  );
}
