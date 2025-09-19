import { useGSAP } from '@gsap/react'
import {services } from '../../constants'
import gsap from 'gsap';
import { useMediaQuery } from 'react-responsive'
import Qualities from './QualitiesCards';
import GlassCard from "./GlassCard"

const AboutMe = () => {
    const isMobile = useMediaQuery({maxWidth: 767});

    useGSAP(() => {
      // Fade + mask timeline
      const start = isMobile ? "top 20%" : "top top";
      const maskTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#aboutme",
          start,
          end: "bottom center",
          scrub: 1.5,
          pin: true,
        },
      });
    
      maskTimeline.to('will-fade', {opacity: 0, stagger: 0.2,ease: 'power1.inOut',})
      .to('.masked-img', {scale:1.3, maskPosition: 'center', maskSize: '400%', duration: 1, ease: 'power1.inOut'})
      .to('#masked-content', {opacity: 1, duration: 1, ease: 'power1.inOut'})

      gsap.utils.toArray(".quality-card").forEach((card, i) => {
        const glint = card.querySelector(".glint-edge");
    
        if (glint) {
          gsap.fromTo(
            glint,
            { x: "-100%" },
            {
              x: "100%",
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                toggleActions: "play none none none", // run once
              },
              delay: i * 0.2, // stagger each card
            }
          );
        }
      });
    });
    

  return (
    <div id="aboutme">
      <div className="container mx-auto h-full pt-20">
        <div className="content">
          <div className="relative cocktail-img">
            <img
              src="/images/portrait_nobg_text.png"
              alt="cocktail"
              className="masked-img size-full object-contain"
            />
            <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                          text-5xl font-bold text-[#EC1963] will-fade font-modern-negra">
              About Me
            </h2>
          </div>
          <div className="md:-mt-30 text-center">
          <ul className="space-y-6">
            {services.map((service, index) => (
              <GlassCard key={index} className='lg:w-3/4 mx-auto'>
                <li className="flex items-start gap-2">
                  <div className="flex flex-col md:flex-row">
                    <p className="font-semibold text-left">{service.title}:&nbsp;</p>
                    <p className="text-gray-300">{service.description}</p>
                  </div>
                </li>
              </GlassCard>
            ))}
          </ul>
          <Qualities/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutMe