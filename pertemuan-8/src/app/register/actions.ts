"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/prisma/db";
import { encodeSession, SESSION_COOKIE } from "@/lib/session";

export type RegisterState = {
  error?: string;
};

export async function registerAction(
  _prevState: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const name = String(formData.get("name") ?? "").trim();
  const nim = String(formData.get("nim") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name || !email || !password) {
    return { error: "Nama lengkap, email, dan password wajib diisi." };
  }

  if (password.length < 6) {
    return { error: "Password minimal 6 karakter." };
  }

  const existingUser = await db.orm.User.where({ email }).first();

  if (existingUser) {
    return { error: "Email sudah terdaftar. Silakan gunakan email lain." };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await db.orm.User.create({
    name,
    nim: nim || null,
    email,
    password: hashedPassword,
    role: "mahasiswa",
  }).catch(() => null);

  if (!user) {
    return { error: "Gagal membuat akun. Silakan coba lagi." };
  }

  const cookieStore = await cookies();

  cookieStore.set(
    SESSION_COOKIE,
    encodeSession({
      id: user.id,
      name: user.name ?? name,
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
