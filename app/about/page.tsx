// 📄 app/about/page.tsx
import Image from "next/image"; // 🦄 Next.js 이미지 컴포넌트 (대문자 I) – <img>를 자동 최적화해 줌

export default function AboutPage() {
  return (
    <>
      <p>블로그 소개</p>
      {/* public/images/랏코.ico → 주소는 /images/랏코.ico (public은 빼고 씀) */}
      <Image
        src="/images/랏코.ico" // 🦄 실제 파일 이름이랑 확장자까지 똑같이
        alt="개발자 프로필 사진" // 🦄 alt = alternative(대체) 글: 이미지가 안 뜰 때나 화면 낭독기가 읽는 설명
        width={200} // 🦄 Image는 width·height가 필수
        height={160}
        loading="eager" // 🦄 eager = 바로 로딩 / lazy = 스크롤해서 가까워지면 로딩
      />
    </>
  );
}
