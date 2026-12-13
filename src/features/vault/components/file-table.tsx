"use client";

import { downloadBlob } from "@/shared/lib/download";
import { formatBytes, formatDate } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import {
  MenuItem,
  MenuRadioGroup,
  MenuSeparator,
  Submenu,
} from "@/shared/ui/menu";
import { type FolderId, folders, type VaultFile } from "../model/types";
import { FileTypeIcon } from "./file-type-icon";

const folderLabels = Object.fromEntries(
  folders.map(({ value, label }) => [value, label]),
);

/** Builds the columns; the name is a button, so it opens from the keyboard. */
function createColumns(
  onOpen: (file: VaultFile) => void,
): DataTableColumn<VaultFile>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      sortFn: "text",
      cell: ({ row }) => (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onOpen(row.original);
          }}
          className="flex max-w-72 items-center gap-3 font-medium text-ink"
        >
          <FileTypeIcon name={row.original.name} />
          <span className="truncate">{row.original.name}</span>
        </button>
      ),
    },
    {
      accessorKey: "folder",
      header: "Folder",
      sortFn: "text",
      cell: ({ row }) => folderLabels[row.original.folder],
    },
    {
      id: "owner",
      header: "Added by",
      accessorFn: (file) => getPerson(file.owner).name,
      sortFn: "text",
    },
    {
      accessorKey: "modified",
      header: "Changed",
      sortFn: "text",
      cell: ({ row }) => formatDate(row.original.modified, "MMM d"),
    },
    {
      accessorKey: "size",
      header: "Size",
      sortFn: "basic",
      cell: ({ row }) => formatBytes(row.original.size),
    },
  ];
}

interface FileTableProps {
  files: VaultFile[];
  onOpen: (file: VaultFile) => void;
  onMove: (file: VaultFile, folder: FolderId) => void;
  onDelete: (file: VaultFile) => void;
}

/** Files of the open folder. */
export function FileTable({ files, onOpen, onMove, onDelete }: FileTableProps) {
  const renderMenu = (file: VaultFile) => {
    const { content, name } = file;
    return (
      <>
        <MenuItem onClick={() => onOpen(file)}>Open</MenuItem>
        <MenuItem
          disabled={!content}
          onClick={() => content && downloadBlob(content, name)}
        >
          Download
        </MenuItem>
        <Submenu label="Move to">
          <MenuRadioGroup
            value={file.folder}
            onValueChange={(folder) => onMove(file, folder)}
            options={folders}
          />
        </Submenu>
        <MenuSeparator />
        <MenuItem tone="danger" onClick={() => onDelete(file)}>
          Delete
        </MenuItem>
      </>
    );
  };

  return (
    <DataTable
      caption="Files"
      columns={createColumns(onOpen)}
      data={files}
      getRowId={(file) => file.id}
      numeric={["size"]}
      secondary={["folder", "owner"]}
      initialSorting={[{ id: "modified", desc: true }]}
      onRowClick={onOpen}
      rowMenu={renderMenu}
      empty={
        <EmptyState
          title="No files here"
          description="Drop files anywhere on this page, or use Add files."
        />
      }
    />
  );
}
