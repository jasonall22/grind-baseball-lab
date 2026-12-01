// src/app/page.tsx

import { preload } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import { getInitialHeroData } from "@/lib/getHeroData";
import NewsUpdatesSection from "@/components/NewsUpdatesSection";
import OurTrainingFacilitySection from "@/components/OurTrainingFacilitySection";
import PricingSection from "@/components/PricingSection";
import BecomeMemberSection from "@/components/BecomeMemberSection";
import TrainersSection from "@/components/TrainersSection";
import LocalSeoSection from "@/components/LocalSeoSection";
import { getWebsiteSettings } from "@/lib/getWebsiteSettings";
import { telephoneHref } from "@/lib/websiteSettings";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "SportsActivityLocation"],
  "@id": "https://www.grindbaseballlab.com/#localbusiness",
  name: "The Grind Baseball Lab",
  url: "https://www.grindbaseballlab.com",
  logo: "https://www.grindbaseballlab.com/logo.png",
  image: "https://www.grindbaseballlab.com/logo.png",
  description:
    "Indoor baseball training facility in Venice, Florida offering batting cages, hitting training, HitTrax, lessons, camps, and baseball coaching.",
  telephone: "+19413077362",
  email: "info@grindbaseballlab.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "613 Cypress Ave",
    addressLocality: "Venice",
    addressRegion: "FL",
    postalCode: "34285",
    addressCountry: "US",
  },
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=The%20Grind%20Baseball%20Lab%2C%20613%20Cypress%20Ave%2C%20Venice%2C%20FL%2034285",
  areaServed: [
    { "@type": "City", name: "Venice" },
    { "@type": "City", name: "Englewood" },
    { "@type": "City", name: "North Port" },
    { "@type": "City", name: "Sarasota" },
  ],
  sameAs: ["https://www.facebook.com/profile.php?id=61568109854345"],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Indoor baseball cage rentals",
        serviceType: "Baseball cages",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Hitting training and baseball lessons",
        serviceType: "Baseball coaching",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "HitTrax batting cage training",
        serviceType: "Baseball training",
      },
    },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.grindbaseballlab.com/#website",
  name: "The Grind Baseball Lab",
  url: "https://www.grindbaseballlab.com",
  publisher: {
    "@id": "https://www.grindbaseballlab.com/#localbusiness",
  },
};

export default async function HomePage() {
  const [heroData, settings] = await Promise.all([getInitialHeroData(), getWebsiteSettings()]);
  const businessJsonLd = {
    ...localBusinessJsonLd,
    name: settings.site_name,
    telephone: telephoneHref(settings.phone).slice(4),
    email: settings.email,
    address: { ...localBusinessJsonLd.address, streetAddress: settings.address_line1 },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${settings.site_name}, ${settings.address_line1}, ${settings.address_line2}`)}`,
    sameAs: [settings.facebook_url],
  };
  const firstHeroImage = heroData.slides.find((slide) => slide.image_url)?.image_url;

  if (firstHeroImage) {
    preload(firstHeroImage, { as: "image", fetchPriority: "high" });
  }

  return (
    <div className="bg-white text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <HeroSlider initialData={heroData} />

      <section aria-labelledby="grind-ball-promo" className="border-y border-[#294763] bg-[#0e2032] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 py-8 md:grid-cols-[minmax(0,320px)_1fr] md:gap-8">
          <Image src="/grind-ball/derby.webp" width={1440} height={810} alt="Grind Ball batter under the stadium lights"
            sizes="(max-width: 495px) calc(100vw - 48px), (max-width: 767px) 448px, 320px"
            className="h-auto w-full max-w-md rounded-lg border border-[#3a5775]" />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#ffd578]">Coming soon to The Grind</p>
            <h2 id="grind-ball-promo" className="mt-1 text-3xl font-extrabold">Grind Ball</h2>
            <p className="mt-2 max-w-lg text-base text-slate-200">
              Hit real baseballs in our cages and watch your swings play out in a 3D ballpark. Built here at The Grind Baseball Lab.
            </p>
            <Link href="/Grindball" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#ffd578] px-5 font-bold text-[#111d2a] hover:bg-[#ffe7ad]">
              Explore Grind Ball
            </Link>
          </div>
        </div>
      </section>

      {/* NEWS AND UPDATES */}
      <NewsUpdatesSection />

      {/* OUR TRAINING FACILITY */}
      <OurTrainingFacilitySection />

      {/* LOCAL BASEBALL TRAINING */}
      <LocalSeoSection />

      {/* PRICING */}
      <PricingSection />

      {/* BECOME A MEMBER */}
      <BecomeMemberSection />

      {/* TRAINERS */}
      <TrainersSection />
    </div>
  );
}
