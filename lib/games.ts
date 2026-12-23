export type Cue = { at: number; text: string };

export type Game = {
  id: string;
  title: string;
  subtitle: string;
  poster: string;
  /** Large scene shown beside the game's description. */
  scene: string;
  blurb: string;
  facts: [label: string, value: string][];
  /** Caption times are seconds into the clip in /public/audio. */
  sample: { label: string; src: string; cues: Cue[] };
  trial?: boolean;
  separateApp?: boolean;
};

export const SPORKS: Game[] = [
  {
    id: "spork-1",
    title: "Spork I",
    subtitle: "Into the Underground",
    poster: "/art/spork1-poster.webp",
    scene: "/art/spork1-hall.webp",
    blurb:
      "The one that started it all. Pry open a trap door, light your lamp, and hunt for lost treasure in a vast buried empire. Watch your pockets: there’s a thief about.",
    facts: [
      ["Expect", "Treasure hunting, puzzles, one bad-tempered troll"],
      ["Adapted from", "Zork: The Great Underground Empire"],
      ["Narration", "AI voice"],
    ],
    sample: {
      label: "Hear what’s in the cellar",
      src: "/audio/spork1.mp3",
      cues: [
        { at: 0, text: "The trap door crashes shut, and you hear someone barring it." },
        {
          at: 5.1,
          text: "A nasty-looking troll, brandishing a bloody axe, blocks all passages out of the room.",
        },
      ],
    },
    trial: true,
  },
  {
    id: "spork-2",
    title: "Spork II",
    subtitle: "Wiles of the Wizard",
    poster: "/art/spork2-poster.webp",
    scene: "/art/spork2-hall.webp",
    blurb:
      "Go deeper, into a region ruled by an exiled wizard who is losing his grip on his own magic. His spells may help you or ruin your day. Learn to take that power for yourself.",
    facts: [
      ["Expect", "A dragon, a unicorn, and spells that misfire"],
      ["Adapted from", "Zork II: The Wizard of Frobozz"],
      ["Narration", "AI voice"],
    ],
    sample: {
      label: "Hear the Wizard at work",
      src: "/audio/spork2.mp3",
      cues: [
        {
          at: 0,
          text: "“Hmm...” The Wizard mutters something, then waves his wand over the bomb.",
        },
        { at: 6.5, text: "It transforms into a bouquet of flowers." },
        { at: 10.1, text: "Both Wizard and flowers disappear." },
      ],
    },
  },
  {
    id: "spork-3",
    title: "Spork III",
    subtitle: "Master of the Deep",
    poster: "/art/spork3-poster.webp",
    scene: "/art/spork3-hall.webp",
    blurb:
      "Treasure and points won’t save you at the bottom of the empire. Here it’s your character on trial, and the enigmatic Dungeon Master is the judge. Prove worthy and take his place.",
    facts: [
      ["Expect", "Stranger puzzles, harder choices, the end of the story"],
      ["Adapted from", "Zork III: The Dungeon Master"],
      ["Narration", "AI voice"],
    ],
    sample: {
      label: "Hear how it begins",
      src: "/audio/spork3.mp3",
      cues: [
        {
          at: 0,
          text: "As in a dream, you see yourself tumbling down a great, dark staircase.",
        },
        {
          at: 6.5,
          text: "All about you are shadowy images of struggles against fierce opponents and diabolical traps.",
        },
      ],
    },
  },
];

export const RYFT: Game = {
  id: "ryft",
  title: "RYFT",
  subtitle: "A Timely Manor",
  poster: "/art/ryft-poster.webp",
  scene: "/art/ryft.webp",
  blurb:
    "Our original mystery, set in a mansion that exists outside of time. Explore its rooms, combine what you find, and question the eccentric staff until the truth comes out.",
  facts: [
    ["Expect", "Detective work, time travel, a butler in a cupboard"],
    ["Story", "An original by Parley Games"],
    ["Narration", "Human voice cast"],
  ],
  sample: {
    label: "Meet the butler",
    src: "/audio/ryft.mp3",
    cues: [
      { at: 0, text: "“I am Archibald E. Thunker, head butler of the Nexus manor.”" },
      {
        at: 4.4,
        text: "“I have buttled this humble home for longer than most butlers can hope to achieve in their entire careers.”",
      },
      {
        at: 12,
        text: "“It has been my greatest honor to serve here, and my greatest indignity to be introducing myself from inside this infernal cupboard.”",
      },
    ],
  },
  separateApp: true,
};

export const LIBRARY = [...SPORKS, RYFT];
