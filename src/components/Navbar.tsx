"use client"
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar({ lang, navItems }: { lang: 'en' | 'el', navItems: any }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = lang === 'en' ? 'el' : 'en';
  const newPath = pathname ? pathname.replace(`/${lang}`, `/${toggleLang}`) : `/${toggleLang}`;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
      className="fixed top-0 left-0 w-full z-50 transition-colors duration-500 bg-white/70 shadow-sm backdrop-blur-md border-b border-gray-200"
    >
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo Placeholder */}
          <Link href={`/${lang}`} className="flex items-center">
            <span className={`text-2xl font-serif font-bold tracking-tight ${isScrolled ? 'text-charcoal' : 'text-charcoal'}`}>
              Blueprint <span className="text-green-sage italic">Vet</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            <Link href={`/${lang}/`} className="text-sm tracking-wide font-medium transition-colors hover:text-green-sage text-charcoal">{navItems.Home}</Link>
            <Link href={`/${lang}/#services`} className="text-sm tracking-wide font-medium transition-colors hover:text-green-sage text-charcoal">{navItems.Services}</Link>
            <Link href={`/${lang}/library`} className="text-sm tracking-wide font-medium transition-colors hover:text-green-sage text-charcoal">{navItems.Library}</Link>
            <Link href={`/${lang}/#team`} className="text-sm tracking-wide font-medium transition-colors hover:text-green-sage text-charcoal">{navItems.Team}</Link>
            <Link href={`/${lang}/contact`} className="text-sm tracking-wide font-medium transition-colors hover:text-green-sage text-charcoal">{navItems.Contact}</Link>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              href={newPath}
              className={`text-xs font-bold tracking-[0.2em] transition-colors hover:text-green-sage text-charcoal`}
            >
              {lang === 'en' ? 'GR' : 'EN'}
            </Link>
            
            <Link 
              href={`/${lang}/contact`} 
              className="hidden sm:inline-flex items-center justify-center px-6 py-3 border border-green-sage text-green-sage hover:bg-green-sage hover:text-white transition-colors duration-300 text-xs tracking-widest uppercase font-bold"
            >
              {lang === 'en' ? 'Book Now' : 'Ραντεβου'}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 transition-colors text-charcoal"
            >
              <Menu size={28} />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Slide-Out */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-charcoal/20 backdrop-blur-sm z-[60]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="flex justify-end p-6 border-b border-gray-100">
                <button onClick={() => setMobileMenuOpen(false)} className="text-charcoal p-2 hover:bg-medical-white rounded-full transition-colors">
                  <X size={28} />
                </button>
              </div>
              
              <div className="flex flex-col p-8 space-y-8">
                <Link onClick={() => setMobileMenuOpen(false)} href={`/${lang}/`} className="text-2xl font-sans font-bold text-charcoal hover:text-green-sage transition-colors">{navItems.Home}</Link>
                <Link onClick={() => setMobileMenuOpen(false)} href={`/${lang}/#services`} className="text-2xl font-sans font-bold text-charcoal hover:text-green-sage transition-colors">{navItems.Services}</Link>
                <Link onClick={() => setMobileMenuOpen(false)} href={`/${lang}/library`} className="text-2xl font-sans font-bold text-charcoal hover:text-green-sage transition-colors">{navItems.Library}</Link>
                <Link onClick={() => setMobileMenuOpen(false)} href={`/${lang}/#team`} className="text-2xl font-sans font-bold text-charcoal hover:text-green-sage transition-colors">{navItems.Team}</Link>
                <Link onClick={() => setMobileMenuOpen(false)} href={`/${lang}/contact`} className="text-2xl font-sans font-bold text-charcoal hover:text-green-sage transition-colors">{navItems.Contact}</Link>
              </div>

              <div className="mt-auto p-8 border-t border-gray-100 flex flex-col space-y-6">
                <Link 
                  href={newPath}
                  className="text-sm font-bold tracking-[0.2em] text-charcoal flex items-center space-x-2"
                >
                  <span>{lang === 'en' ? 'Ελληνικά (GR)' : 'English (EN)'}</span>
                </Link>
                
                <Link 
                  href={`/${lang}/contact`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center p-5 bg-green-sage text-white transition-colors duration-300 text-sm tracking-widest uppercase font-bold"
                >
                  {lang === 'en' ? 'Book Now' : 'Ραντεβου'}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
