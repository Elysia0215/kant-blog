import { getPosts } from "@/lib/posts";
import Link from "next/link";
// import { useEffect } from "react";

export default async function PostsPage() {
  // await new Promise((resolve) => setTimeout(resolve, 1000)); // 지연 추가

  // 데이터 조회
  const posts = await getPosts(); // ctrl + . -> import

  // useEffect(함수, [배열]); 기존에는 해당꺼를 써서 기다려야 됬지만 비동기 함수로 대체되었다?
  return (
    <div>
      <h1>게시글 목록</h1>
      {/* 결과가 없을 때 안내문구 표시 */}
      {/* 앞에가 참이면 뒤에꺼 출력 */}
      {posts.length === 0 && <p>게시글이 없습니다.</p>}
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            {/* ctrl + . 하고 임포트 !! 가져오기 */}
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
