const API_ORIGIN =
  process.env.NEXT_PUBLIC_TRAY_WINDOWS_API_ORIGIN?.trim().replace(/\/+$/, "") ||
  (process.env.NODE_ENV === "development" ? "http://localhost:3000" : "");

export function getTrayWindowsApiUrl(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return API_ORIGIN ? `${API_ORIGIN}${normalizedPath}` : normalizedPath;
}
