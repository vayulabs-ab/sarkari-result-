import "server-only";
import { SignJWT, jwtVerify } from "jose";
import type { ContactType } from "@/lib/supabase/types";

const SESSION_COOKIE_NAME = "examsafar_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 90; // 90 days

function getSecretKey(): Uint8Array {
  const secret = process.env.SESSION_JWT_SECRET;
  if (!secret) {
    throw new Error("SESSION_JWT_SECRET is not set");
  }
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  userId: string;
  contactType: ContactType;
  contactValue: string;
}

export async function signSession(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(getSecretKey());
}

export async function verifySession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (typeof payload.userId !== "string" || typeof payload.contactType !== "string") return null;
    return {
      userId: payload.userId,
      contactType: payload.contactType as SessionPayload["contactType"],
      contactValue: payload.contactValue as string,
    };
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  name: SESSION_COOKIE_NAME,
  httpOnly: true,
  secure: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_TTL_SECONDS,
};

export { SESSION_COOKIE_NAME };
