import { create } from "zustand";

import {
  clearAllNotes as clearDatabaseNotes,
  createNote as createDatabaseNote,
  deleteNote as deleteDatabaseNote,
  getAllNotes,
  importNotes as importDatabaseNotes,
  setNotePinned,
  updateNote as updateDatabaseNote,
} from "@/db/notesRepo";

import type { NewNote, NoteUpdates } from "@/db/notesRepo";
import type { Note } from "@/types/note.types";

interface NotesState {
  notes: Note[];
  isLoading: boolean;
  error: string | null;

  loadNotes: () => Promise<void>;
  addNote: (input?: NewNote) => Promise<Note>;
  updateNote: (id: string, updates: NoteUpdates) => Promise<void>;
  togglePin: (id: string) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  clearError: () => void;
  importNotes: (notes: Note[]) => Promise<void>;
  clearAllNotes: () => Promise<void>;
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong while managing your notes.";
}

export const useNotesStore = create<NotesState>((set, get) => ({
  notes: [],
  isLoading: false,
  error: null,

  loadNotes: async () => {
    set({ isLoading: true, error: null });

    try {
      const notes = await getAllNotes();
      set({ notes });
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ isLoading: false });
    }
  },

  addNote: async (input = {}) => {
    try {
      const note = await createDatabaseNote(input);

      set((state) => ({
        notes: [note, ...state.notes],
        error: null,
      }));

      return note;
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },

  updateNote: async (id, updates) => {
    try {
      const updatedNote = await updateDatabaseNote(id, updates);

      if (!updatedNote) return;

      set((state) => ({
        notes: state.notes.map((note) => (note.id === id ? updatedNote : note)),
        error: null,
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },

  togglePin: async (id) => {
    const note = get().notes.find((item) => item.id === id);

    if (!note) return;

    try {
      const updatedNote = await setNotePinned(id, !note.isPinned);

      if (!updatedNote) return;

      set((state) => ({
        notes: state.notes.map((item) => (item.id === id ? updatedNote : item)),
        error: null,
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },

  deleteNote: async (id) => {
    try {
      await deleteDatabaseNote(id);

      set((state) => ({
        notes: state.notes.filter((note) => note.id !== id),
        error: null,
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },

  importNotes: async (notes) => {
    try {
      await importDatabaseNotes(notes);

      const updatedNotes = await getAllNotes();

      set({
        notes: updatedNotes,
        error: null,
      });
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },

  clearAllNotes: async () => {
    try {
      await clearDatabaseNotes();

      set({
        notes: [],
        error: null,
      });
    } catch (error) {
      set({ error: getErrorMessage(error) });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
