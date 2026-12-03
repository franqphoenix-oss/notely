import type { Note } from "@/types/note.types";
import { getDatabase } from "./database";

interface NoteRow {
  id: string;
  title: string;
  body: string;
  is_pinned: number;
  updated_at: number;
}

export type NewNote = {
  title?: string;
  body?: string;
};

export type NoteUpdates = Partial<Pick<Note, "title" | "body" | "isPinned">>;

function mapNote(row: NoteRow): Note {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    isPinned: row.is_pinned === 1,
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

export async function getAllNotes(): Promise<Note[]> {
  const db = await getDatabase();

  const rows = await db.getAllAsync<NoteRow>(`
    SELECT id, title, body, is_pinned, updated_at
    FROM notes
    ORDER BY is_pinned DESC, updated_at DESC;
  `);

  return rows.map(mapNote);
}

export async function getNoteById(id: string): Promise<Note | null> {
  const db = await getDatabase();

  const row = await db.getFirstAsync<NoteRow>(
    `SELECT id, title, body, is_pinned, updated_at
     FROM notes
     WHERE id = ?;`,
    id,
  );

  return row ? mapNote(row) : null;
}

export async function createNote(input: NewNote = {}): Promise<Note> {
  const db = await getDatabase();

  const now = Date.now();

  const note: Note = {
    id: `${now}-${Math.random().toString(36).slice(2, 10)}`,
    title: input.title ?? "",
    body: input.body ?? "",
    isPinned: false,
    updatedAt: new Date(now).toISOString(),
  };

  await db.runAsync(
    `INSERT INTO notes
      (id, title, body, is_pinned, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?);`,
    note.id,
    note.title,
    note.body,
    0,
    now,
    now,
  );

  return note;
}

export async function updateNote(
  id: string,
  updates: NoteUpdates,
): Promise<Note | null> {
  const db = await getDatabase();
  const existingNote = await getNoteById(id);

  if (!existingNote) {
    return null;
  }

  const now = Date.now();

  const updatedNote: Note = {
    ...existingNote,
    ...updates,
    updatedAt: new Date(now).toISOString(),
  };

  await db.runAsync(
    `UPDATE notes
     SET title = ?, body = ?, is_pinned = ?, updated_at = ?
     WHERE id = ?;`,
    updatedNote.title,
    updatedNote.body,
    updatedNote.isPinned ? 1 : 0,
    now,
    id,
  );

  return updatedNote;
}

export async function setNotePinned(
  id: string,
  isPinned: boolean,
): Promise<Note | null> {
  return updateNote(id, { isPinned });
}

export async function deleteNote(id: string): Promise<void> {
  const db = await getDatabase();

  await db.runAsync("DELETE FROM notes WHERE id = ?;", id);
}

export async function importNotes(notes: Note[]): Promise<void> {
  const db = await getDatabase();

  await db.withTransactionAsync(async () => {
    for (const note of notes) {
      const timestamp = new Date(note.updatedAt).getTime();

      await db.runAsync(
        `INSERT OR REPLACE INTO notes
          (id, title, body, is_pinned, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?);`,
        note.id,
        note.title,
        note.body,
        note.isPinned ? 1 : 0,
        timestamp,
        timestamp,
      );
    }
  });
}

export async function clearAllNotes(): Promise<void> {
  const db = await getDatabase();

  await db.runAsync("DELETE FROM notes;");
}
