"use client";

import React, { useState, useEffect } from "react";
import {
  Download,
  ChevronDown,
  Loader2,
  FileCode,
  Package,
  ExternalLink,
  Settings2,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { ReleaseInfo } from "@/lib/github-types";
import { formatBytes } from "@/lib/format-bytes";
import { getTrayWindowsApiUrl } from "@/lib/tray-windows-api";

interface DownloadButtonProps {
  initialRepo?: string;
  variant?: "hero" | "compact" | "nav";
}

export function DownloadButton({
  initialRepo,
  variant = "hero",
}: DownloadButtonProps) {
  const [repo, setRepo] = useState(initialRepo || "");
  const [release, setRelease] = useState<ReleaseInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [releaseError, setReleaseError] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [customRepoInput, setCustomRepoInput] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadRelease = async () => {
      try {
        const query = repo.trim() ? `?repo=${encodeURIComponent(repo.trim())}` : "";
        const res = await fetch(getTrayWindowsApiUrl(`/api/prjRelase/tray-windows/release${query}`), {
          cache: "no-store",
        });
        if (!res.headers.get("content-type")?.includes("application/json")) {
          throw new Error("API proyek utama belum terhubung. Atur NEXT_PUBLIC_TRAY_WINDOWS_API_ORIGIN saat build landing.");
        }
        const data = await res.json() as ReleaseInfo & { error?: string };
        if (!res.ok) {
          throw new Error(data.error ?? "Gagal mengambil informasi rilis.");
        }
        if (!data.tagName || !Array.isArray(data.assets)) {
          throw new Error("Respons informasi rilis tidak valid.");
        }
        if (!cancelled) {
          setRelease(data);
          setReleaseError("");
        }
      } catch (error) {
        if (!cancelled) {
          setRelease(null);
          setReleaseError(error instanceof Error ? error.message : "Gagal mengambil informasi rilis.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void loadRelease();
    return () => {
      cancelled = true;
    };
  }, [repo]);

  const primaryAsset = release?.primaryAsset;
  const downloadUrl = primaryAsset?.browserDownloadUrl || release?.htmlUrl || "";
  const sizeText = primaryAsset ? formatBytes(primaryAsset.size) : "Ukuran tidak tersedia";
  const version = release?.tagName || (loading ? "Memuat rilis..." : "Rilis belum tersedia");

  const handleDownloadClick = (assetUrl?: string) => {
    const targetUrl = assetUrl || downloadUrl;
    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleApplyRepo = (e: React.FormEvent) => {
    e.preventDefault();
    if (customRepoInput.trim()) {
      setLoading(true);
      setReleaseError("");
      setRelease(null);
      setRepo(customRepoInput.trim());
      setShowConfigModal(false);
    }
  };

  if (variant === "nav") {
    if (!release || !downloadUrl) {
      return (
        <span
          aria-disabled="true"
          title={releaseError || "Rilis belum tersedia"}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-400 px-3.5 py-2 text-xs font-semibold text-white opacity-70"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Rilis belum tersedia</span>
        </span>
      );
    }

    return (
      <a
        href={downloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-all shadow-sm hover:shadow"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Download {version}</span>
      </a>
    );
  }

  if (variant === "compact") {
    return (
      <div className="relative inline-flex items-center">
        <button
          onClick={() => handleDownloadClick()}
          disabled={loading || !downloadUrl}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs sm:text-sm transition-all shadow-md hover:shadow-blue-500/25 disabled:opacity-75"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span>Download untuk Windows</span>
          <span className="px-1.5 py-0.5 text-xs rounded bg-blue-800/60 font-mono">
            {version}
          </span>
        </button>
      </div>
    );
  }

  // Hero Variant (Perfect centered symmetrical button with dropdown)
  return (
    <div className="relative inline-flex rounded-2xl shadow-xl shadow-blue-500/20 dark:shadow-blue-900/30 overflow-visible">
      <button
        onClick={() => handleDownloadClick()}
        disabled={loading || !downloadUrl}
        className="inline-flex items-center gap-3.5 px-7 py-4 rounded-l-2xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm sm:text-base transition-all group"
      >
        {loading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <div className="p-1 rounded-xl bg-white/15 group-hover:bg-white/25 transition-colors">
            <Download className="w-5 h-5" />
          </div>
        )}
        <div className="text-left">
          <div className="leading-tight flex items-center gap-2">
            <span>Download untuk Windows</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/60 font-mono font-medium">
              {version}
            </span>
          </div>
          <p className="text-[11px] text-blue-100/90 font-normal mt-0.5">
            Windows 10 / 11 (64-bit) • C# .NET 10 • {sizeText}
          </p>
        </div>
      </button>

      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="px-4 py-4 rounded-r-2xl bg-blue-700 hover:bg-blue-800 border-l border-blue-500 text-white transition-colors flex items-center justify-center"
        title="Format Unduhan Tambahan (.zip, .msi, konfigurasi)"
        aria-expanded={showDropdown}
      >
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showDropdown ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown Menu for Assets & GitHub Info */}
      {showDropdown && (
        <div
          className="absolute left-0 right-0 sm:right-auto sm:w-80 top-full mt-2.5 z-50 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden py-2 select-none animate-in fade-in zoom-in-95 duration-150"
          onMouseLeave={() => setShowDropdown(false)}
        >
          <div className="px-3 py-1.5 border-b border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Format Rilis Resmi</span>
            {releaseError && <span className="text-[10px] text-amber-500 font-normal">{releaseError}</span>}
          </div>

          {release?.assets && release.assets.length > 0 ? (
            release.assets.map((asset) => (
              <button
                key={asset.id}
                onClick={() => {
                  handleDownloadClick(asset.browserDownloadUrl);
                  setShowDropdown(false);
                }}
                className="w-full px-3.5 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center justify-between group transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  {asset.type === "installer" ? (
                    <Package className="w-4 h-4 text-blue-500" />
                  ) : asset.type === "portable" ? (
                    <FileCode className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Download className="w-4 h-4 text-slate-400" />
                  )}
                  <div>
                    <div className="text-xs font-medium text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {asset.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {formatBytes(asset.size)} • {asset.downloadCount}x diunduh
                    </div>
                  </div>
                </div>
                <Download className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500" />
              </button>
            ))
          ) : (
            <div className="px-3 py-2 text-xs text-slate-500">
              {releaseError || "Tidak ada aset pada rilis terbaru."}
            </div>
          )}

          <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 px-3 flex flex-col gap-1">
            <a
              href={release?.htmlUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 flex items-center justify-between py-1"
            >
              <span className="flex items-center gap-1.5">
                <GithubIcon className="w-3.5 h-3.5" />
                Buka Halaman Rilis GitHub
              </span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            <button
              type="button"
              onClick={() => {
                setShowConfigModal(true);
                setShowDropdown(false);
              }}
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1.5 py-1 text-left"
            >
              <Settings2 className="w-3.5 h-3.5" />
              Uji Repository GitHub Kustom
            </button>
          </div>
        </div>
      )}

      {/* Modal for setting custom GitHub Repo */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <GithubIcon className="w-4 h-4 text-blue-500" />
                Uji GitHub Release API
              </h3>
              <button
                onClick={() => setShowConfigModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              Masukkan target repository GitHub (contoh: <code>username/tray-windows-app</code>) untuk menguji respons rilis API.
            </p>

            <form onSubmit={handleApplyRepo} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="contoh: yourname/tray-windows-app"
                  defaultValue={repo}
                  onChange={(e) => setCustomRepoInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowConfigModal(false)}
                  className="px-4 py-2 text-xs font-medium rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow"
                >
                  Terapkan & Muat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
