import { NextResponse } from "next/server";
import { clearAdminSession } from "@/lib/adminAuth";

export async function GET(request: Request) {
  clearAdminSession();
  const url = new URL("/admin/login", request.url);
  return NextResponse.redirect(url);
}
