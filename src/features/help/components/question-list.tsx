import { Accordion } from "@/shared/ui/accordion";
import { EmptyState } from "@/shared/ui/empty-state";
import { faqTopics } from "../data";
import type { FaqArticle } from "../model/types";

/** Questions grouped by topic; each one opens to show its answer. */
export function QuestionList({ questions }: { questions: readonly FaqArticle[] }) {
  if (questions.length === 0) {
    return (
      <EmptyState
        title="No questions found"
        description="Try another word or open a support ticket."
      />
    );
  }
  return faqTopics.map((topic) => {
    const items = questions.filter((question) => question.topic === topic.id);
    if (items.length === 0) return null;
    return (
      <section
        key={topic.id}
        className="grid border-b border-line last:border-b-0 lg:grid-cols-[16rem_minmax(0,1fr)]"
      >
        <h3 className="px-5 pt-3.5 text-sm leading-5 max-lg:pb-2">
          {topic.label}
        </h3>
        <Accordion
          className="border-y-0"
          items={items.map(({ id, question, answer }) => ({
            value: id,
            title: question,
            content: <p className="max-w-prose leading-6">{answer}</p>,
          }))}
        />
      </section>
    );
  });
}
