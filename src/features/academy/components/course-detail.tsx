"use client";

import { toast } from "sonner";
import { getPerson } from "@/shared/lib/people";
import { Accordion } from "@/shared/ui/accordion";
import { Button } from "@/shared/ui/button";
import { SheetSection } from "@/shared/ui/sheet";
import { BackButton } from "@/shared/ui/split-view";
import { Status } from "@/shared/ui/status";
import { useAcademy } from "../model/store";
import type { Course } from "../model/types";

interface CourseDetailProps {
  course: Course;
  onBack: () => void;
}

/** One course; each lesson opens to show what it covers. */
export function CourseDetail({ course, onBack }: CourseDetailProps) {
  const toggleLesson = useAcademy((state) => state.toggleLesson);
  const next = course.lessons.find(({ completed }) => !completed);

  return (
    <div className="min-w-0">
      <SheetSection>
        <BackButton onClick={onBack}>All courses</BackButton>
        <h2 className="text-xl">{course.title}</h2>
        <p className="mt-1 max-w-prose text-sm text-ink-muted">
          {course.description}
        </p>
        <p className="mt-2 text-sm text-ink-subtle">
          Taught by {getPerson(course.instructor).name}
        </p>
      </SheetSection>
      <Accordion
        defaultValue={next && [next.id]}
        items={course.lessons.map(
          ({ id, title, summary, durationMin, completed }) => ({
            value: id,
            title,
            meta: completed ? (
              <Status tone="success">Done</Status>
            ) : (
              `${durationMin} min`
            ),
            content: (
              <div className="flex flex-wrap items-start justify-between gap-4">
                <p className="max-w-prose leading-6">{summary}</p>
                <Button
                  size="sm"
                  onClick={() => {
                    toggleLesson(course.id, id);
                    toast(`${title} ${completed ? "not done" : "done"}`, {
                      action: {
                        label: "Undo",
                        onClick: () => toggleLesson(course.id, id),
                      },
                    });
                  }}
                >
                  {completed ? "Mark as not done" : "Mark as done"}
                </Button>
              </div>
            ),
          }),
        )}
      />
    </div>
  );
}
