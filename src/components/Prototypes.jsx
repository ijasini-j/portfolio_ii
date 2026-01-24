const Prototypes = () => {
    const marks = ["Mark 1", "Mark 2", "Mark 3"];
  
    return (
      <section className="relative w-full py-32 bg-[#B1B4BF] overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-xs uppercase tracking-[0.6em] text-charcoal/40">Hardware Laboratory</h2>
            <div className="h-[1px] w-24 bg-charcoal/20 mt-4"></div>
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {marks.map((mark, i) => (
              <div key={i} className="aspect-square relative group">
                {/* The Glass Card */}
                <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl flex flex-col items-center justify-center p-8 transition-all duration-700 group-hover:bg-white/10 group-hover:border-white/40">
                  
                  {/* Tech Detail: Scanning Line */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.5)] animate-scan"></div>
  
                  <span className="text-4xl font-modern-negra text-charcoal mb-2">{mark}</span>
                  
                  <div className="flex items-center gap-2 mt-4">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/60 font-bold">
                      Under Development
                    </span>
                  </div>
  
                  {/* Corner Accents */}
                  <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-charcoal/20"></div>
                  <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-charcoal/20"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  export default Prototypes;