"use server";

import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { redirect } from "next/navigation";

export async function createQnaPost(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const isSecret = Boolean(formData.get("isSecret"));
  const password = String(formData.get("password") ?? "").trim();

  if (!name || !title || !content) throw new Error("필수 값 누락");

  let passwordHash: string | null = null;
  if (isSecret) {
    if (!password || password.length < 4) throw new Error("비밀글은 4자 이상 비밀번호가 필요합니다.");
    passwordHash = await hashPassword(password);
  }

  await prisma.qnaPost.create({
    data: { name, phone: phone || null, title, content, isSecret, passwordHash },
  });

  redirect("/qna");
}
