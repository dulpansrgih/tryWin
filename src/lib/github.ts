import { GitHubAsset, ReleaseInfo } from "./github-types";

export const DEFAULT_REPO = process.env.NEXT_PUBLIC_GITHUB_REPO || "developer/tray-windows-app";
export const DASHBOARD_URL = process.env.NEXT_PUBLIC_DASHBOARD_URL || "https://dulpansr.co/dashboard";

export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

export function classifyAsset(name: string): GitHubAsset["type"] {
  const lower = name.toLowerCase();
  if (lower.endsWith(".msi")) return "msi";
  if (lower.includes("setup") || lower.includes("installer") || lower.endsWith(".exe")) {
    return "installer";
  }
  if (lower.includes("portable") || lower.endsWith(".zip")) {
    return "portable";
  }
  if (lower.endsWith(".tar.gz") || lower.endsWith(".7z")) {
    return "archive";
  }
  return "other";
}

export function getMockRelease(repoName: string = DEFAULT_REPO): ReleaseInfo {
  const assets: GitHubAsset[] = [
    {
      id: 101,
      name: "TrayWindowsApp-Setup-x64.exe",
      size: 26004680,
      downloadCount: 1420,
      browserDownloadUrl: `https://github.com/${repoName}/releases/latest/download/TrayWindowsApp-Setup-x64.exe`,
      contentType: "application/vnd.microsoft.portable-executable",
      type: "installer",
    },
    {
      id: 102,
      name: "TrayWindowsApp-Portable-x64.zip",
      size: 24117248,
      downloadCount: 890,
      browserDownloadUrl: `https://github.com/${repoName}/releases/latest/download/TrayWindowsApp-Portable-x64.zip`,
      contentType: "application/zip",
      type: "portable",
    },
    {
      id: 103,
      name: "TrayWindowsApp-Installer-x64.msi",
      size: 27262976,
      downloadCount: 412,
      browserDownloadUrl: `https://github.com/${repoName}/releases/latest/download/TrayWindowsApp-Installer-x64.msi`,
      contentType: "application/x-msi",
      type: "msi",
    },
  ];

  return {
    repo: repoName,
    tagName: "v1.2.0",
    name: "Tray Windows App v1.2.0 - Network Monitor & Desktop Widgets",
    publishedAt: "2026-11-25T00:00:00.000Z",
    htmlUrl: `https://github.com/${repoName}/releases/latest`,
    body: `### Release Notes v1.2.0:
- Real-Time Network Barometer in tray icon
- Desktop Journal with local encryption
- Floating Sticky Notes with Always-on-Top
- Daily Task Tracker
- C# .NET Native AOT: RAM < 25 MB`,
    isPrerelease: false,
    isFallback: true,
    totalDownloads: 2722,
    primaryAsset: assets[0],
    assets,
  };
}

export async function fetchLatestRelease(
  repo: string = DEFAULT_REPO,
  apiKey?: string
): Promise<ReleaseInfo> {
  const trimmed = repo.trim().replace(/^https?:\/\/github\.com\//, "");
  if (!trimmed || !trimmed.includes("/")) {
    return getMockRelease(repo);
  }

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "TrayWindowsApp-LandingPage",
    };

    // Attach x-api-key header from env or caller
    const activeKey = apiKey || process.env.X_API_KEY || process.env.DOWNLOAD_API_KEY;
    if (activeKey) {
      headers["x-api-key"] = activeKey;
    }

    const url = `https://api.github.com/repos/${trimmed}/releases/latest`;
    const res = await fetch(url, {
      headers,
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return getMockRelease(trimmed);
    }

    const data = await res.json();
    const rawAssets: any[] = Array.isArray(data.assets) ? data.assets : [];

    const assets: GitHubAsset[] = rawAssets.map((a: any) => ({
      id: a.id,
      name: a.name,
      size: a.size,
      downloadCount: a.download_count || 0,
      browserDownloadUrl: a.browser_download_url,
      contentType: a.content_type,
      type: classifyAsset(a.name),
    }));

    const primaryAsset =
      assets.find((a) => a.type === "installer") ||
      assets.find((a) => a.type === "msi") ||
      assets.find((a) => a.type === "portable") ||
      assets[0] ||
      null;

    const totalDownloads = assets.reduce((acc, curr) => acc + curr.downloadCount, 0);

    return {
      repo: trimmed,
      tagName: data.tag_name || "v1.0.0",
      name: data.name || data.tag_name || "Latest Release",
      publishedAt: data.published_at || "2026-11-25T00:00:00.000Z",
      htmlUrl: data.html_url || `https://github.com/${trimmed}/releases/latest`,
      body: data.body || "",
      isPrerelease: Boolean(data.prerelease),
      isFallback: false,
      totalDownloads,
      primaryAsset,
      assets,
    };
  } catch (error) {
    return getMockRelease(trimmed);
  }
}
