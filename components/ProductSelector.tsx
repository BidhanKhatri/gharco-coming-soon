"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";

interface ProductSelectorProps {
  products: any[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export default function ProductSelector({ products, activeIndex, onSelect }: ProductSelectorProps) {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial reveal animation on mount
    if (!stackRef.current) return;
    const cards = stackRef.current.querySelectorAll(".product-card");
    gsap.set(cards, {
      x: (i) => i * -30, // Default horizontal reveal (stacked from right)
      rotate: (i) => (i - activeIndex) * 2,
    });
  }, [activeIndex]);

  const onEnter = () => {
    if (!stackRef.current) return;
    const cards = stackRef.current.querySelectorAll(".product-card");
    gsap.to(cards, {
      x: (i) => i * -110, // Full horizontal expansion on hover
      rotate: 0,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.05,
    });
  };

  const onLeave = () => {
    if (!stackRef.current) return;
    const cards = stackRef.current.querySelectorAll(".product-card");
    gsap.to(cards, {
      x: (i) => i * -30, // Return to default reveal
      rotate: (i) => (i - activeIndex) * 2,
      duration: 0.6,
      ease: "power3.inOut",
      stagger: 0.02,
    });
  };

  return (
    <div 
      className="relative mt-12 w-48 h-32 group cursor-pointer pointer-events-auto"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div ref={stackRef} className="relative w-full h-full flex flex-row-reverse">
        {products.map((product, i) => {
          const isActive = i === activeIndex;
          return (
            <div
              key={product.id}
              onClick={() => onSelect(i)}
              className={`product-card absolute right-0 w-20 h-28 rounded-xl border p-2 transition-all duration-300 transform-gpu
                ${isActive 
                  ? "z-30 border-gharco-accent shadow-[0_0_20px_rgba(214,74,46,0.3)] bg-white/10" 
                  : "z-10 border-white/10 bg-white/5 hover:bg-white/10"
                }
              `}
              style={{
                zIndex: isActive ? 30 : 20 - i,
              }}
            >
              {/* Card Product Image */}
              <div className="w-full h-full relative overflow-hidden rounded-lg">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className={`w-full h-full object-contain transition-transform duration-500 
                    ${isActive ? "scale-110" : "scale-90 opacity-60 grayscale-[0.3] group-hover:grayscale-0 group-hover:opacity-100"}
                  `}
                />
              </div>

              {/* Selection Indicator */}
              {isActive && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gharco-accent rounded-full border-2 border-gharco-dark animate-pulse" />
              )}
            </div>
          );
        })}
      </div>
      
      {/* Helper Text */}
      <div className="absolute -bottom-8 right-0 text-[8px] tracking-[0.3em] font-bold text-gharco-cream/20 uppercase whitespace-nowrap opacity-60 group-hover:opacity-100 transition-opacity">
        Choose Flavor
      </div>
    </div>
  );
}
