"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useGSAP(() => {
    if (isOpen) {
      gsap.to(menuRef.current, { y: "0%", duration: 1, ease: "power4.inOut" });
      gsap.from(".menu-link", { y: 100, opacity: 0, stagger: 0.1, duration: 0.8, delay: 0.5, ease: "power3.out" });
    } else {
      gsap.to(menuRef.current, { y: "-100%", duration: 1, ease: "power4.inOut" });
    }
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 py-8 flex justify-between items-center mix-blend-difference text-white">
        <Link href="/" className="font-syne font-bold text-xl uppercase tracking-tighter">Desyn.</Link>
        <button onClick={() => setIsOpen(!isOpen)} className="font-space uppercase text-sm tracking-widest hover:line-through">
          {isOpen ? "Close" : "Menu"}
        </button>
      </header>

      <div ref={menuRef} className="fixed inset-0 bg-[#050505] z-[90] -translate-y-full flex flex-col justify-center px-12 md:px-24">
        <div className="flex flex-col gap-2">
          {links.map((link, i) => (
            <div key={i} className="overflow-hidden">
              <Link href={link.href} onClick={() => setIsOpen(false)} className="menu-link block font-syne text-[12vw] md:text-[7vw] leading-[0.9] font-bold uppercase text-white hover:text-[#555] transition-colors">
                {link.label}
              </Link>
            </div>
          ))}
        </div>
        <div className="absolute bottom-12 left-12 right-12 flex justify-between font-space text-xs uppercase tracking-widest text-gray-500">
          <span>Est. 2025</span>
          <span>Pune, India</span>
        </div>
      </div>
    </>
  );
}