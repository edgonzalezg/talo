/** Keyboard shortcut hint. */
export function Kbd({ children }: { children: string }) {
  return (
    <kbd className="font-mono text-xs text-ink-subtle">{children}</kbd>
  );
}
