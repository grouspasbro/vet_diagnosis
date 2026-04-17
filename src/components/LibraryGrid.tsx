"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { libraryData, LIBRARY_CATEGORIES, Category } from '@/lib/data/library';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function LibraryGrid({ lang, dictionary }: { lang: 'en' | 'el', dictionary: any }) {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  const filteredArticles = activeCategory === 'All' 
    ? libraryData 
    : libraryData.filter(d => d.category === activeCategory);

  const l = dictionary.Library;

  const tabs = ['All', ...LIBRARY_CATEGORIES] as const;

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
      
      {/* Scope Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16"
      >
        <div className="flex items-center justify-center space-x-4 mb-4">
          <div className="h-px w-8 bg-green-sage" />
          <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-green-sage">
            {l.Subtitle}
          </span>
          <div className="h-px w-8 bg-green-sage" />
        </div>
        <h1 className="text-4xl md:text-5xl font-sans font-bold text-charcoal">
          {l.Title}
        </h1>
      </motion.div>

      {/* Filter Bar */}
      <div className="relative mb-16 -mx-4 md:mx-0 px-4 md:px-0">
        <div className="flex space-x-6 md:space-x-10 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] md:justify-center border-b border-gray-100">
          {tabs.map(tab => {
            const label = tab === 'All' ? l.All : l.Categories[tab];
            const isActive = activeCategory === tab;

            return (
              <button
                key={tab}
                onClick={() => setActiveCategory(tab as Category | 'All')}
                className={`relative py-4 text-[12px] font-bold tracking-[0.1em] uppercase transition-colors whitespace-nowrap shrink-0 group ${
                  isActive ? 'text-charcoal' : 'text-charcoal-light hover:text-green-sage'
                }`}
              >
                {label}
                {isActive && (
                  <motion.div
                    layoutId="libraryFilter"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-green-sage"
                    initial={false}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                {!isActive && (
                   <div className="absolute left-0 right-0 bottom-0 h-[2px] bg-slate-200 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Masonry-style Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-20">
        <AnimatePresence mode="popLayout">
          {filteredArticles.map((article) => (
            <motion.div
              layout
              key={article.id}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as any }}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full overflow-hidden cursor-pointer"
            > 
              <Link href={`/${lang}/library/${article.id}`} className="flex flex-col flex-grow w-full h-full">
                {/* Image Header */}
                <div className="w-full h-56 overflow-hidden relative">
                  <Image 
                    src={article.image} 
                    alt={article.title[lang]}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-green-sage/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                {/* Card Body */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="mb-4 flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-green-sage bg-medical-white px-3 py-1.5 rounded-full">
                      {l.Categories[article.category]}
                    </span>
                    <span className="text-xs text-charcoal-light font-mono tracking-widest">{article.date}</span>
                  </div>
                  
                  <h3 className="font-sans text-xl md:text-2xl font-bold text-charcoal mb-4 leading-snug group-hover:text-green-sage transition-colors duration-300">
                    {article.title[lang]}
                  </h3>
                  
                  <p className="text-charcoal-light text-[15px] leading-relaxed flex-grow">
                    {article.summary[lang]}
                  </p>
                  
                  <div className="mt-8 pt-6 border-t border-gray-50 flex justify-start items-center opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-green-sage flex items-center group-hover:text-charcoal transition-colors">
                      {l.ReadMore}
                      <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
