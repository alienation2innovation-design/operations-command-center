import { createFileRoute } from "@tanstack/react-router";

import { api } from "@/api";
import { DomainPage } from "@/components/gary/DomainPage";

export const Route = createFileRoute("/barrios-a2i")({
  loader: () => api.domain("barrios_a2i"),
  head: () => ({
    meta: [
      { title: "Barrios A2I — Operations Command Center" },
      {
        name: "description",
        content: "Barrios A2I venture workstream: matters, deliverables, documents and revenue impact.",
      },
      { property: "og:title", content: "Barrios A2I — Operations Command Center" },
      { property: "og:description", content: "Barrios A2I workspace inside the Operations Command Center command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <DomainPage
      label="Barrios A2I"
      subtitle="Venture workstream: deliverables, revenue impact and supporting records."
      data={Route.useLoaderData()}
    />
  ),
});
