"use client";

import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/shared/ui/button";
import { Textarea } from "@/shared/ui/field";
import { Kbd } from "@/shared/ui/kbd";

interface ReplyFormProps {
  contact: string;
  onSend: (body: string) => void;
}

/** Answer to a conversation; Ctrl and Enter send it. */
export function ReplyForm({ contact, onSend }: ReplyFormProps) {
  const { control, register, handleSubmit, reset } = useForm({
    defaultValues: { body: "" },
  });
  const empty = useWatch({ control, name: "body" }).trim() === "";

  const send = handleSubmit(({ body }) => {
    if (!body.trim()) return;
    onSend(body.trim());
    reset();
  });

  return (
    <form
      onSubmit={send}
      className="rounded-md border border-line-control bg-surface shadow-control focus-within:border-accent-mark"
    >
      <Textarea
        bare
        aria-label={`Answer ${contact}`}
        placeholder={`Answer ${contact}`}
        className="block min-h-20 w-full px-3"
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.ctrlKey || event.metaKey))
            void send();
        }}
        {...register("body")}
      />
      <div className="flex items-center justify-end gap-3 p-2">
        <span className="text-xs text-ink-subtle max-sm:hidden">
          <Kbd>Ctrl</Kbd> <Kbd>Enter</Kbd>
        </span>
        <Button type="submit" variant="primary" size="sm" disabled={empty}>
          Send
        </Button>
      </div>
    </form>
  );
}
