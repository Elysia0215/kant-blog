"use server";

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

  console.log(title, content);

  //DB Insert 로직
  return "서버전송 완료";
}
