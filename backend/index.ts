import express from "express";
import cors from "cors";
import diariesRouter from "./routes/diaries";
import checklistsRouter from "./routes/checklists";
import gaugeRouter from "./routes/gauge";


const app = express();
app.use(cors());
app.use(express.json());

// 일기 API 등록
app.use("/api/diaries", diariesRouter);
// 체크리스트 API 등록
app.use("/api/checklists", checklistsRouter);
// 게이지 API 등록(현주씌 보이시나요)
app.use("/api/gauge", gaugeRouter);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
