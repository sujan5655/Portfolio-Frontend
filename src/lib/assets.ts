export function resolveAssetUrl(
  path: string | null | undefined,
  fallback: string
): string {
  if (!path) return fallback;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (path.startsWith("/uploads/")) {
    const apiBase = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
    return `${apiBase}${path}`;
  }
  return path;
}
