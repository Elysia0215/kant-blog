// 클라이언트 컴포넌트 명시
"use client";

import { useActionState } from "react";
import { deletePost } from "@/app/posts/action";

// 상세 페이지에서 삭제할 게시글 id를 props 전달
export default function deletePostForm({ id }: { id: number }) {
  const [state, formAction, pending] = useActionState(deletePost, "");

  return (
    <form action={formAction}>
      {/* 🦄 제출하면 → action.ts deletePost 실행 */}
      <input type="hidden" name="id" value={id} />{" "}
      {/* 🦄 hidden(숨김) = 화면엔 안 보이고 값만 보냄 */}
      <button type="submit" disabled={pending}>
        {" "}
        {/* 🦄 pending(처리 중/true)이면 disabled(비활성) → 두 번 클릭 방지 */}
        {pending ? "삭제 중..." : "삭제"} {/* 🦄 조건 ? 참일 때 : 거짓일 때 */}
      </button>
      <p>{state}</p>
    </form>
  );
}
