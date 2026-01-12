"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(Flip, SplitText);

const VantaHero = () => {
  const containerRef = useRef(null);
  const curtainRef = useRef(null);
  const counterWrapRef = useRef(null);
  const counterNumberRef = useRef(null);

  useEffect(() => {
    // 1. STRICTOR SCROLL LOCK
    // Prevents both overflow and touch/wheel interactions
    const preventDefault = (e) => e.preventDefault();
    document.body.style.overflow = "hidden";
    window.addEventListener("wheel", preventDefault, { passive: false });
    window.addEventListener("touchmove", preventDefault, { passive: false });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          // UNLOCK SCROLL
          document.body.style.overflow = "auto";
          window.removeEventListener("wheel", preventDefault);
          window.removeEventListener("touchmove", preventDefault);
        },
      });

      // Split Text setup
      const childSplit = new SplitText(".split-text", {
        type: "lines",
        linesClass: "lineChild",
      });
      new SplitText(".split-text", { type: "lines", linesClass: "lineParent" });

      // Initial States
      gsap.set(".img-card", { scale: 0, opacity: 0 });
      gsap.set(".lineChild", { yPercent: 100 });
      gsap.set(".divider-h", { scaleX: 0 });
      gsap.set(".divider-v", { scaleY: 0 });

      // 2. Counter Animation (001 - 100)
      const counterVal = { value: 1 };
      tl.to(counterVal, {
        value: 100,
        duration: 2.5,
        ease: "power2.inOut",
        onUpdate: () => {
          if (counterNumberRef.current) {
            counterNumberRef.current.innerText = Math.floor(counterVal.value)
              .toString()
              .padStart(3, "0");
          }
        },
      });

      // 3. Counter Exit (-X) and Curtain Exit (-Y)
      tl.to(counterWrapRef.current, {
        x: "110vw",
        duration: 1.2,
        ease: "power4.inOut",
      })
        .to(
          curtainRef.current,
          {
            yPercent: -100,
            duration: 1.2,
            ease: "power4.inOut",
          },
          "-=1"
        )

        // 4. Image Entrance pop-in from center
        .to(
          ".img-card",
          {
            scale: 1,
            opacity: 1,
            stagger: 0.1,
            duration: 0.8,
            ease: "back.out(1.5)",
          },
          "-=0.2"
        )

        // 5. Flip Transition to Desktop/Mobile Grid
        .add(() => {
          const state = Flip.getState(".img-card");
          document
            .querySelector(".images-container")
            .classList.add("animated-grid");

          Flip.from(state, {
            duration: 1.4,
            stagger: 0.05,
            ease: "power4.inOut",
            absolute: true,
          });
        })

        // 6. Final UI Reveals
        .to(".divider-v", { scaleY: 1, duration: 1, stagger: 0.2 }, "-=0.5")
        .to(".divider-h", { scaleX: 1, duration: 1, stagger: 0.2 }, "-=1")
        .to(
          ".lineChild",
          {
            yPercent: 0,
            stagger: 0.04,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.8"
        );
    }, containerRef);

    return () => {
      ctx.revert();
      window.removeEventListener("wheel", preventDefault);
      window.removeEventListener("touchmove", preventDefault);
      document.body.style.overflow = "auto";
    };
  }, []);

  const imageUrls = [
    "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  ];

  return (
    <main
      ref={containerRef}
      className="relative w-full h-screen bg-[#0f0f0f] overflow-hidden font-sans text-[#e5e5e5]"
    >
      {/* 100% Top-Layer Curtain */}
      <div
        ref={curtainRef}
        className="fixed inset-0 bg-black z-[100] pointer-events-none overflow-hidden"
      >
        <div
          ref={counterWrapRef}
          className="absolute bottom-6 right-6 md:bottom-15 md:right-10 flex h-16 md:h-24 overflow-hidden text-6xl md:text-9xl font-bold italic leading-none text-white"
        >
          <div ref={counterNumberRef}>001</div>
        </div>
      </div>

      <div className="hero-bg absolute inset-0 bg-[#1a1a1a] origin-bottom z-0" />

      {/* Sidebar - Desktop Only */}
      <div className="absolute left-0 top-0 h-full w-20 hidden lg:flex flex-col items-center py-10 z-20">
        <div className="divider-v w-[1px] h-full bg-white/20 origin-top" />
      </div>

      {/* Nav */}
      <nav className="absolute top-0 w-full flex justify-between items-center px-6 md:px-12 py-6 md:py-10 z-20">
        <div className="split-text font-medium uppercase tracking-tighter text-[10px] md:text-sm">
          Edition 2025
        </div>
        <div className="hidden md:flex gap-8 lg:gap-12">
          <div className="split-text text-sm">Work</div>
          <div className="split-text text-sm">Studio</div>
          <div className="split-text text-sm">News</div>
        </div>
        <div className="split-text font-medium text-[10px] md:text-sm">
          Contact
        </div>
      </nav>

      <div className="divider-h absolute top-20 md:top-28 left-6 lg:left-32 right-6 md:right-12 h-[1px] bg-white/20 origin-left z-20" />

      {/* Responsive Hero Header */}
      <header className="absolute top-1/4 md:top-1/3 left-6 lg:left-40 z-10 w-full pr-12">
        <h1 className="split-text text-5xl sm:text-7xl md:text-9xl lg:text-[12vw] font-bold leading-[0.85] tracking-tighter uppercase">
          Showreel
        </h1>
        <div className="mt-8 md:mt-12 flex flex-col md:flex-row gap-8 md:gap-24">
          <div className="max-w-[280px] md:max-w-xs">
            <div className="divider-h h-[1px] bg-white/20 origin-left mb-4" />
            <p className="split-text text-[9px] md:text-xs uppercase opacity-60 tracking-widest">
              Visual Experience
            </p>
            <p className="split-text mt-3 text-sm md:text-base leading-relaxed">
              Digital craftsmanship driven by passion and motion geometry.
            </p>
          </div>
        </div>
      </header>

      {/* Images Container */}
      <div className="images-container absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        {imageUrls.map((url, i) => (
          <div
            key={i}
            className="img-card absolute w-32 h-44 sm:w-48 sm:h-64 md:w-64 md:h-80 overflow-hidden rounded-lg shadow-2xl"
          >
            <img
              src={`${url}?auto=format&fit=crop&q=80&w=600`}
              alt="landscape"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <footer className="absolute bottom-8 left-6 lg:left-40 z-20">
        <div className="split-text text-[9px] md:text-xs uppercase opacity-50 tracking-widest mb-1 md:mb-2">
          Scroll to explore
        </div>
        <div className="split-text text-sm md:text-lg font-medium">
          Next Generation Web Design
        </div>
      </footer>

      <style jsx global>{`
        .lineParent {
          overflow: hidden;
        }

        /* The Initial Stack Position */
        .img-card {
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        /* Responsive Grid logic - Keeps your desktop logic but fixes mobile */
        @media (max-width: 768px) {
          .animated-grid .img-card:nth-child(1) {
            top: 15%;
            left: 80%;
            transform: rotate(8deg) scale(0.8);
          }
          .animated-grid .img-card:nth-child(2) {
            top: 70%;
            left: 85%;
            transform: rotate(-5deg) scale(0.8);
          }
          .animated-grid .img-card:nth-child(3) {
            top: 85%;
            left: 45%;
            transform: rotate(3deg) scale(0.8);
          }
          .animated-grid .img-card:nth-child(4) {
            top: 10%;
            left: 20%;
            transform: rotate(-8deg) scale(0.8);
          }
          .animated-grid .img-card:nth-child(5) {
            top: 50%;
            left: 10%;
            transform: rotate(5deg) scale(0.8);
          }
          .animated-grid .img-card:nth-child(6) {
            top: 75%;
            left: 15%;
            transform: rotate(-4deg) scale(0.8);
          }
        }

        @media (min-width: 769px) {
          .animated-grid .img-card:nth-child(1) {
            top: 15%;
            left: 70%;
            transform: rotate(5deg);
          }
          .animated-grid .img-card:nth-child(2) {
            top: 55%;
            left: 80%;
            transform: rotate(-3deg);
          }
          .animated-grid .img-card:nth-child(3) {
            top: 75%;
            left: 40%;
            transform: rotate(2deg);
          }
          .animated-grid .img-card:nth-child(4) {
            top: 10%;
            left: 20%;
            transform: rotate(-5deg);
          }
          .animated-grid .img-card:nth-child(5) {
            top: 40%;
            left: 10%;
            transform: rotate(4deg);
          }
          .animated-grid .img-card:nth-child(6) {
            top: 65%;
            left: 15%;
            transform: rotate(-2deg);
          }
        }
      `}</style>
    </main>
  );
};

export default VantaHero;
