import Link from "next/link";
import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found on InzaTech.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <AppShell>
      <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          The requested page does not exist or may have been moved. Explore our
          tools, AI apps, widgets, and portals instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Back to Home
          </Link>
          <Link
            href="/explore"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Explore Tools
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
