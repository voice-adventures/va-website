"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { cueAt, pauseOthers } from "@/lib/audio";
import type { Cue } from "@/lib/games";
import { MicIcon, PlayIcon, StopIcon } from "./Icons";

type Phase = "idle" | "opening" | "turn" | "mailbox" | "done" | "error";
type Clip = "opening" | "mailbox";

/** Caption cues, in seconds, matching the narration in /public/audio. */
const CUES: Record<Clip, Cue[]> = {
  opening: [
    {
      at: 0,
      text: "You are standing in an open field west of a white house, with a boarded front door.",
    },
    { at: 6.8, text: "There is a small mailbox here." },
  ],
  mailbox: [{ at: 0, text: "Opening the small mailbox reveals a leaflet." }],
};

export function LanternDemo() {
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
      pauseOthers(audio);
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
        audio.src = asset(`/audio/${clip}.mp3`);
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
    if (!document.activeElement || document.activeElement === document.body) {
      nextButtonRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  useEffect(() => () => void graph.current?.ctx.close(), []);

  return (
    <div className="lantern-room">
      <div className="lantern" ref={lanternRef} aria-hidden="true">
        <Image src={asset("/art/lantern.webp")} alt="" fill sizes="(max-width: 860px) 92vw, 760px" />
        <Image className="lantern-glow" src={asset("/art/lantern.webp")} alt="" fill sizes="(max-width: 860px) 92vw, 760px" />
      </div>

      <div className="lantern-copy">
        <h2 id="voice-title">
          It’s dark down here. <span>Say something.</span>
        </h2>
        <p className="lede">
          Your voice is the controller. Listen to the story, say what you want to
          do, and hear what happens next. Go on, take the first turn.
        </p>

        <div className="demo">
          {phase === "idle" && (
            <button ref={nextButtonRef} className="talk" onClick={() => play("opening")}>
              <PlayIcon /> Play the first turn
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
          setCaption(cueAt(CUES[clip], now));
        }}
        onPause={(e) => {
          // Another clip on the page took over.
          const clip = phaseRef.current;
          if (!e.currentTarget.ended && (clip === "opening" || clip === "mailbox")) {
            go("idle");
          }
        }}
        onEnded={() => go(phaseRef.current === "opening" ? "turn" : "done")}
      />
    </div>
  );
}
