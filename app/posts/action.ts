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
  const title = String(formData.get("title")).trim();
  // content 꺼내기 (없으면 "", 앞뒤 공백 제거)
  // <textarea name="content">에 쓴 값
  // || = 또는, 앞이 비었으면(null·빈 값) 뒤의 "" 사용

  const content = String(formData.get("content") || "").trim();

  console.log(title, content);
  return "서버전송 완료";
}
