import { connection } from "next/server";
import { pool } from "@/lib/db";
import { Post } from "@/lib/types";

// 전체 데이터 반환
export async function getPosts(): Promise<Post[]> {
  // 접속
  await connection();
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts ORDER BY id DESC",
  );
  return result.rows;
}

// 특정 id의 데이터 반환
export async function getPost(id: number): Promise<Post> {
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts WHERE id =$1",
    [id],
  );
  // 변수를 전달하는 형태로 해야지, 비밀번호 탈취하는 경우가 드뭄. 파라미터 전달하는 방식은 문자열을 내부에서 치환하는 방식으로!

  return result.rows[0];
}
