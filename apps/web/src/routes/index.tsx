import { createFileRoute } from "@tanstack/react-router";
import { LearnView } from "@/components/views/LearnView";

export const Route = createFileRoute("/")({
  component: LearnView,
});
