import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../LanguageContext';
import { Star, Mail, Instagram, Facebook, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { TiltCard } from './TiltCard';
import { supabase } from '../supabase.ts'; 
import emailjs from '@emailjs/browser'; // 👈 Ajout de l'import EmailJS

export function ContactAbout() {
  const { lang, t } = useLanguage();

  const testimonials: any[] = lang === 'fr' 
    ? (t('testimonials.items') as any || []) 
    : (t('testimonials.items') as any || []);

  const [tIdx, setTIdx] = useState(0);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  // --- ÉTATS DU FORMULAIRE ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 👈 Fonction de soumission mise à jour : Supabase + EmailJS
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('loading');

    // 1. Sauvegarde dans Supabase
    const { error } = await supabase
      .from('degitalina_contacts')
      .insert([
        { 
          name: formData.name, 
          email: formData.email, 
          company: formData.company, 
          service: formData.service, 
          message: formData.message 
        }
      ]);

    if (error) {
      console.error("Erreur d'insertion Supabase:", error);
      setFormStatus('error');
      return; // On arrête si la BDD plante
    }

    // 2. Envoi du mail via EmailJS
    try {
      await emailjs.send(
        'service_cnqo9bc',  // 🔴 Remplace par ton Service ID
        'template_ftcuf5f', // 🔴 Remplace par ton Template ID
        {
         name: formData.name,       // Variable 1
         email: formData.email,     // Variable 2
         company: formData.company || 'Non renseigné',
         service: formData.service,      // Variable 3
         message: formData.message,      // Variable 4
        },
        'fFnJ4gweqYISy263d'    // 🔴 Remplace par ta Public Key
      );

      setFormStatus('success');
      setFormData({ name: '', email: '', company: '', service: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
      
    } catch (mailError) {
      console.error("Erreur lors de l'envoi EmailJS:", mailError);
      setFormStatus('error');
    }
  };
  // ------------------------------------

  const articles = lang === 'fr' ? [
    {
      id: 1,
      title: "Pourquoi un site web moderne est le meilleur commercial de votre entreprise",
      category: "Développement Web",
      desc: "Une simple page sur les réseaux sociaux ne suffira jamais à remplacer l'impact et la puissance de conversion d'un écosystème sur-mesure.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
      content: [
        "À l'ère du numérique, la première impression ne se fait plus lors d'une poignée de main, mais au premier pixel chargé sur un écran. Pourtant, de trop nombreuses entreprises commettent encore l'erreur critique de confier l'intégralité de leur visibilité à des plateformes tierces. Se contenter d'une page Facebook ou d'un profil Instagram, c'est construire son empire commercial sur un terrain d'emprunt dont les règles changent sans votre accord.",
        "Votre site web n'est pas une simple brochure numérique passive. C'est une infrastructure stratégique, un espace dont vous possédez le contrôle absolu, conçu pour captiver, convaincre et convertir vos visiteurs en clients fidèles, sans interruption.",
        "1. Une crédibilité immédiate et un positionnement haut de gamme : Face à un prospect, un site web sur-mesure à l'architecture fluide et au design soigné envoie un signal fort de professionnalisme. Il prouve instantanément que vous ne faites aucun compromis sur la qualité.",
        "2. Une machine de conversion autonome ouverte 24h/24 : Contrairement à vos équipes, votre site internet ne dort jamais. Il travaille pour vous en continu, éduquant vos prospects, répondant à leurs objections et capturant des opportunités d'affaires (leads) qualifiées pendant que vous vous concentrez sur votre cœur de métier.",
        "3. Propriétaire vs Locataire : Dépendre exclusivement des réseaux sociaux, c'est soumettre votre business aux caprices d'algorithmes changeants. Un site web indépendant vous affranchit de ces barrières. Vous y centralisez vos analyses et construisez un canal d'acquisition pérenne.",
        "4. L'avantage technologique du sur-mesure : Un site entièrement codé pour vos besoins se démarque radicalement des modèles préfabriqués (templates) lourds. La vitesse est optimisée au millième de seconde, le SEO est nativement intégré et l'expérience utilisateur est sculptée pour maximiser vos ventes.",
        "En conclusion, investir dans une plateforme web d'élite n'est pas un coût opérationnel, c'est l'actif le plus puissant de votre stratégie de croissance."
      ]
    },
    {
      id: 2,
      title: "Réseaux sociaux : Comment transformer de simples abonnés en clients fidèles",
      category: "Social Media",
      desc: "Avoir des milliers de 'likes' ne paie pas les factures. Apprenez la stratégie essentielle pour bâtir une communauté engagée qui achète.",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2148&auto=format&fit=crop",
      content: [
        "La course aux compteurs d'abonnés est un piège. Ce qui compte réellement pour votre business, c'est l'engagement et la conversion. Une petite communauté ultra-ciblée et engagée rapportera toujours plus qu'une audience passive.",
        "1. Donner de la valeur avant de vendre : Pour capter l'intérêt, votre contenu doit résoudre des micro-problèmes rencontrés par votre cible. Apportez des solutions, des conseils pratiques et démontrez votre savoir-faire gratuitement.",
        "2. La régularité et l'authenticité : Les algorithmes et les humains aiment la constance. En publiant régulièrement avec un ton authentique et humain, vous créez un rendez-vous et installez une relation de proximité.",
        "3. Des appels à l'action (CTA) clairs : Chaque publication doit avoir un but. Que voulez-vous que l'abonné fasse ? Commentez, partagez, ou cliquez sur le lien dans la bio pour réserver un appel ? Guidez-le clairement.",
        "Une gestion professionnelle de vos réseaux sociaux crée une passerelle naturelle entre la découverte de votre marque et l'acte d'achat."
      ]
    },
    {
      id: 3,
      title: "L'art du Branding : Créez une identité visuelle qui marque les esprits",
      category: "Branding",
      desc: "Le branding va bien au-delà d'un simple logo. Découvrez comment une identité forte permet de vous positionner comme la référence.",
      image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2070&auto=format&fit=crop",
      content: [
        "Le branding, c'est ce que les gens disent de vous quand vous n'êtes pas dans la pièce. C'est l'âme de votre entreprise matérialisée par des choix de design, des typographies, des couleurs et un message fort.",
        "1. Se démarquer dans la masse : Dans un marché saturé, ce n'est pas toujours le meilleur produit qui gagne, c'est celui qu'on remarque et dont on se souvient. Un branding premium vous extrait instantanément de la masse.",
        "2. Justifier des tarifs plus élevés : Pourquoi achète-t-on un produit de luxe plus cher ? Pour l'expérience et l'image qu'il renvoie. Un design de marque soigné permet de valoriser vos services et d'attirer des clients prêts à payer le juste prix.",
        "3. Cohérence sur tous les points de contact : Du design de votre site web à vos visuels de réseaux sociaux, chaque élément doit parler la même langue visuelle. C'est cette cohérence qui crée un sentiment de professionnalisme absolu.",
        "Soigner son image de marque, c'est envoyer un signal fort à vos clients : vous ne faites pas de compromis sur la qualité."
      ]
    }
  ] : [
    {
      id: 1,
      title: "Why a modern website is your business's best salesperson",
      category: "Web Development",
      desc: "A simple social media page can never replace the impact and conversion power of a custom-built digital ecosystem.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
      content: [
        "In the digital age, the first impression is no longer a handshake but the first pixel loaded on a screen. Yet too many businesses still make the critical mistake of trusting their entire visibility to third-party platforms. Relying on a Facebook page or Instagram profile means building your commercial empire on rented land with rules that change without your consent.",
        "Your website is not a passive digital brochure. It is a strategic infrastructure, a space you fully own, designed to captivate, convince, and convert visitors into loyal customers without interruption.",
        "1. Instant credibility and premium positioning: In front of a prospect, a tailor-made website with fluid architecture and polished design sends a strong signal of professionalism. It instantly proves you do not compromise on quality.",
        "2. A conversion engine open 24/7: Unlike your team, your website never sleeps. It works continuously for you, educating prospects, answering objections, and capturing qualified business leads while you focus on your core activity.",
        "3. Owner vs tenant: Depending solely on social media means submitting your business to changing algorithms. An independent website frees you from these barriers. You centralize your analytics and build a sustainable acquisition channel.",
        "4. The technological advantage of custom work: A site built specifically for your needs stands out radically from heavy prefab templates. Speed is optimized to the millisecond, SEO is natively integrated, and the user experience is sculpted to maximize sales.",
        "In conclusion, investing in an elite web platform is not an operational cost; it is the most powerful asset of your growth strategy."
      ]
    },
    {
      id: 2,
      title: "Social media: How to turn simple followers into loyal clients",
      category: "Social Media",
      desc: "Having thousands of 'likes' does not pay the bills. Learn the essential strategy to build an engaged community that buys.",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2148&auto=format&fit=crop",
      content: [
        "The follower race is a trap. What really matters to your business is engagement and conversion. A small, highly targeted, engaged community will always perform better than a passive audience.",
        "1. Deliver value before selling: To capture attention, your content must solve your audience's micro-problems. Provide solutions, practical advice, and demonstrate your expertise for free.",
        "2. Consistency and authenticity: Algorithms and humans love consistency. By publishing regularly with an authentic, human voice, you create a ritual and build closer relationships.",
        "3. Clear calls to action (CTAs): Every post should have a purpose. What do you want your follower to do? Comment, share, or click the link in bio to book a discovery call? Guide them clearly.",
        "Professional social media management creates a natural bridge between brand discovery and the purchase decision."
      ]
    },
    {
      id: 3,
      title: "The art of Branding: Create a visual identity that leaves a mark",
      category: "Branding",
      desc: "Branding is much more than a logo. Discover how a strong identity positions you as the reference.",
      image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2070&auto=format&fit=crop",
      content: [
        "Branding is what people say about you when you are not in the room. It is the soul of your business materialized through bold design choices, typography, colors, and a strong message.",
        "1. Stand out from the crowd: In a saturated market, it is not always the best product that wins, but the one people notice and remember. Premium branding instantly lifts you above the noise.",
        "2. Justify higher prices: Why do people pay more for luxury? For the experience and the image it conveys. A polished brand design allows you to elevate your services and attract clients willing to pay the right price.",
        "3. Consistency across every touchpoint: From your website design to your social media visuals, every element must speak the same visual language. This consistency is what creates a sense of absolute professionalism.",
        "Taking care of your brand image sends a strong message to clients: you make no compromise on quality."
      ]
    }
  ];

  useEffect(() => {
    if (!testimonials.length) return;
    const timer = setInterval(() => {
      setTIdx((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="relative overflow-hidden">
      
       {/* Testimonials */}
       <section className="py-32 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#8B5CF6] rounded-full blur-[150px] opacity-10 pointer-events-none animate-pulse" />
          
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-20 text-center flex flex-col items-center">
              <h2 className="display-font text-3xl md:text-5xl font-bold uppercase tracking-wide">
                {t('testimonials.title')}
              </h2>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: 96 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="h-1 bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] mt-6 rounded-full" 
              />
            </motion.div>

            <div className="max-w-4xl mx-auto relative h-[300px]">
               <AnimatePresence mode="wait">
                 <motion.div 
                   key={tIdx}
                   initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
                   animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                   exit={{ opacity: 0, x: -50, filter: "blur(10px)" }}
                   transition={{ duration: 0.7, ease: "easeInOut" }}
                   className="absolute inset-0"
                 >
                   <TiltCard className="h-full">
                     <div className="glass-card h-full p-10 md:p-14 rounded-3xl flex flex-col gap-8 items-center text-center border overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                       <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                       
                       <div className="flex text-[#EC4899] gap-1 relative z-10">
                         {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                       </div>
                       
                       <p className="text-xl md:text-2xl lg:text-3xl font-light text-white italic leading-relaxed relative z-10">&ldquo;{testimonials[tIdx]?.quote}&rdquo;</p>
                       
                       <div className="flex items-center gap-4 mt-auto pt-6 relative z-10">
                         <div className="w-14 h-14 rounded-full glass flex items-center justify-center font-bold text-xl bg-gradient-to-br from-[#00D9FF] to-[#8B5CF6] shadow-[0_0_20px_rgba(0,217,255,0.4)]">
                           {testimonials[tIdx]?.role?.charAt(0) || 'D'}
                         </div>
                         <div className="text-left">
                           <h4 className="font-bold text-white text-lg tracking-wide">{testimonials[tIdx]?.role}</h4>
                         </div>
                       </div>
                     </div>
                   </TiltCard>
                 </motion.div>
               </AnimatePresence>
               
               <div className="absolute top-1/2 -translate-y-1/2 left-2 md:-left-12 items-center h-full z-20 pointer-events-none flex md:flex">
                 <button onClick={() => setTIdx((p) => (p - 1 + testimonials.length) % testimonials.length)} className="p-3 rounded-full glass border border-white/20 hover:bg-white/10 text-white pointer-events-auto transition-transform hover:scale-110 active:scale-95">
                   <ChevronLeft size={24} />
                 </button>
               </div>
               <div className="absolute top-1/2 -translate-y-1/2 right-2 md:-right-12 items-center h-full z-20 pointer-events-none flex md:flex">
                 <button onClick={() => setTIdx((p) => (p + 1) % testimonials.length)} className="p-3 rounded-full glass border border-white/20 hover:bg-white/10 text-white pointer-events-auto transition-transform hover:scale-110 active:scale-95">
                   <ChevronRight size={24} />
                 </button>
               </div>
            </div>
            
            <div className="flex justify-center gap-2 mt-8 md:mt-12">
               {testimonials.map((_, idx) => (
                 <button 
                   key={idx} 
                   onClick={() => setTIdx(idx)}
                   className={`h-2 rounded-full transition-all duration-300 ${tIdx === idx ? 'w-8 bg-[#00D9FF] shadow-[0_0_10px_rgba(0,217,255,0.8)]' : 'w-2 bg-white/20 hover:bg-white/40'}`} 
                 />
               ))}
            </div>
          </div>
       </section>

       {/* Insights (Blog) */}
       <section id="blog" className="py-24 border-y border-white/5 bg-[#030610]/50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
             <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-16">
              <h2 className="display-font text-3xl md:text-5xl font-bold uppercase tracking-wide">
                {t('insights.title') || "INSIGHTS & INNOVATIONS"}
              </h2>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: 96 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="h-1 bg-gradient-to-r from-[#00D9FF] to-[#EC4899] mt-6 rounded-full" 
              />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {articles.map((article, idx) => (
                  <motion.div 
                     key={idx}
                     onClick={() => setSelectedArticle(article)}
                     initial={{ opacity: 0, y: 40, scale: 0.95 }}
                     whileInView={{ opacity: 1, y: 0, scale: 1 }}
                     viewport={{ once: true, margin: "-50px" }}
                     transition={{ delay: idx * 0.15, duration: 0.7, type: "spring", bounce: 0.3 }}
                     className="glass-card rounded-3xl overflow-hidden group cursor-pointer flex flex-col border border-white/5 hover:border-[#8B5CF6]/30 transition-colors"
                  >
                     <div className="h-56 bg-gray-800 relative overflow-hidden">
                       <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent z-10" />
                       <img 
                         src={article.image} 
                         className="w-full h-full object-cover transform motion-safe:transition-transform motion-safe:duration-1000 group-hover:scale-110 blur-0 group-hover:blur-sm"
                         alt={article.title}
                       />
                       <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                          <span className="px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-white font-bold tracking-widest text-xs uppercase border border-white/20">{article.category}</span>
                       </div>
                     </div>
                     <div className="p-8 flex-1 flex flex-col relative bg-[#13192B]/40">
                       <h3 className="text-xl font-bold mb-3 display-font text-white group-hover:text-[#00D9FF] transition-colors duration-300">{article.title}</h3>
                       <p className="text-gray-400 text-sm font-light mb-6 flex-1">{article.desc}</p>
                       <span className="text-sm font-bold text-[#8B5CF6] uppercase tracking-widest mt-auto group-hover:translate-x-2 transition-transform duration-300 inline-block w-max">Read More →</span>
                     </div>
                  </motion.div>
               ))}
            </div>
          </div>

          {/* Modal de Lecture Animé */}
          <AnimatePresence>
            {selectedArticle && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }} 
                  onClick={() => setSelectedArticle(null)} 
                  className="absolute inset-0 bg-black/70 backdrop-blur-md" 
                />
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.93, y: 20 }} 
                  animate={{ opacity: 1, scale: 1, y: 0 }} 
                  exit={{ opacity: 0, scale: 0.95, y: 15 }} 
                  transition={{ type: "spring", stiffness: 100, damping: 15 }} 
                  className="relative bg-[#050B18]/95 border border-white/10 w-full max-w-3xl h-[85vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col z-10 backdrop-blur-xl"
                >
                  <button 
                    onClick={() => setSelectedArticle(null)} 
                    className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/60 border border-white/10 text-white hover:text-[#EC4899] hover:border-[#EC4899]/40 transition-all cursor-pointer"
                  >
                    <X size={20} />
                  </button>
                  
                  <div className="overflow-y-auto h-full p-6 md:p-8 scrollbar-thin scrollbar-thumb-white/10">
                    <div className="relative h-64 md:h-80 w-full mb-8">
                       <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover rounded-2xl"/>
                       <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent rounded-2xl" />
                       <div className="absolute bottom-4 left-4">
                          <span className="text-xs text-[#00D9FF] font-bold uppercase tracking-widest border border-[#00D9FF]/30 bg-[#00D9FF]/10 backdrop-blur-md px-3 py-1 rounded-full">{selectedArticle.category}</span>
                       </div>
                    </div>
                    
                    <h2 className="text-2xl md:text-3xl font-bold text-white my-4 leading-tight drop-shadow-md">{selectedArticle.title}</h2>
                    
                    <div className="flex flex-col gap-6 text-gray-300 font-light mt-8 leading-relaxed text-base md:text-lg">
                      {selectedArticle.content.map((p: string, i: number) => {
                         const isStep = /^\d\./.test(p);
                         return (
                           <p key={i} className={isStep ? "text-white font-semibold border-l-2 border-[#8B5CF6] pl-4 py-1 bg-white/5 rounded-r-xl pr-3" : ""}>
                             {p}
                           </p>
                         );
                      })}
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
       </section>

       {/* Contact & About */}
       <section id="contact" className="py-32 relative text-left">
          <div className="absolute right-0 bottom-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#EC4899]/20 to-[#8B5CF6]/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />
          
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16">
             <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex flex-col justify-center">
                <h2 className="display-font text-4xl md:text-5xl font-bold uppercase tracking-wide mb-8">
                  {t('contact.infoTitle')}
                </h2>
                <p className="text-xl text-gray-300 font-light leading-relaxed mb-12">
                  {t('about.desc')}
                </p>
                
                <div className="flex flex-col gap-6">
                   <a href="mailto:degitalina@gmail.com" className="flex items-center gap-4 glass p-4 rounded-xl max-w-sm group hover:bg-white/10 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-[#00D9FF]/10 flex items-center justify-center text-[#00D9FF] group-hover:scale-110 transition-transform">
                        <Mail />
                      </div>
                      <div className="font-medium text-lg text-gray-200 group-hover:text-white transition-colors">degitalina@gmail.com</div>
                   </a>
                   <a href="https://www.instagram.com/_degitalina_/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 glass p-4 rounded-xl max-w-sm group hover:bg-white/10 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-[#C13584]/10 flex items-center justify-center text-[#C13584] group-hover:scale-110 transition-transform">
                        <Instagram />
                      </div>
                      <div className="font-medium text-lg text-gray-200 group-hover:text-white transition-colors">@_degitalina_</div>
                   </a>
                   <a href="https://www.facebook.com/people/Digita-lina/61557602471545/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 glass p-4 rounded-xl max-w-sm group hover:bg-white/10 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-[#1877F2]/10 flex items-center justify-center text-[#1877F2] group-hover:scale-110 transition-transform">
                        <Facebook />
                      </div>
                      <div className="font-medium text-lg text-gray-200 group-hover:text-white transition-colors">Digita-lina</div>
                   </a>
                </div>
             </motion.div>

             <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <TiltCard className="">
                  <div className="glass-card p-10 rounded-3xl relative overflow-hidden shadow-2xl border border-white/10">
                     <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                     <form className="flex flex-col gap-6 relative z-10" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="flex flex-col gap-2 relative group">
                             <label className="text-sm text-gray-400 font-medium px-1 group-focus-within:text-[#00D9FF] transition-colors">{t('contact.name')}</label>
                             <input type="text" name="name" required value={formData.name} onChange={handleChange} className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00D9FF] focus:bg-white/5 transition-all shadow-inner" placeholder="John Doe" />
                          </div>
                          <div className="flex flex-col gap-2 relative group">
                             <label className="text-sm text-gray-400 font-medium px-1 group-focus-within:text-[#00D9FF] transition-colors">{t('contact.email')}</label>
                             <input type="email" name="email" required value={formData.email} onChange={handleChange} className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00D9FF] focus:bg-white/5 transition-all shadow-inner" placeholder="john@example.com" />
                          </div>
                        </div>
                        
                        <div className="flex flex-col gap-2 relative group">
                           <label className="text-sm text-gray-400 font-medium px-1 group-focus-within:text-[#00D9FF] transition-colors">{t('contact.company')}</label>
                           <input type="text" name="company" value={formData.company} onChange={handleChange} className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00D9FF] focus:bg-white/5 transition-all shadow-inner" placeholder="Acme Inc." />
                        </div>

                        <div className="flex flex-col gap-2 relative group">
                           <label className="text-sm text-gray-400 font-medium px-1 group-focus-within:text-[#00D9FF] transition-colors">{t('contact.service')}</label>
                           <div className="relative">
                             <select name="service" value={formData.service} onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00D9FF] focus:bg-white/5 transition-all shadow-inner appearance-none cursor-pointer">
                                <option value="" className="bg-black">{t('contact.select')}</option>
                                <option value="web" className="bg-black">{t('contact.optionWeb')}</option>
                                <option value="seo" className="bg-black">{t('contact.optionSocial')}</option>
                                <option value="marketing" className="bg-black">{t('contact.optionMarketing')}</option>
                             </select>
                             <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-focus-within:text-[#00D9FF] transition-colors">
                               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                             </div>
                           </div>
                        </div>

                        <div className="flex flex-col gap-2 relative group">
                           <label className="text-sm text-gray-400 font-medium px-1 group-focus-within:text-[#00D9FF] transition-colors">{t('contact.message')}</label>
                           <textarea name="message" required rows={4} value={formData.message} onChange={handleChange} className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00D9FF] focus:bg-white/5 transition-all resize-none shadow-inner" placeholder={t('contact.messagePlaceholder')}></textarea>
                        </div>

                        {/* 👈 DÉBUT DE LA RÉPARATION DE LA PARTIE COUPÉE */}
                        {formStatus === 'success' && (
                          <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 text-sm text-center">
                            {t('contact.success')}
                          </div>
                        )}

                        {formStatus === 'error' && (
                          <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">
                            {lang === 'fr' ? "Une erreur est survenue." : "An error occurred."}
                          </div>
                        )}

                        <button 
                          type="submit" 
                          disabled={formStatus === 'loading'}
                          className="mt-4 w-full py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] text-white font-bold text-lg uppercase tracking-wide hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                          {formStatus === 'loading' ? (
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                          ) : (
                            lang === 'fr' ? 'Envoyer' : 'Send'
                          )}
                        </button>
                        {/* 👈 FIN DE LA RÉPARATION */}

                     </form>
                  </div>
                </TiltCard>
             </motion.div>
          </div>
       </section>
    </div>
  );
}