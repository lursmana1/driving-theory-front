import { SOCIAL_LINKS } from "@/CONSTS/contact";

/** Our TikTok and Facebook accounts as plain links (server-rendered); each place passes its own link style. */
export function SocialLinks({ linkClassName }: { linkClassName: string }) {
  return (
    <ul className="flex flex-wrap gap-x-5">
      {SOCIAL_LINKS.map(({ label, href }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener"
            className={linkClassName}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
