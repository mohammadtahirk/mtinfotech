'use client';
import { useEffect } from "react";
import Lenis from 'lenis';
import HeroBanner from "../../components/Hero/HeroBanner.jsx";
import Social from "../../components/Social/index.jsx";
import Statement from "../../components/Statement/index.jsx";
import FeaturedWork from "../../components/FeaturedWork/index.jsx";
import Services from "../../components/Services/Services.jsx";
import Process from "../../components/Process/index.jsx";
import WorkHistory from "../../components/WorkHistory/WorkHistory.jsx";
import Toolkit from "../../components/Toolkit/index.jsx";
import Heighlights from "../../components/Heighlights/Heighlights.jsx";
import Faq from "../../components/FAQ/index.jsx";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <main>
      <HeroBanner />
      <Social />
      <Statement />
      <FeaturedWork />
      <Services />
      <Process />
      <WorkHistory />
      <Toolkit />
      <Heighlights />
      <Faq />
    </main>
  );
}
