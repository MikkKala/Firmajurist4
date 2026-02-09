import React from 'react';
import { Scale, MapPin, Mail, Phone, Linkedin, Facebook, User } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background-light pt-20 pb-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20 items-start">
          {/* Brand & Description */}
          <div className="flex flex-col gap-6 max-w-md">
            <div className="flex items-center gap-3">
              <div className="bg-primary text-white p-2 rounded-lg">
                <Scale size={24} />
              </div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 uppercase">Firmajurist</h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg">
              Meie eesmärk on pakkuda selget ja efektiivset õigusabi, mis toetab teie äritegevust pikas perspektiivis. Oleme teie usaldusväärne partner kõigis juriidilistes küsimustes.
            </p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col lg:items-end">
            <div className="lg:w-full lg:max-w-xs">
              <h5 className="text-slate-900 font-bold mb-8 text-lg">Kontaktandmed</h5>
              <ul className="flex flex-col gap-5 text-slate-600">
                <li className="flex items-start gap-4">
                  <MapPin className="text-primary flex-shrink-0" size={24} />
                  <span className="text-base">Tallinn, Eesti,<br />Vabaduse pst 153</span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail className="text-primary flex-shrink-0" size={24} />
                  <a href="mailto:info@firmajurist.ee" className="hover:text-primary transition-colors text-base">
                    info@firmajurist.ee
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="text-primary flex-shrink-0" size={24} />
                  <a href="tel:+37253489077" className="hover:text-primary transition-colors text-base font-semibold">
                    +372 5348 9077
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-sm">© 2024 Firmajurist OÜ. Kõik õigused kaitstud.</p>
          <div className="flex items-center gap-8">
            <a href="#" aria-label="LinkedIn" className="text-slate-400 hover:text-primary transition-all hover:scale-110 transform">
              <Linkedin size={24} />
            </a>
            <a href="#" aria-label="Facebook" className="text-slate-400 hover:text-primary transition-all hover:scale-110 transform">
              <Facebook size={24} />
            </a>
            <a href="#" aria-label="Kontakt" className="text-slate-400 hover:text-primary transition-all hover:scale-110 transform">
              <User size={24} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;