import { useEffect, useRef } from "react";
import { PortfolioProvider } from "./context/PortfolioContext";
import Home from "./pages/Home";

function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;

    let rafId = null;
    let latestX = window.innerWidth * 0.5;
    let latestY = window.innerHeight * 0.25;

    const updatePosition = () => {
      el.style.setProperty("--mx", `${latestX}px`);
      el.style.setProperty("--my", `${latestY}px`);
      rafId = null;
    };

    const handleMouseMove = (e) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <PortfolioProvider>
      <div ref={canvasRef} className="live-canvas text-slate-100">
        <div className="ambient-orb-a" aria-hidden="true" />
        <div className="ambient-orb-b" aria-hidden="true" />
        <div className="portfolio-depth-grid" aria-hidden="true" />
        <div className="cursor-spotlight" aria-hidden="true" />
        <div className="relative z-10">
          <Home />
        </div>
      </div>
    </PortfolioProvider>
  );
}

export default App;