"use client";

import { useActionState } from "react";

type PostFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
};

export default function PostForm({ action }: PostFormProps) {
  // state: 서버응답 메세지, formAction : 폼 제출 함수
  const [state, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction} className="post-form">
      <label>
        제목<input name="title" required></input>
      </label>
      <label>
        내용<textarea name="content" required></textarea>
      </label>
      <button type="submit" disabled={pending}>
        {pending ? "저장 중 ..." : "저장"}
      </button>
      {/* 서버가 반환한 메세지 출력 */}
      <p>{state}</p> {/* 🦄 state = action.ts가 return한 "서버전송 완료" */}
    </form>
  );
}
