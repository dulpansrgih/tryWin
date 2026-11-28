export interface GitHubAsset {
  id: number;
  name: string;
  size: number;
  downloadCount: number;
  browserDownloadUrl: string;
  contentType: string;
  type: "installer" | "portable" | "msi" | "archive" | "other";
}

export interface ReleaseInfo {
  repo: string;
  tagName: string;
  name: string;
  publishedAt: string;
  htmlUrl: string;
  body: string;
  isPrerelease: boolean;
  isFallback?: boolean;
  totalDownloads: number;
  primaryAsset: GitHubAsset | null;
  assets: GitHubAsset[];
}
