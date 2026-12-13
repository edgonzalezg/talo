"use client";

import { useState } from "react";
import { PickList } from "@/shared/ui/pick-list";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { SplitView } from "@/shared/ui/split-view";
import { CourseDetail } from "./components/course-detail";
import { countDone, useAcademy } from "./model/store";

/** Courses of the workspace beside the lessons of the open one. */
export function Academy() {
  const courses = useAcademy((state) => state.courses);
  const [selectedId, setSelectedId] = useState(courses[0].id);
  const [showDetail, setShowDetail] = useState(false);

  const active = courses.find(({ id }) => id === selectedId) ?? courses[0];
  const total = courses.reduce((sum, { lessons }) => sum + lessons.length, 0);
  const done = courses.reduce((sum, course) => sum + countDone(course), 0);

  return (
    <Sheet>
      <SheetBar
        title={`${done} of ${total} lessons done`}
        meta={`${courses.length} ${courses.length === 1 ? "course" : "courses"}`}
      />
      <SplitView
        showDetail={showDetail}
        list={
          <PickList
            label="Courses"
            items={courses}
            selectedId={active.id}
            onSelect={(id) => {
              setSelectedId(id);
              setShowDetail(true);
            }}
            renderItem={(course) => (
              <span className="grid gap-1">
                <span className="font-medium text-ink">{course.title}</span>
                <span className="flex justify-between gap-2 text-xs text-ink-subtle">
                  {course.track}
                  <span className="tabular-nums">
                    {countDone(course)} of {course.lessons.length}
                  </span>
                </span>
              </span>
            )}
          />
        }
        detail={
          <CourseDetail
            key={active.id}
            course={active}
            onBack={() => setShowDetail(false)}
          />
        }
      />
    </Sheet>
  );
}
