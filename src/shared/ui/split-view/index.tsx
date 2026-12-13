import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Button } from "../button";

interface SplitViewProps {
  list: ReactNode;
  detail: ReactNode;
  /** Which side small screens show; wide ones show both. */
  showDetail: boolean;
}

/** List beside the open item, one at a time on small screens. */
export function SplitView({ list, detail, showDetail }: SplitViewProps) {
  return (
    <div className="grid min-h-[calc(100dvh-15rem)] lg:grid-cols-[21rem_minmax(0,1fr)]">
      <div
        className={cn("border-line lg:border-e", showDetail && "max-lg:hidden")}
      >
        {list}
      </div>
      <div className={cn("grid min-w-0", !showDetail && "max-lg:hidden")}>
        {detail}
      </div>
    </div>
  );
}

interface BackButtonProps {
  children: ReactNode;
  onClick: () => void;
}

/** Returns from the open item to the list on small screens. */
export function BackButton({ children, onClick }: BackButtonProps) {
  return (
    <Button variant="ghost" onClick={onClick} className="-ms-3.5 lg:hidden">
      <ArrowLeftIcon size={14} aria-hidden />
      {children}
    </Button>
  );
}
