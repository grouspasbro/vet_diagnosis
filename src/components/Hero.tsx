"use client"
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero({ lang, dictionary }: { lang: 'en' | 'el', dictionary: any }) {
  const { scrollY } = useScroll();
  
  // Parallax the image slightly downwards as the user scrolls, while fading slightly
  const yImage = useTransform(scrollY, [0, 800], [0, 120]);
  const opacityImage = useTransform(scrollY, [0, 600], [1, 0.6]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as any } }
  };

  return (
    <section className="relative min-h-[95vh] w-full flex items-center justify-center overflow-hidden pt-32 pb-20 lg:pt-0 lg:pb-0">
      
      <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-2 lg:h-[95vh] relative z-10 px-4 sm:px-6 lg:px-8">
        
        {/* Left Side: Text Content */}
        <div className="flex flex-col justify-center h-full pr-0 lg:pr-16 order-2 lg:order-1 mt-16 lg:mt-0 z-20">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full"
          >
            <motion.div variants={itemVariants} className="flex items-center space-x-4 mb-8">
              <div className="h-px w-12 bg-green-sage" />
              <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-green-sage">
                {dictionary.Hero.Subtitle}
              </span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl xl:text-[80px] text-charcoal leading-[1.05] mb-8 font-sans">
              <span className="font-bold tracking-tight block mb-2">{dictionary.Hero.Title1}</span>
              <span className="font-serif italic font-medium text-green-sage block">{dictionary.Hero.Title2}</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-base md:text-lg text-charcoal-light max-w-lg mb-12 leading-relaxed font-light">
              {dictionary.Hero.Description}
            </motion.p>

            <motion.div variants={itemVariants}>
              <Link 
                href={`/${lang}/contact`}
                className="group relative inline-flex items-center justify-center px-10 py-5 bg-charcoal text-white text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 overflow-hidden rounded-sm"
              >
                <div className="absolute inset-0 w-full h-full bg-green-sage -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[0.19,1,0.22,1]" />
                <span className="relative z-10 group-hover:text-white transition-colors duration-500 flex items-center">
                   {dictionary.Hero.CTA}
                   <svg className="w-3 h-3 ml-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Side: Professional Imagery */}
        <div className="relative h-[50vh] lg:h-full w-full order-1 lg:order-2 flex items-center justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as any, delay: 0.1 }}
            className="w-full h-full max-h-[85vh] lg:pl-10 relative"
          >
             {/* Main Image Mask wrapper */}
             <div className="w-full h-full overflow-hidden relative shadow-2xl bg-medical-white rounded-tl-[80px] rounded-br-[80px]">
                
                {/* Modern Veterinary Clinic / Premium Image */}
                <motion.div 
                  style={{ y: yImage, opacity: opacityImage }}
                  className="w-full h-[130%] -top-[15%] absolute"
                >
                  <Image 
                    src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=2000" 
                    alt="Premium Veterinary Care"
                    fill
                    priority
                    className="object-cover object-center"
                  />
                </motion.div>
                
                {/* Subtle Gradient Overlays to blend with the theme */}
                <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/10 to-transparent pointer-events-none mix-blend-multiply" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-charcoal/20 to-transparent pointer-events-none" />
                
                {/* Fine luxury border frame inside the image */}
                <div className="absolute inset-5 border border-white/30 pointer-events-none rounded-tl-[64px] rounded-br-[64px]" />
             </div>
             
             {/* Decorative soft tone block accent offset from the image */}
             <motion.div 
               initial={{ height: 0 }}
               animate={{ height: "140px" }}
               transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
               className="absolute -bottom-6 -left-6 w-12 bg-green-sage shadow-lg z-30 hidden lg:block rounded-b-xl" 
             />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
