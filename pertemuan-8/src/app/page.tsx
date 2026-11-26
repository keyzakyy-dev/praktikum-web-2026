import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-8 text-center">
        <h1 className="text-3xl font-bold text-zinc-900">
          Praktikum Web Modul 8
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Latihan autentikasi sederhana dengan Next.js, Prisma, dan MySQL.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/register"
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Daftar
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-zinc-300 px-5 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
          >
            Masuk
          </Link>
          <Link
            href="/dashboard/profile"
            className="rounded-lg border border-zinc-300 px-5 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
          >
            Profil
          </Link>
        </div>
      </div>
    </main>
  );
}
