import { createFileRoute } from "@tanstack/react-router";
import { NotesView } from "@/components/views/NotesView";

export const Route = createFileRoute("/notes")({
  component: NotesView,
});
