import { createFileRoute } from "@tanstack/react-router";
import { CommandsView } from "@/components/views/CommandsView";

export const Route = createFileRoute("/commands")({
  component: CommandsView,
});
