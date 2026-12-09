import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getWebsiteSettings } from "@/lib/getWebsiteSettings";
import { telephoneHref } from "@/lib/websiteSettings";
import styles from "./grind-ball.module.css";

const title = "Grind Ball";
const description = "Hit a real baseball and watch the play unfold in a 3D ballpark. Play full games, Home Run Derby, and Target Challenge at The Grind Baseball Lab in Venice, Florida.";
const clubhouse = "https://clubhouse.grindbaseballlab.com";
const signup = `${clubhouse}/signup`;
const login = `${clubhouse}/login`;
const currentImages = "/grind-ball/current-players";
const celebrationImage = `${currentImages}/sunset-park-celebration-2560.webp`;
const celebrationSources = [832, 1440, 2560]
  .map((width) => `${currentImages}/sunset-park-celebration-${width}.webp ${width}w`)
  .join(", ");
const celebrationSizes = "(max-width: 820px) calc(100vw - 40px), (max-width: 1280px) 58vw, 748px";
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
    images: [{ url: celebrationImage, width: 2560, height: 1440, alt: celebrationDescription }],
  },
  twitter: { card: "summary_large_image", title, description, images: [celebrationImage] },
};

const modes = [
  { name: "Full Baseball Games", image: "/grind-ball/play-modes/team-game.webp", alt: "A batter steps to the plate with the live game score displayed above the field", description: "Set a lineup and take turns at the plate. Put runners on, drive them in, and see if your team can hold the lead through the final inning." },
  { name: "Home Run Derby", image: `${currentImages}/home-run-fireworks.webp`, alt: "Fireworks over the outfield after a solo home run in Grind Ball", description: "Pick a park and see who can clear the fence the most. If you tie, the longest home run wins." },
  { name: "Target Challenge", image: "/grind-ball/play-modes/target-challenge.webp", alt: "A red target cone stretches across the outfield in Target Challenge", description: "The target moves across the field over 10 swings. Hit to the pull side and opposite field, and score the most points near the center of the cone." },
];

const steps = [
  { title: "Take a real swing", description: "Step into the HitTrax cage at The Grind and hit a real baseball." },
  { title: "Watch the play", description: "HitTrax tracks where and how hard you hit the ball. Grind Ball sends it into the 3D stadium, where fielders react and runners advance." },
  { title: "See your numbers", description: "Check exit velocity, launch angle, and distance on screen so you can see what changed from swing to swing." },
];

const gear = [
  { file: "tailgate-bat", name: "Grind Archive Tailgate Bat", detail: "Dawn Drill", alt: "A teal bat with a dark grip" },
  { file: "clamp-glove", name: "Grind Clamp Glove", detail: "Cage Lights", alt: "A purple fielding glove with gold laces and trim" },
  { file: "water-tower-helmet", name: "Grind Water Tower Yard Helmet", alt: "A bright blue batting helmet with a single ear guard" },
  { file: "railstep-cleats", name: "Grind Railstep Cleats", detail: "Cage Lights", alt: "A pair of gray cleats with orange soles" },
  { file: "skimmer-mitt", name: "Grind Skimmer Sliding Mitt", detail: "Late Shift", alt: "A blue sliding mitt with a light emblem on the palm" },
  { file: "tack-batting-gloves", name: "Grind Tack Batting Gloves", detail: "Double Shift", alt: "A red and teal batting glove with a white dot pattern" },
  { file: "sightline-shades", name: "Grind Sightline Shades", detail: "Late Shift", alt: "Wraparound sunglasses with red trim and blue-green lenses" },
  { file: "anchor-chain", name: "Grind Anchor Chain", detail: "Double Shift", alt: "A blue and silver sports necklace" },
];

export default async function GrindBallPage() {
  const settings = await getWebsiteSettings();

  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <nav className={styles.shell} aria-label="Grind Ball">
          <Link className={styles.wordmark} href="/Grindball" aria-current="page">GRIND<span>BALL</span></Link>
          <div className={styles.navLinks}>
            <a href="#ways-to-play">Game modes</a>
            <a href="#membership">Membership</a>
            <a href="#play">Cage sessions</a>
          </div>
          <div className={styles.navActions}>
            <a className={styles.signIn} href={login}>Sign in</a>
            <a className={styles.button} href={signup}>Create Account</a>
          </div>
        </nav>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="game-title">
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>HitTrax baseball in Venice, FL</p>
              <h1 id="game-title">Grind <span>Ball</span></h1>
              <p className={styles.tagline}>Your swing starts the play.</p>
              <p className={styles.bodyCopy}>
                Hit a real baseball in the cage and watch it fly into a 3D ballpark. Play a full game with friends, swing for the fences in Home Run Derby, or see how many points you can score in Target Challenge.
              </p>
              <div className={styles.actions}>
                <a className={styles.button} href={signup}>Create Account</a>
                <a className={styles.secondaryButton} href="#play">Plan a cage session</a>
              </div>
              <p className={styles.launch}>Free to create a player profile. Cage sessions are booked separately.</p>
            </div>
            <figure className={styles.heroFrame}>
              <picture>
                <source type="image/webp" srcSet={celebrationSources} sizes={celebrationSizes} />
                <Image className={styles.heroArt} src={celebrationImage} width={2560} height={1440}
                  alt={celebrationDescription} loading="eager" fetchPriority="high" unoptimized />
              </picture>
              <figcaption>Home run celebration at Sunset Park</figcaption>
            </figure>
          </div>
        </section>

        <section id="ways-to-play" className={`${styles.shell} ${styles.section}`} aria-labelledby="modes-title">
          <h2 id="modes-title">Pick your game</h2>
          <p className={styles.sectionLead}>
            Bring a teammate, challenge your friends, or get your own reps in with Batting Practice.
          </p>
          <ul className={styles.modes} aria-label="Ways to play">
            {modes.map((mode) => (
              <li key={mode.name}>
                <Image src={mode.image} width={960} height={540}
                  sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1280px) 33vw, 404px" alt={mode.alt} />
                <div>
                  <h3>{mode.name}</h3>
                  <p>{mode.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="how-it-plays" className={styles.how} aria-labelledby="how-title">
          <div className={`${styles.shell} ${styles.section}`}>
            <h2 id="how-title">How it works</h2>
            <ol className={styles.steps}>
              {steps.map((step) => (
                <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="membership" className={`${styles.shell} ${styles.section}`} aria-labelledby="membership-title">
          <div className={styles.membership}>
            <div>
              <h2 id="membership-title">Grind Ball Clubhouse</h2>
              <p className={styles.bodyCopy}>Create a free account and build your player in the 3D locker. Upgrade to bring your custom player and gear into the game, earn Grind Points, and keep a record of your progress.</p>
              <ul className={styles.benefits}>
                <li>Play in the cage with your own avatar and equipped gear</li>
                <li>Earn Grind Points and unlock member-exclusive virtual gear</li>
                <li>Follow your career stats and achievements in Clubhouse</li>
              </ul>
            </div>
            <div className={styles.plan}>
              <h3>Monthly membership</h3>
              <p className={styles.price}><strong>$9.99</strong> <span>/ month</span></p>
              <p className={styles.planNote}>Paid enrollment coming soon. Cage time is booked separately.</p>
              <a className={styles.button} href={signup}>Create Free Account</a>
              <a className={styles.textLink} href={login}>Already have an account? Sign in</a>
            </div>
          </div>
        </section>

        <section id="player-and-gear" className={styles.progression} aria-labelledby="player-title">
          <div className={`${styles.shell} ${styles.section}`}>
            <h2 id="player-title">Build your player. Earn your gear.</h2>
            <p className={styles.sectionLead}>
              Choose your player’s face, jersey, and number. Try out bats, gloves, and cleats in the locker, then see how your setup looks at the plate.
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
            <h3 id="gear-lineup" className={styles.gearTitle}>The gear lineup</h3>
            <ul className={styles.rewards} aria-label="Gear lineup">
              {gear.map((item) => (
                <li key={item.file}>
                  <Image src={`/grind-ball/current-gear/${item.file}.webp`} width={560} height={560}
                    sizes="(max-width: 700px) 45vw, (max-width: 1280px) 24vw, 295px" alt={item.alt} />
                  <div>
                    <h4>{item.name}</h4>
                    {item.detail && <p>{item.detail}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <a className={styles.textLink} href={signup}>Build your player in Clubhouse</a>
          </div>
        </section>

        <section id="play" className={styles.play} aria-labelledby="play-title">
          <div className={styles.shell}>
            <div>
              <h2 id="play-title">Get in the cage.</h2>
              <p className={styles.bodyCopy}>Contact The Grind Baseball Lab to ask about Grind Ball availability and set up a HitTrax cage session for yourself, a group, or a team.</p>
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
          <a href={signup}>Create Account</a>
          <a href={login}>Clubhouse sign in</a>
        </div>
      </footer>
    </div>
  );
}
