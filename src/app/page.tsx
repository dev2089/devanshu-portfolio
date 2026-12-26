import { Suspense } from "react";
import { PortfolioShell } from "@/components/PortfolioShell";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-paper font-mono text-xs text-slateink">
          Loading dossier…
        </div>
      }
    >
      <PortfolioShell />
    </Suspense>
  );
}
