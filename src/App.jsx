import gsap from 'gsap';
import { ScrollTrigger, SplitText } from "gsap/all"
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Mywork from './components/Mywork.jsx';
import AboutMe from './components/AboutMe.jsx';
import Contact from './components/Contact.jsx';

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  return (
    <main>
        <Navbar/>
        <Hero/>
        <Mywork/>
        <AboutMe/>
        <Contact/>
    </main>
  )
}

export default App