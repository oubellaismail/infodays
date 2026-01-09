import Image from "next/image";
import Countdown from "@/components/countdown";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-primary-background text-primary-text">
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-background to-primary-section z-0" />

        <div className="container mx-auto z-10 flex flex-col items-center text-center">
          <div className="mb-8 motion-safe:animate-slide-up">
            <Image
              src="/images/infodays-logo.png"
              alt="Info Days Logo"
              width={250}
              height={250}
              className="object-contain"
              priority
            />
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 motion-safe:animate-slide-up [animation-delay:120ms]">
            Info Days 2025
          </h1>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-4 text-primary-highlight motion-safe:animate-slide-up [animation-delay:240ms]">
            April 19 &amp; 20
          </h2>

          <p className="text-xl md:text-2xl mb-10 text-primary-subtext motion-safe:animate-slide-up [animation-delay:360ms]">
            ENSA Agadir × Code212 × AppsClub
          </p>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdTsTWaRaPqcCLLI7j3X-zieYMj9IKgcdmyodeKL995qvo_fQ/viewform?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mb-16 motion-safe:animate-slide-up [animation-delay:480ms]"
          >
            Register for South Coding Cup
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </a>

          <div className="motion-safe:animate-slide-up [animation-delay:600ms]">
            <Countdown targetISO="2026-02-01T10:00:00+01:00" />
          </div>
        </div>
      </section>
    </main>
  );
}
