import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in, .slide-left, .slide-right");

    function checkScroll() {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const windowWidth = window.innerWidth;
        
        // Calculate if element is in viewport
        // Element is considered in view if any part of it is visible
        const isInView = 
          rect.top < windowHeight - 100 && 
          rect.bottom > 100 &&
          rect.left < windowWidth &&
          rect.right > 0;
        
        if (isInView) {
          el.classList.add("show");
        } else {
          // Remove show class when completely out of view to allow re-animation
          // Only remove if element is significantly out of viewport
          if (rect.bottom < -100 || rect.top > windowHeight + 100) {
            el.classList.remove("show");
          }
        }
      });
    }

    // Use requestAnimationFrame for smoother performance
    let ticking = false;
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          checkScroll();
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    checkScroll(); // Initial check
    
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}
