import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/uen/HomePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UEN — The Home of Collegiate Sports" },
      { name: "description", content: "Stream 2,000+ live events free. HBCU. NAIA. NBA G League." },
    ],
  }),
  component: HomePage,
});
