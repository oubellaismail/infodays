import Image from "next/image";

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
        <p className="text-4xl md:text-6xl font-black tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-b from-[#ff8a72] to-[#ff5a3f] drop-shadow-[0_0_24px_rgba(255,107,78,0.75)] animate-breathe motion-safe:animate-slide-up">
          Coming Soon
        </p>

        <div className="motion-safe:animate-slide-up [animation-delay:200ms]">
          <Image
            src="/images/infodays-logo.png"
            alt="Info Days 2025 Logo"
            width={250}
            height={250}
            className="object-contain drop-shadow-[0_0_40px_rgba(255,107,78,0.35)]"
            priority
          />
        </div>

        <h1 className="text-4xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 opacity-90 motion-safe:animate-slide-up [animation-delay:400ms]">
          Info Days 2025
        </h1>
      </section>
    </main>
  );
}
