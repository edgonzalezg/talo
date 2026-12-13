import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialCourses } from "../data";
import type { Course } from "./types";

interface AcademyState {
  courses: readonly Course[];
  /** Toggles completion state of a single lesson inside a course. */
  toggleLesson: (courseId: string, lessonId: string) => void;
}

/** Counts the finished lessons of a course. */
export function countDone({ lessons }: Course) {
  return lessons.filter(({ completed }) => completed).length;
}

/** Workspace-scoped store for academy courses and lesson progress. */
export const useAcademy = createTenantStore<AcademyState>((tenantId) => (set) => ({
  courses: initialCourses[tenantId],
  toggleLesson: (courseId, lessonId) =>
    set(({ courses }) => ({
      courses: courses.map((course) =>
        course.id !== courseId
          ? course
          : {
              ...course,
              lessons: course.lessons.map((lesson) =>
                lesson.id === lessonId
                  ? { ...lesson, completed: !lesson.completed }
                  : lesson,
              ),
            },
      ),
    })),
}));
