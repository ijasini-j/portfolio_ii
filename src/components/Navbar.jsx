import { useState, useEffect } from 'react';
import Magnetic from './Magnetic';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 h-14 flex items-center px-10 
      ${isScrolled ? 'backdrop-blur-md border-b border-white/10 bg-white/5' : 'bg-transparent'}`}>
      
      <div className="flex-1 flex justify-center">
      <Magnetic>
        <span className="cursor-pointer font-poppins tracking-[0.2em] text-charcoal">
          SHIMOMARU
        </span>
      </Magnetic>
      </div>

      {/* Subtle hover effect for potential links */}
      <div className="absolute right-10 flex gap-8 text-[10px] uppercase tracking-widest text-charcoal/60">
        <a href="#work" className="hover:text-charcoal transition-colors duration-300 relative group">
          Work
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-emerald-muted transition-all group-hover:w-full"></span>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;