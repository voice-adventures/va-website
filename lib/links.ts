/**
 * Set this to true once the app is live in both stores. Until then the page says
 * "Coming soon" instead of linking to listings that don't exist yet.
 */
export const APP_PUBLISHED = false;

/** Store listings. Change these here and every button on the page follows. */
export const APP_STORE_ID = "6755894797";

export const APP_LINKS = {
  ios: `https://apps.apple.com/app/id${APP_STORE_ID}`,
  android:
    "https://play.google.com/store/apps/details?id=com.voiceadventures.VoiceAdventures",
};

export const RYFT_LINKS = {
  ios: "https://apps.apple.com/app/ryft-a-timely-manor/id1661569093",
  android: "https://play.google.com/store/apps/details?id=com.ryftgame.ryft",
};
