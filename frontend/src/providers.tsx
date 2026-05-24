import type { ReactNode } from "react";
import "./index.css";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <main className="dark text-foreground bg-background min-h-screen">
      {children}
    </main>
  );
}
