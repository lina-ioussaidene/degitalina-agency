import { motion } from 'motion/react';
import { useLanguage } from '../LanguageContext';

export function Presentation() {
  const { t } = useLanguage();

  return (
    <section id="presentation" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.18),_transparent_35%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 w-[400px] h-[400px] -translate-x-1/2 bg-[#00D9FF]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-[#8B5CF6]/10 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="text-center mx-auto mb-14 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-white/10 text-[#EC4899] text-xs uppercase tracking-[0.35em] shadow-[0_0_35px_rgba(236,72,153,0.15)]">
            {t('presentation.badge')}
          </div>
          <h2 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.03] text-white">
            {t('presentation.title')}
          </h2>
          <p className="mt-6 text-base md:text-lg text-white/70 leading-relaxed">
            {t('presentation.sub')}
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="glass rounded-[2rem] border border-white/10 p-8 md:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.35)]"
          >
            <span className="text-sm uppercase tracking-[0.35em] text-[#00D9FF] font-semibold">
              {t('presentation.highlight')}
            </span>
            <h3 className="mt-6 text-3xl md:text-4xl font-bold text-white tracking-tight">
              {t('presentation.cardTitle')}
            </h3>
            <p className="mt-4 text-white/70 leading-relaxed text-sm md:text-base">
              {t('presentation.cardText')}
            </p>
            <div className="mt-10 grid gap-4">
              {t('presentation.points').map((item: any, index: number) => (
                <div key={index} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                  <p className="text-sm uppercase tracking-[0.3em] text-[#EC4899] font-semibold">
                    {item.title}
                  </p>
                  <p className="mt-3 text-white/70 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="relative rounded-[2rem] bg-[#0B1421]/80 border border-white/10 p-8 md:p-10 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#00D9FF]/10 via-transparent to-[#8B5CF6]/0 pointer-events-none" />
            <div className="relative z-10 flex h-full flex-col justify-between gap-8">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-xs uppercase tracking-[0.35em] text-[#8B5CF6] border border-white/10">
                  {t('presentation.brandTag')}
                </span>
                <h3 className="mt-6 text-3xl font-bold text-white tracking-tight">
                  {t('presentation.sectionTitle')}
                </h3>
                <p className="mt-5 text-white/70 leading-relaxed text-sm md:text-base">
                  {t('presentation.sectionText')}
                </p>
              </div>

              <a href="#contact" className="inline-flex w-full items-center justify-center rounded-full border border-[#EC4899]/30 bg-[#EC4899]/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#EC4899] transition-all duration-300 hover:bg-[#EC4899]/15">
                {t('presentation.cta')}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
