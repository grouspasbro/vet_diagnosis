import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer({ lang, dictionary, navItems }: { lang: string, dictionary: any, navItems: any }) {
  const f = dictionary.Footer;
  const phone = dictionary.Emergency?.Phone || "+1 (555) 123-4567";

  return (
    <footer id="contact" className="bg-charcoal text-white/80 py-16 relative overflow-hidden">
      {/* Subtle Geometric Pattern Overlay Dark Mode */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2h2v4h20v2H22v2.5h18v2H22v4h-2v-4H0v-2h20zM0 0h40v2H0V0zm0 38h40v2H0v-2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
          
          {/* Brand & Mission */}
          <div className="space-y-6">
            <Link href={`/${lang}`} className="inline-block flex items-center">
              <span className={`text-2xl font-serif font-bold tracking-tight text-white`}>
                Blueprint <span className="text-green-sage italic">Vet</span>
              </span>
            </Link>
            <p className="font-light leading-relaxed max-w-sm">
              {f.Mission}
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-green-sage hover:border-green-sage transition-colors duration-300">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-[18px] h-[18px]"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-green-sage hover:border-green-sage transition-colors duration-300">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-[18px] h-[18px]"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold tracking-widest uppercase text-sm mb-8">{f.QuickLinks}</h3>
            <ul className="space-y-4 font-sans font-medium text-[13px]">
              <li><Link href={`/${lang}/`} className="hover:text-green-sage transition-colors">{navItems.Home}</Link></li>
              <li><Link href={`/${lang}/#services`} className="hover:text-green-sage transition-colors">{navItems.Services}</Link></li>
              <li><Link href={`/${lang}/library`} className="hover:text-green-sage transition-colors">{navItems.Library}</Link></li>
              <li><Link href={`/${lang}/#team`} className="hover:text-green-sage transition-colors">{navItems.Team}</Link></li>
              <li><Link href={`/${lang}/contact`} className="hover:text-green-sage transition-colors">{navItems.Contact}</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-bold tracking-widest uppercase text-sm mb-8">{f.ContactDetails}</h3>
            <ul className="space-y-6 font-sans font-medium text-[13px]">
              <li className="flex items-start space-x-4">
                <MapPin className="text-green-sage mt-1 flex-shrink-0" size={20} />
                <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">{f.Address}</a>
              </li>
              <li className="flex items-center space-x-4">
                <Phone className="text-green-sage flex-shrink-0" size={20} />
                <a href="tel:6949533833" className="hover:text-white transition-colors">{phone}</a>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="text-green-sage flex-shrink-0" size={20} />
                <a href="mailto:vet.diagnosis@gmail.com" className="hover:text-white transition-colors">vet.diagnosis@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs font-light tracking-wide opacity-50">
          <p>© {new Date().getFullYear()} Blueprint Vet. {f.Rights}</p>
        </div>
      </div>
    </footer>
  );
}
