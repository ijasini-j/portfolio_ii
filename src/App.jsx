import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import Mission from './components/Mission';
import Prototypes from './components/Prototypes';
import Contact from './components/Contact';
import NotFound from './components/NotFound';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <main>
            <Navbar/>
            <Hero />
            <WhatWeDo />
            <Mission />
            <Prototypes />
            <Contact />
          </main>
        } />
        {/* This path="*" catches any URL that doesn't match above */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App