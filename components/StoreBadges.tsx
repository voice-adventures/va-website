import { asset } from "@/lib/asset";
import { APP_LINKS } from "@/lib/links";

/* The badge files are the official Apple and Google artwork, so they stay unaltered. */
export function StoreBadges() {
  return (
    <div className="badges">
      <a href={APP_LINKS.ios}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/badges/app-store.svg")}
          alt="Download Voice Adventures on the App Store"
          width={150}
          height={50}
        />
      </a>
      <a href={APP_LINKS.android}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/badges/google-play.png")}
          alt="Get Voice Adventures on Google Play"
          width={167}
          height={50}
        />
      </a>
    </div>
  );
}
