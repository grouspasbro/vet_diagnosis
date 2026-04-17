import { getDictionary } from "@/lib/dictionaries";
import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default async function ContactPage(props: { params: Promise<{ lang: 'en' | 'el' }> }) {
  const params = await props.params;
  const dict = await getDictionary(params.lang);
  const cp = dict.ContactPage;

  return (
    <main className="flex flex-col bg-medical-white pt-32 pb-24 min-h-screen">
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-px w-8 bg-green-sage" />
            <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-green-sage">
              {cp.Subtitle}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-sans font-bold text-charcoal">
            {cp.Title}
          </h1>
        </div>

        {/* Content Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Form */}
          <div>
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
              <ContactForm dictionary={dict} />
            </div>
          </div>

          {/* Right Info */}
          <div className="space-y-10 flex flex-col h-full">
            {/* Quick Cards */}
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center w-full">
              <Clock className="text-green-sage mb-6" size={32} />
              <h3 className="text-xl font-bold text-charcoal mb-4">{cp.HoursTitle}</h3>
              <p className="text-charcoal-light font-light text-lg">{cp.Hours}</p>
            </div>

            {/* Google Maps Embed */}
            <div className="w-full h-96 flex-grow bg-slate-200 rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative grayscale contrast-125">
               {/* Fixed point: Belogianni 114g, Nikaia */}
               <iframe 
                src="https://maps.google.com/maps?q=Belogianni+114g,+Nikaia&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
               />
               <div className="absolute inset-0 bg-green-sage/10 mix-blend-color pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
