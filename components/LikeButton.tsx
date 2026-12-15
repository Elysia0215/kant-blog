// Client Component로 정의
"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  // 클릭 할 때 마다 상태(likes)를 변경하고 화면 갱신
  // 오른쪽 {카운팅(변수명)}

  return <button onClick={() => setLikes(likes + 1)}>"👍"{likes}</button>;
}
