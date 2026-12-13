"use client";

import { UploadSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";
import { formatBytes } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { Meter } from "@/shared/ui/meter";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { FileDrawer } from "./components/file-drawer";
import { FileTable } from "./components/file-table";
import { type FolderFilter, FolderList } from "./components/folder-list";
import { fits, getUsedBytes, useVault } from "./model/store";
import { folders, type VaultFile } from "./model/types";

/** Shared files by folder; the whole sheet accepts dropped files. */
export function Vault() {
  const vault = useVault();
  const { files, limit, add, update, remove, restore } = vault;
  const [folder, setFolder] = useState<FolderFilter>("all");
  const [openFile, setOpenFile] = useState<VaultFile | null>(null);

  const targetFolder = folder === "all" ? "reports" : folder;
  const targetLabel = folders.find(({ value }) => value === targetFolder)?.label;
  const title = folders.find(({ value }) => value === folder)?.label ?? "All files";
  const visible =
    folder === "all" ? files : files.filter((file) => file.folder === folder);
  const used = getUsedBytes(vault);

  const addFiles = (accepted: File[]) => {
    if (accepted.length === 0) return;
    if (!fits(vault, accepted)) {
      toast.error("Not enough space. Delete some files or change your plan.");
      return;
    }
    add(accepted, targetFolder);
    toast(
      accepted.length === 1
        ? `${accepted[0].name} added to ${targetLabel}`
        : `${accepted.length} files added to ${targetLabel}`,
    );
  };

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop: addFiles,
    noClick: true,
    noKeyboard: true,
  });

  const deleteFile = (file: VaultFile) => {
    remove(file.id);
    setOpenFile(null);
    toast(`${file.name} deleted`, {
      action: { label: "Undo", onClick: () => restore(file) },
    });
  };

  return (
    <Sheet {...getRootProps({ role: undefined })} className="relative">
      <input {...getInputProps({ "aria-label": "Add files" })} />
      <SheetBar
        title={title}
        meta={`${visible.length} ${visible.length === 1 ? "file" : "files"}`}
      >
        <Button variant="primary" onClick={open}>
          <UploadSimpleIcon size={16} aria-hidden />
          Add files
        </Button>
      </SheetBar>
      <div className="grid lg:min-h-[calc(100dvh-15rem)] lg:grid-cols-[14rem_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col justify-between border-line max-lg:border-b lg:border-e">
          <FolderList files={files} selected={folder} onSelect={setFolder} />
          <div className="p-5 max-lg:hidden">
            <Meter
              label="Storage"
              value={used}
              max={limit}
              valueText={`${formatBytes(used)} of ${formatBytes(limit)}`}
            />
          </div>
        </div>
        <div className="min-w-0">
          <FileTable
            files={visible}
            onOpen={setOpenFile}
            onMove={({ id, name }, next) => update(id, { name, folder: next })}
            onDelete={deleteFile}
          />
        </div>
      </div>
      {isDragActive && (
        <div className="absolute inset-0 z-10 grid animate-appear place-items-center border-2 border-dashed border-accent-mark bg-accent-soft">
          <p className="font-display text-lg font-title text-accent-ink">
            Drop to add to {targetLabel}
          </p>
        </div>
      )}
      <FileDrawer
        file={openFile}
        onClose={() => setOpenFile(null)}
        onSave={(file, values) => {
          update(file.id, values);
          setOpenFile(null);
          toast("File updated");
        }}
        onDelete={deleteFile}
      />
    </Sheet>
  );
}
