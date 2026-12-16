import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** "Continue to the next page" link shown at the bottom of each page. */
export default function NextPageLink({
  href,
  label,
  hint,
}: {
  href: string;
  label: string;
  hint: string;
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-4 sm:px-8">
      <Link
        href={href}
        className="group flex items-center justify-between gap-6 rounded-3xl border border-line bg-raised p-6 shadow-[var(--shadow-sm)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(29,38,33,0.28)] sm:p-8"
      >
        <div>
          <p className="text-sm text-muted">{hint}</p>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-fg">
            Next: <span className="text-gradient">{label}</span>
          </p>
        </div>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-accent-fg shadow-[0_10px_22px_-10px_rgba(29,38,33,0.28)] transition-transform duration-300 group-hover:translate-x-1">
          <ArrowRight className="h-5 w-5" aria-hidden />
        </span>
      </Link>
    </div>
  );
}
