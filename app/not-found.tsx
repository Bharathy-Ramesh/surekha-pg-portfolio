import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center bg-paper px-4 py-32">
      <div className="mx-auto max-w-lg text-center">
        <p className="font-mono text-xs tracking-[0.2em] text-blue uppercase">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-navy">Page not found</h1>
        <p className="mt-3 text-muted">
          The requested page is not part of this portfolio.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex bg-blue px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-bright"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
