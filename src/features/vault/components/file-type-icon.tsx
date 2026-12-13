import {
  FileCsvIcon,
  FileDocIcon,
  FileIcon,
  FileImageIcon,
  FilePdfIcon,
  FilePptIcon,
  FileVideoIcon,
  FileXlsIcon,
  FileZipIcon,
  type Icon,
} from "@phosphor-icons/react";

const iconsByExtension: Record<string, Icon> = {
  csv: FileCsvIcon,
  doc: FileDocIcon,
  docx: FileDocIcon,
  fig: FileImageIcon,
  jpg: FileImageIcon,
  mov: FileVideoIcon,
  mp4: FileVideoIcon,
  pdf: FilePdfIcon,
  png: FileImageIcon,
  pptx: FilePptIcon,
  svg: FileImageIcon,
  xlsx: FileXlsIcon,
  zip: FileZipIcon,
};

/** Icon of a file, chosen by the extension in its name. */
export function FileTypeIcon({ name }: { name: string }) {
  const extension = name.split(".").at(-1)?.toLowerCase() ?? "";
  const TypeIcon = iconsByExtension[extension] ?? FileIcon;
  return (
    <TypeIcon size={20} aria-hidden className="shrink-0 text-ink-subtle" />
  );
}
