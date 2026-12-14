import Link from "next/link";

export default async function PostsPage() {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // 지연 추가
  return (
    <div>
      <h1>게시글 목록</h1>
      <ul>
        <li>
          {/* ctrl + . 하고 임포트 !! 가져오기 */}
          <Link href="/posts/1">첫 번째 포스트</Link>
        </li>
        <li>
          {/* ctrl + . 하고 임포트 !! 가져오기 */}
          <Link href="/posts/2">두 번째 포스트</Link>
        </li>
      </ul>
    </div>
  );
}
