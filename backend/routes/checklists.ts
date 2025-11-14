import express, { Request, Response } from "express";
import pool from "./db";

const router = express.Router();

// [POST] /api/checklists
// 새로운 할 일 추가

router.post("/", async (req: Request, res: Response) => {
  const { user_id, task } = req.body;

  try {
    const result = await pool.query(
      `
      INSERT INTO checklists (user_id, task, is_done)
      VALUES ($1, $2, FALSE)
      RETURNING *;
      `,
      [user_id, task]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("[POST /checklists] Error:", err);
    res.status(500).json({ error: "Failed to add task" });
  }
});


// [GET] /api/checklists/:user_id
// 특정 유저의 전체 체크리스트 조회

router.get("/:user_id", async (req: Request, res: Response) => {
  const { user_id } = req.params;

  try {
    const result = await pool.query(
      `SELECT * FROM checklists WHERE user_id = $1 ORDER BY id ASC;`,
      [user_id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("[GET /checklists/:user_id] Error:", err);
    res.status(500).json({ error: "Failed to fetch checklist" });
  }
});


// [PATCH] /api/checklists/:id
// 특정 항목 완료/해제 토글

router.patch("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const { is_done } = req.body;

  try {
    const result = await pool.query(
      `
      UPDATE checklists
      SET is_done = $1, updated_at = now()
      WHERE id = $2
      RETURNING *;
      `,
      [is_done, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("[PATCH /checklists/:id] Error:", err);
    res.status(500).json({ error: "Failed to update task" });
  }
});


// [DELETE] /api/checklists/:id
// 특정 항목 삭제

router.delete("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    await pool.query(`DELETE FROM checklists WHERE id = $1;`, [id]);
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    console.error("[DELETE /checklists/:id] Error:", err);
    res.status(500).json({ error: "Failed to delete task" });
  }
});


// [GET] /api/checklists/:user_id/progress
// 사용자의 오늘 체크리스트 완료 비율 계산
 
router.get("/:user_id/progress", async (req: Request, res: Response) => {
  const { user_id } = req.params;

  try {
    const result = await pool.query(
      `
      SELECT
        COUNT(*) FILTER (WHERE is_done = true)::int AS done,
        COUNT(*)::int AS total
      FROM checklists
      WHERE user_id = $1;
      `,
      [user_id]
    );

    const { done, total } = result.rows[0];
    const progress = total > 0 ? (done / total) * 100 : 0;

    res.json({ done, total, progress });
  } catch (err) {
    console.error("[GET /checklists/:user_id/progress] Error:", err);
    res.status(500).json({ error: "Failed to calculate progress" });
  }
});

export default router;
