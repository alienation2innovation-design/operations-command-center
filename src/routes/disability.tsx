import { createFileRoute } from "@tanstack/react-router";

import { api } from "@/api";
import { DomainPage } from "@/components/gary/DomainPage";

export const Route = createFileRoute("/disability")({
  loader: () => api.domain("disability"),
  head: () => ({
    meta: [
      { title: "Disability — Operations Command Center" },
      {
        name: "description",
        content: "Disability claims, supporting evidence, deadlines and assessments tracked in Operations Command Center.",
      },
      { property: "og:title", content: "Disability — Operations Command Center" },
      { property: "og:description", content: "Disability domain workspace inside the Operations Command Center command center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <DomainPage
      label="Disability"
      subtitle="Claims, assessments and the evidence each decision depends on."
      data={Route.useLoaderData()}
    />
  ),
});
