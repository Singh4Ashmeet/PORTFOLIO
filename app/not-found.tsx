import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[75vh] flex-col items-center justify-center py-28 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
        {"//"} Error 404
      </p>
      <p
        aria-hidden="true"
        className="font-editorial mt-4 text-[7rem] font-semibold leading-none tracking-tight text-white sm:text-[10rem]"
      >
        4<span className="text-accent">0</span>4
      </p>
      <h1 className="mt-4 font-mono text-lg font-bold uppercase tracking-[0.2em] text-white sm:text-xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-[1.8] text-secondary">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 rounded-button bg-white px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent"
        >
          Back Home
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-button border border-white/20 px-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-accent hover:text-accent"
        >
          View Projects
        </Link>
      </div>
    </section>
  );
}
