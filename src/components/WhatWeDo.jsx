import Plasma from './Plasma';
import Magnetic from './Magnetic';

const WhatWeDo = () => {
  const capabilities = [
    {
      title: "Autonomous Systems",
      desc: "Engineering self-governing intelligence for next-gen robotics."
    },
    {
      title: "Intelligent Software",
      desc: "Custom AI solutions designed for precision and scalability."
    },
    {
      title: "Real-world Logic",
      desc: "Bridging the gap between digital code and physical execution."
    }
  ];

  return (
    <section id="work" className="relative min-h-screen w-full py-32 bg-[#B1B4BF] overflow-hidden">
      
      {/* Background Plasma Layer */}
      <div className="absolute inset-0 z-0 opacity-30">
        <Plasma 
          color="#EC1963" // Use pink for contrast, or #FFFFFF for subtle
          speed={0.3}
          scale={2.0}
          opacity={0.6}
        />
      </div>

      {/* Content Layer */}
      <div className="container relative z-10 mx-auto px-6">
        <div className="max-w-4xl mb-20">
            <h2 className="text-6xl md:text-8xl font-modern-negra text-charcoal leading-none">
              Core <br/> Capabilities
            </h2>
            <p className="mt-6 text-charcoal/60 font-poppins max-w-md">
              High-fidelity engineering for complex problems.
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => (
            <Magnetic key={i}>
              <div className="glass-tile group p-10 rounded-[2rem] border border-white/20 bg-white/5 backdrop-blur-2xl shadow-2xl transition-all duration-500 hover:bg-white/10">
                <div className="w-12 h-12 mb-8 rounded-full border border-charcoal/10 flex items-center justify-center text-xs font-mono">
                  0{i + 1}
                </div>
                <h3 className="text-2xl font-modern-negra mb-4 text-charcoal">
                  {cap.title}
                </h3>
                <p className="text-charcoal/70 text-sm leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            </Magnetic>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;