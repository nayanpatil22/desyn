"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

export default function Footer() {
  const marqueeRef = useRef(null);
  useEffect(() => {
    gsap.to(marqueeRef.current, { xPercent: -50, repeat: -1, duration: 20, ease: "linear" });
  }, []);

  return (
    <footer className="relative w-full bg-white text-black pt-24 overflow-hidden pb-12">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start min-h-[60vh]">
        <div className="flex flex-col">
          <h2 className="font-syne text-[12vw] leading-[0.8] font-bold uppercase tracking-tighter">Let's <br/> Build</h2>
          <Link href="/contact" className="mt-12 text-xl font-space uppercase tracking-widest hover:line-through cursor-pointer w-fit">Start a Project ↗</Link>
        </div>
        <div className="flex gap-16 mt-12 md:mt-4 font-space uppercase text-sm tracking-widest">
          <div className="flex flex-col gap-4"><span className="opacity-50 mb-4 block">[Desyn HQ]</span><p>Pune, India</p><a href="mailto:desynstudioin@gmail.com.com" className="hover:underline mt-4">hello@desyn.com</a></div>
        </div>
      </div>
      <div className="border-t border-black py-6 mt-12 overflow-hidden whitespace-nowrap flex">
        <div ref={marqueeRef} className="flex gap-12 text-8xl font-syne font-bold uppercase text-transparent" style={{ WebkitTextStroke: "1px black" }}>
          <span>Full Stack — Web Design — Strategy — Full Stack — Web Design — Strategy —</span>
        </div>
      </div>
    </footer>
  );
}