// 📄 app/api/db-check/route.ts → 주소: /api/db-check
import { connection } from "next/server"; // 🦄 "이건 실제 요청 때 실행해" 표시용 함수
import { pool } from "@/lib/db"; // 🦄 아까 만든 DB 연결 묶음(Pool)

export async function GET() {
  // 🦄 GET = 이 주소로 "조회" 요청이 오면 실행 (함수 이름이 곧 HTTP 방식)
  // 빌드 시점이 아닌 실제 요청에서 DB를 조회합니다.
  await connection(); // 🦄 이게 없으면 npm run build 때 한 번 실행한 결과를 계속 재사용할 수 있음 → 매번 새로 조회하게 함
  const result = await pool.query("SELECT NOW() AS now"); // 🦄 DB에 SQL 보내기: "지금 시간 알려줘", 결과 칸 이름은 now
  return Response.json(result.rows[0]); // 🦄 rows = 결과 줄들(배열), [0] = 첫 줄 → JSON으로 응답
}
