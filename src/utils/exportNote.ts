import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";

import type { Note } from "@/types/note.types";

function sanitizeFilename(value: string): string {
  const cleaned = value
    .trim()
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 60);

  return cleaned || "untitled-note";
}

async function shareTextFile(
  filename: string,
  content: string,
  mimeType: string,
  uti: string,
): Promise<void> {
  const file = new File(Paths.cache, filename);

  file.create({
    overwrite: true,
    intermediates: true,
  });

  await file.write(content);

  const sharingAvailable = await Sharing.isAvailableAsync();

  if (!sharingAvailable) {
    throw new Error("File sharing is not available on this device.");
  }

  await Sharing.shareAsync(file.uri, {
    mimeType,
    dialogTitle: "Share your Notely file",
    UTI: uti,
  });
}

export async function exportNoteAsMarkdown(note: Note): Promise<void> {
  const content = [
    `# ${note.title || "Untitled"}`,
    "",
    note.body,
    "",
    "---",
    `Last updated: ${note.updatedAt}`,
  ].join("\n");

  const filename = `${sanitizeFilename(note.title)}.md`;

  await shareTextFile(
    filename,
    content,
    "text/markdown",
    "net.daringfireball.markdown",
  );
}

export async function exportNotesBackup(notes: Note[]): Promise<void> {
  if (notes.length === 0) {
    throw new Error("There are no notes to back up yet.");
  }

  const backup = {
    app: "Notely",
    formatVersion: 1,
    exportedAt: new Date().toISOString(),
    notes,
  };

  const content = JSON.stringify(backup, null, 2);
  const filename = `notely-backup-${Date.now()}.json`;

  await shareTextFile(filename, content, "application/json", "public.json");
}

export async function createNotesBackupFile(notes: Note[]): Promise<string> {
  if (notes.length === 0) {
    throw new Error("There are no notes to back up yet.");
  }

  const backup = {
    app: "Notely",
    formatVersion: 1,
    exportedAt: new Date().toISOString(),
    notes,
  };

  const filename = `notely-backup-${Date.now()}.json`;
  const file = new File(Paths.cache, filename);

  file.create({
    overwrite: true,
    intermediates: true,
  });

  await file.write(JSON.stringify(backup, null, 2));

  return file.uri;
}

export async function shareBackupFile(uri: string): Promise<void> {
  const sharingAvailable = await Sharing.isAvailableAsync();

  if (!sharingAvailable) {
    throw new Error("File sharing is not available on this device.");
  }

  await Sharing.shareAsync(uri, {
    mimeType: "application/json",
    dialogTitle: "Share your Notely backup",
    UTI: "public.json",
  });
}
