"use client";

import { useState } from "react";
import { toast } from "sonner";
import { getPerson } from "@/shared/lib/people";
import { Accordion } from "@/shared/ui/accordion";
import { Avatar } from "@/shared/ui/avatar";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Button } from "@/shared/ui/button";
import { Progress } from "@/shared/ui/progress";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Status } from "@/shared/ui/status";
import { Tree, type TreeNode } from "@/shared/ui/tree";
import { getCourseProgress, useAcademy } from "./model/store";

/** Internal academy with curriculum tree, progress indicators and syllabus accordion. */
export function Academy() {
  const { courses, toggleLesson } = useAcademy();
  const [selectedId, setSelectedId] = useState(courses[0]?.id ?? "crs-1");

  const activeCourse =
    courses.find(
      (course) =>
        course.id === selectedId ||
        course.lessons.some((lesson) => lesson.id === selectedId),
    ) ?? courses[0];

  const allLessons = courses.flatMap((course) => course.lessons);
  const completedCount = allLessons.filter((lesson) => lesson.completed).length;
  const overallPercent =
    allLessons.length > 0
      ? Math.round((completedCount / allLessons.length) * 100)
      : 0;

  const curriculumTree: TreeNode[] = courses.map((course) => ({
    id: course.id,
    label: course.title,
    meta: `${getCourseProgress(course)}%`,
    children: course.lessons.map((lesson) => ({
      id: lesson.id,
      label: lesson.title,
      meta: lesson.completed ? "Done" : `${lesson.durationMin}m`,
    })),
  }));

  const instructor = getPerson(activeCourse.instructor);
  const courseProgress = getCourseProgress(activeCourse);

  return (
    <Sheet>
      <SheetBar
        title="Curriculum"
        meta={`${completedCount} of ${allLessons.length} lessons completed`}
      />
      <SheetSection className="border-b border-line">
        <Progress
          label="Workspace training progress"
          value={overallPercent}
          valueText={`${overallPercent}% (${completedCount}/${allLessons.length} lessons)`}
          tone={overallPercent === 100 ? "success" : "accent"}
        />
      </SheetSection>
      <div className="grid lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div className="border-line py-3 lg:border-e max-lg:border-b">
          <p className="px-5 pb-2 text-xs font-medium text-ink-subtle">
            Courses & lessons
          </p>
          <Tree
            label="Course curriculum"
            nodes={curriculumTree}
            selectedId={selectedId}
            onSelect={setSelectedId}
            defaultExpanded={courses.map((course) => course.id)}
          />
        </div>
        <div className="min-w-0">
          <SheetSection className="space-y-4">
            <Breadcrumbs
              items={[
                { label: "Academy" },
                { label: activeCourse.track },
                { label: activeCourse.title },
              ]}
            />
            <div className="space-y-2">
              <Status
                tone={courseProgress === 100 ? "success" : "accent"}
                className="text-xs"
              >
                {activeCourse.track} · {courseProgress}% complete
              </Status>
              <h2 className="text-2xl">{activeCourse.title}</h2>
              <p className="max-w-2xl text-sm text-ink-subtle">
                {activeCourse.description}
              </p>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-ink-muted">
              <Avatar name={instructor.name} size="sm" />
              <span>{instructor.name}</span>
              <span className="text-ink-subtle">· {instructor.title}</span>
            </div>
            <Progress
              label="Course completion"
              value={courseProgress}
              tone={courseProgress === 100 ? "success" : "accent"}
            />
          </SheetSection>
          <Accordion
            defaultValue={[activeCourse.lessons[0]?.id ?? ""]}
            items={activeCourse.lessons.map((lesson) => ({
              value: lesson.id,
              title: lesson.title,
              meta: `${lesson.durationMin} min · ${lesson.completed ? "Completed" : "Pending"}`,
              content: (
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="max-w-xl leading-6">{lesson.summary}</p>
                  <Button
                    size="sm"
                    variant={lesson.completed ? "outline" : "primary"}
                    onClick={() => {
                      toggleLesson(activeCourse.id, lesson.id);
                      toast(
                        lesson.completed
                          ? `Marked "${lesson.title}" incomplete`
                          : `Completed "${lesson.title}"`,
                        {
                          action: {
                            label: "Undo",
                            onClick: () => toggleLesson(activeCourse.id, lesson.id),
                          },
                        },
                      );
                    }}
                  >
                    {lesson.completed ? "Mark incomplete" : "Mark complete"}
                  </Button>
                </div>
              ),
            }))}
          />
        </div>
      </div>
    </Sheet>
  );
}
