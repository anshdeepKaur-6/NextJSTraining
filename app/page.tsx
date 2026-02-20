import Link from "next/link";

export default function HomePage() {
  return (
    <main className="px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-slate-200 bg-white/70 p-10 shadow-xl backdrop-blur-xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
            Customer Account System for Banks
          </h1>

          <p className="mt-4 max-w-2xl text-base text-slate-600">
            A modern banking dashboard built using Next.js, Prisma and TailwindCSS.
            Manage accounts, transactions, and notifications with a premium UI.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02] active:scale-[0.98]"
            >
              Create Account
            </Link>

            <Link
              href="/login"
              className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
