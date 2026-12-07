import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="font-display text-6xl font-bold text-brand">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold">This home doesn&apos;t exist</h1>
      <p className="mt-2 text-muted">
        The page you&apos;re looking for has moved or was never listed.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-brand px-7 py-3 text-[15px] font-semibold text-white hover:bg-brand-dark"
      >
        Back to the homepage →
      </Link>
    </div>
  );
}
