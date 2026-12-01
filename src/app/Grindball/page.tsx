import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getWebsiteSettings } from "@/lib/getWebsiteSettings";
import { telephoneHref } from "@/lib/websiteSettings";
import styles from "./grind-ball.module.css";

const title = "Grind Ball";
const description = "Take real swings in the cage and play them out in a 3D ballpark. A baseball game built by The Grind Baseball Lab in Venice, Florida.";
const derbyArt = "/grind-ball/derby.webp";
const derbyDescription = "Grind Ball artwork showing a batter finishing a swing under stadium lights";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/Grindball" },
  openGraph: {
    type: "website",
    url: "/Grindball",
    siteName: "The Grind Baseball Lab",
    title,
    description,
    images: [{ url: derbyArt, width: 1440, height: 810, alt: derbyDescription }],
  },
  twitter: { card: "summary_large_image", title, description, images: [derbyArt] },
};

const modes = [
  { name: "Team Game", description: "Set your lineup and take turns at the plate. Your hits put runners on, drive in runs, and decide the game." },
  { name: "Home Run Derby", description: "Pick a park and see who can clear the fence the most. The longest home run breaks a tie." },
  { name: "Target Challenge", description: "Aim for targets around the diamond. Get closer for more points and earn a bonus by hitting the target." },
];

export default async function GrindBallPage() {
  const settings = await getWebsiteSettings();

  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <nav className={styles.shell} aria-label="Grind Ball">
          <Link className={styles.wordmark} href="/Grindball" aria-current="page">GRIND<span>BALL</span></Link>
          <div className={styles.navLinks}>
            <a href="#how-it-plays">How it plays</a>
            <a href="#play">Play at The Grind</a>
          </div>
        </nav>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="game-title">
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>A Grind Baseball Lab original</p>
              <h1 id="game-title">Grind <span>Ball</span></h1>
              <p className={styles.tagline}>Real swings. Real ballgames.</p>
              <p className={styles.bodyCopy}>
                Step into the cage and hit a real baseball. Grind Ball uses your HitTrax swing data to send the ball into a 3D stadium, where fielders react and every hit counts.
              </p>
              <a className={styles.button} href="#play">Ask about playing</a>
              <p className={styles.launch}>Coming soon to The Grind in Venice, Florida</p>
            </div>
            <Image className={styles.heroArt} src={derbyArt} width={1440} height={810}
              sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1280px) 58vw, 748px"
              alt={derbyDescription} preload />
          </div>
        </section>

        <section id="how-it-plays" className={`${styles.shell} ${styles.section}`} aria-labelledby="how-title">
          <div className={styles.gameplay}>
            <figure className={styles.field}>
              <Image src="/grind-ball/field.webp" width={1120} height={630}
                sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1280px) 50vw, 640px"
                alt="Actual Grind Ball game view from behind home plate at Foundry Field" />
              <figcaption>In-game view at Foundry Field</figcaption>
            </figure>
            <div>
              <h2 id="how-title">From the cage to the ballpark</h2>
              <p className={styles.bodyCopy}>
                Watch your grounder find a gap or your fly ball carry to the wall. See your exit velocity, launch angle, and distance on screen, then step back in and see what your next swing can do.
              </p>
            </div>
          </div>
          <ul className={styles.modes} aria-label="Ways to play">
            {modes.map((mode) => (
              <li key={mode.name}>
                <h3>{mode.name}</h3>
                <p>{mode.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="play" className={styles.play} aria-labelledby="play-title">
          <div className={styles.shell}>
            <div>
              <p className={styles.eyebrow}>Play at The Grind</p>
              <h2 id="play-title">Get your lineup together.</h2>
              <p className={styles.bodyCopy}>Ask us about launch availability, sessions, and pricing for your player or team.</p>
              <p className={styles.address}>{settings.address_line1} · {settings.address_line2}</p>
            </div>
            <div className={styles.playLinks}>
              <a className={styles.button} href={telephoneHref(settings.phone)}>Call {settings.phone}</a>
              <Link className={styles.textLink} href="/contact">Contact and directions</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.shell}>
          <Link href="/">The Grind Baseball Lab</Link>
          <a href="https://clubhouse.grindbaseballlab.com/">Player Clubhouse</a>
        </div>
      </footer>
    </div>
  );
}
