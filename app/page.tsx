import Image from "next/image";
import { Hero } from "@/components/Hero";
import { StoreBadges } from "@/components/StoreBadges";
import { RYFT_LINKS } from "@/lib/links";

const COMMANDS = [
  {
    say: "Open the mailbox",
    then: "Take it, push it, read it, look under it. If you can think of it, try saying it.",
  },
  {
    say: "Attack the troll with the sword",
    then: "Pick your fights. Most things down here hit back.",
  },
  {
    say: "Directions to the kitchen",
    then: "The map draws itself as you explore. Name a place you’ve been and get the way back.",
  },
  {
    say: "Give me a hint",
    then: "Stuck on a puzzle? Ask, and you’ll get a nudge without leaving the game.",
  },
  {
    say: "Save to slot 1",
    then: "Stop when life interrupts. Your adventure waits where you left it.",
  },
];

const GAMES = [
  {
    key: "one",
    art: "/art/spork1-poster.webp",
    name: "Spork I",
    subtitle: "Into the Underground",
    blurb:
      "The one that started it all. Hunt for lost treasure in a vast buried empire, and keep your lamp lit.",
    trial: true,
  },
  {
    key: "two",
    art: "/art/spork2-poster.webp",
    name: "Spork II",
    subtitle: "Wiles of the Wizard",
    blurb:
      "Go deeper, where a meddling wizard casts whatever spell comes to mind. Some of them even help.",
  },
  {
    key: "three",
    art: "/art/spork3-poster.webp",
    name: "Spork III",
    subtitle: "Master of the Deep",
    blurb:
      "Treasure won’t save you now. Face the trials at the heart of the empire and earn its throne.",
  },
];

const COMFORTS = [
  ["Rather type?", "Switch between voice and keyboard whenever the room isn’t yours alone."],
  ["Your pace", "Slow the narrator down, speed them up, replay a line, or skip ahead."],
  ["Your mix", "Set the volume for ambience and sound effects separately, or turn them off."],
  ["Easy on the eyes", "Larger text and a high-contrast display, for when you do want to look."],
  ["New to this?", "A spoken tutorial teaches you the ropes as you play."],
];

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="masthead">
        <p className="wordmark">
          <span>Voice</span> Adventures
        </p>
        <a className="masthead-link" href="#get">
          Get the app
        </a>
      </header>

      <main id="main">
        <Hero />

        <section className="commands" aria-labelledby="commands-title">
          <h2 id="commands-title">Your voice is the controller</h2>
          <dl>
            {COMMANDS.map(({ say, then }) => (
              <div key={say}>
                <dt>“{say}”</dt>
                <dd>{then}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="games" aria-labelledby="games-title">
          <div className="games-intro">
            <h2 id="games-title">Three doors down</h2>
            <p>
              The Spork trilogy brings the legendary Zork text adventures to
              your ears, with narration, ambience and sound effects. Pay per
              game, so you only buy the ones you want.
            </p>
          </div>
          <div className="doors">
            {GAMES.map((g) => (
              <article key={g.key} className={`door door-${g.key}`}>
                <div className="door-art">
                  <Image
                    src={g.art}
                    alt=""
                    fill
                    sizes="(max-width: 760px) 100vw, 34vw"
                  />
                </div>
                <div className="door-copy">
                  <h3>
                    {g.name}: {g.subtitle}
                  </h3>
                  <p>{g.blurb}</p>
                  {g.trial && (
                    <a className="door-link" href="#get">
                      Try it for free
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="games-note">Spork games are narrated by AI voices.</p>
        </section>

        <section className="comforts" aria-labelledby="comforts-title">
          <div className="comforts-intro">
            <h2 id="comforts-title">Give your eyes the night off</h2>
            <p>
              Everything that happens is spoken aloud, and one big button lets
              you answer. Play while you cook, on a walk, or lying in the dark
              with the lights out.
            </p>
          </div>
          <dl>
            {COMFORTS.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="ryft" aria-labelledby="ryft-title">
          <Image
            src="/art/ryft.webp"
            alt="RYFT cover art: a man in a trench coat holding a voice recorder in front of a glowing clock face"
            width={1017}
            height={1018}
            sizes="(max-width: 760px) 90vw, 440px"
          />
          <div>
            <h2 id="ryft-title">Also from us: RYFT</h2>
            <p>
              A Timely Manor is our original mystery, set in a house that exists
              outside of time. Question its eccentric residents, played by human
              voice actors, and work out what happened there.
            </p>
            <p className="ryft-links">
              RYFT is its own app, on the <a href={RYFT_LINKS.ios}>App Store</a>{" "}
              and <a href={RYFT_LINKS.android}>Google Play</a>.
            </p>
          </div>
        </section>

        <section className="finale" id="get" aria-labelledby="get-title">
          <Image
            className="finale-art"
            src="/art/archway.webp"
            alt=""
            width={1024}
            height={1536}
            sizes="(max-width: 760px) 170vw, 960px"
          />
          <div className="finale-copy">
            <h2 id="get-title">The first steps are free</h2>
            <p>
              Download the app and try Spork I. Buy it if you want to keep going.
            </p>
          </div>
          <StoreBadges />
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Parley Games</p>
        <p>
          The Spork games are independent adaptations of Zork I, II and III.
          They are not affiliated with or endorsed by Microsoft or Activision.
          Apple, the Apple logo and App Store are trademarks of Apple Inc.
          Google Play and the Google Play logo are trademarks of Google LLC.
        </p>
      </footer>
    </>
  );
}
