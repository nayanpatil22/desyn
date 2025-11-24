"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const works = [
  { id: "01", title: "Vare Productions", category: "Content Creation Agency", src: "https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1000&auto=format&fit=crop" },
  { id: "02", title: "Epoxyman", category: "Epoxy Flooring Services", src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop" },
  { id: "03", title: "Tuned to Stoic", category: "Philosophy", src: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop" },
  { id: "04", title: "Creatifi", category: "E-commerce", src: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1000&auto=format&fit=crop" },
];

export default function Work() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const totalWidth = sectionRef.current!.scrollWidth;
    const windowWidth = window.innerWidth;
    gsap.to(sectionRef.current, {
      x: () => -(totalWidth - windowWidth),
      ease: "none",
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: "+=3000",
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
  }, { scope: triggerRef });

  return (
    <section id="work" ref={triggerRef} className="overflow-hidden bg-white text-black">
      <div ref={sectionRef} className="flex h-screen w-fit items-center px-12 md:px-24 gap-24">
        <div className="flex-shrink-0 min-w-[50vw]">
          <h2 className="font-syne text-8xl md:text-[10rem] leading-none font-bold uppercase">Selected <br /> Works</h2>
        </div>
        {works.map((project) => (
          <div key={project.id} className="relative h-[60vh] w-[80vw] md:w-[40vw] flex-shrink-0 group cursor-none">
            <div className="w-full h-full overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 ease-out">
              <Image src={project.src} alt={project.title} fill className="object-cover scale-125 group-hover:scale-100 transition-transform duration-700" />
            </div>
            <div className="absolute -bottom-12 left-0 flex justify-between w-full font-space uppercase tracking-widest text-sm border-b border-black pb-2">
              <span>{project.title}</span><span>{project.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}