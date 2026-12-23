import { asset } from "@/lib/asset";
import { APP_LINKS, APP_PUBLISHED } from "@/lib/links";

/* The badge files are the official Apple and Google artwork, so they stay unaltered. */
export function GetApp({ label }: { label?: string }) {
  if (!APP_PUBLISHED) {
    return (
      <p className="soon">
        <strong>Coming soon</strong> to the App Store and Google Play
      </p>
    );
  }

  return (
    <>
      {label && <p className="cta-label">{label}</p>}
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
    </>
  );
}
