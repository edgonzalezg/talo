import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialCourses } from "../data";
import type { Course } from "./types";

interface AcademyState {
  courses: readonly Course[];
  /** Toggles completion state of a single lesson inside a course. */
  toggleLesson: (courseId: string, lessonId: string) => void;
}

/** Computes rounded completion percentage for one course. */
export function getCourseProgress(course: Course) {
  if (course.lessons.length === 0) return 0;
  const done = course.lessons.filter((lesson) => lesson.completed).length;
  return Math.round((done / course.lessons.length) * 100);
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
