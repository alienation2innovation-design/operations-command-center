import { createFileRoute } from "@tanstack/react-router";

import { api } from "@/api";
import { DomainPage } from "@/components/gary/DomainPage";

export const Route = createFileRoute("/medical")({
  loader: () => api.domain("medical"),
  head: () => ({
    meta: [
      { title: "Medical — Operations Command Center" },
      {
        name: "description",
        content: "Medical matters, appointments, evidence gaps and clinical documents in Operations Command Center.",
      },
      { property: "og:title", content: "Medical — Operations Command Center" },
      { property: "og:description", content: "Medical domain workspace inside the Operations Command Center command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <DomainPage
      label="Medical"
      subtitle="Clinical matters, supporting evidence and documented history."
      data={Route.useLoaderData()}
    />
  ),
});
