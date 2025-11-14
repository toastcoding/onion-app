import { useState, useEffect } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";

export const MoodType = {
  HAPPY: "happy",
  NEUTRAL: "neutral",
  CALM: "calm",
  SAD: "sad",
  ANGRY: "angry",
  TIRED: "tired",
  LOVE: "love",
} as const;

export type MoodType = typeof MoodType[keyof typeof MoodType];


// ✅ 2️⃣ 인터페이스 정의
interface Mood {
  icon: MoodType;
  name: string;
  type: "emoji" | "image";
}

interface DiaryProps {
  selectedDate: string;
}

interface DiaryEntry {
  mood: MoodType;
  text: string;
}

// ✅ 3️⃣ 기본 감정 목록 — enum 사용
const DEFAULT_MOODS: Mood[] = [
  { icon: MoodType.HAPPY, name: "기쁨", type: "emoji" },
  { icon: MoodType.NEUTRAL, name: "보통", type: "emoji" },
  { icon: MoodType.CALM, name: "무덤덤", type: "emoji" },
  { icon: MoodType.SAD, name: "슬픔", type: "emoji" },
  { icon: MoodType.ANGRY, name: "화남", type: "emoji" },
  { icon: MoodType.TIRED, name: "피곤", type: "emoji" },
  { icon: MoodType.LOVE, name: "사랑", type: "emoji" },
];

export default function Diary({ selectedDate }: DiaryProps) {
  const [moods] = useState<Mood[]>(DEFAULT_MOODS);
  const [mood, setMood] = useState<MoodType>(MoodType.HAPPY);
  const [text, setText] = useState<string>("");

  useEffect(() => {
    const raw = localStorage.getItem("diaryStore");
    const store: Record<string, DiaryEntry> = raw ? JSON.parse(raw) : {};
    const entry = store[selectedDate];
    if (entry) {
      setMood(entry.mood || MoodType.HAPPY);
      setText(entry.text || "");
    } else {
      setMood(MoodType.HAPPY);
      setText("");
    }
  }, [selectedDate]);

  const saveDiary = () => {
    const raw = localStorage.getItem("diaryStore");
    const store: Record<string, DiaryEntry> = raw ? JSON.parse(raw) : {};
    store[selectedDate] = { mood, text };
    localStorage.setItem("diaryStore", JSON.stringify(store));
    alert("일기가 저장되었습니다!");
  };

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  return (
    <div style={{ marginTop: 24 }}>
      <h3>📔 {selectedDate} 일기</h3>

      {/* 감정 선택 */}
      <div style={{ fontWeight: "bold", marginBottom: 4 }}>오늘의 감정</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
        {moods.map((m, idx) => (
          <button
            key={idx}
            onClick={() => setMood(m.icon)}
            title={m.name}
            style={{
              width: 44,
              height: 44,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 8,
              border: m.icon === mood ? "2px solid #333" : "1px solid #ccc",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: 24 }}>{m.icon}</span>
          </button>
        ))}
      </div>

      {/* 일기 작성 */}
      <textarea
        value={text}
        onChange={handleTextChange}
        placeholder="오늘 하루를 기록해보세요"
        rows={6}
        style={{
          width: "100%",
          padding: 8,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />

      <div style={{ marginTop: 8 }}>
        <button onClick={saveDiary} style={{ padding: "6px 12px" }}>
          저장
        </button>
      </div>
    </div>
  );
}
