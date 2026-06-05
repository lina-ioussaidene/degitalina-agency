import { motion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../LanguageContext';
import { Monitor, TrendingUp, Users, PenTool, LayoutDashboard, Settings } from 'lucide-react';
import { TiltCard } from './TiltCard';

export function Services() {
  const { lang, t } = useLanguage();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const getIcons = () => [
    <Monitor className="w-8 h-8 text-[#00D9FF]" />,
    <Users className="w-8 h-8 text-[#EC4899]" />,
    <PenTool className="w-8 h-8 text-[#00D9FF]" />,
    <TrendingUp className="w-8 h-8 text-[#8B5CF6]" />
  ];

  const icons = getIcons();
  
  const items: any[] = lang === 'fr' 
    ? (t('services.items') as any || []) 
    : (t('services.items') as any || []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, type: "spring", bounce: 0.4 } },
  };

  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8 }}
           className="mb-16"
        >
          <h2 className="display-font text-3xl md:text-5xl font-bold uppercase tracking-wide">
            {t('services.title')}
          </h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] mt-6 rounded-full" 
          />
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {items.map((item, idx) => (
            <motion.div key={idx} variants={itemVariants} className="h-full">
              <TiltCard className="h-full block">
                <div className="glass-card h-full p-8 flex flex-col justify-between group relative overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,217,255,0.15)] hover:border-[#00D9FF]/40 border border-white/5">
                  {/* Neon border tracing effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00D9FF]/30 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-sweep pointer-events-none" style={{ backgroundSize: '200% 100%' }}></div>
                  
                  {/* Hover gradient flare */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-[#00D9FF] to-[#8B5CF6] rounded-full blur-[60px] opacity-0 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none transform group-hover:scale-150" />
                  
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-[#00D9FF]/10 group-hover:border-[#00D9FF]/30 transition-all duration-500 shadow-lg relative z-10 box-shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                    {icons[idx]}
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-[#00D9FF] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-base text-gray-400 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
