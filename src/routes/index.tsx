import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mubashir Naeem Janjua — AI Automation Engineer Portfolio" },
      {
        name: "description",
        content:
          "Explore Mubashir Naeem Janjua's AI automation portfolio, including voice systems, call scoring, business workflows, and explainable medical AI.",
      },
      { property: "og:title", content: "Mubashir Naeem Janjua — AI Automation Engineer Portfolio" },
      {
        property: "og:description",
        content:
          "Explore Mubashir Naeem Janjua's AI automation portfolio, including voice systems, call scoring, business workflows, and explainable medical AI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});