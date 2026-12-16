// 📄 lib/types.ts (새 파일)
// 🦄 type = 타입(자료 모양), export = 내보내기(다른 파일에서 import 가능)
// → posts.ts 3번 줄에서 import { Post } from "@/lib/types" 로 가져다 씀
export type Post = {
  id: number; // 🦄 게시글 번호 ← DB posts 테이블 id 컬럼
  title: string; // 🦄 제목 ← title 컬럼
  content: string; // 🦄 내용 ← content 컬럼
};
