import type { Cue } from "./games";

/** Only one clip on the page plays at a time. */
export function pauseOthers(current: HTMLAudioElement) {
  for (const el of document.querySelectorAll("audio")) {
    if (el !== current) el.pause();
  }
}

export const cueAt = (cues: Cue[], time: number) =>
  cues.findLast((c) => time >= c.at)?.text ?? cues[0].text;
