import { jwtVerify } from "jose";

import { env } from "../infra/env/env";

export type SessionPayload = {
  roles?: string[];
  role: string;
} | null;

const secretKey = env.VITE_SESSION_SECRET;
const cookieName = env.VITE_JWT_NAME;

const encodedKey = new TextEncoder().encode(secretKey);

export async function decrypt(
  session: string | undefined = "",
): Promise<SessionPayload | undefined> {
  try {
    if (!session) return;

    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ["HS256"],
    });

    const user = payload.role
      ? { role: payload.role }
      : { roles: payload.roles };

    return user as SessionPayload;
  } catch (error) {
    console.log("Failed to verify session", error);
  }
}

export function getSession() {
  const cookies = document.cookie.toString().split(";");
  const sessionCookie = cookies.find((cookie) =>
    cookie.trim().startsWith(`${cookieName}=`),
  );

  if (!sessionCookie) return;

  const session = sessionCookie.split("=")[1];

  return decrypt(session);
}

export function deleteSession() {
  document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  window.location.reload();
}
