import Link from "next/link";
import { navItems } from "@/content/navigation";
import SocialLinks from "@/components/ui/SocialLinks";
import { portfolio } from "@/content/portfolio";

export default function Footer() {
  const { name, titles, email } = portfolio.personal;
  const year = new Date().getFullYear();

  return (
    <footer data-theme="dark" className="relative overflow-hidden bg-[#1e3a31] text-fg">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-fg opacity-[0.05] [mask-image:url(/images/decor/contours.svg)] [mask-position:right_top] [mask-repeat:no-repeat] [mask-size:900px_auto]"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-xl font-semibold tracking-[-0.02em] text-fg">{name}</p>
            <p className="mt-1 text-sm font-medium text-accent">
              {titles[0]} and {titles[titles.length - 1].toLowerCase()}
            </p>
            {email && (
              <a
                href={`mailto:${email}`}
                className="mt-4 inline-block text-sm text-fg underline-offset-4 hover:underline"
              >
                {email}
              </a>
            )}
            <div className="mt-5">
              <SocialLinks variant="icon" />
            </div>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-2.5 text-sm sm:grid-cols-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted transition hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-4 border-t border-line pt-6 text-[13px] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {name}. All rights reserved.
          </p>
          <a href="#top" className="transition hover:text-fg">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
