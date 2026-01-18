import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";

export function isAdmin() {
  const token = process.env.ADMIN_TOKEN ?? "";
  const cookie = cookies().get(COOKIE_NAME)?.value ?? "";
  return token.length > 0 && cookie === token;
}

export function setAdminSession() {
  const token = process.env.ADMIN_TOKEN ?? "";
  cookies().set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
}

export function clearAdminSession() {
  cookies().delete(COOKIE_NAME);
}
