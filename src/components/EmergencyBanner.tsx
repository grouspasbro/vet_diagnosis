"use client"
import { motion } from 'framer-motion';

export default function EmergencyBanner({ dictionary }: { dictionary: any }) {
  return (
    <section className="relative py-20 bg-charcoal overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-green-sage/10 -skew-x-12 transform origin-top-right pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-sage/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-10 md:mb-0 max-w-2xl text-center md:text-left"
          >
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
              <div className="h-px w-6 bg-green-sage" />
              <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-green-sage">
                {dictionary.Emergency.Subtitle}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-sans font-bold text-white mb-6">
              {dictionary.Emergency.Title}
            </h2>
            <p className="text-slate-300 font-light leading-relaxed">
              {dictionary.Emergency.Description}
            </p>
          </motion.div>
          
          {/* CTA & Phone */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col items-center md:items-end space-y-4"
          >
            <a 
              href="tel:6949533833" 
              className="group relative inline-flex items-center justify-center px-10 py-5 bg-green-sage text-white text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 overflow-hidden rounded-sm"
            >
              <div className="absolute inset-0 w-full h-full bg-white -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[0.19,1,0.22,1]" />
              <span className="relative z-10 group-hover:text-charcoal transition-colors duration-500 flex items-center">
                 {dictionary.Emergency.CallToAction}
              </span>
            </a>
            <span className="text-white font-serif italic text-2xl">
              {dictionary.Emergency.Phone}
            </span>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
