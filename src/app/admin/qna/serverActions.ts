"use server";

import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";
import { revalidatePath } from "next/cache";

export async function deleteQnaPost(formData: FormData) {
  if (!isAdmin()) throw new Error("관리자 권한 없음");

  const id = String(formData.get("id") ?? "").trim();
  if (!id) throw new Error("잘못된 요청");

  await prisma.qnaPost.delete({ where: { id } });

  revalidatePath("/admin/qna");
  revalidatePath("/qna");
}
