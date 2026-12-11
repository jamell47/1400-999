import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import OfficeExplorer from './components/OfficeExplorer';
import VoiceAssistant from './components/VoiceAssistant';
import PromoBanner from './components/PromoBanner';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <PromoBanner />

      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Pricing />
        <OfficeExplorer />
        <Contact />
      </main>

      <VoiceAssistant />

      <Footer />
    </>
  );
}

export default App;