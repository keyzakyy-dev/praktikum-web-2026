import { cookies } from "next/headers";
import { decodeSession, SESSION_COOKIE, type SessionUser } from "./session";

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const value = cookieStore.get(SESSION_COOKIE)?.value;

  if (!value) return null;

  return decodeSession(value);
}
