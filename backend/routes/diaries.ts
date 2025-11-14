import express, { Request, Response } from "express";
import pool from "./db";

const router = express.Router();


// [POST] /api/diaries
// 새 일기 작성

router.post("/", async (req: Request, res: Response) => {
  const { user_id, date, mood_type, text } = req.body;

  try {
    const result = await pool.query(
      `
      INSERT INTO diaries (user_id, date, mood_type, text)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (user_id, date) DO UPDATE
      SET mood_type = EXCLUDED.mood_type,
          text = EXCLUDED.text,
          created_at = now()
      RETURNING *;
      `,
      [user_id, date, mood_type, text]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("[POST /diaries] Error:", err);
    res.status(500).json({ error: "Failed to create diary entry" });
  }
});


// [GET] /api/diaries/:user_id
// 특정 유저의 전체 일기 목록 조회

router.get("/:user_id", async (req: Request, res: Response) => {
  const { user_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT * FROM diaries WHERE user_id = $1 ORDER BY date DESC;`,
      [user_id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("[GET /diaries/:user_id] Error:", err);
    res.status(500).json({ error: "Failed to fetch diaries" });
  }
});

// [GET] /api/diaries/:user_id/:date
// 특정 날짜의 일기 1건 조회

router.get("/:user_id/:date", async (req: Request, res: Response) => {
  const { user_id, date } = req.params;

  try {
    const result = await pool.query(
      `SELECT * FROM diaries WHERE user_id = $1 AND date = $2;`,
      [user_id, date]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ message: "Diary not found" });

    res.json(result.rows[0]);
  } catch (err) {
    console.error("[GET /diaries/:user_id/:date] Error:", err);
    res.status(500).json({ error: "Failed to fetch diary entry" });
  }
});


// [DELETE] /api/diaries/:id
// 일기 삭제

router.delete("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await pool.query(`DELETE FROM diaries WHERE id = $1;`, [id]);
    res.json({ message: "Diary deleted successfully" });
  } catch (err) {
    console.error("[DELETE /diaries/:id] Error:", err);
    res.status(500).json({ error: "Failed to delete diary entry" });
  }
});

export default router;
