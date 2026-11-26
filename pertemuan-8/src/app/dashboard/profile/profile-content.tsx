import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { logoutAction } from "./actions";

export default async function ProfileContent() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  const data = [
    { label: "Nama Lengkap", value: user.name },
    { label: "NIM", value: user.nim || "Belum diisi" },
    { label: "Email", value: user.email },
    { label: "Hak Akses", value: user.role },
  ];

  return (
    <div className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-8">
      <h1 className="text-2xl font-bold text-zinc-900">Profil Mahasiswa</h1>
      <p className="mb-6 mt-1 text-sm text-zinc-600">
        Data ini dibaca dari cookie <code>praktikum_session</code>.
      </p>

      <dl className="divide-y divide-zinc-100">
        {data.map((item) => (
          <div key={item.label} className="flex justify-between gap-4 py-3">
            <dt className="text-sm text-zinc-500">{item.label}</dt>
            <dd className="text-right text-sm font-semibold text-zinc-900">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <form action={logoutAction} className="mt-6 text-center">
        <button
          type="submit"
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100"
        >
          Keluar
        </button>
      </form>
    </div>
  );
}
