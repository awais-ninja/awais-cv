import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">404</p>
      <h1 className="mt-4 font-display text-4xl text-white">Page not found</h1>
      <p className="mt-4 max-w-md text-muted">
        The page you requested is not available. Return to the homepage to view
        the professional profile.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Back to Home
      </Link>
    </main>
  );
}
