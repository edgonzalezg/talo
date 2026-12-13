import { BrandMark } from "@/shell/brand";
import { Providers } from "@/shell/providers";

/** Quiet frame for the pages before a workspace is open. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <Providers>
      <main className="dotted isolate flex min-h-dvh flex-col items-center justify-center gap-6 p-inset py-12">
        <div className="group/brand flex items-center gap-3 font-display font-title">
          <BrandMark className="bg-surface" />
          Northfold
        </div>
        {children}
        <p className="max-w-sm text-center text-xs text-balance text-ink-subtle">
          This is a sample. Any answer that fits the form works, and nothing you
          type is sent or stored.
        </p>
      </main>
    </Providers>
  );
}
