import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main"
      className="dot-grid flex min-h-screen flex-col items-center justify-center px-5 text-center"
    >
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-fg">Page not found</h1>
      <p className="mt-3 max-w-md text-[15px] text-muted">
        This page doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-fg shadow-[var(--shadow-accent)] transition hover:bg-accent-strong"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to home
      </Link>
    </main>
  );
}
