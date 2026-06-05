import { motion } from 'motion/react';
import { useLanguage } from '../LanguageContext';
import { TiltCard } from './TiltCard';

export function Portfolio() {
  const { lang, t } = useLanguage();

  const mockImages = [
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1674&auto=format&fit=crop', // Restaurant
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop', // Architect
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop', // Tech Startup
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop', // E-commerce
    'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop', // Consulting
    'https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=2069&auto=format&fit=crop', // Personal
  ];

  // 1️⃣ LISTE DES PROJETS PAR DÉFAUT (Modifie cette liste pour ajouter d'autres projets)
  const defaultProjects = [
    {
      name: "Atelya",
      category: "Projet Personnel — Architecture",
      desc: "Un cabinet d'architecture interactif permettant de générer des devis sur-mesure et de les visualiser en temps réel avant téléchargement. Notre approche minimaliste où la lumière sculpte chaque volume crée une expérience immersive unique.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop", // Remplace par le lien de ton image locale si tu en as une, ex: "/atelya.png"
      link: "#" // Remplace par le lien d'Atelya quand il sera prêt
    },
    {
      name: "ContentForge AI",
      category: "Projet Personnel — IA",
      desc: "Un agent IA spécialisé dans la génération de contenu sur-mesure. Cette plateforme intelligente automatise et optimise la création de textes pour booster votre productivité et votre stratégie digitale.",
      image: "/contentforgeai.png",
      link: "https://content-forg-ai.vercel.app/"
    }
  ];

  // 2️⃣ LOGIQUE DE RÉCUPÉRATION : On prend les traductions, sinon on prend la liste par défaut ci-dessus
  const translatedProjects = t('portfolio.projects') as any[];
  const projects = translatedProjects && translatedProjects.length > 0 
    ? translatedProjects 
    : defaultProjects;

  return (
    <section id="portfolio" className="py-24 relative bg-[#030610]">
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00D9FF] rounded-full blur-[150px] opacity-10 pointer-events-none" />
       
       <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="mb-16"
        >
          <h2 className="display-font text-3xl md:text-5xl font-bold uppercase tracking-wide">
            {t('portfolio.title') || "Nos Projets"}
          </h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] mt-6 rounded-full" 
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, scale: 0.9, y: 40 }}
               whileInView={{ opacity: 1, scale: 1, y: 0 }}
               viewport={{ once: true, margin: "-50px" }}
               transition={{ duration: 0.7, delay: idx * 0.1, type: "spring", bounce: 0.3 }}
             >
               <TiltCard className="h-[550px]">
                 <a 
                   href={project.link || undefined} 
                   target={project.link && project.link !== "#" ? "_blank" : undefined}
                   rel={project.link && project.link !== "#" ? "noopener noreferrer" : undefined}
                   className="relative group rounded-3xl overflow-hidden border border-white/10 cursor-pointer h-full w-full bg-[#050B18] shadow-xl hover:border-[#8B5CF6]/40 transition-colors duration-500 block"
                 >
                     {/* 🖼️ Image Background */}
                     <div 
                       className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105 opacity-75 group-hover:opacity-95"
                       style={{ backgroundImage: `url(${project.image || mockImages[idx]})` }}
                     />
                     
                     {/* 🎴 Overlay Gradient */}
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40 z-10 transition-opacity duration-700 group-hover:opacity-60" />
                     
                     {/* 📝 Content Box */}
                     <div className="absolute top-6 bottom-28 left-4 right-4 md:left-1/2 md:right-auto md:w-80 md:-translate-x-1/2 z-20 flex flex-col gap-3 text-center items-center bg-black/60 p-5 rounded-2xl backdrop-blur-md border border-white/10 shadow-inner transition-all duration-500 group-hover:border-[#8B5CF6]/30">
                        
                        <div className="inline-block px-3 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-md w-max">
                          <p className="text-[10px] tracking-widest text-[#EC4899] font-bold uppercase">
                            {project.category}
                          </p>
                        </div>

                        {/* Titre */}
                        <h3 className="text-2xl font-bold text-white tracking-tight transition-all duration-300 drop-shadow-md group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]">
                          {project.name}
                        </h3>

                        {/* Description */}
                        {project.desc && (
                          <p className="text-sm text-gray-200 font-light leading-relaxed line-clamp-5 flex-grow transition-all duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                            {project.desc}
                          </p>
                        )}
                     </div>

                     {/* 🖲️ Bouton Visiter */}
                      {project.link && project.link !== "#" && (
                        <div className="absolute bottom-6 left-4 right-4 md:left-1/2 md:right-auto md:w-80 md:-translate-x-1/2 z-20 flex justify-center">
                          <div className="w-full inline-block px-6 py-2.5 rounded-full border border-white/20 bg-black/40 backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-[#EC4899]/60 text-center shadow-lg">
                            <span className="text-[11px] tracking-widest text-[#EC4899] font-bold uppercase whitespace-nowrap">
                              {t('portfolio.visitSite') || "Visiter le site"}
                            </span>
                          </div>
                        </div>
                      )}
                 </a>
               </TiltCard>
             </motion.div>
          ))}
        </div>
       </div>
    </section>
  );
}