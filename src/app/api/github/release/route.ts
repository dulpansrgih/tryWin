import { NextRequest, NextResponse } from "next/server";
import { fetchLatestRelease, DEFAULT_REPO } from "@/lib/github";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const repoParam = searchParams.get("repo") || DEFAULT_REPO;

  // Retrieve optional x-api-key from incoming header
  const clientApiKey = request.headers.get("x-api-key") || undefined;

  try {
    const release = await fetchLatestRelease(repoParam, clientApiKey);
    return NextResponse.json(release);
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Failed to fetch release" },
      { status: 500 }
    );
  }
}
