import type { Note } from "@/types/note.types";

interface BackupData {
  app: string;
  formatVersion: number;
  notes: unknown[];
}

export function parseNotelyBackup(content: string): Note[] {
  let parsed: unknown;

  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("This file is not valid JSON.");
  }

  if (!parsed || typeof parsed !== "object") {
    throw new Error("Invalid Notely backup structure.");
  }

  const backup = parsed as Partial<BackupData>;

  if (
    backup.app !== "Notely" ||
    backup.formatVersion !== 1 ||
    !Array.isArray(backup.notes)
  ) {
    throw new Error(
      "This backup is not compatible with this version of Notely.",
    );
  }

  if (backup.notes.length === 0) {
    throw new Error("This backup does not contain any notes.");
  }

  const uniqueNotes = new Map<string, Note>();

  for (const item of backup.notes) {
    if (!item || typeof item !== "object") {
      throw new Error("The backup contains an invalid note.");
    }

    const note = item as Record<string, unknown>;

    if (
      typeof note.id !== "string" ||
      !note.id.trim() ||
      typeof note.title !== "string" ||
      typeof note.body !== "string" ||
      typeof note.isPinned !== "boolean" ||
      typeof note.updatedAt !== "string"
    ) {
      throw new Error("The backup contains an incomplete note.");
    }

    const timestamp = new Date(note.updatedAt).getTime();

    if (!Number.isFinite(timestamp)) {
      throw new Error("The backup contains an invalid note date.");
    }

    uniqueNotes.set(note.id, {
      id: note.id,
      title: note.title,
      body: note.body,
      isPinned: note.isPinned,
      updatedAt: new Date(timestamp).toISOString(),
    });
  }

  return Array.from(uniqueNotes.values());
}
