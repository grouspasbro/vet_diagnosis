"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle } from 'lucide-react';

export default function ContactForm({ dictionary }: { dictionary: any }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const f = dictionary.ContactPage.Form;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Simulate sending email to vet.diagnosis@gmail.com
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  }

  return (
    <div className="relative w-full overflow-hidden min-h-[500px]">
      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as any }}
            className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-gray-100 shadow-sm h-full absolute inset-0"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
            >
              <div className="w-20 h-20 bg-green-sage/10 rounded-full flex items-center justify-center mb-6">
                 <CheckCircle className="w-10 h-10 text-green-sage" />
              </div>
            </motion.div>
            <h3 className="font-sans text-2xl text-charcoal font-bold mb-4 text-center">{f.Success}</h3>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal mb-3">{f.Name}</label>
                <input required type="text" name="name" className="w-full bg-medical-white border border-gray-300 outline-none focus:border-green-sage focus:ring-1 focus:ring-green-sage focus:bg-white p-4 transition-all font-sans text-sm text-charcoal rounded-md shadow-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal mb-3">{f.Email}</label>
                <input required type="email" name="email" className="w-full bg-medical-white border border-gray-300 outline-none focus:border-green-sage focus:ring-1 focus:ring-green-sage focus:bg-white p-4 transition-all font-sans text-sm text-charcoal rounded-md shadow-sm" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal mb-3">{f.Phone}</label>
                <input required type="tel" name="phone" className="w-full bg-medical-white border border-gray-300 outline-none focus:border-green-sage focus:ring-1 focus:ring-green-sage focus:bg-white p-4 transition-all font-sans text-sm text-charcoal rounded-md shadow-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal mb-3">{f.PetType}</label>
                <input required type="text" name="petType" className="w-full bg-medical-white border border-gray-300 outline-none focus:border-green-sage focus:ring-1 focus:ring-green-sage focus:bg-white p-4 transition-all font-sans text-sm text-charcoal rounded-md shadow-sm" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal mb-3">{f.Message}</label>
              <textarea required name="message" rows={5} className="w-full bg-medical-white border border-gray-300 outline-none focus:border-green-sage focus:ring-1 focus:ring-green-sage focus:bg-white p-4 transition-all font-sans text-sm resize-none text-charcoal rounded-md shadow-sm" />
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full sm:w-auto px-10 py-5 bg-charcoal text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-green-sage transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer rounded-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-3 animate-spin text-white" />
                  {f.Sending}
                </>
              ) : f.Send}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
