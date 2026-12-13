"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { getPerson } from "@/shared/lib/people";
import { Accordion } from "@/shared/ui/accordion";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Button } from "@/shared/ui/button";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import { MenuItem } from "@/shared/ui/menu";
import { Pagination } from "@/shared/ui/pagination";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Status, type StatusTone } from "@/shared/ui/status";
import { Tree, type TreeNode } from "@/shared/ui/tree";
import { TicketDrawer } from "./components/ticket-drawer";
import { faqArticles, faqTopics } from "./data";
import { useHelp } from "./model/store";
import type { SupportTicket, TicketPriority, TicketStatus } from "./model/types";

type HelpTab = "faq" | "tickets";
const PAGE_SIZE = 4;

const tabs: readonly { value: HelpTab; label: string }[] = [
  { value: "faq", label: "Questions" },
  { value: "tickets", label: "Support tickets" },
];

const statusTone: Record<TicketStatus, StatusTone> = {
  open: "accent",
  waiting: "warning",
  resolved: "success",
};

const priorityTone: Record<TicketPriority, StatusTone> = {
  normal: "neutral",
  high: "warning",
  urgent: "danger",
};

/** Help center combining searchable FAQ answers and workspace support tickets. */
export function HelpCenter() {
  const { tickets, addTicket, setStatus } = useHelp();
  const [tab, setTab] = useState<HelpTab>("faq");
  const [topicId, setTopicId] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const openCount = tickets.filter((ticket) => ticket.status !== "resolved").length;
  const activeTopic = faqTopics.find((topic) => topic.id === topicId);

  const filteredFaqs = faqArticles.filter((article) => {
    if (topicId !== "all" && article.topic !== topicId) return false;
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return (
      article.question.toLowerCase().includes(term) ||
      article.answer.toLowerCase().includes(term)
    );
  });

  const filteredTickets = tickets.filter((ticket) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return (
      ticket.subject.toLowerCase().includes(term) ||
      ticket.number.toLowerCase().includes(term) ||
      ticket.topic.toLowerCase().includes(term)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredTickets.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageTickets = filteredTickets.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const treeNodes: TreeNode[] = [
    {
      id: "all",
      label: "All topics",
      meta: `${faqArticles.length}`,
      children: faqTopics.map((topic) => ({
        id: topic.id,
        label: topic.label,
        meta: `${faqArticles.filter((item) => item.topic === topic.id).length}`,
      })),
    },
  ];

  const handleToggleStatus = (ticket: SupportTicket) => {
    const previous = ticket.status;
    const next: TicketStatus = previous === "resolved" ? "open" : "resolved";
    setStatus(ticket.id, next);
    toast(
      next === "resolved"
        ? `Marked ${ticket.number} resolved`
        : `Reopened ${ticket.number}`,
      {
        action: {
          label: "Undo",
          onClick: () => setStatus(ticket.id, previous),
        },
      },
    );
  };

  const columns: DataTableColumn<SupportTicket>[] = [
    {
      id: "number",
      accessorKey: "number",
      header: "Ticket",
      cell: ({ row }) => (
        <div className="min-w-0 py-1">
          <p className="font-mono text-xs text-ink-subtle">
            {row.original.number}
          </p>
          <p className="truncate font-medium text-ink">{row.original.subject}</p>
        </div>
      ),
    },
    {
      id: "requester",
      accessorFn: (row) => getPerson(row.requester).name,
      header: "Requester",
    },
    {
      id: "priority",
      accessorKey: "priority",
      header: "Priority",
      cell: ({ row }) => (
        <Status tone={priorityTone[row.original.priority]} className="capitalize">
          {row.original.priority}
        </Status>
      ),
    },
    {
      id: "status",
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <Status tone={statusTone[row.original.status]} className="capitalize">
          {row.original.status}
        </Status>
      ),
    },
    {
      id: "action",
      header: "",
      enableSorting: false,
      cell: ({ row }) => (
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleToggleStatus(row.original)}
        >
          {row.original.status === "resolved" ? "Reopen" : "Resolve"}
        </Button>
      ),
    },
  ];

  return (
    <Sheet>
      <SheetBar
        title={tab === "faq" ? "Knowledge base" : "Support tickets"}
        meta={`${faqArticles.length} guides · ${openCount} open tickets`}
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
        <Button variant="primary" onClick={() => setDrawerOpen(true)}>
          <PlusIcon size={15} aria-hidden />
          New ticket
        </Button>
      </SheetBar>

      {tab === "faq" ? (
        <div className="grid lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div className="border-line py-3 lg:border-e max-lg:border-b">
            <p className="px-5 pb-2 text-xs font-medium text-ink-subtle">
              Topics
            </p>
            <Tree
              label="Help topics"
              nodes={treeNodes}
              selectedId={topicId}
              onSelect={setTopicId}
              defaultExpanded={["all"]}
            />
          </div>
          <div className="min-w-0">
            <SheetSection className="pb-3">
              <Breadcrumbs
                items={
                  activeTopic
                    ? [
                        { label: "Help center", onClick: () => setTopicId("all") },
                        { label: activeTopic.label },
                      ]
                    : [{ label: "Help center" }, { label: "All topics" }]
                }
              />
            </SheetSection>
            {filteredFaqs.length === 0 ? (
              <EmptyState
                title="No matching questions"
                description="Try another keyword or open a support ticket."
                action={
                  <Button variant="outline" onClick={() => setDrawerOpen(true)}>
                    Open a ticket
                  </Button>
                }
              />
            ) : (
              <Accordion
                defaultValue={[filteredFaqs[0].id]}
                items={filteredFaqs.map((article) => ({
                  value: article.id,
                  title: article.question,
                  meta: article.updatedAt,
                  content: <p className="leading-6">{article.answer}</p>,
                }))}
              />
            )}
          </div>
        </div>
      ) : (
        <>
          <DataTable
            caption="Workspace support tickets"
            columns={columns}
            data={pageTickets}
            getRowId={(row) => row.id}
            secondary={["requester"]}
            rowMenu={(row) => (
              <MenuItem onClick={() => handleToggleStatus(row)}>
                {row.status === "resolved" ? "Reopen ticket" : "Mark resolved"}
              </MenuItem>
            )}
            empty={
              <EmptyState
                title="No support tickets found"
                description="Clear the search filter or open a new support request."
                action={
                  <Button variant="outline" onClick={() => setDrawerOpen(true)}>
                    New ticket
                  </Button>
                }
              />
            }
          />
          <Pagination
            page={safePage}
            totalPages={totalPages}
            onPageChange={setPage}
            summary={`Showing ${pageTickets.length} of ${filteredTickets.length} tickets`}
          />
        </>
      )}

      <TicketDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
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
