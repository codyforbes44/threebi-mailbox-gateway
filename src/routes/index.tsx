import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

const TARGET = "https://3bi.io/mail/inbox";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "3ʙɪ Mail" },
      { name: "description", content: "Redirecting to 3ʙɪ Mail inbox." },
      { property: "og:title", content: "3ʙɪ Mail" },
      { property: "og:description", content: "Redirecting to 3ʙɪ Mail inbox." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { httpEquiv: "refresh", content: `0; url=${TARGET}` },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace(TARGET);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background text-center text-foreground">
      <p className="text-lg">Taking you to 3ʙɪ Mail…</p>
      <a href={TARGET} className="text-sm text-muted-foreground underline">
        Continue to 3ʙɪ Mail
      </a>
    </main>
  );
}
