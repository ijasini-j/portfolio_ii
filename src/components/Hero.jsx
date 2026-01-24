import { useGSAP } from "@gsap/react";
// Add ScrollTrigger inside the curly braces here:
import { SplitText, ScrollTrigger } from 'gsap/all'; 
import gsap from "gsap";
import { useRef } from "react";

// Now this line will work because ScrollTrigger is defined
gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero = () => {
  const videoRef = useRef();
  const containerRef = useRef();

  useGSAP(() => {
    // 1. Hero Text Entrance (Clean & Slow)
    const titleSplit = new SplitText('.hero-title', { type: 'lines' });
    const subSplit = new SplitText('.hero-subtitle', { type: 'lines' });
    
    const introTl = gsap.timeline();
    introTl.from(titleSplit.lines, {
      y: 40,
      opacity: 0,
      stagger: 0.15,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.5
    }).from(subSplit.lines, {
      opacity: 0,
      y: 20,
      duration: 1,
      ease: "power2.out"
    }, "-=0.8");

    // 2. The Pinned Scrubbing Logic
    // Adjust 'end' to '+=2000' to control how long the video stays pinned
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=1500", 
        scrub: 1.1, // Smooth scrubbing
        pin: true, // Keeps the video/text on screen until finished
        anticipatePin: 1,
        pinSpacing: false,
      }
    });

    // Fade text out slightly as the video finishes
    scrollTl.to(".hero-content", { 
      opacity: 0, 
      y: -60, 
      ease: "power1.inOut" 
    }, 0.5);

    // Desaturate and scale video slightly during scroll
    scrollTl.to(videoRef.current, {
      scale: 1.05,
      filter: "grayscale(100%)",
      opacity: 0.4,
    }, 0);

    // Video Playback Control
    if (videoRef.current) {
        videoRef.current.onloadedmetadata = () => {
            scrollTl.to(videoRef.current, {
                currentTime: videoRef.current.duration,
                ease: "none"
            }, 0);
        };
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-grid overflow-hidden">
      {/* Background Drone Video - Layered behind content */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <video
          ref={videoRef}
          src="/videos/video.mp4"
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover grayscale-[0.4] opacity-60"
        />
      </div>

      {/* Hero Content Layer */}
      <div className="hero-content relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <h1 className="hero-title text-4xl md:text-6xl font-medium text-charcoal tracking-tight leading-tight max-w-4xl">
          Building precise solutions <br/> that bring the future
        </h1>
        <p className="hero-subtitle mt-6 text-charcoal/60 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
          Engineering autonomous systems, intelligent software, and real-world solutions.
        </p>
        
        {/* Animated Scroll Hint */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <div className="w-[1px] h-12 bg-charcoal/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-charcoal animate-scroll-line"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;