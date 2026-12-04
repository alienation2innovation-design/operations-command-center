import { createFileRoute } from "@tanstack/react-router";

import { api } from "@/api";
import { DomainPage } from "@/components/gary/DomainPage";

export const Route = createFileRoute("/finance")({
  loader: () => api.domain("finance"),
  head: () => ({
    meta: [
      { title: "Finance — Operations Command Center" },
      {
        name: "description",
        content: "Cash position, financial obligations, statements and money-related tasks in Operations Command Center.",
      },
      { property: "og:title", content: "Finance — Operations Command Center" },
      { property: "og:description", content: "Finance domain workspace inside the Operations Command Center command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <DomainPage
      label="Finance"
      subtitle="Cash impact, obligations and the documents backing every figure."
      data={Route.useLoaderData()}
    />
  ),
});
