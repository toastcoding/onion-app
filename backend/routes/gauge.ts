import express, { Request, Response } from "express";
import pool from "./db";

const router = express.Router();


// [POST] /api/gauge
// 게이지 데이터 생성 (유저 최초 생성 시 1회)

router.post("/", async (req: Request, res: Response) => {
  const { user_id } = req.body;

  try {
    const result = await pool.query(
      `
      INSERT INTO gauge (user_id, current_level, daily_progress, total_progress)
      VALUES ($1, 1, 0, 0.0)
      ON CONFLICT (user_id) DO NOTHING
      RETURNING *;
      `,
      [user_id]
    );

    res.status(201).json(result.rows[0] || { message: "Gauge already exists" });
  } catch (err) {
    console.error("[POST /gauge] Error:", err);
    res.status(500).json({ error: "Failed to create gauge entry" });
  }
});


// [GET] /api/gauge/:user_id
// 특정 유저의 게이지 정보 가져오기

router.get("/:user_id", async (req: Request, res: Response) => {
  const { user_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT * FROM gauge WHERE user_id = $1;`,
      [user_id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ message: "Gauge not found" });

    res.json(result.rows[0]);
  } catch (err) {
    console.error("[GET /gauge/:user_id] Error:", err);
    res.status(500).json({ error: "Failed to fetch gauge" });
  }
});


// [PATCH] /api/gauge/:user_id
// 하루 완료 체크리스트 개수를 업데이트 (progress 증가)

router.patch("/:user_id", async (req: Request, res: Response) => {
  const { user_id } = req.params;
  const { addProgress } = req.body; // 예: { "addProgress": 3 }

  try {
    const result = await pool.query(
      `
      UPDATE gauge
      SET 
        daily_progress = daily_progress + $1,
        total_progress = total_progress + $1,
        updated_at = now()
      WHERE user_id = $2
      RETURNING *;
      `,
      [addProgress, user_id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("[PATCH /gauge/:user_id] Error:", err);
    res.status(500).json({ error: "Failed to update gauge" });
  }
});


// [PATCH] /api/gauge/:user_id/reset
// 자정마다 일일 게이지 초기화 (daily_progress → 0)

router.patch("/:user_id/reset", async (req: Request, res: Response) => {
  const { user_id } = req.params;

  try {
    const result = await pool.query(
      `
      UPDATE gauge
      SET daily_progress = 0,
          last_check_date = CURRENT_DATE
      WHERE user_id = $1
      RETURNING *;
      `,
      [user_id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("[PATCH /gauge/:user_id/reset] Error:", err);
    res.status(500).json({ error: "Failed to reset gauge" });
  }
});

export default router;
