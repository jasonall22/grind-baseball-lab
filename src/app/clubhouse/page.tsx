import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Grind Ball Clubhouse Coming Soon",
  description: "Create your own player, customize your gear, and see your avatar in 3D with Grind Ball Clubhouse.",
  alternates: { canonical: "/clubhouse" },
};

export default function ClubhousePage() {
  return (
    <section className="bg-[#0a1624] text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-9 px-6 py-14 sm:py-20 lg:grid-cols-[1fr_minmax(0,410px)]">
        <div>
          <p className="mb-3 font-bold uppercase tracking-[0.16em] text-[#ffd578]">Coming soon</p>
          <h1 className="max-w-xl text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl">Grind Ball Clubhouse</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-200">
            Build your player, pick your uniform and batting gear, and see your avatar from every angle in your own 3D locker.
          </p>
          <a href="https://clubhouse.grindbaseballlab.com/"
            className="mt-7 inline-flex min-h-12 items-center rounded-lg bg-[#ffd578] px-6 py-3 font-bold text-[#111d2a] hover:bg-[#ffe7ad]">
            Preview the Clubhouse
          </a>
        </div>
        <div className="w-full max-w-[410px] overflow-hidden rounded-3xl border border-[#496785] bg-[#101e2e]">
          {/* This image is the real Clubhouse avatar preview. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://clubhouse.grindbaseballlab.com/clubhouse-art/gear-preview.webp" width={420} height={450}
            alt="A Grind Ball player wearing a batting helmet and eye black" className="aspect-[14/15] h-auto w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
