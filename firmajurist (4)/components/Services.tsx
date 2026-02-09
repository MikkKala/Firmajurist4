import React from 'react';
import { Building2, FileText, Gavel, CheckCircle, ArrowRight } from 'lucide-react';

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const servicesData: ServiceItem[] = [
  {
    icon: <Building2 size={32} />,
    title: "Äriõigus",
    description: "Nõustamine ettevõtte asutamisest kuni juhtimisstruktuuride loomiseni ja rahvusvaheliste tehingute toetamiseni.",
    features: ["Ettevõtete asutamine", "Ühinemised ja omandamised", "Juhtorganite vastutus"]
  },
  {
    icon: <FileText size={32} />,
    title: "Lepinguõigus",
    description: "Täpne lepingute koostamine ja analüüs riskide maandamiseks ning teie huvide kaitseks igas lepingulises suhetes.",
    features: ["Töölepingud ja suhted", "Müügi- ja üürilepingud", "Lepingulised läbirääkimised"]
  },
  {
    icon: <Gavel size={32} />,
    title: "Kohtuvaidlus",
    description: "Professionaalne esindus tsiviil- ja halduskohtumenetlustes ning vaidluste kohtuväline lahendamine.",
    features: ["Tsiviilkohtumenetlus", "Halduskohtumenetlus", "Vahekohus ja arbitraaž"]
  }
];

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Meie Valdkonnad</h2>
            <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">Ekspertiis valdkondades</h3>
            <p className="text-lg text-slate-600 mt-6 leading-relaxed">
              Oleme spetsialiseerunud keeruliste õigusküsimuste lahendamisele, pakkudes selgust ja kindlustunnet igas olukorras.
            </p>
          </div>
          <a href="#" className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all group text-lg">
            Kõik teenused <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-2xl bg-white border border-slate-200 hover:border-primary/50 transition-all hover:-translate-y-2 shadow-sm hover:shadow-xl duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <ul className="space-y-3 mb-8 text-sm text-slate-500">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle className="text-primary flex-shrink-0" size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;