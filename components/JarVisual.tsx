"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function JarVisual({ product }: any) {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (!wrapperRef.current || !imgRef.current) return;

        const wrapper = wrapperRef.current;
        const img = imgRef.current;

        // Entry / Navigation animation: start a bit upside, and settle perfectly centered and straight
        gsap.fromTo(
            wrapper,
            { rotation: -5, scale: 0.9, opacity: 0, y: -60 },
            { rotation: 0, scale: 1.1, opacity: 1, y: 0, duration: 1.2, ease: "power4.out", force3D: true }
        );

        // Smooth scale bounce on product load
        gsap.fromTo(
            img,
            { scale: 1.35 },
            { scale: 1.25, duration: 1, ease: "elastic.out(1, 0.75)" }
        );

        // Continuous floating loop: little up to downside
        gsap.fromTo(wrapper,
            { y: -10 },
            {
                y: 20,
                duration: 3.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                force3D: true
            }
        );

        // Hover zoom logic (only zoom in on hover)
        const handleEnter = () => gsap.to(img, { scale: 1.35, duration: 0.4, ease: "power2.out" });
        const handleLeave = () => gsap.to(img, { scale: 1.25, duration: 0.4, ease: "power2.out" });

        wrapper.addEventListener("mouseenter", handleEnter);
        wrapper.addEventListener("mouseleave", handleLeave);

        return () => {
            wrapper.removeEventListener("mouseenter", handleEnter);
            wrapper.removeEventListener("mouseleave", handleLeave);
        };
    }, [product]);

    return (
        <div ref={wrapperRef} className="jar-wrapper relative w-[290px] sm:w-[320px] md:w-[480px] aspect-[3/4] mx-auto z-10 -mt-16 md:mt-0">
            {/* Atmospheric Red Halo Backdrop */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[65%] h-[85%] bg-[#D64A2E]/40 blur-[90px] rounded-[100%] pointer-events-none" />

            {/* Main Product Image - Red drop shadow shifted bottom-side */}
            <img
                ref={imgRef}
                src={product.image}
                className="absolute inset-0 w-full h-full object-contain filter drop-shadow-[0_35px_40px_rgba(214,74,46,0.35)] transition-transform z-10"
                alt={product.name}
            />

            {/* Grounding Bottom Shadow with deep maroon/red tint */}
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[60%] h-10 bg-[#4A1712]/80 blur-2xl rounded-[100%] z-0" />
        </div>
    );
}