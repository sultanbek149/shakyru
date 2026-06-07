import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 text-center">
      <p className="font-display text-7xl font-bold text-gold">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-ink">Бет табылмады</h1>
      <p className="mt-2 text-muted">Сіз іздеген шақыру немесе бет жоқ болуы мүмкін.</p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-emerald px-7 py-3 font-semibold text-cream transition-transform hover:-translate-y-0.5"
      >
        Басты бетке оралу
      </Link>
    </div>
  );
}
