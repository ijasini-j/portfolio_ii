const Mission = () => {
    return (
      <section className="relative min-h-screen w-full bg-[#B1B4BF] py-32 px-6 border-t border-charcoal/5">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Mission & Vision */}
          <div className="lg:col-span-5 space-y-20">
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-charcoal/50 mb-6">01. Mission</h3>
              <p className="text-3xl md:text-4xl font-modern-negra text-charcoal leading-tight">
                To design and build intelligent systems that combine engineering, software, and design into practical solutions.
              </p>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-charcoal/50 mb-6">02. Vision</h3>
              <p className="text-3xl md:text-4xl font-modern-negra text-charcoal leading-tight">
                A future where technology feels intuitive, reliable, and seamlessly integrated into life.
              </p>
            </div>
          </div>
  
          {/* Right Column: Problem & Philosophy */}
          <div className="lg:col-span-6 lg:col-start-8 space-y-16 bg-white/20 p-8 md:p-12 rounded-[2rem] backdrop-blur-sm">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-charcoal mb-4">The Problem</h4>
              <p className="text-charcoal/80 font-poppins leading-relaxed">
                Modern technology is often fragmented and disconnected from real user needs. Many systems focus on features rather than functionality, resulting in products that are difficult to scale. Shimomaru exists to bridge the gap between complexity and clarity.
              </p>
            </div>
            <hr className="border-charcoal/10" />
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-charcoal mb-4">Our Philosophy</h4>
              <p className="text-charcoal/80 font-poppins leading-relaxed">
                We prioritize **clarity over excess**, reliability over shortcuts, and long-term impact over quick wins. By blending technical depth with intentional design, we create systems that are both powerful and intuitive.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  };

  export default Mission;