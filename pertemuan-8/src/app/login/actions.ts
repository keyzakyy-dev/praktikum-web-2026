"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/prisma/db";
import { encodeSession, SESSION_COOKIE } from "@/lib/session";

export type LoginState = {
  error?: string;
};

export async function loginAction(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan password wajib diisi." };
  }

  const user = await db.orm.User.where({ email }).first();

  if (!user || !user.password) {
    return { error: "Email atau password salah." };
  }

  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    return { error: "Email atau password salah." };
  }

  const cookieStore = await cookies();

  cookieStore.set(
    SESSION_COOKIE,
    encodeSession({
      id: user.id,
      name: user.name ?? "Pengguna",
      nim: user.nim,
      email: user.email,
      role: user.role,
    }),
    {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      secure: process.env.NODE_ENV === "production",
    },
  );

  redirect("/dashboard/profile");
}
