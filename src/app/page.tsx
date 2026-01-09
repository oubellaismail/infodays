"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Parallax = { x: number; y: number };

export default function Home() {
  const [parallax, setParallax] = useState<Parallax>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x, y });
    };

    const reset = () => setParallax({ x: 0, y: 0 });

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseleave", reset);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden text-primary-text">
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-80 w-80 rounded-full bg-primary-highlight/30 blur-[140px]" />
      </div>

      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center"
      >
        <div
          className="mb-10 motion-safe:animate-slide-up"
          style={{
            transform: `translate3d(${parallax.x * 10}px, ${
              parallax.y * 10
            }px, 0)`,
          }}
        >
          <Image
            src="/images/infodays-logo.png"
            alt="Info Days 2025 Logo"
            width={250}
            height={250}
            className="object-contain drop-shadow-[0_0_40px_rgba(255,107,78,0.35)]"
            priority
          />
        </div>

        <div
          className="rounded-3xl bg-white/5 px-8 py-6 backdrop-blur-3xl motion-safe:animate-slide-up [animation-delay:200ms]"
          style={{
            transform: `translate3d(${parallax.x * 6}px, ${
              parallax.y * 6
            }px, 0)`,
          }}
        >
          <h1 className="text-4xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
            Info Days 2025
          </h1>

          <p className="mt-4 text-xl md:text-2xl font-semibold tracking-tighter text-primary-highlight animate-breathe">
            Coming Soon
          </p>
        </div>
      </section>
    </main>
  );
}
