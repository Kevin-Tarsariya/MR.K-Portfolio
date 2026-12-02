import { NextResponse } from "next/server";
import { existsSync } from "fs";
import path from "path";
import { profileData } from "@/data/profile";

export async function GET() {
  const relativePath = profileData.resumePath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", relativePath);
  const available = existsSync(fullPath);

  return NextResponse.json({
    available,
    path: profileData.resumePath,
    expectedLocation: `public/${relativePath}`,
  });
}
