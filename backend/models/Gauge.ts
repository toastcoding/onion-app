export interface Gauge {
  id: number;
  user_id: number;
  last_check_date: string;
  current_level: number;
  daily_progress: number;
  total_progress: number;
  updated_at: string;
}
