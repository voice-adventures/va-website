"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { StoreBadges } from "./StoreBadges";

type Phase = "idle" | "opening" | "turn" | "mailbox" | "done" | "error";
type Clip = "opening" | "mailbox";

/** Caption cues, in seconds, matching the narration in /public/audio. */
const CUES: Record<Clip, { at: number; text: string }[]> = {
  opening: [
    {
      at: 0,
      text: "You are standing in an open field west of a white house, with a boarded front door.",
    },
    { at: 6.8, text: "There is a small mailbox here." },
  ],
  mailbox: [{ at: 0, text: "Opening the small mailbox reveals a leaflet." }],
};

export function Hero() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [caption, setCaption] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);
  const lanternRef = useRef<HTMLDivElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const graph = useRef<{ ctx: AudioContext; analyser: AnalyserNode } | null>(null);
  const phaseRef = useRef<Phase>("idle");
  const playing = phase === "opening" || phase === "mailbox";

  const go = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const play = useCallback(
    async (clip: Clip) => {
      const audio = audioRef.current;
      if (!audio) return;
      go(clip);
      setCaption(CUES[clip][0].text);
      try {
        if (!graph.current) {
          const ctx = new AudioContext();
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 512;
          ctx.createMediaElementSource(audio).connect(analyser);
          analyser.connect(ctx.destination);
          graph.current = { ctx, analyser };
        }
        void graph.current.ctx.resume();
        audio.src = `/audio/${clip}.mp3`;
        await audio.play();
      } catch (err) {
        // Pressing Stop while the clip loads aborts play(); that isn't a failure.
        if (phaseRef.current === clip && (err as Error).name !== "AbortError") {
          go("error");
        }
      }
    },
    [go],
  );

  const stop = () => {
    audioRef.current?.pause();
    go("idle");
  };

  // The lantern brightens with the narrator's voice.
  useEffect(() => {
    const el = lanternRef.current;
    if (!playing || !el) return;
    let frame = 0;
    let level = 0;
    const tick = () => {
      const analyser = graph.current?.analyser;
      if (analyser) {
        const data = new Uint8Array(analyser.fftSize);
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (const v of data) sum += ((v - 128) / 128) ** 2;
        const target = Math.min(1, Math.sqrt(sum / data.length) * 5);
        level += (target - level) * (target > level ? 0.35 : 0.1);
        el.style.setProperty("--level", level.toFixed(3));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--level", "0");
    };
  }, [playing]);

  // The button that was pressed gets replaced, so hand keyboard focus to the next one.
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    nextButtonRef.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => () => void graph.current?.ctx.close(), []);

  return (
    <section className="hero">
      <div className="lantern" ref={lanternRef} aria-hidden="true">
        <Image src="/art/lantern.webp" alt="" fill preload sizes="(max-width: 860px) 92vw, 1000px" />
        <Image className="lantern-glow" src="/art/lantern.webp" alt="" fill loading="eager" sizes="(max-width: 860px) 92vw, 1000px" />
      </div>

      <div className="hero-copy">
        <h1>
          It’s dark down here. <span>Say something.</span>
        </h1>
        <p className="lede">
          Voice Adventures is a collection of games you play out loud. Listen to
          the story, say what you want to do, and hear what happens next.
        </p>
        <p className="cta-label">Try it for free</p>
        <StoreBadges />

        <div className="demo">
          {phase === "idle" && (
            <button ref={nextButtonRef} className="talk" onClick={() => play("opening")}>
              <PlayIcon /> Hear how Spork I begins
            </button>
          )}
          {playing && (
            <>
              <button
                ref={nextButtonRef}
                className="talk talk-round"
                onClick={stop}
                aria-label="Stop the narration"
              >
                <StopIcon />
              </button>
              <p className="caption">{caption}</p>
            </>
          )}
          {phase === "turn" && (
            <>
              <p className="demo-note">Your turn. In the app, you’d say it.</p>
              <button ref={nextButtonRef} className="talk" onClick={() => play("mailbox")}>
                <MicIcon /> “Open the mailbox”
              </button>
            </>
          )}
          {phase === "done" && (
            <>
              <p className="demo-note">That’s how you play. The leaflet’s in the app.</p>
              <button ref={nextButtonRef} className="talk talk-quiet" onClick={() => play("opening")}>
                <PlayIcon /> Play it again
              </button>
            </>
          )}
          {phase === "error" && (
            <>
              <p className="demo-note">The narration didn’t load.</p>
              <button ref={nextButtonRef} className="talk" onClick={() => play("opening")}>
                <PlayIcon /> Try again
              </button>
            </>
          )}
        </div>
      </div>

      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(e) => {
          const clip = phaseRef.current;
          if (clip !== "opening" && clip !== "mailbox") return;
          const now = e.currentTarget.currentTime;
          const cue = CUES[clip].findLast((c) => now >= c.at);
          if (cue) setCaption(cue.text);
        }}
        onEnded={() => go(phaseRef.current === "opening" ? "turn" : "done")}
      />
    </section>
  );
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
    <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
  </svg>
);
const StopIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
    <rect x="5" y="5" width="14" height="14" rx="2" />
  </svg>
);
const MicIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <rect x="9" y="2.5" width="6" height="12" rx="3" fill="currentColor" />
    <path d="M5 11.5a7 7 0 0 0 14 0M12 18.5V22" />
  </svg>
);
