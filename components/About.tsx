"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const phrase = "We exist in the space between logic and art. We don't just build websites; we architect digital ecosystems that breathe, react, and perform.";

export default function About() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    if (!textRef.current) return;
    const words = textRef.current.querySelectorAll(".word");
    gsap.fromTo(words, { opacity: 0.2, y: 10 }, { opacity: 1, y: 0, stagger: 0.05, scrollTrigger: { trigger: container.current, start: "top 80%", end: "bottom 50%", scrub: true }});
  }, { scope: container });

  return (
    <section id="about" ref={container} className="relative w-full min-h-screen flex items-center justify-center bg-[#050505] px-6 md:px-20 py-24">
      <div className="max-w-5xl mx-auto">
        <p ref={textRef} className="text-4xl md:text-7xl font-medium leading-[1.1] tracking-tight text-white flex flex-wrap gap-x-4 gap-y-2 font-syne">
          {phrase.split(" ").map((word, i) => (<span key={i} className="word will-change-opacity">{word}</span>))}
        </p>
      </div>
    </section>
  );
}