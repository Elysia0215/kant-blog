import PostForm from "@/components/PostForm";
import { createPost } from "@/app/posts/action"; // 절대경로

export default function NewPostPage() {
  return (
    <>
      <h1>글 작성</h1>
      {/*  ctrl + . 임포트  */}
      <PostForm action={createPost} />
    </>
  );
}
