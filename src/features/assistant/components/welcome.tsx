import { starters } from "../model/types";
import { Orb } from "./orb";

/** First screen of a thread, with questions to start from. */
export function Welcome({ onAsk }: { onAsk: (question: string) => void }) {
  return (
    <div className="my-auto">
      <Orb activity="idle" />
      <h2 className="mt-6 text-2xl">What do you want to know?</h2>
      <ul className="mt-6 border-t border-line">
        {starters.map((suggestion) => (
          <li key={suggestion} className="border-b border-line">
            <button
              type="button"
              onClick={() => onAsk(suggestion)}
              className="w-full py-3 text-start text-sm text-ink-muted transition-colors duration-150 hover:text-accent-ink"
            >
              {suggestion}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
