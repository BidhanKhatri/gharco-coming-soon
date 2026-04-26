"use client";
import React, { useState, useEffect } from "react";
import JarVisual from "@/components/JarVisual";
import Countdown from "@/components/Countdown";
import ContactBar from "@/components/ContactBar";
import gsap from "gsap";

const PRODUCTS = [
  {
    id: "p1",
    name: "SMOKEY CHICKEN",
    label: "GHARCO CHICKEN",
    color: "#6B2418",
    price: "$18.00",
    desc: "A rich, fiery blend of sun-dried chilis and tender chicken chunks.",
    image: "/jar/achar_2.png"
  },
  {
    id: "p2",
    name: "WILD GARLIC PORK",
    label: "GHARCO PORK",
    color: "#4A1712",
    price: "$22.00",
    desc: "A savory masterpiece featuring fermented garlic and premium pork belly.",
    image: "/jar/achar_1.png"
  },
  {
    id: "p3",
    name: "NEPALI KAKRO",
    label: "NEPALI KAKRO ",
    color: "#D64A2E",
    price: "$15.00",
    desc: "The heritage classic. A symphony of wild berries, garlic, and marij spices.",
    image: "/jar/achar_2.png"
  },
];

export default function LandingPage() {
  const [index, setIndex] = useState(0);

  // Animate Text on Change
  useEffect(() => {
    gsap.fromTo(".product-title",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power4.out", delay: 0.4 }
    );

    gsap.fromTo(".countdown-fade",
      { opacity: 0, y: 30, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "expo.out", delay: 0.8 }
    );

    gsap.fromTo(".coming-soon-char",
      { opacity: 0, y: -500 },
      { opacity: 0.15, y: -180, duration: 1.5, stagger: 0.05, ease: "bounce.out" }
    );

    gsap.fromTo(".contact-bar-fade",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power4.out", delay: 1.2 }
    );

    gsap.fromTo(".price-fade",
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 1, ease: "power4.out", delay: 0.8 }
    );
  }, [index]);

  const playNavigationSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;

      if (!(window as any).globalAudioCtx) {
        (window as any).globalAudioCtx = new AudioContext();
      }
      const audioCtx = (window as any).globalAudioCtx;

      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(1200, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.05);

      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
      console.warn("Audio Context not supported");
    }
  };

  const next = () => {
    setIndex((index + 1) % PRODUCTS.length);
    playNavigationSound();
  };

  const prev = () => {
    setIndex((index - 1 + PRODUCTS.length) % PRODUCTS.length);
    playNavigationSound();
  };

  return (
    <main className="relative h-screen w-full bg-gradient-to-br from-[#0a0a0a] via-[#1a0808] to-[#0a0a0a] text-[#F7E9D2] overflow-hidden font-sans">


      {/* FANCY BACKGROUND TEXT: COMING SOON - middle layer */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[1] overflow-hidden px-4 gap-[12vw]">
        <h2 className="text-[8vw] font-display font-black leading-none text-white whitespace-nowrap select-none tracking-tighter flex">
          {"COMING".split("").map((char, i) => (
            <span key={i} className="coming-soon-char inline-block transform-gpu opacity-0">
              {char}
            </span>
          ))}
        </h2>
        <h2 className="text-[10vw] font-display font-black leading-none text-white whitespace-nowrap select-none tracking-tighter flex">
          {"SOON".split("").map((char, i) => (
            <span key={i} className="coming-soon-char inline-block transform-gpu opacity-0">
              {char}
            </span>
          ))}
        </h2>
      </div>

      {/* TOP NAV */}
      <nav className="absolute top-0 w-full flex justify-between items-start p-10 z-50">
        <div className="font-bold tracking-[0.5em] text-xl py-2">GHARCO</div>

        <div className="flex flex-col items-end gap-6">
          <div className="flex gap-8 text-[10px] tracking-widest uppercase opacity-60">
            <span>Our Story</span>
            <span>Process</span>
            <span className="text-white opacity-100">Cart (0)</span>
          </div>

          {/* COUNTDOWN INTEGRATION (Top Right) - Micro size */}
          <div className="countdown-fade scale-[0.8] md:scale-[0.9] origin-right opacity-80 hover:opacity-100 transition-opacity">
            <Countdown />
          </div>
        </div>
      </nav>

      {/* PRODUCT CONTENT (Lower Left) */}
      <div className="absolute bottom-20 left-12 md:left-24 z-10 max-w-xl pointer-events-none ">
        <div className="overflow-hidden">
          <h1 className="product-title text-[7vw] font-display font-black leading-[0.9] uppercase tracking-tighter italic">
            {PRODUCTS[index].name} <br />
            <span className="text-[#D64A2E] not-italic">ACHAR</span>
          </h1>
        </div>
        <p className="mt-6 text-sm opacity-50 max-w-xs leading-relaxed">
          {PRODUCTS[index].desc}
        </p>
      </div>

      {/* PRICE & METADATA (Center Right) */}
      <div className="price-fade absolute right-12 top-1/2 -translate-y-1/2 flex flex-col items-end gap-1 text-right opacity-0">
        <span className="text-[10px] opacity-40 tracking-widest uppercase">Price</span>
        <span className="text-4xl font-bold text-[#E3B23C]">{PRODUCTS[index].price}</span>
        <div className="h-px w-12 bg-[#D64A2E] my-4" />
        <span className="text-[10px] opacity-40 tracking-widest uppercase">Batch</span>
        <span className="text-xs tracking-widest font-mono">#GRC-2024-00{index + 1}</span>
      </div>

      {/* CONTACT & SOCIAL BAR (Bottom Right) */}
      <div className="contact-bar-fade absolute bottom-12 right-12 z-50 pointer-events-auto">
        <ContactBar />
      </div>

      {/* 2D FAKE 3D JAR VISUAL */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <JarVisual product={PRODUCTS[index]} />
      </div>

      {/* NAVIGATION CONTROLS (Restored Floating Pill) */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/5 backdrop-blur-2xl border border-white/10 p-2 rounded-full z-50 pointer-events-auto">
        <button
          onClick={prev}
          className="p-4 hover:bg-white/10 rounded-full transition-all group"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="rotate-180 group-active:scale-90">
            <path d="M5 12h14m-7-7 7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="px-6 py-2 border-x border-white/10 min-w-[140px] text-center">
          <p className="text-[9px] uppercase tracking-widest opacity-40 mb-1">Select Flavor</p>
          <p className="text-[11px] font-bold uppercase tracking-tight">{PRODUCTS[index].label}</p>
        </div>

        <button
          onClick={next}
          className="p-4 hover:bg-white/10 rounded-full transition-all group"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="group-active:scale-90">
            <path d="M5 12h14m-7-7 7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>



      {/* NOISE OVERLAY */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
    </main>
  );
}