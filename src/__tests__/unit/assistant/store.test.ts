import { beforeEach, describe, expect, it } from "vitest";
import { useAssistant } from "@/features/assistant/model/store";
import type { AssistantMessage } from "@/features/assistant/model/types";

const assistant = useAssistant.forTenant("northfold");
const initial = assistant.getState();
const count = initial.threads.length;
const question: AssistantMessage = {
  id: "m1",
  role: "user",
  parts: [{ type: "text", text: "Which invoices are late?" }],
};

beforeEach(() => assistant.setState(initial, true));

describe("useAssistant", () => {
  it("names a thread after its first question", () => {
    assistant.getState().saveMessages("new", [question]);
    expect(assistant.getState().threads[0].title).toBe("Which invoices are late?");
  });

  it("keeps a name that was chosen by hand", () => {
    assistant.getState().rename("new", "Collections");
    assistant.getState().saveMessages("new", [question]);
    expect(assistant.getState().threads[0].title).toBe("Collections");
  });

  it("does not pile up empty threads", () => {
    assistant.getState().start();
    expect(assistant.getState().threads).toHaveLength(count);
  });

  it("keeps the old thread when a new one starts", () => {
    assistant.getState().saveMessages("new", [question]);
    assistant.getState().start();
    const { threads, activeId } = assistant.getState();
    expect(threads).toHaveLength(count + 1);
    expect(activeId).toBe(threads[0].id);
    expect(activeId).not.toBe("new");
  });

  it("opens an empty thread when the open one is removed", () => {
    const removed = initial.threads[1];
    assistant.getState().open(removed.id);
    assistant.getState().remove(removed.id);
    expect(assistant.getState().activeId).toBe("new");

    assistant.getState().restore(removed);
    expect(assistant.getState().threads).toEqual(initial.threads);
  });
});
