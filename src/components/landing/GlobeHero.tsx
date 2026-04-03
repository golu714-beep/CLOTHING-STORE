"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const DATA = [
  {
    place: "LIMITLESS ARCHIVE",
    title: "TRIBAL",
    title2: "HOODIE",
    description:
      "Oversized 450gsm heavyweight cotton featuring a custom acid wash finish and dropped shoulders for the ultimate architectural drape. Built for the streets, designed for the bold.",
    image: "/images/landing/vivisu-toglasu.jpg",
  },
  {
    place: "NEW SILHOUETTES",
    title: "FIGURE",
    title2: "DENIM",
    description:
      "Wide-leg architectural denim with high-contrast materiality. A reimagining of street staples that defies conventional proportions and embraces the future.",
    image: "/images/landing/womens-hero.jpg",
  },
  {
    place: "HIGH-SPEED DROPS",
    title: "MOTOR",
    title2: "JACKET",
    description:
      "Vintage-style racing bomber featuring custom embroidered patches and contrast piping. A boxy, retro-futuristic fit that captures the energy of the track.",
    image: "/images/landing/motor-jacket.jpg",
  },
  {
    place: "CORE ESSENTIALS",
    title: "TECHNICAL",
    title2: "CARGO",
    description:
      "Multi-pocket tactical transitions. Technical nylon with adjustable bungee cords and a water-resistant finish for the modern urban explorer.",
    image: "/images/landing/farmanoo.jpg",
  },
  {
    place: "ANIME COLLAB",
    title: "CYBER",
    title2: "PULSE",
    description:
      "Heavy-distressed denim jacket with signature anime-inspired gunmetal hardware and custom distressing. The pulse of the digital underground.",
    image: "/images/landing/anime-hero.jpg",
  },
  {
    place: "THE COLLECTIVE",
    title: "HYPER",
    title2: "TEAM",
    description:
      "Join the wave. We are not just a brand; we are a community of creators and rebels pushing the boundaries of the digital generation.",
    image: "/images/landing/jersey-team.jpg",
  },
];

export function GlobeHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [detailsEven, setDetailsEven] = useState(true);
  const [order, setOrder] = useState([0, 1, 2, 3, 4, 5]);

  const orderRef = useRef(order);
  const detailsEvenRef = useRef(detailsEven);

  useEffect(() => {
    orderRef.current = order;
  }, [order]);

  useEffect(() => {
    detailsEvenRef.current = detailsEven;
  }, [detailsEven]);

  const ease = "expo.out";
  const slideEase = "expo.inOut";

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const height = window.innerHeight;
      const width = window.innerWidth;
      
      // Responsive offsets
      const isMobile = width < 768;
      const cardWidth = isMobile ? 160 : 280;
      const cardHeight = isMobile ? 240 : 420;
      const gap = isMobile ? 15 : 40;
      const numberSize = isMobile ? 30 : 50;
      
      const offsetTop = isMobile ? height - 300 : height - 520;
      const offsetLeft = isMobile ? (width - cardWidth) / 2 : width - 850;

      const loadImages = async () => {
        const promises = DATA.map(({ image }) => {
          return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = image;
          });
        });
        return Promise.all(promises);
      };

      const init = () => {
        const active = orderRef.current[0];
        const rest = orderRef.current.slice(1);
        const detailsActive = detailsEvenRef.current
          ? "#details-even"
          : "#details-odd";
        const detailsInactive = detailsEvenRef.current
          ? "#details-odd"
          : "#details-even";


        gsap.set(`#card${active}`, {
          x: 0,
          y: 0,
          width: width,
          height: height,
          zIndex: 10,
          borderRadius: 0,
        });

        gsap.set(`#card-content-${active}`, { x: 0, y: 0, opacity: 0 });
        gsap.set(`#overlay-${active}`, { opacity: 1 });
        gsap.set(detailsActive, { opacity: 0, zIndex: 22, x: -200 });
        gsap.set(detailsInactive, { opacity: 0, zIndex: 12 });


        rest.forEach((i, index) => {
          gsap.set(`#card${i}`, {
            x: offsetLeft + 400 + index * (cardWidth + gap),
            y: offsetTop,
            width: cardWidth,
            height: cardHeight,
            zIndex: 30,
            borderRadius: 10,
          });
          gsap.set(`#card-content-${i}`, {
            x: offsetLeft + 400 + index * (cardWidth + gap),
            zIndex: 40,
            y: offsetTop + cardHeight - 100,
          });
        });

        gsap.set(".cover", { x: 0 });

        gsap.to(".cover", {
          x: width + 400,
          delay: 0.5,
          duration: 1.5,
          ease: "expo.inOut",
          onComplete: () => {
            setTimeout(loop, 500);
          },
        });

        const startDelay = 0.6;
        rest.forEach((i, index) => {
          gsap.to(`#card${i}`, {
            x: offsetLeft + index * (cardWidth + gap),
            zIndex: 30,
            ease: "sine.inOut",
            delay: startDelay + 0.05 * index,
          });
          gsap.to(`#card-content-${i}`, {
            x: offsetLeft + index * (cardWidth + gap),
            zIndex: 40,
            ease: "sine.inOut",
            delay: startDelay + 0.05 * index,
          });
        });

        gsap.to(detailsActive, {
          opacity: 1,
          x: 0,
          ease: "sine.inOut",
          delay: startDelay,
        });
      };

      const step = () => {
        const currentOrder = [...orderRef.current];
        const active = currentOrder.shift()!;
        currentOrder.push(active);
        const nextDetailsEven = !detailsEvenRef.current;

        setOrder(currentOrder);
        setDetailsEven(nextDetailsEven);

        return new Promise<void>((resolve) => {
          const detailsActive = nextDetailsEven
            ? "#details-even"
            : "#details-odd";
          const detailsInactive = nextDetailsEven
            ? "#details-odd"
            : "#details-even";

          gsap.set(detailsActive, { zIndex: 22 });
          gsap.to(detailsActive, {
            opacity: 1,
            delay: 0.4,
            ease: "sine.inOut",
          });

          [".text", ".title-1", ".title-2", ".desc", ".cta"].forEach(
            (sel, idx) => {
              gsap.fromTo(
                `${detailsActive} ${sel}`,
                { y: 100, opacity: 0, filter: "blur(10px)" },
                {
                  y: 0,
                  opacity: 1,
                  filter: "blur(0px)",
                  delay: 0.2 + idx * 0.1,
                  duration: 1.2,
                  ease: "expo.out",
                },
              );
            },
          );

          gsap.set(detailsInactive, { zIndex: 12 });
          const [newActive, ...rest] = currentOrder;
          const prv = rest[rest.length - 1];

          gsap.set(`#card${prv}`, { zIndex: 10 });
          gsap.set(`#card${newActive}`, { zIndex: 20 });
          gsap.to(`#card${prv}`, {
            scale: 1.5,
            ease: "expo.inOut",
            duration: 1.5,
          });

          gsap.to(`#card-content-${newActive}`, {
            y: offsetTop + cardHeight - 10,
            opacity: 0,
            duration: 0.5,
            ease: "expo.out",
          });



          gsap.to(`#card${newActive}`, {
            x: 0,
            y: 0,
            width: width,
            height: height,
            borderRadius: 0,
            duration: 1.5,
            ease: "expo.inOut",
            onStart: () => {
              gsap.to(`#overlay-${newActive}`, { opacity: 1, duration: 1.2, ease: "expo.inOut" });
              gsap.to(`#overlay-${prv}`, { opacity: 0, duration: 1.2, ease: "expo.inOut" });
              
              // Fade in new technical specs
              gsap.fromTo(".tech-spec", 
                { opacity: 0, y: 10 },
                { opacity: 0.4, y: 0, duration: 1, delay: 1 }
              );
            },
            onComplete: () => {
              const xNew = offsetLeft + (rest.length - 1) * (cardWidth + gap);
              
              gsap.to("#pagination", {
                opacity: 1,
                duration: 0.8,
                ease: "expo.out",
                delay: 0.2
              });

              gsap.set(`#card${prv}`, {
                x: xNew,
                y: offsetTop,
                width: cardWidth,
                height: cardHeight,
                zIndex: 30,
                borderRadius: 10,
                scale: 1,
              });

              gsap.set(`#card-content-${prv}`, {
                x: xNew,
                y: offsetTop + cardHeight - 100,
                opacity: 1,
                zIndex: 40,
              });

              gsap.set(detailsInactive, { opacity: 0 });
              resolve();
            },
          });

          rest.forEach((i, index) => {
            if (i !== prv) {
              const xNew = offsetLeft + index * (cardWidth + gap);
              gsap.set(`#card${i}`, { zIndex: 30 });
              gsap.to(`#card${i}`, {
                x: xNew,
                y: offsetTop,
                width: cardWidth,
                height: cardHeight,
                ease: "sine.inOut",
                duration: 1.2,
                delay: 0.1 * (index + 1),
              });

              gsap.to(`#card-content-${i}`, {
                x: xNew,
                y: offsetTop + cardHeight - 100,
                opacity: 1,
                zIndex: 40,
                ease: "sine.inOut",
                duration: 1.2,
                delay: 0.1 * (index + 1),
              });
            }
          });
        });
      };

      const loop = async () => {
        if (!containerRef.current) return;
        await new Promise((resolve) => setTimeout(resolve, 4000));
        await step();
        loop();
      };

      const start = async () => {
        await loadImages();
        init();
      };

      start();
    },
    { scope: containerRef },
  );

  const activeData = DATA[order[0]];

  return (
    <div
      ref={containerRef}
      className="globe-express relative w-full h-screen overflow-hidden bg-black"
    >
      {/* Scanning Laser Animation */}
      <div className="scanner-line"></div>

      {/* Cyber Corner Markers */}
      <div className="corner-marker corner-tl"></div>
      <div className="corner-marker corner-tr"></div>
      <div className="corner-marker corner-bl"></div>
      <div className="corner-marker corner-br"></div>

      {/* Floating Technical Detailing */}
      <div className="absolute top-32 left-12 z-50 pointer-events-none hidden md:block">
        <div className="tech-spec flex flex-col gap-1 opacity-40">
          <span className="text-[10px] font-mono text-primary font-bold tracking-[0.3em] glow-primary">LOC // 40.7128° N</span>
          <span className="text-[9px] font-mono text-white/40 uppercase">System Active // V.2.06</span>
        </div>
      </div>

      <div id="demo">
        {DATA.map((item, index) => (
          <div
            key={index}
            className="card group"
            id={`card${index}`}
            style={{ backgroundImage: `url(${item.image})` }}
          >
            {/* Dark Overlay for Text Visibility */}
            <div className="absolute inset-0 bg-black/40 group-[.active]:bg-black/20" />
            <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/20 to-transparent group-[.active]:opacity-100 opacity-0 transition-opacity duration-1000" id={`overlay-${index}`} />
          </div>
        ))}
        {DATA.map((item, index) => (
          <div
            key={index}
            className="card-content"
            id={`card-content-${index}`}
          >
            <div className="content-start"></div>
            <div className="content-place">{item.place}</div>
            <div className="content-title-1 font-oswald tracking-tight">
              {item.title}
            </div>
            <div className="content-title-2 font-oswald tracking-tight">
              {item.title2}
            </div>
          </div>
        ))}
      </div>

      <div className="details" id="details-even">
        <div className="place-box">
          <div className="text text-[10px] md:text-sm">{activeData.place}</div>
        </div>
        <div className="title-box-1">
          <div className="title-1 text-5xl md:text-8xl font-oswald">{activeData.title}</div>
        </div>
        <div className="title-box-2">
          <div className="title-2 text-5xl md:text-8xl font-oswald">{activeData.title2}</div>
        </div>
        <div className="desc text-xs md:text-base max-w-[85vw] md:max-w-[450px] leading-relaxed">{activeData.description}</div>
      </div>

      <div className="details" id="details-odd" style={{ opacity: 0 }}>
        <div className="place-box">
          <div className="text text-[10px] md:text-sm">{activeData.place}</div>
        </div>
        <div className="title-box-2">
          <div className="title-2 text-5xl md:text-8xl font-oswald">{activeData.title2}</div>
        </div>
        <div className="desc text-xs md:text-base max-w-[85vw] md:max-w-[450px] leading-relaxed">{activeData.description}</div>
      </div>


      <div className="cover"></div>
    </div>
  );
}
