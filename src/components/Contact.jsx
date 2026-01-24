import { useState } from "react";
import Magnetic from "./Magnetic";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formId = import.meta.env.VITE_FORMSPREE_ID;
    const FORMSPREE_URL = `https://formspree.io/f/${formId}`;

    const response = await fetch(FORMSPREE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({ name, email }),
    });

    if (response.ok) {
      setStatus("ACCESS_GRANTED: SUBSCRIPTION_COMPLETE");
      setName("");
      setEmail("");
    } else {
      const data = await response.json();
      if (data.errors) {
        setStatus(`SYSTEM_ERROR: ${data.errors.map(error => error.message).join(", ")}`);
      } else {
        setStatus("SYSTEM_ERROR: RETRY_LATER");
      }
    }
  };

  return (
    <section id="contact" className="relative w-full bg-[#B1B4BF] pt-32 pb-12 px-6 border-t border-charcoal/10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
          
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-modern-negra text-charcoal mb-8">
              Stay <br/> Syncronized
            </h2>
            <p className="text-charcoal/60 font-poppins leading-relaxed max-w-sm">
              We are currently in Phase 1 development. Enter your credentials to receive system updates and launch protocols.
            </p>
          </div>

          <div className="w-full">
            {/* Formspree works best when inputs have 'name' attributes */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 ml-2 mb-2 block">Username</label>
                  <input
                    type="text"
                    name="name" // Important for Formspree
                    placeholder="NAME_ID"
                    className="w-full bg-transparent border-b border-charcoal/20 py-4 px-2 outline-none focus:border-charcoal transition-colors font-mono text-sm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-charcoal/40 ml-2 mb-2 block">Communication</label>
                  <input
                    type="email"
                    name="email" // Important for Formspree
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
        
        {/* Footer remains same as before... */}
      </div>
    </section>
  );
};

export default Contact;