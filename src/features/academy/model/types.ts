export interface Lesson {
  id: string;
  title: string;
  durationMin: number;
  summary: string;
  completed: boolean;
}

/** Structured workspace training course containing ordered lessons. */
export interface Course {
  id: string;
  title: string;
  track: string;
  instructor: string;
  description: string;
  lessons: readonly Lesson[];
}
