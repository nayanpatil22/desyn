"use client";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Preloader() {
  const [counter, setCounter] = useState(0);
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => {
        const next = prev + Math.floor(Math.random() * 5) + 1;
        if (next >= 100) { clearInterval(interval); return 100; }
        return next;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useGSAP(() => {
    if (counter === 100) {
      const tl = gsap.timeline();
      tl.to(textRef.current, { opacity: 0, duration: 0.5, delay: 0.2 })
        .to(containerRef.current, { yPercent: -100, duration: 1.2, ease: "power4.inOut" });
    }
  }, [counter]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] bg-[#050505] flex items-end justify-end p-12 md:p-24 cursor-none">
      <div ref={textRef} className="flex flex-col items-end mix-blend-difference text-white">
        <span className="font-space text-[15vw] leading-none font-bold tracking-tighter">{counter}%</span>
        <span className="font-syne text-xl uppercase tracking-widest opacity-50 mt-4">System Initializing...</span>
      </div>
    </div>
  );
}