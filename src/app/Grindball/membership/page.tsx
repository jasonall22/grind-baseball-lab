import type { Metadata } from "next";
import Link from "next/link";
import styles from "../grind-ball.module.css";

const clubhouse = "https://clubhouse.grindbaseballlab.com";

export const metadata: Metadata = {
  title: "Grind Ball Membership",
  description: "Explore Grind Ball Clubhouse membership for $9.99 per month or $99.99 per year, with a custom player, Grind Points, exclusive gear, and career stats.",
  alternates: { canonical: "/Grindball/membership" },
};

export default function GrindBallMembershipPage() {
  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <nav className={styles.shell} aria-label="Grind Ball">
          <Link className={styles.wordmark} href="/Grindball">GRIND<span>BALL</span></Link>
          <div className={styles.navActions}>
            <a className={styles.signIn} href={`${clubhouse}/login`}>Sign in</a>
            <a className={styles.button} href={`${clubhouse}/signup`}>Create Account</a>
          </div>
        </nav>
      </header>

      <main className={styles.membershipPage}>
        <section className={`${styles.shell} ${styles.section}`} aria-labelledby="membership-title">
          <div className={styles.membership}>
            <div>
              <h1 id="membership-title">Grind Ball Membership</h1>
              <p className={styles.bodyCopy}>Take your player from the 3D locker to the batter’s box. Build your lineup, see how your hitting improves, and earn gear as you play.</p>
              <ul className={styles.benefits}>
                <li>Bring your custom avatar and equipped gear into Grind Ball</li>
                <li>Earn Grind Points and unlock member-exclusive virtual gear</li>
                <li>Follow your career stats and achievements in Clubhouse</li>
              </ul>
            </div>
            <div className={styles.plan}>
              <h2>Clubhouse plans</h2>
              <p className={styles.price}><strong>$9.99</strong> <span>/ month</span></p>
              <p className={styles.price}><strong>$99.99</strong> <span>/ year</span></p>
              <p className={styles.planNote}>Paid enrollment coming soon. Facility memberships and cage bookings are separate.</p>
              <a className={styles.button} href={`${clubhouse}/signup`}>Create Free Account</a>
              <a className={styles.textLink} href={`${clubhouse}/login`}>Already have an account? Sign in</a>
            </div>
          </div>
          <Link className={styles.textLink} href="/Grindball">Back to Grind Ball</Link>
        </section>
      </main>
    </div>
  );
}
