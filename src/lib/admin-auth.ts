export async function adminSessionToken(passcode: string, secret: string) {
  const input = `${passcode}:${secret}`;
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function getAdminPasscode() {
  return (
    process.env.ADMIN_PASSCODE ??
    (process.env.NODE_ENV === "development" ? "from-maybe-admin" : "")
  );
}

export function getAdminSessionSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ??
    (process.env.NODE_ENV === "development" ? "local-admin-session-secret" : "")
  );
}
