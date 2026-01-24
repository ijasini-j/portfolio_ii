import { useState } from "react";
import { supabase } from "../supabaseClient";
import Magnetic from "./Magnetic"; // Leveraging your magnetic component

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase
      .from("subscribers")
      .insert([{ name, email }]);

    if (error) {
      if (error.code === "23505") {
        setStatus("ACCESS_DENIED: EMAIL_ALREADY_EXISTS");
      } else {
        setStatus("SYSTEM_ERROR: RETRY_LATER");
      }
    } else {
      setStatus("ACCESS_GRANTED: SUBSCRIPTION_COMPLETE");
      setName("");
      setEmail("");
    }
  };

  return (
    <section id="contact" className="relative w-full bg-[#B1B4BF] pt-32 pb-12 px-6 border-t border-charcoal/10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
          
          {/* Left Side: Text */}
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-modern-negra text-charcoal mb-8">
              Stay <br/> Syncronized
            </h2>
            <p className="text-charcoal/60 font-poppins leading-relaxed max-w-sm">
              We are currently in Phase 1 development. Enter your credentials to receive system updates and launch protocols.
            </p>
          </div>

          {/* Right Side: Technical Form */}
          <div className="w-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 group">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 ml-2 mb-2 block">Username</label>
                  <input
                    type="text"
                    placeholder="NAME_ID"
                    className="w-full bg-transparent border-b border-charcoal/20 py-4 px-2 outline-none focus:border-charcoal transition-colors font-mono text-sm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="flex-1 group">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 ml-2 mb-2 block">Communication</label>
                  <input
                    type="email"
                    placeholder="EMAIL_ADDR"
                    className="w-full bg-transparent border-b border-charcoal/20 py-4 px-2 outline-none focus:border-charcoal transition-colors font-mono text-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-8 mt-4">
                <Magnetic>
                  <button type="submit" className="group relative px-12 py-4 bg-charcoal text-white rounded-full overflow-hidden transition-all duration-300">
                    <span className="relative z-10 text-xs uppercase tracking-[0.3em]">Initialize Sync</span>
                    <div className="absolute inset-0 bg-emerald-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </button>
                </Magnetic>

                {status && (
                  <p className="font-mono text-[10px] tracking-widest text-charcoal animate-pulse">
                    {status}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Modular Footer */}
        <footer className="mt-32 pt-8 border-t border-charcoal/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">Systems Nominal // 2026</p>
          </div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40 italic">
            © SHIMOMARU_CORP. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;