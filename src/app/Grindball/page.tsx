import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getWebsiteSettings } from "@/lib/getWebsiteSettings";
import { telephoneHref } from "@/lib/websiteSettings";
import styles from "./grind-ball.module.css";

const title = "Grind Ball";
const description = "Take real swings in the cage and play them out in a 3D ballpark. A baseball game built by The Grind Baseball Lab in Venice, Florida.";
const currentImages = "/grind-ball/current-players";
const celebrationImage = `${currentImages}/home-run-celebration.webp`;
const celebrationDescription = "Grind Ball teammates cheer for the hitter at home plate after a home run";
const playerPortraits = ["015", "037", "052", "094", "099", "114"];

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
    images: [{ url: celebrationImage, width: 1440, height: 810, alt: celebrationDescription }],
  },
  twitter: { card: "summary_large_image", title, description, images: [celebrationImage] },
};

const modes = [
  { name: "Team Game", description: "Set your lineup and take turns at the plate. Your hits put runners on, drive in runs, and decide the game." },
  { name: "Home Run Derby", description: "Pick a park and see who can clear the fence the most. The longest home run breaks a tie." },
  { name: "Target Challenge", description: "Aim for targets around the diamond. Get closer for more points and earn a bonus by hitting the target." },
];

const gameplay = [
  { file: "home-run-fireworks", caption: "Home run fireworks", alt: "Colorful in-game fireworks burst over the outfield after a home run" },
  { file: "throw-to-first", caption: "Make the throw", alt: "An infielder makes a throw across the diamond" },
  { file: "play-at-first", caption: "Race to the bag", alt: "The first baseman and batter-runner converge at first base" },
];

const gear = [
  { file: "current-players/sunglasses", name: "Sunglasses", detail: "Grind Beacon Shades", alt: "Grind Beacon sunglasses from the Clubhouse" },
  { file: "gear-catalog-sliding-mitt", name: "Sliding mitt", detail: "Ice Storm mitt · 10 hits", alt: "Ice blue sliding mitt with a black wrist strap and white chevrons" },
  { file: "gear-catalog-necklace", name: "Necklace", detail: "Gold or silver in the Clubhouse", alt: "Gold chain necklace" },
  { file: "gear-catalog-cleats", name: "Cleats", detail: "Team colors or a custom finish", alt: "A pair of white cleats with gold accents" },
  { file: "gear-catalog-fielding-glove", name: "Custom fielding glove", detail: "Natural tan, walnut, midnight, or oxblood", alt: "Open tan fielding glove with a webbed pocket" },
  { file: "gear-catalog-bats", name: "Bats", detail: "Maple, black, or crimson in the Clubhouse", alt: "Three bats with maple, black, and crimson barrels" },
  { file: "gear-catalog-batting-gloves", name: "Batting gloves", detail: "Gold Stitch gloves · 10 total bases", alt: "Black batting gloves with gold stitching" },
  { file: "current-players/helmet", name: "Batting helmet", detail: "Grind Furnace Nine Yard Helmet", alt: "Grind Furnace Nine Yard batting helmet from the Clubhouse" },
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
            <a href="#player-and-gear">Player &amp; gear</a>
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
            <figure className={styles.heroFrame}>
              <Image className={styles.heroArt} src={celebrationImage} width={1440} height={810}
                sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1280px) 58vw, 748px"
                alt={celebrationDescription} preload />
              <figcaption>Home run celebration at Sunset Park</figcaption>
            </figure>
          </div>
        </section>

        <section id="how-it-plays" className={`${styles.shell} ${styles.section}`} aria-labelledby="how-title">
          <h2 id="how-title">See the action up close</h2>
          <p className={styles.sectionLead}>
            Clear the fence and watch the fireworks. On a close play, follow the throw and the runner to first. See your exit velocity, launch angle, and distance on screen.
          </p>
          <div className={styles.gameplay}>
            {gameplay.map((shot) => (
              <figure className={styles.field} key={shot.file}>
                <Image src={`${currentImages}/${shot.file}.webp`} width={960} height={540}
                  sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1280px) 33vw, 404px" alt={shot.alt} />
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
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

        <section id="player-and-gear" className={styles.progression} aria-labelledby="player-title">
          <div className={`${styles.shell} ${styles.section}`}>
            <h2 id="player-title">Build your player. Earn your gear.</h2>
            <p className={styles.sectionLead}>
              Create a player that looks like you, then put them in the lineup. Hits in team games and tournaments count toward achievements for saved players.
            </p>
            <div className={styles.progressViews}>
              <figure className={styles.field}>
                <div className={styles.playerPortraits}>
                  {playerPortraits.map((number) => (
                    <Image key={number} src={`${currentImages}/player-${number}.webp`} width={400} height={400}
                      sizes="(max-width: 700px) 28vw, (max-width: 1280px) 16vw, 200px"
                      alt={`Clubhouse player face ${number}`} />
                  ))}
                </div>
                <figcaption>Choose your player’s look in the Clubhouse locker.</figcaption>
              </figure>
              <figure className={styles.field}>
                <Image className={styles.battingView} src={`${currentImages}/clubhouse-at-bat.webp`} width={672} height={420}
                  sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1280px) 50vw, 610px"
                  alt="A Clubhouse player wearing her selected face and holding a bat in the batter’s box" />
                <figcaption>Check in to bring your Clubhouse player to the plate.</figcaption>
              </figure>
            </div>
            <h3 className={styles.gearTitle}>The gear lineup</h3>
            <ul className={styles.rewards} aria-label="Gear lineup">
              {gear.map((item) => (
                <li key={item.file}>
                  <Image src={`/grind-ball/${item.file}.webp`} width={560} height={560}
                    sizes="(max-width: 700px) 45vw, (max-width: 1280px) 24vw, 295px" alt={item.alt} />
                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a className={styles.textLink} href="https://clubhouse.grindbaseballlab.com/">Explore the player Clubhouse</a>
          </div>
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
