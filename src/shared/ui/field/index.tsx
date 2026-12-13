"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
  useId,
} from "react";
import { cn } from "@/shared/lib/cn";

interface FieldLink {
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  isInvalid?: boolean;
}

const FieldLinkContext = createContext<FieldLink>({});

/** Props that tie a React Aria control to the label and message of its `Field`. */
export function useFieldLink() {
  return useContext(FieldLinkContext);
}

export const controlStyles =
  "w-full min-w-0 rounded-md border border-line-control bg-surface px-3 text-sm text-ink shadow-control transition-[border-color,background-color,box-shadow] duration-150 hover:border-ink-subtle disabled:opacity-50 data-disabled:opacity-50 data-invalid:border-danger data-invalid:bg-danger-soft aria-invalid:border-danger aria-invalid:bg-danger-soft";

interface FieldProps {
  label: ReactNode;
  children: ReactNode;
  hint?: ReactNode;
  /** Message to show; its presence marks the control as invalid. */
  error?: string;
  required?: boolean;
  /** Set for controls that are not a native input, such as a select. */
  customControl?: boolean;
  className?: string;
}

/** Connects a label, hint and error message to the control inside it. */
export function Field({
  label,
  children,
  hint,
  error,
  required,
  customControl,
  className,
}: FieldProps) {
  const id = useId();
  const labelId = `${id}label`;
  const messageId = `${id}message`;

  return (
    <BaseField.Root
      invalid={Boolean(error)}
      className={cn("flex min-w-0 flex-col gap-1.5", className)}
    >
      <BaseField.Label
        id={labelId}
        className="text-sm font-medium text-ink"
        nativeLabel={!customControl}
        render={customControl ? <div /> : undefined}
      >
        {label}
        {required && (
          <span aria-hidden className="ms-0.5 text-danger-ink">
            *
          </span>
        )}
      </BaseField.Label>
      <FieldLinkContext
        value={{
          "aria-labelledby": labelId,
          "aria-describedby": hint || error ? messageId : undefined,
          isInvalid: Boolean(error),
        }}
      >
        {children}
      </FieldLinkContext>
      {hint && !error && (
        <BaseField.Description
          id={messageId}
          className="text-xs text-ink-subtle"
        >
          {hint}
        </BaseField.Description>
      )}
      {error && (
        <BaseField.Error
          match
          id={messageId}
          className="animate-nudge text-xs text-danger-ink"
        >
          {error}
        </BaseField.Error>
      )}
    </BaseField.Root>
  );
}

/** Single-line text input. */
export function Input({
  className,
  ...props
}: Omit<BaseInput.Props, "className"> & { className?: string }) {
  return (
    <BaseInput className={cn(controlStyles, "h-control", className)} {...props} />
  );
}

interface TextareaProps extends ComponentProps<"textarea"> {
  /** Drops the frame, for a box that already has one around it. */
  bare?: boolean;
}

/** Multi-line text input that grows with its content. */
export function Textarea({ className, bare, ...props }: TextareaProps) {
  return (
    <BaseField.Control
      render={
        <textarea
          className={cn(
            bare
              ? "min-w-0 bg-transparent text-sm outline-none"
              : cn(controlStyles, "min-h-20"),
            "field-sizing-content resize-none py-2 leading-5",
            className,
          )}
          {...props}
        />
      }
    />
  );
}
