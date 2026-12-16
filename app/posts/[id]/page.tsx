import LikeButton from "@/components/LikeButton";
import { getPost } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";
import DeletePostForm from "@/components/DeletePostForm";

//포스트 하위는 post, posts는 상위에서 postspage 로 설정
export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값

  const post = await getPost(Number(id)); //SHFIT + ENTER 하면 자동 임포트 됨.

  if (!post) notFound();
  //DB에서 세부 데이터 Fetch 로직 실행
  return (
    <div>
      <h1>게시글 번호: {post.id}</h1>
      <p>{post.title}</p>
      <p>{post.content}</p>
      <LikeButton />
      {/* 수정페이지로 이동 */}
      <p>
        <Link href={`/posts/${post.id}/edit`}>수정</Link>
      </p>
      {/* 삭제 컴포넌트 추가 */}
      <DeletePostForm id={post.id} />
    </div>
  );
}

// Form 태그
/**
 * <form>
 * <imput name="userId" value="무명" />
 * <imput name="email" value="무명" />
 * <imput name="userName" value="무명" />
 * <button type"submit">저장></button>
 * </form>
 * GET / POST
 * GET http://kant-shop.com/userId=zack&email=my@gmail.com&userName=LJH
 * POST http://kant-shop.com
 */
