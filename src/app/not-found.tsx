import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[50vh] flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="text-4xl font-bold text-brand-900">Page Not Found</h1>
      <p className="mt-4 max-w-md text-slate-600">
        Sorry, we could not find the page you were looking for.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-md bg-brand-700 px-5 text-sm font-semibold text-white hover:bg-brand-800"
      >
        Return Home
      </Link>
    </section>
  );
}
