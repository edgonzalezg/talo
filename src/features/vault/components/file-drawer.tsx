"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { downloadBlob } from "@/shared/lib/download";
import { formatBytes, formatDate } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input } from "@/shared/ui/field";
import { FormSelect } from "@/shared/ui/form-fields";
import { folders, type VaultFile } from "../model/types";

const fileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Give the file a name.")
    .regex(/^[^\\/:*?"<>|]+$/, 'A name cannot contain \\ / : * ? " < > |'),
  folder: z.enum(["contracts", "brand", "reports", "imports"]),
});

export type FileFormValues = z.infer<typeof fileSchema>;

interface FileFormProps {
  file: VaultFile;
  onSave: (values: FileFormValues) => void;
  onDelete: () => void;
}

/** Details of a file with its editable name and folder. */
function FileForm({ file, onSave, onDelete }: FileFormProps) {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FileFormValues>({
    resolver: zodResolver(fileSchema),
    defaultValues: { name: file.name, folder: file.folder },
  });
  const { content } = file;

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSave)}
      className="flex flex-1 flex-col gap-4 p-6"
    >
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-b border-line pb-5 text-sm [&_dt]:text-ink-subtle">
        <dt>Size</dt>
        <dd className="tabular-nums">{formatBytes(file.size)}</dd>
        <dt>Changed</dt>
        <dd>{formatDate(file.modified, "MMM d, yyyy, h:mm a")}</dd>
        <dt>Added by</dt>
        <dd>{getPerson(file.owner).name}</dd>
      </dl>
      <Field label="Name" required error={errors.name?.message}>
        <Input {...register("name")} />
      </Field>
      <FormSelect
        control={control}
        name="folder"
        label="Folder"
        options={folders}
      />
      {content ? (
        <Button
          onClick={() => downloadBlob(content, file.name)}
          className="self-start"
        >
          Download
        </Button>
      ) : (
        <p className="text-sm text-ink-subtle">
          Sample file without contents. Files you add can be downloaded.
        </p>
      )}
      <footer className="mt-auto flex items-center justify-between gap-3 pt-4">
        <Button
          variant="ghost"
          onClick={onDelete}
          className="-ms-3.5 text-danger-ink hover:text-danger-ink"
        >
          Delete file
        </Button>
        <Button type="submit" variant="primary">
          Save changes
        </Button>
      </footer>
    </form>
  );
}

interface FileDrawerProps {
  file: VaultFile | null;
  onClose: () => void;
  onSave: (file: VaultFile, values: FileFormValues) => void;
  onDelete: (file: VaultFile) => void;
}

/** Side panel of the open file. */
export function FileDrawer({
  file,
  onClose,
  onSave,
  onDelete,
}: FileDrawerProps) {
  return (
    <Drawer
      open={file !== null}
      onOpenChange={(open) => !open && onClose()}
      title="File details"
    >
      {file && (
        <FileForm
          key={file.id}
          file={file}
          onSave={(values) => onSave(file, values)}
          onDelete={() => onDelete(file)}
        />
      )}
    </Drawer>
  );
}
