"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { isActivePath, navItems } from "@/content/navigation";
import { portfolio } from "@/content/portfolio";


export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() ?? "/";
  const name = portfolio.personal.name;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-line bg-raised/85 shadow-[var(--shadow-sm)] backdrop-blur-xl"
          : "border-b border-transparent bg-raised/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-fg"
          aria-label={`${name} — home`}
        >
          <span
            aria-hidden
            className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-[13px] font-bold text-accent-fg shadow-[0_8px_18px_-8px_rgba(29,38,33,0.28)]"
          >
            {name.charAt(0)}
                      </span>
          {name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative rounded-full px-3 py-1.5 text-sm transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-[2px] after:origin-left after:rounded-full after:bg-accent after:transition-transform after:duration-300 ${
                active
                  ? "bg-lavender font-semibold text-accent after:scale-x-100"
                  : "text-fg/75 after:scale-x-0 hover:text-fg hover:after:scale-x-100"
              }`}
            >
              {item.label}
            </Link>
            );
          })}
          <ThemeToggle className="ml-3" />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted hover:text-fg"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line bg-raised px-5 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-line py-3.5 text-lg transition hover:pl-2 hover:text-accent ${
                    isActivePath(pathname, item.href) ? "font-semibold text-accent" : "text-fg"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
