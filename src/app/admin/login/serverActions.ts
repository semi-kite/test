"use server";

import { redirect } from "next/navigation";
import { setAdminSession } from "@/lib/adminAuth";

export async function loginAdmin(formData: FormData) {
  const token = String(formData.get("token") ?? "").trim();
  const real = process.env.ADMIN_TOKEN ?? "";
  if (!real || token !== real) throw new Error("토큰이 올바르지 않습니다.");
  setAdminSession();
  redirect("/admin");
}
