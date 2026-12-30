import crypto from "node:crypto";
import { cookies } from "next/headers";

export const MARKETING_COOKIE_NAME = "upmeds_mkt_session";

const SESSION_SECRET =
  process.env.MARKETING_SESSION_SECRET ||
  "upmeds_dev_marketing_secret_change_in_prod_2026";

export function hashPassword(plain: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(plain, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(plain: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(plain, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function signSessionToken(memberId: string): string {
  const payload = Buffer.from(
    JSON.stringify({ memberId, iat: Date.now() }),
    "utf8"
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string): string | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      memberId?: string;
    };
    return parsed.memberId || null;
  } catch {
    return null;
  }
}

export async function getAuthenticatedMarketingMemberId(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(MARKETING_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}
