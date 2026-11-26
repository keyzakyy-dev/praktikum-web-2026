import { Suspense } from "react";
import ProfileContent from "./profile-content";

export default function ProfilePage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12">
      <Suspense
        fallback={
          <p className="text-sm text-zinc-500">Memuat data profil...</p>
        }
      >
        <ProfileContent />
      </Suspense>
    </main>
  );
}
