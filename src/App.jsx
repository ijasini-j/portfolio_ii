
import { useGSAP } from "@gsap/react";
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import gsap from "gsap";
import { SplitText, ScrollTrigger } from 'gsap/all'; 
import Mission from "./components/Mission";
import Prototypes from "./components/Prototypes";
import Contact from "./components/Contact";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  return (
    <main className="bg-[rgb(177,180,187)]">
        <Navbar/>
        <Hero/>
        <div className="next-section">
            <WhatWeDo />
        </div>
        <Mission/>
        <Prototypes/>
        <Contact/>
    </main>
  )
}

export default App