import { Note } from "@/types/note.types";

export const sampleNotes: Note[] = [
  {
    id: "1",
    title: "Project Ideas",
    body: "Some interesting ideas for future projects and things I want to build.",
    isPinned: true,
    updatedAt: "2026-12-01T10:30:00",
  },
  {
    id: "2",
    title: "Important Reminders",
    body: "Remember to review the project architecture and complete the pending tasks.",
    isPinned: true,
    updatedAt: "2026-11-30T14:20:00",
  },
  {
    id: "3",
    title: "Learning JavaScript",
    body: "Study functions, arrays, objects, promises and asynchronous programming.",
    isPinned: false,
    updatedAt: "2026-12-02T08:15:00",
  },
  {
    id: "4",
    title: "Things to Remember",
    body: "Keep track of useful resources, ideas and important information.",
    isPinned: false,
    updatedAt: "2026-11-29T16:45:00",
  },
  {
    id: "5",
    title: "Website Improvements",
    body: "Improve the navigation, responsiveness and overall user experience.",
    isPinned: false,
    updatedAt: "2026-11-27T11:00:00",
  },
];
