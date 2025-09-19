import { mywork } from '../../constants'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import WorkVideo from './WorkVideo';

const Mywork = () => {
    useGSAP(()=>{
        const parallaxTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: "#work",
                start: 'top 30%',
                end: 'bottom 80%',
                scrub: true,
            }
        })
        
        .from('#c-left-leaf',{
            x: -100, y: 100
        })
        .from('#c-right-leaf',{
            x: 100, y: 100
        })
    })

    return (
        <div id="work">
        {/* <img src="/images/code.png" alt="l-leaf" id="c-left-leaf" />   */}
        <img src="/images/code.png" alt="r-leaf" id="c-right-leaf" /> 
        <div className='space-x-20'>
        <h2 className="text-5xl font-modern-negra mx-10 text-[#45A1A0]">
              My Work
            </h2>
            <ul className="space-y-12">
              {mywork.map(({ title, path, info, platforms }) => (
                <li
                key={title}
                className="flex flex-col lg:flex-row items-center gap-10 w-full"
              >
                {/* Text section */}
                <div className="flex-1 flex flex-col space-y-2">
                  <h3 className="font-modern-negra text-3xl text-[#45A1A0] z-10">{title}</h3>
                  <p className="text-base opacity-80">{info}</p>
                  <span className="text-sm font-medium text-white/70">
                    Platforms: {platforms}
                  </span>
                </div>
              
                {/* Video section */}
                <WorkVideo src={path} />
              </li>              
              ))}
            </ul>
        </div>
      </div>
    )
}

export default Mywork