import Image from "next/image";
import { LanternDemo } from "@/components/LanternDemo";
import { Sample } from "@/components/Sample";
import { GetApp } from "@/components/GetApp";
import { asset } from "@/lib/asset";
import { LIBRARY, RYFT, SPORKS, type Game } from "@/lib/games";
import { APP_PUBLISHED, RYFT_LINKS } from "@/lib/links";

const COMMANDS = [
  {
    say: "Open the mailbox",
    then: "Take it, push it, read it, look under it. If you can think of it, try saying it.",
  },
  {
    say: "Look around",
    then: "Hear where you are and what’s nearby. Listen closely, because the details matter.",
  },
  {
    say: "Attack it with the sword",
    then: "Not everything down here is friendly. Pick your fights, because most things hit back.",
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

const COMFORTS = [
  ["Rather type?", "Switch between voice and keyboard whenever the room isn’t yours alone."],
  ["Your pace", "Slow the narrator down, speed them up, replay a line, or skip ahead."],
  ["Your mix", "Set the volume for ambience and sound effects separately, or turn them off."],
  ["Easy on the eyes", "Larger text and a high-contrast display, for when you do want to look."],
  ["New to this?", "A spoken tutorial teaches you the ropes as you play."],
];

function GameFeature({ game }: { game: Game }) {
  return (
    <article className={`feature ${game.id}`} id={game.id} aria-labelledby={`${game.id}-title`}>
      <div className="feature-scene" aria-hidden="true">
        <Image src={asset(game.scene)} alt="" fill sizes="(max-width: 860px) 100vw, 50vw" />
      </div>
      <div className="feature-copy">
        <h3 id={`${game.id}-title`}>
          {game.title} <span>{game.subtitle}</span>
        </h3>
        <p>{game.blurb}</p>
        <dl>
          {game.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {game.trial && APP_PUBLISHED && (
          <a className="feature-link" href="#get">
            Try {game.title} for free
          </a>
        )}
        {game.separateApp && (
          <p className="feature-stores">
            RYFT is its own app, and it’s out now. Get it on the{" "}
            <a href={RYFT_LINKS.ios}>App Store</a> or{" "}
            <a href={RYFT_LINKS.android}>Google Play</a>.
          </p>
        )}
        <Sample {...game.sample} />
      </div>
    </article>
  );
}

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
        {APP_PUBLISHED && (
          <a className="masthead-link" href="#get">
            Get the app
          </a>
        )}
      </header>

      <main id="main">
        <section className="library" aria-labelledby="library-title">
          <div className="library-intro">
            <h1 id="library-title">
              Pick a story. <span>Talk your way through it.</span>
            </h1>
            <div>
              <p className="lede">
                Voice Adventures is a library of games you play out loud. Listen,
                say what you want to do, and hear what happens next.
              </p>
              <GetApp label="Try it for free" />
            </div>
          </div>
          <ul className="shelf">
            {LIBRARY.map((game) => (
              <li key={game.id} className={game.id}>
                <a href={`#${game.id}`}>
                  <span className="poster">
                    <Image
                      src={asset(game.poster)}
                      alt=""
                      fill
                      preload
                      sizes="(max-width: 760px) 46vw, 300px"
                    />
                  </span>
                  <span className="shelf-title">{game.title}</span>
                  <span className="shelf-note">{game.subtitle}</span>
                  {game.trial && <span className="shelf-trial">Free trial</span>}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="trilogy" aria-labelledby="trilogy-title">
          <div className="trilogy-intro">
            <h2 id="trilogy-title">The Spork trilogy</h2>
            <p>
              The legendary Zork text adventures, rebuilt for your ears with
              narration, ambience and sound effects. Each one goes deeper than
              the last. Pay per game, so you only buy the ones you want.
            </p>
          </div>
          {SPORKS.map((game) => (
            <GameFeature key={game.id} game={game} />
          ))}
        </section>

        <section className="original" aria-label="RYFT, an original mystery">
          <GameFeature game={RYFT} />
        </section>

        <section className="commands" aria-labelledby="voice-title">
          <LanternDemo />
          <dl>
            {COMMANDS.map(({ say, then }) => (
              <div key={say}>
                <dt>“{say}”</dt>
                <dd>{then}</dd>
              </div>
            ))}
          </dl>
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

        <section className="finale" id="get" aria-labelledby="get-title">
          <Image
            className="finale-art"
            src={asset("/art/archway.webp")}
            alt=""
            width={1024}
            height={1536}
            sizes="(max-width: 760px) 170vw, 960px"
          />
          <div className="finale-copy">
            <h2 id="get-title">The first steps are free</h2>
            <p>
              {APP_PUBLISHED
                ? "Download the app and try Spork I. Buy it if you want to keep going."
                : "Spork I comes with a free trial, so you can play before you buy."}
            </p>
          </div>
          <GetApp />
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
