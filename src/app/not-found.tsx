import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-5 pt-[72px] text-center">
      <p className="display text-[clamp(6rem,22vw,14rem)] text-berry">404</p>
      <h1 className="mt-2 text-2xl font-extrabold">This page got eaten.</h1>
      <p className="mt-3 text-muted">Someone found it before you did. The cakes are still in the shop.</p>
      <Link href="/shop" className="btn btn-ink mt-8">Go to the shop</Link>
    </main>
  );
}
