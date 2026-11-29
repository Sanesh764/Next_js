export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return "https://saneshkumar.dev";
  }
  return raw.replace(/\/+$/, "");
}
