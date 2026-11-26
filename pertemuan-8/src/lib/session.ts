import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "praktikum_session";

export type SessionUser = {
  id: number;
  name: string;
  nim: string | null;
  email: string;
  role: string;
};

function getSecret() {
  return process.env.SESSION_SECRET ?? "secret-praktikum-web";
}

function sign(payload: string) {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

// Session disimpan di cookie dalam bentuk payload JSON + tanda tangan HMAC.
export function encodeSession(user: SessionUser) {
  const payload = Buffer.from(JSON.stringify(user)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function decodeSession(value: string): SessionUser | null {
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const received = Buffer.from(signature);
  const valid = Buffer.from(expected);

  if (received.length !== valid.length || !timingSafeEqual(received, valid)) {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString()) as SessionUser;
  } catch {
    return null;
  }
}
