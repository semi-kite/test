"use server";

import { prisma } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

function cookieName(postId: string) {
  return `qna_access_${postId}`;
}

export async function verifySecretPost(formData: FormData) {
  const postId = String(formData.get("postId") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();
  if (!postId || !password) throw new Error("필수 값 누락");

  const post = await prisma.qnaPost.findUnique({ where: { id: postId } });
  if (!post || !post.isSecret || !post.passwordHash) throw new Error("비밀글 정보 없음");

  const ok = await verifyPassword(password, post.passwordHash);
  if (!ok) throw new Error("비밀번호가 틀렸습니다.");

  cookies().set(cookieName(postId), "ok", {
    httpOnly: true,
    sameSite: "lax",
    path: `/qna/${postId}`,
    maxAge: 60 * 30,
  });

  redirect(`/qna/${postId}/open`);
}
