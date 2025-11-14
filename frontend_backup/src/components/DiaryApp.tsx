import { useState, useEffect } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import Diary from "./Diary";

const todayStr = (): string => new Date().toISOString().slice(0, 10);

export default function DiaryApp() {
  const [selectedDate, setSelectedDate] = useState<string>(todayStr());

  const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };

  return (
    <div style={{ maxWidth: 480, margin: "40px", textAlign: "left" }}>
      <h2>일기</h2>

      {/* 날짜 선택 */}
      <div style={{ margin: "8px 0 16px" }}>
        <label style={{ marginRight: 8, fontSize: 14 }}>날짜 선택</label>
        <input
          type="date"
          value={selectedDate}
          onChange={handleDateChange}
        />
      </div>

      {/* 다이어리 컴포넌트 (감정+일기) */}
      <Diary selectedDate={selectedDate} />
    </div>
  );
}
