import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

const NotFound = () => {
  const container = useRef();

  useGSAP(() => {
    // Subtle glitch effect on the error code
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(".glitch-text", { skewX: 20, duration: 0.1, ease: "power4.inOut" })
      .to(".glitch-text", { skewX: 0, duration: 0.1 })
      .to(".glitch-text", { opacity: 0.5, duration: 0.05 })
      .to(".glitch-text", { opacity: 1, duration: 0.05 }, "+=2");
  }, { scope: container });

  return (
    <section ref={container} className="h-screen w-full bg-[#B1B4BF] flex flex-col items-center justify-center p-6 text-center">
      {/* Visual background noise/static could be added here */}
      
      <div className="relative">
        <h1 className="glitch-text text-[12rem] md:text-[18rem] font-modern-negra text-charcoal/10 leading-none select-none">
          404
        </h1>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="text-xs uppercase tracking-[0.8em] text-charcoal mb-4">
            System_Path_Not_Found
          </h2>
          <div className="h-[1px] w-12 bg-charcoal mb-8"></div>
          <p className="max-w-xs text-[10px] font-mono uppercase tracking-widest text-charcoal/60 mb-12">
            The requested module does not exist in the current directory. 
            Integrity check: FAILED.
          </p>
          
          <Link to="/" className="group flex items-center gap-4 border border-charcoal/20 px-8 py-3 rounded-full hover:bg-charcoal hover:text-white transition-all duration-300">
            <span className="text-[10px] uppercase tracking-[0.3em]">Reboot to Home</span>
            <span className="text-xs group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>

      <footer className="absolute bottom-8 w-full">
        <p className="text-[8px] font-mono uppercase tracking-[0.5em] text-charcoal/30">
          Error_Log: 0x00000404 // Shimomaru_OS
        </p>
      </footer>
    </section>
  );
};

export default NotFound;