"use server";

import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache"; // 🦄 4번 줄: cache(캐시 = 저장해둔 옛 화면) 관련 기능에서 가져옴
import { redirect } from "next/navigation";

/**
 * useActionState에 연결하는 서버 전용 함수
 * _prev : 이전결과 메세지 , '_'는 데이터가 없음을 암시하는 관례
 * formData : 넘어온 폼 데이터 (폼에서 보낸 입력값 묶음 → formData.get("title")처럼 input의 name으로 꺼냄)
 *
 */

export async function createPost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  //테스트용 - 일부러 지연
  await new Promise<void>((resolve) => setTimeout(resolve, 2000));

  const title = String(formData.get("title")).trim();
  // content 꺼내기 (없으면 "", 앞뒤 공백 제거)
  // || = 또는, 앞이 비었으면(null·빈 값) 뒤의 "" 사용
  // <textarea name="content">에 쓴 값

  const content = String(formData.get("content") || "").trim();
  //제목, 내용 확인
  if (!title || !content) {
    // 🦄 ! = 아니다 → 둘 중 하나라도 비었으면("")
    return "제목과 내용을 입력하세요."; // 🦄 여기서 끝, 아래 console.log·저장 안 감
  }

  // console.log(title, content);

  //DB Insert 로직
  try {
    await pool.query(
      "INSERT INTO public.posts (title, content) VALUES ($1, $2)",
      [title, content],
    );
  } catch (error) {
    console.error("글 저장 실패", error);
    return "저장 실패"; // 저장안되었을때 알림용.
  }
  // return "서버전송 완료"; 삭제

  // 화면 갱신
  revalidatePath("/posts");
  // 게시그 목록 페이지로 이동
  redirect("/posts");
}

export async function updatePost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title")).trim();
  const content = String(formData.get("content")).trim();

  try {
    const result = await pool.query(
      "UPDATE public.posts SET title = $1, content = $2 WHERE id = $3",
      [title, content, id], //배열 끝, 끝의 쉼표
    );

    if (result.rowCount === 0) return "수정할 글이 없습니다.";
  } catch (error) {
    console.error(error);
    return "글 수정 실패"; // 화면 출력용 state리턴값
  }

  revalidatePath("/posts");
  // 🦄 re(다시) + validate(유효하게 하다) + Path(주소)
  // 🦄 → /posts 화면에 저장해둔 옛 버전을 버리고, 다음에 열 때 새로 만들라는 뜻
  revalidatePath(`/posts/${id}`); //DB에서 새로 가져와라, 지금 값 버려라
  redirect(`/posts/${id}`);
}

export async function deletePost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));

  try {
    const result = await pool.query("DELETE FROM public.posts WHERE id = $1", [
      id,
    ]);
    if (result.rowCount === 0) return "삭제할 글이 없습니다.";
  } catch (error) {
    console.error(error);
    return "삭제에 실패했습니다.";
  }
  // 📄 app/posts/action.ts 95~97번 줄 (deletePost)
  revalidatePath("/posts"); // 🦄 목록 새로 만들기 → 지운 글이 목록에서 사라짐
  revalidatePath(`/posts/${id}`); // 🦄 지운 글 상세 페이지의 옛 화면 버리기
  redirect("/posts"); // 🦄 목록으로 이동 (상세 페이지 X)
}
