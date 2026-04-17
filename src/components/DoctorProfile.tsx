"use client"
import { motion } from 'framer-motion';
import { GraduationCap, HeartHandshake } from 'lucide-react';
import Image from 'next/image';

export default function DoctorProfile({ dictionary }: { dictionary: any }) {
  const doc = dictionary.Doctor;

  return (
    <section id="team" className="py-24 bg-white overflow-hidden relative">
      {/* Subtle Geometric Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2h2v4h20v2H22v2.5h18v2H22v4h-2v-4H0v-2h20zM0 0h40v2H0V0zm0 38h40v2H0v-2z' fill='%236B8E7B' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-medical-white shadow-xl border border-gray-100">
              <Image 
                src="/images/babas.png" 
                alt={doc.Name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-[center_top]"
              />
              <div className="absolute inset-0 border border-black/5 rounded-2xl pointer-events-none" />
              <div className="absolute inset-0 bg-green-sage/10 mix-blend-multiply pointer-events-none" />
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-medical-white rounded-full -z-10 border border-green-sage/20" />
            <div className="absolute top-12 -left-6 w-16 h-16 bg-green-sage/20 rounded-full -z-10" />
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="h-px w-6 bg-green-sage" />
              <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-green-sage">
                {doc.Subtitle}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-sans font-bold text-charcoal mb-6">
              {doc.Title}
            </h2>
            
            <h3 className="text-2xl font-serif text-green-sage mb-6 italic">
              {doc.Name}
            </h3>
            
            <p className="text-charcoal-light font-light leading-relaxed mb-10 text-lg">
              {doc.Bio}
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start space-x-4">
                <div className="bg-medical-white p-3 rounded-full text-green-sage mt-1">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal text-sm uppercase tracking-wider mb-2">{doc.Labels.Education}</h4>
                  <p className="text-charcoal-light font-light">{doc.EducationText}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-medical-white p-3 rounded-full text-green-sage mt-1">
                  <HeartHandshake size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-charcoal text-sm uppercase tracking-wider mb-2">{doc.Labels.Philosophy}</h4>
                  <p className="text-charcoal-light font-light">{doc.PhilosophyText}</p>
                </div>
              </div>
            </div>


          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
