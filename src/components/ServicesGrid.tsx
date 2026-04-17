"use client"
import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Activity, 
  ScanSearch, 
  Siren, 
  FlaskConical, 
  Syringe 
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  "internal-medicine": Stethoscope,
  "surgery": Activity,
  "diagnostic-imaging": ScanSearch,
  "emergency": Siren,
  "laboratory": FlaskConical,
  "vaccinations": Syringe,
};

export default function ServicesGrid({ dictionary }: { dictionary: any }) {
  const services = dictionary.Services.List;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.2
      } 
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as any } 
    }
  };

  return (
    <section id="services" className="py-24 bg-medical-white">
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="h-px w-8 bg-green-sage" />
            <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-green-sage">
              {dictionary.Services.Subtitle}
            </span>
            <div className="h-px w-8 bg-green-sage" />
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-charcoal">
            {dictionary.Services.Title}
          </h2>
        </div>

        {/* Grid Section */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service: any) => {
            const IconComponent = iconMap[service.id] || Stethoscope;
            
            return (
              <motion.div 
                key={service.id}
                variants={cardVariants}
                className="group relative bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-charcoal/5"
              >
                {/* Decorative Hover Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-sage/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                {/* Accent Line on hover */}
                <div className="absolute top-0 left-0 w-full h-1 bg-green-sage transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
                
                {/* Icon */}
                <div className="w-14 h-14 bg-medical-white rounded-xl flex items-center justify-center mb-6 text-green-sage group-hover:scale-110 transition-transform duration-500 border border-green-sage/10">
                  <IconComponent strokeWidth={1.5} size={28} />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold font-sans text-charcoal mb-4 group-hover:text-green-sage transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-charcoal-light font-light leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
        
      </div>
    </section>
  );
}
