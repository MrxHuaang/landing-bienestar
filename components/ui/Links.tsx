import { InstagramIcon, TikTokIcon, YouTubeIcon } from "./icons";
import { social } from "@/lib/config";

export function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  );
}

export function Socials() {
  return (
    <div className="socials">
      {[
        { label: "Instagram", url: social.instagram, Icon: InstagramIcon },
        { label: "TikTok", url: social.tiktok, Icon: TikTokIcon },
        { label: "YouTube", url: social.youtube, Icon: YouTubeIcon },
      ].map(({ label, url, Icon }) => (
        <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
          <Icon width="18" height="18" />
        </a>
      ))}
    </div>
  );
}
