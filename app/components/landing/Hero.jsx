// "use client";

// import React, { useEffect, useRef } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import SplitText from "gsap/SplitText";

// gsap.registerPlugin(SplitText);

// const Hero = () => {
//   const heroRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // LINE-BASED SPLITS
//       const h1Split = new SplitText(".hero-h1", {
//         type: "lines",
//         linesClass: "line-mask",
//       });

//       const pSplit = new SplitText(".hero-p", {
//         type: "lines",
//         linesClass: "line-mask",
//       });

//       // MASK LINES
//       gsap.set(".line-mask", {
//         overflow: "hidden",
//         display: "block",
//       });

//       // HIDE TEXT INITIALLY (NO FLASH)
//       gsap.set([h1Split.lines, pSplit.lines], {
//         y: 120,
//         opacity: 0,
//       });

//       // BUTTON
//       gsap.set(".hero-button", {
//         scaleX: 0,
//         transformOrigin: "50% 50%",
//       });

//       // IMAGE CURTAIN
//       gsap.set(".hero-image", {
//         clipPath: "inset(0% 0% 100% 0%)",
//       });

//       // UI (NAV + BOTTOM)
//       gsap.set(".hero-ui", { opacity: 0 });

//       const tl = gsap.timeline({
//         defaults: { ease: "power4.out" },
//       });

//       // IMAGE REVEAL
//       tl.to(".hero-image", {
//         clipPath: "inset(0% 0% 0% 0%)",
//         duration: 1.6,
//       });

//       // H1 LINE REVEAL
//       tl.to(
//         h1Split.lines,
//         {
//           y: 0,
//           opacity: 1,
//           duration: 1.1,
//           stagger: 0.12,
//         },
//         "-=1.1"
//       );

//       // P LINE REVEAL (0.3s AFTER H1 STARTS)
//       tl.to(
//         pSplit.lines,
//         {
//           y: 0,
//           opacity: 1,
//           duration: 1,
//           stagger: 0.08,
//         },
//         "-=0.8"
//       );

//       // BUTTON EXPAND
//       tl.to(
//         ".hero-button",
//         {
//           scaleX: 1,
//           duration: 0.8,
//           ease: "power3.out",
//         },
//         "-=0.4"
//       );

//       // UI FADE IN
//       tl.from(
//         ".hero-ui",
//         {
//           opacity: 0,
//           y: 150,
//           duration: 0.8,
//         },
//         "-=0.6"
//       );
//     }, heroRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={heroRef}
//       className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center font-sans text-white"
//     >
//       {/* Background Image */}
//       <div className="absolute inset-0 z-0">
//         <Image
//           src="/hero2.jpg"
//           alt="Fashion brand hero background"
//           fill
//           priority
//           className="object-cover hero-image"
//         />
//         <div className="absolute inset-0 bg-black/40" />
//       </div>

//       {/* Top Navigation */}
//       <nav className="hero-ui absolute top-6 md:top-8 w-full px-6 md:px-12 flex justify-between items-center z-10">
//         <div className="invisible">
//           <div className="h-6 w-6" />
//         </div>

//         <div className="flex flex-col items-center border border-white/40 px-4 py-1 bg-white/10 backdrop-blur-sm">
//           <span className="text-[10px] tracking-[0.25em] font-semibold uppercase">
//             Atelier
//           </span>
//         </div>

//         <button className="flex flex-col gap-1.5">
//           <div className="w-6 h-[1px] bg-white" />
//           <div className="w-6 h-[1px] bg-white" />
//         </button>
//       </nav>

//       {/* Center Content */}
//       <div className="relative z-10 flex flex-col items-center text-center mt-28 md:mt-40 px-6">
//         <h1 className="hero-h1 text-[clamp(2.4rem,6vw,4.6rem)] font-medium tracking-tight leading-[1.05] max-w-4xl">
//           Redefining Modern Elegance
//         </h1>

//         <p className="hero-p mt-4 max-w-xl text-sm md:text-base text-white/80 leading-relaxed">
//           A curated expression of form, texture, and timeless design crafted for
//           those who move with intention.
//         </p>

//         <div className="mt-10 flex flex-col items-center gap-4">
//           <button className="hero-button group relative flex items-center justify-between bg-white text-black pl-8 pr-2 py-2 rounded-full min-w-[180px] md:min-w-[190px] overflow-hidden">
//             <span className="text-sm font-semibold tracking-wide uppercase">
//               Explore Collection
//             </span>
//             <div className="bg-black rounded-full p-2 ml-4">
//               <svg
//                 width="12"
//                 height="12"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="white"
//                 strokeWidth="3"
//               >
//                 <path d="M9 18l6-6-6-6" />
//               </svg>
//             </div>
//           </button>

//           <span className="text-[10px] uppercase tracking-widest opacity-60">
//             New season available
//           </span>
//         </div>
//       </div>

//       {/* Bottom Navigation */}
//       <div className="hero-ui absolute bottom-6 md:bottom-10 w-full px-6 md:px-12 flex justify-between items-end z-10">
//         {/* Left */}
//         <div className="flex items-center gap-4 cursor-pointer">
//           <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-sm">
//             <svg
//               width="16"
//               height="16"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//             >
//               <path d="M15 18l-6-6 6-6" />
//             </svg>
//           </div>
//           <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest">
//             Previous Drop
//           </span>
//         </div>

//         {/* Indicator */}
//         <div className="hidden sm:flex gap-[2px] h-4 items-end mb-3">
//           {[1, 2, 3, 4].map((i) => (
//             <div
//               key={i}
//               className={`w-[2px] bg-white/80 ${
//                 i % 2 === 0 ? "h-full" : "h-1/2"
//               }`}
//             />
//           ))}
//         </div>

//         {/* Right */}
//         <div className="flex items-center gap-4 cursor-pointer text-right">
//           <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest leading-tight">
//             Next <br /> Editorial
//           </span>
//           <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-sm">
//             <svg
//               width="16"
//               height="16"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//             >
//               <path d="M9 18l6-6 6-6" className="rotate-180 origin-center" />
//             </svg>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(SplitText);

const AtelierHero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // LINE-BASED SPLITS
      const h1Split = new SplitText(".hero-h1", {
        type: "lines",
        linesClass: "line-mask",
      });

      const pSplit = new SplitText(".hero-p", {
        type: "lines",
        linesClass: "line-mask",
      });

      // MASK LINES
      gsap.set(".line-mask", {
        overflow: "hidden",
        display: "block",
      });

      // HIDE TEXT INITIALLY
      gsap.set([h1Split.lines, pSplit.lines], {
        y: 50,
        opacity: 0,
      });

      // BUTTON
      gsap.set(".hero-button", {
        scaleX: 0,
        transformOrigin: "50% 50%",
      });

      // IMAGE CURTAIN
      gsap.set(".hero-image", {
        clipPath: "inset(0% 0% 100% 0%)",
      });

      // HEADER & FOOTER (DIRECTIONAL)
      gsap.set(".hero-ui-top", {
        opacity: 0,
        y: -40,
      });

      gsap.set(".hero-ui-bottom", {
        opacity: 0,
        y: 40,
      });

      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      // IMAGE REVEAL
      tl.to(".hero-image", {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.6,
      });

      // H1 REVEAL
      tl.to(
        h1Split.lines,
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.12,
        },
        "-=1.1"
      );

      // P REVEAL
      tl.to(
        pSplit.lines,
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.08,
        },
        "-=0.8"
      );

      // BUTTON
      tl.to(
        ".hero-button",
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.4"
      );

      // HEADER SLIDE DOWN
      tl.to(
        ".hero-ui-top",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.6"
      );

      // FOOTER SLIDE UP
      tl.to(
        ".hero-ui-bottom",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.6"
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center font-sans text-white"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero2.jpg"
          alt="Fashion brand hero background"
          fill
          priority
          className="object-cover hero-image"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Top Navigation */}
      <nav className="hero-ui-top absolute top-6 md:top-8 w-full px-6 md:px-12 flex justify-between items-center z-10">
        <div className="invisible">
          <div className="h-6 w-6" />
        </div>

        <div className="flex flex-col items-center border border-white/40 px-4 py-1 bg-white/10 backdrop-blur-sm">
          <span className="text-[10px] tracking-[0.25em] font-semibold uppercase">
            Atelier
          </span>
        </div>

        <button className="flex flex-col gap-1.5">
          <div className="w-6 h-[1px] bg-white" />
          <div className="w-6 h-[1px] bg-white" />
        </button>
      </nav>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center text-center mt-28 md:mt-40 px-6">
        <h1 className="hero-h1 font-bebas text-[clamp(2.4rem,6vw,4.6rem)] font-medium tracking-tight leading-[1.05] max-w-4xl">
          Redefining Modern Elegance
        </h1>

        <p className="hero-p mt-4 max-w-xl text-sm md:text-base text-white/80 leading-relaxed">
          A curated expression of form, texture, and timeless design crafted for
          those who move with intention.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <button className="hero-button group relative flex items-center justify-between bg-white text-black pl-8 pr-2 py-2 rounded-full min-w-[180px] md:min-w-[190px] overflow-hidden">
            <span className="text-sm font-semibold tracking-wide uppercase">
              Explore Collection
            </span>
            <div className="bg-black rounded-full p-2 ml-4">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </div>
          </button>

          <span className=" hero-p text-[10px] uppercase tracking-widest opacity-60">
            New season available
          </span>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="hero-ui-bottom absolute bottom-6 md:bottom-10 w-full px-6 md:px-12 flex justify-between items-end z-10">
        {/* Left */}
        <div className="flex items-center gap-4 cursor-pointer">
          <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-sm">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </div>
          <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest">
            Previous Drop
          </span>
        </div>

        {/* Indicator */}
        <div className="hidden sm:flex gap-[2px] h-4 items-end mb-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`w-[2px] bg-white/80 ${
                i % 2 === 0 ? "h-full" : "h-1/2"
              }`}
            />
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-4 cursor-pointer text-right">
          <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest leading-tight">
            Next <br /> Editorial
          </span>
          <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-sm">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M9 18l6-6 6-6" className="rotate-180 origin-center" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AtelierHero;
