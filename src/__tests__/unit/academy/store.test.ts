import { describe, expect, it } from "vitest";
import { getCourseProgress, useAcademy } from "@/features/academy/model/store";

describe("academy store", () => {
  it("toggles lesson completion and updates course percentage", () => {
    const store = useAcademy.forTenant("northfold");
    const [course] = store.getState().courses;
    const before = getCourseProgress(course);
    const pending = course.lessons.find((lesson) => !lesson.completed)!;
    store.getState().toggleLesson(course.id, pending.id);
    const updated = store.getState().courses.find((item) => item.id === course.id)!;
    expect(getCourseProgress(updated)).toBeGreaterThan(before);
  });
});
