import Link from "next/link";
import RegisterForm from "./register-form";

export default function RegisterPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8">
        <Link href="/" className="text-sm text-blue-600">
          Kembali ke beranda
        </Link>

        <h1 className="mb-6 mt-4 text-2xl font-bold text-zinc-900">
          Daftar Akun
        </h1>

        <RegisterForm />
      </div>
    </main>
  );
}
