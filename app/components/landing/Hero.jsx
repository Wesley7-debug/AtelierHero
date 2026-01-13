// export default function Hero() {
//   return (
//     <main className="relative h-dvh w-full overflow-hidden bg-black text-white">
//       {/* Background Video */}
//       <video
//         autoPlay
//         loop
//         muted
//         playsInline
//         className="absolute inset-0 h-full w-full object-cover"
//       >
//         <source src="/videos/hero.mp4" type="video/mp4" />
//       </video>

//       {/* Dark overlay */}
//       <div className="absolute inset-0 bg-black/35 z-10" />

//       {/* Header */}
//       <nav className="relative z-30 flex justify-between px-6 pt-6 md:px-12 md:pt-10">
//         <div className="bg-white px-4 py-2">
//           <span className="block text-2xl md:text-3xl font-black tracking-tight text-black">
//             R<sup className="ml-0.5 text-[10px] md:text-xs align-super">®</sup>
//           </span>
//         </div>

//         <button className="bg-white p-3 text-black">
//           <svg
//             width="22"
//             height="16"
//             className="md:w-[26px] md:h-[18px]"
//             viewBox="0 0 26 18"
//             fill="none"
//           >
//             <path
//               d="M0 2H26M0 9H26M0 16H26"
//               stroke="currentColor"
//               strokeWidth="2.5"
//             />
//           </svg>
//         </button>
//       </nav>

//       {/* Content Section - Adjusted for bottom alignment on mobile */}
//       <section className="relative z-20 flex h-[calc(100dvh-100px)] flex-col justify-end px-6 pb-24 md:h-auto md:mt-[13vh] md:block md:px-12 md:pb-0">
//         {/* Paragraph */}
//         <p className="max-w-[240px] text-[18px] leading-[1.2] md:max-w-[270px] md:text-[17px] md:leading-[1.25]">
//           We design visual identities that cut through the noise and make brands
//           unforgettable.
//         </p>

//         {/* Headline */}
//         <div className="relative mt-4 md:mt-6">
//           <h1 className="font-bebas uppercase tracking-[-0.05em] text-[40vw] leading-[0.8] md:text-[35vw] md:leading-[0.85]">
//             Bold
//           </h1>

//           {/* Script overlay - Adjusted position for mobile layout */}
//           <span className="absolute left-[10vw] top-[-10%] font-script text-brand-mint text-[56px] italic md:left-[12vw] md:top-[35%] md:text-[110px]">
//             ideas
//           </span>
//         </div>
//       </section>

//       {/* Scroll Indicator */}
//       <div className="absolute bottom-8 right-8 z-30 md:bottom-12 md:right-12">
//         <svg
//           width="20"
//           height="54"
//           className="md:w-[24px] md:h-[64px]"
//           viewBox="0 0 24 64"
//           fill="none"
//         >
//           <path
//             d="M12 0V56M12 56L5 49M12 56L19 49"
//             stroke="white"
//             strokeWidth="1.5"
//           />
//         </svg>
//       </div>
//     </main>
//   );
// }

"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText"; // Assuming Club GSAP

gsap.registerPlugin(SplitText);

export default function ImpactHero() {
  const container = useRef(null);
  const videoRef = useRef(null);
  const pRef = useRef(null);
  const ideasRef = useRef(null);
  const boldRef = useRef(null);
  const arrowRef = useRef(null);
  const navRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });

      // 1. Initial State
      gsap.set([ideasRef.current, boldRef.current, pRef.current], {
        opacity: 1,
      });

      const pSplit = new SplitText(pRef.current, { type: "words" });
      const ideasSplit = new SplitText(ideasRef.current, { type: "chars" });
      const boldSplit = new SplitText(boldRef.current, { type: "chars" });

      // Set initial positions for splits
      gsap.set(ideasSplit.chars, { y: -200, opacity: 0 });
      gsap.set(boldSplit.chars, { y: 100, opacity: 0 });
      gsap.set(navRef.current, { scaleY: 0, transformOrigin: "top" });
      gsap.set(arrowRef.current, { drawSVG: "0%" }); // Requires DrawSVGPlugin or manual strokeDash

      // 2. The Animation Sequence
      tl.to(videoRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.8,
        ease: "expo.inOut",
        startAt: { clipPath: "polygon(45% 45%, 55% 45%, 55% 55%, 45% 55%)" },
      })
        .to(navRef.current, { scaleY: 1, duration: 1.4, delay: 0.8 }, "<0.5")
        .from(
          pSplit.words,
          {
            opacity: 0,
            y: 10,
            stagger: 0.05,
            duration: 0.8,
          },
          "<"
        )

        // 4. Reveal "ideas" (blue mint)
        .to(
          ideasSplit.chars,
          {
            y: 0,
            opacity: 1,
            stagger: 0.4,
            duration: 1.2,
            ease: "back.out(1.7)",
          },
          "< 0.3"
        )

        // 5. Reveal "Bold" (H1) with 1s delay after ideas
        .to(
          boldSplit.chars,
          {
            y: 0,
            opacity: 1,
            stagger: 0.32,
            duration: 1,
            ease: "expo.out",
          },
          "< 1"
        )

        // 6. Draw Arrow (starts after 'l' in bold animates)
        // We target a specific index or just offset the start
        .fromTo(
          arrowRef.current,
          { strokeDasharray: 100, strokeDashoffset: 100 },
          { strokeDashoffset: 0, duration: 1, ease: "power2.out" },
          "<0.5"
        );
    },
    { scope: container }
  );

  return (
    <main
      ref={container}
      className="relative h-dvh w-full overflow-hidden bg-black text-white"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: "polygon(45% 45%, 55% 45%, 55% 55%, 45% 55%)" }}
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/35 z-10" />

      {/* Header */}
      <nav
        ref={navRef}
        className="relative z-30 flex justify-between px-6 pt-6 md:px-12 md:pt-10"
      >
        <div className="bg-white px-4 py-2">
          <span className="block text-2xl md:text-3xl font-black tracking-tight text-black">
            R<sup className="ml-0.5 text-[10px] md:text-xs align-super">®</sup>
          </span>
        </div>
        <button className="bg-white p-3 text-black">
          <svg width="22" height="16" viewBox="0 0 26 18" fill="none">
            <path
              d="M0 2H26M0 9H26M0 16H26"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
        </button>
      </nav>

      <section className="relative z-20 flex h-[calc(100dvh-100px)] flex-col justify-end px-6 pb-24 md:h-auto md:mt-[13vh] md:block md:px-12 md:pb-0">
        <p
          ref={pRef}
          className="max-w-[240px] text-[18px] leading-[1.2] md:max-w-[270px] md:text-[17px] md:leading-[1.25] opacity-0"
        >
          We design visual identities that cut through the noise and make brands
          unforgettable.
        </p>

        <div className="relative mt-4 md:mt-6">
          <h1
            ref={boldRef}
            className="font-bebas uppercase tracking-[-0.05em] text-[40vw] leading-[0.8] md:text-[35vw] md:leading-[0.85] opacity-0"
          >
            Bold
          </h1>
          <span
            ref={ideasRef}
            className="absolute left-[10vw] top-[-10%] font-script text-[#98FFED] text-[56px] italic md:left-[12vw] md:top-[35%] md:text-[110px] opacity-0"
          >
            ideas
          </span>
        </div>
      </section>

      <div className="absolute bottom-8 right-8 z-30 md:bottom-12 md:right-12">
        <svg width="20" height="54" viewBox="0 0 24 64" fill="none">
          <path
            ref={arrowRef}
            d="M12 0V56M12 56L5 49M12 56L19 49"
            stroke="white"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </main>
  );
}
