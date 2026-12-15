/**
 *  /posts/2 => params id =2
 */

import LikeButton from "@/components/LikeButton";

//포스트 하위는 post, posts는 상위에서 postspage 로 설정
export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값

  // 임시로 오류 발생 id=500
  // if (id === "500") throw new Error("오류 테스트"); // 🦄 테스트 끝 → 주석, === = 타입까지 같은지 비교

  //DB에서 세부 데이터 Fetch 로직 실행
  return (
    <div>
      <h1>게시글 번호: {id}</h1>
      <LikeButton />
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
