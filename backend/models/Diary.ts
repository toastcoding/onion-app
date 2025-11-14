export type MoodType =
  | "HAPPY"
  | "NEUTRAL"
  | "CALM"
  | "SAD"
  | "ANGRY"
  | "TIRED"
  | "LOVE";

export interface Diary {
  id: number;
  user_id: number;
  date: string;
  text: string;
  mood_type: MoodType;
  created_at: string;
}
