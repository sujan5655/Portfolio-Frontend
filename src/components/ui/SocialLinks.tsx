import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { portfolio } from "@/content/portfolio";
import { hasUrl } from "@/content/types";

/** GitHub / LinkedIn / email links. Each one only renders when it is set. */
export default function SocialLinks({
  variant = "pill",
}: {
  variant?: "pill" | "icon";
}) {
  const { socials, email } = portfolio.personal;
  const links = [
    hasUrl(socials.github) && {
      href: socials.github,
      label: "GitHub",
      icon: <GitHubIcon className="h-4 w-4" />,
      external: true,
      color: "hover:border-fg hover:bg-fg hover:text-canvas [&>svg]:text-fg",
    },
    hasUrl(socials.linkedin) && {
      href: socials.linkedin,
      label: "LinkedIn",
      icon: <LinkedInIcon className="h-4 w-4" />,
      external: true,
      color: "hover:border-signal hover:bg-signal hover:text-white [&>svg]:text-signal",
    },
    email && {
      href: `mailto:${email}`,
      label: "Email",
      icon: <Mail className="h-4 w-4" />,
      external: false,
      color: "hover:border-clay hover:bg-clay hover:text-white [&>svg]:text-clay",
    },
  ].filter(Boolean) as {
    href: string;
    label: string;
    icon: React.ReactNode;
    external: boolean;
    color: string;
  }[];

  if (links.length === 0) return null;

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={variant === "icon" ? link.label : undefined}
            className={`${
              variant === "icon"
                ? "inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-raised"
                : "inline-flex items-center gap-2 rounded-full border border-line bg-raised px-3.5 py-1.5 text-sm font-medium text-fg"
            } transition duration-200 hover:-translate-y-0.5 hover:[&>svg]:text-current ${link.color}`}
          >
            {link.icon}
            {variant === "pill" && link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
