import Image from "next/image";
import { Instagram, Linkedin, Mail, MessageSquare } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden text-primary-text">
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-80 w-80 rounded-full bg-primary-highlight/30 blur-[140px]" />
      </div>

      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center gap-12"
      >
        <div className="flex items-center gap-4 motion-safe:animate-slide-up">
          <p className="text-5xl md:text-7xl font-black tracking-[0.3em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b4e] via-[#ff8e7a] to-[#ff6b4e] drop-shadow-[0_0_28px_rgba(255,107,78,0.8)] animate-breathe">
            Coming Soon
          </p>
        </div>
        <div className="motion-safe:animate-slide-up [animation-delay:200ms]">
          <Image
            src="/images/infodays-bg.png"
            alt="Info Days 2025 Logo"
            width={250}
            height={250}
            className="object-contain drop-shadow-[0_0_40px_rgba(255,107,78,0.35)]"
            priority
          />
        </div>

        <div className="flex flex-col items-center gap-3 motion-safe:animate-slide-up [animation-delay:400ms]">
          <div className="relative inline-flex items-start">
            <h1 className="text-3xl md:text-6xl font-semibold tracking-[0.25em] uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 opacity-90">
              Info Days
            </h1>
            <span className="absolute -right-6 -top-3 md:-right-7 md:-top-4 rounded-full border border-[0.5px] border-[#ff6b4e]/50 bg-white/5 px-2 py-0.5 text-[10px] font-bold text-[#ff6b4e] shadow-[0_0_10px_rgba(255,107,78,0.35)] backdrop-blur-sm">
              2ND
            </span>
          </div>
          <p className="text-[10px] md:text-sm font-semibold tracking-[0.2em] md:tracking-[0.25em] uppercase whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 opacity-90">
            Second Edition
          </p>
        </div>
      </section>

      <footer className="absolute bottom-8 w-full px-6 motion-safe:animate-slide-up [animation-delay:600ms]">
        <div className="flex flex-wrap items-center justify-center gap-8 text-xs md:text-sm font-medium text-white/40">
          <a
            href="mailto:contact@infodays.net"
            className="inline-flex items-center gap-2 transition hover:text-primary-highlight"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            contact@infodays.net
          </a>
          <a
            href="https://www.instagram.com/info_day_apps/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-primary-highlight"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            @infodays
          </a>
          <a
            href="https://www.linkedin.com/company/appsclub-ensaa/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-primary-highlight"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            Info Days
          </a>
          <a
            href="https://wa.me/212708788074"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-primary-highlight"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            +212 70-8788074
          </a>
        </div>
      </footer>
    </main>
  );
}
