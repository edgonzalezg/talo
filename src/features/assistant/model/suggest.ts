export interface Suggestion {
  text: string;
  /** Place of what was typed inside the text. */
  start: number;
  end: number;
}

const MIN_LENGTH = 2;
const MAX_SUGGESTIONS = 4;

/** Returns the questions that contain what was typed, best match first. */
export function suggest(
  typed: string,
  questions: readonly string[],
): Suggestion[] {
  const query = typed.trim().toLowerCase();
  if (query.length < MIN_LENGTH) return [];
  return questions
    .map((text) => {
      const start = text.toLowerCase().indexOf(query);
      return { text, start, end: start + query.length };
    })
    .filter(({ text, start }) => start >= 0 && text.length > query.length)
    .sort((a, b) => a.start - b.start)
    .slice(0, MAX_SUGGESTIONS);
}
