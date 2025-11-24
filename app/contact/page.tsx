"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import UIConfig from "@/components/UIConfig";

// REPLACE THIS WITH YOUR ACTUAL SHEETDB API URL
const SHEETDB_URL = "https://sheetdb.io/api/v1/kdetauajrys4d";

export default function Contact() {
  const container = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    date: new Date().toLocaleString(),
  });

  useGSAP(() => {
    gsap.from(".contact-reveal", { y: 100, opacity: 0, stagger: 0.1, duration: 1, ease: "power4.out", delay: 0.5 });
  }, { scope: container });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(SHEETDB_URL, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: [formData],
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "", date: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main ref={container} className="relative w-full min-h-screen bg-[#050505] text-white overflow-x-hidden selection:bg-white selection:text-black">
      <UIConfig />
      <div className="grid lg:grid-cols-2 min-h-screen">
        
        {/* Left Column: Info */}
        <div className="relative flex flex-col justify-between p-12 md:p-24 border-b lg:border-b-0 lg:border-r border-white/10 pt-32 lg:pt-24 lg:sticky lg:top-0 lg:h-screen">
          <div className="mt-10">
            <h1 className="contact-reveal font-syne text-[12vw] lg:text-[5vw] leading-[0.8] font-bold uppercase mb-8">
              Let's <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px white" }}>Collaborate.</span>
            </h1>
            <p className="contact-reveal font-space text-gray-400 max-w-md text-lg leading-relaxed">
              We select clients carefully. We look for ambition, scale, and a willingness to break the rules.
            </p>
          </div>
          <div className="contact-reveal flex flex-col gap-4 font-space text-sm uppercase tracking-widest mt-12 lg:mt-0">
            <p className="opacity-50">[Contact]</p>
            <a href="mailto:desynstudioin@gmail.com" className="hover:underline">hello@desyn.com</a>
            <a href="tel:+917499480276" className="hover:underline">+91 7499480276</a>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="flex flex-col justify-center p-12 md:p-24 pt-12 lg:pt-32 pb-32 min-h-[50vh]">
          {status === "success" ? (
            <div className="flex flex-col items-center justify-center text-center animate-fade-in border border-white/10 p-12 bg-white/5 backdrop-blur-sm">
               <h3 className="font-syne text-5xl md:text-6xl mb-4 text-white">Received.</h3>
               <p className="font-space text-gray-400 max-w-sm mb-8">Your transmission has been logged. Our team will decode the signal and respond shortly.</p>
               <button onClick={() => setStatus("idle")} className="font-space text-xs uppercase tracking-[0.2em] border-b border-white hover:opacity-50 transition-opacity pb-1">Send Another Signal</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-16">
              
              {/* 01. Name */}
              <div className="contact-reveal group">
                <label className="font-space text-xs uppercase tracking-widest text-gray-500 mb-4 block group-focus-within:text-white transition-colors">
                  01. What is your name?
                </label>
                <input 
                  required 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe" 
                  className="w-full bg-transparent border-b border-white/20 py-4 font-syne text-3xl md:text-4xl focus:outline-none focus:border-white transition-colors placeholder:text-white/10" 
                />
              </div>

              {/* 02. Email */}
              <div className="contact-reveal group">
                <label className="font-space text-xs uppercase tracking-widest text-gray-500 mb-4 block group-focus-within:text-white transition-colors">
                  02. What is your email?
                </label>
                <input 
                  required 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@company.com" 
                  className="w-full bg-transparent border-b border-white/20 py-4 font-syne text-3xl md:text-4xl focus:outline-none focus:border-white transition-colors placeholder:text-white/10" 
                />
              </div>

              {/* 03. Message */}
              <div className="contact-reveal group">
                <label className="font-space text-xs uppercase tracking-widest text-gray-500 mb-4 block group-focus-within:text-white transition-colors">
                  03. Tell us about the project
                </label>
                <textarea 
                  required 
                  rows={3} 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="We need a platform that..." 
                  className="w-full bg-transparent border-b border-white/20 py-4 font-syne text-2xl md:text-3xl focus:outline-none focus:border-white transition-colors resize-none placeholder:text-white/10" 
                />
              </div>

              {/* Submit Button */}
              <div className="contact-reveal pt-8">
                <button 
                  disabled={isSubmitting}
                  type="submit" 
                  className="w-full py-8 border border-white hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-500 font-space uppercase tracking-[0.2em] text-lg"
                >
                  {isSubmitting ? "Transmitting..." : "Send Request"}
                </button>
                {status === "error" && <p className="text-red-500 font-space text-xs uppercase mt-4 text-center tracking-widest">Transmission Failed. Check Connection.</p>}
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}