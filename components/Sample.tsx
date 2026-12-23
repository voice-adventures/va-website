"use client";

import { useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { cueAt, pauseOthers } from "@/lib/audio";
import type { Game } from "@/lib/games";
import { PlayIcon, StopIcon } from "./Icons";

export function Sample({ label, src, cues }: Game["sample"]) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [caption, setCaption] = useState("");

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) return audio.pause();
    pauseOthers(audio);
    audio.currentTime = 0;
    setCaption(cues[0].text);
    setPlaying(true);
    try {
      await audio.play();
    } catch (err) {
      setPlaying(false);
      // Stopping while the clip loads aborts play(); that isn't a failure.
      setCaption(
        (err as Error).name === "AbortError"
          ? ""
          : "The clip didn’t load. Try again in a moment.",
      );
    }
  };

  return (
    <div className="sample">
      <button className="talk" onClick={toggle}>
        {playing ? <StopIcon /> : <PlayIcon />}
        {playing ? "Stop" : label}
      </button>
      <p className="caption">{caption}</p>
      <audio
        ref={audioRef}
        src={asset(src)}
        preload="none"
        onTimeUpdate={(e) => {
          if (!e.currentTarget.paused) {
            setCaption(cueAt(cues, e.currentTarget.currentTime));
          }
        }}
        onPause={() => {
          setPlaying(false);
          setCaption("");
        }}
      />
    </div>
  );
}
