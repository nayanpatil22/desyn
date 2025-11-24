"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Scene from "./Scene";

export default function Hero() {
  const containerRef = useRef(null);
  useGSAP(() => {
    gsap.from(".hero-line", { y: 100, opacity: 0, stagger: 0.15, duration: 1.2, ease: "power4.out", skewY: 5 });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full h-screen flex flex-col justify-center px-6 md:px-24 overflow-hidden">
      <Scene />
      <div className="relative z-10 flex flex-col gap-0 mix-blend-difference text-white">
        <h1 className="font-syne text-[13vw] leading-[0.8] font-bold uppercase tracking-tighter">
          <div className="overflow-hidden"><span className="hero-line block">Desyn</span></div>
          <div className="overflow-hidden"><span className="hero-line block text-transparent" style={{ WebkitTextStroke: "2px white" }}>Digital</span></div>
          <div className="overflow-hidden"><span className="hero-line block">Alchemy.</span></div>
        </h1>
      </div>
    </section>
  );
}