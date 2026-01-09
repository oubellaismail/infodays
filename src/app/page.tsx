import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-primary-background text-primary-text">
      <section
        id="hero"
        className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      >
        <div className="mb-8 motion-safe:animate-slide-up">
          <Image
            src="/images/infodays-logo.png"
            alt="Info Days 2025 Logo"
            width={250}
            height={250}
            className="object-contain"
            priority
          />
        </div>

        <h1 className="text-4xl md:text-7xl font-black tracking-tighter motion-safe:animate-slide-up [animation-delay:120ms]">
          Info Days 2025
        </h1>

        <p className="mt-4 text-xl md:text-2xl font-semibold text-primary-highlight motion-safe:animate-slide-up [animation-delay:240ms]">
          Coming Soon
        </p>
      </section>
    </main>
  );
}
