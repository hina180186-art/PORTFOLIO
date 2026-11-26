import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Home } from './pages/Home';
import { Portfolio } from './pages/Portfolio';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

gsap.registerPlugin(ScrollTrigger);

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [location.pathname]);

  return (
    <motion.main
      key={location.pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
    >
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </motion.main>
  );
}

export function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-obsidian-canvas text-[#F5F0E8] relative overflow-x-hidden">
        {/* Behind-Glass Slow-Drifting Warm Luxury Glow Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <motion.div
            animate={{
              x: ['0vw', '8vw', '-5vw', '0vw'],
              y: ['0vh', '7vh', '-4vh', '0vh'],
            }}
            transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-28 right-[8%] w-[36rem] h-[36rem] rounded-full bg-[#C6865A]/15 blur-[120px] will-change-transform"
          />
          <motion.div
            animate={{
              x: ['0vw', '-7vw', '6vw', '0vw'],
              y: ['0vh', '-8vh', '5vh', '0vh'],
            }}
            transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[42%] -left-24 w-[34rem] h-[34rem] rounded-full bg-[#D95D39]/10 blur-[130px] will-change-transform"
          />
          <motion.div
            animate={{
              x: ['0vw', '6vw', '-6vw', '0vw'],
              y: ['0vh', '-5vh', '7vh', '0vh'],
            }}
            transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-24 left-[36%] w-[30rem] h-[30rem] rounded-full bg-[#C6865A]/15 blur-[120px] will-change-transform"
          />
        </div>

        {/* Fine Architectural Paper Grain Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1] bg-paper-grain"
        />

        {/* Precision mix-blend-difference Lens Cursor */}
        <CustomCursor />

        <Navbar />

        <div className="relative z-10 flex-1 pt-24 sm:pt-28">
          <AnimatedRoutes />
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
