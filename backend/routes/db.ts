import dotenv from "dotenv";
import { Pool } from "pg";

// .env 파일 로드
dotenv.config();

// 환경 변수 타입 정의
interface DBEnv {
  DB_USER: string;
  DB_PASSWORD: string;
  DB_HOST: string;
  DB_PORT: string;
  DB_DATABASE: string;
}

// Pool 설정 — 환경 변수에서 값 읽기
const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_DATABASE,
});

// 연결 테스트
pool.connect()
  .then(() => console.log("PostgreSQL connected successfully"))
  .catch((err) => console.error("Database connection error:", err));

// export
export default pool;
