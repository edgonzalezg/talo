import { describe, expect, it } from "vitest";
import { countDone, useAcademy } from "@/features/academy/model/store";

describe("academy store", () => {
  it("toggles a lesson and counts it as done", () => {
    const store = useAcademy.forTenant("talo");
    const [course] = store.getState().courses;
    const pending = course.lessons.find((lesson) => !lesson.completed)!;
    store.getState().toggleLesson(course.id, pending.id);
    const updated = store.getState().courses.find((item) => item.id === course.id)!;
    expect(countDone(updated)).toBe(countDone(course) + 1);
  });
});
