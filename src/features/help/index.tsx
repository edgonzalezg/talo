"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { matchesTerm, paginate } from "@/shared/lib/list";
import { Button } from "@/shared/ui/button";
import { Pagination } from "@/shared/ui/pagination";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { QuestionList } from "./components/question-list";
import { TicketDrawer } from "./components/ticket-drawer";
import { TicketTable } from "./components/ticket-table";
import { faqArticles } from "./data";
import { useHelp } from "./model/store";

const tabs = [
  { value: "faq", label: "Questions" },
  { value: "tickets", label: "Support tickets" },
] as const;

type HelpTab = (typeof tabs)[number]["value"];

/** Answers to common questions and the support tickets of the workspace. */
export function HelpCenter() {
  const { tickets, addTicket } = useHelp();
  const [tab, setTab] = useState<HelpTab>("faq");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);

  const open = tickets.filter(({ status }) => status !== "resolved").length;
  const shown = paginate(
    tickets.filter(({ subject, number, topic }) =>
      matchesTerm(query, subject, number, topic),
    ),
    page,
  );

  return (
    <Sheet>
      <SheetBar
        title={tab === "faq" ? "Common questions" : "Support tickets"}
        meta={`${open} open ${open === 1 ? "ticket" : "tickets"}`}
      >
        <SearchField
          label="Search help center"
          value={query}
          onValueChange={(next) => {
            setQuery(next);
            setPage(1);
          }}
          className="w-48"
        />
        <Segmented
          label="Help center section"
          value={tab}
          onValueChange={setTab}
          options={tabs}
        />
        <Button variant="primary" onClick={() => setAdding(true)}>
          <PlusIcon size={16} aria-hidden />
          New ticket
        </Button>
      </SheetBar>
      {tab === "faq" ? (
        <QuestionList
          questions={faqArticles.filter(({ question, answer }) =>
            matchesTerm(query, question, answer),
          )}
        />
      ) : (
        <>
          <TicketTable tickets={shown.items} />
          <Pagination
            page={shown.page}
            totalPages={shown.totalPages}
            onPageChange={setPage}
          />
        </>
      )}
      <TicketDrawer
        open={adding}
        onOpenChange={setAdding}
        nextNumber={`SUP-${420 + tickets.length}`}
        onSave={(ticket) => {
          addTicket(ticket);
          setTab("tickets");
          toast(`Opened ${ticket.number}`);
        }}
      />
    </Sheet>
  );
}
