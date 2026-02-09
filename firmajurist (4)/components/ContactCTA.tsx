import React from 'react';
import { Phone } from 'lucide-react';

const ContactCTA: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="relative rounded-[2.5rem] bg-slate-900 overflow-hidden px-8 py-16 lg:py-24 text-center shadow-2xl">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#1152d4,transparent_50%)]"></div>
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-black text-white mb-6 tracking-tight">Vajad juriidilist nõu?</h2>
            <p className="text-lg lg:text-xl text-slate-300 mb-10 leading-relaxed">
              Esimene konsultatsioon aitab selgitada edasised sammud ja anda esmase hinnangu teie olukorrale. Võtke meiega ühendust juba täna.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto flex items-center justify-center rounded-xl h-14 px-10 bg-primary text-white text-lg font-bold transition-all hover:scale-[1.05] hover:bg-primary-dark shadow-xl shadow-primary/40 active:scale-95">
                Võta meiega ühendust
              </button>
              <a 
                href="tel:+37253489077" 
                className="flex items-center gap-3 text-white font-semibold text-lg hover:text-primary transition-colors border border-white/20 px-6 py-3 rounded-xl hover:bg-white/5"
              >
                <Phone size={20} />
                +372 5348 9077
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;