import type { ReactNode } from "react";

export default function Showcase({ children }: { children: ReactNode }) {
  return <section className="showcase">{children}</section>;
}
