"use client";

import { useActionState } from "react";
import type { Post } from "@/lib/types";

type PostFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
  post?: Post; // 🦄 ? 있음 = 선택(optional) → 없어도 됨 (없으면 undefined)
};

export default function PostForm({ action, post }: PostFormProps) {
  // state: 서버응답 메세지, formAction : 폼 제출 함수
  const [state, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction} className="post-form">
      {/* 숨겨진 태그 id */}
      {post && <input type="hidden" name="id" value={post.id} />}
      <label>
        {/* defaultValue 있으면 뒤에꺼를 출력한다  ()? */}
        제목<input name="title" required defaultValue={post?.title}></input>
      </label>
      <label>
        내용{" "}
        <textarea
          name="content"
          required
          defaultValue={post?.content}
        ></textarea>
      </label>
      <button type="submit" disabled={pending}>
        {pending ? "저장 중 ..." : "저장"}
      </button>
      {/* 서버가 반환한 메세지 출력 */}
      <p>{state}</p> {/* 🦄 state = action.ts가 return한 "서버전송 완료" */}
    </form>
  );
}
