import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <div className="flex flex-col gap-8 order-2 lg:order-1">
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Professionaalne õigusabi sinu ettevõttele
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 leading-relaxed max-w-xl">
              Pakume usaldusväärset ja asjatundlikku juriidilist tuge, et saaksid keskenduda oma äri kasvatamisele. Meie meeskond on pühendunud teie edule.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <button className="flex items-center justify-center rounded-xl h-14 px-8 bg-primary text-white text-lg font-bold transition-all hover:scale-[1.02] hover:bg-primary-dark shadow-xl shadow-primary/25 active:scale-95">
                Broneeri konsultatsioon
              </button>
              <button className="flex items-center justify-center rounded-xl h-14 px-8 bg-slate-100 text-slate-900 text-lg font-bold transition-all hover:bg-slate-200 active:scale-95">
                Vaata teenuseid
              </button>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative order-1 lg:order-2">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square group">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBekWIQ9EgoOqZO_VB--xqZ06j83GuX0lqEiOhcANp_fdx974ZPtcpWWy4BKGVVdTRggjxG2DDSKCli59zBISEKQaEGePAhj3W2x8JtD65pafYq_RG8zLPpffJUklv3NHXvyq5uNqCg-V7LnA0KuwEOYquWP25ZzTuD1OYLCp8AFhlLOczpIo3eHZ2ICIw6qXI6W7AHwHeaNwBfAu6wkjYi-ff7swkAyYZtmdP0rTwJDn1K3ULwL0vgrOpnBYeMGYVSQ-mNq0Mk95A" 
                alt="Modern legal office with books and gavel" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;