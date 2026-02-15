import { createFileRoute } from "@tanstack/react-router";
import { DemoPage } from "@/components/demo/DemoPage";

export const Route = createFileRoute("/demo")({
  component: DemoPage,
});
