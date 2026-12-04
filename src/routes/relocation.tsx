import { createFileRoute } from "@tanstack/react-router";

import { api } from "@/api";
import { DomainPage } from "@/components/gary/DomainPage";

export const Route = createFileRoute("/relocation")({
  loader: () => api.domain("relocation"),
  head: () => ({
    meta: [
      { title: "Relocation — Operations Command Center" },
      {
        name: "description",
        content: "Relocation planning, housing requirements, logistics tasks and dependencies in Operations Command Center.",
      },
      { property: "og:title", content: "Relocation — Operations Command Center" },
      { property: "og:description", content: "Relocation domain workspace inside the Operations Command Center command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <DomainPage
      label="Relocation"
      subtitle="Housing, logistics and the prerequisites that gate the move."
      data={Route.useLoaderData()}
    />
  ),
});
