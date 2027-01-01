"use client";

import { Container } from "./Container";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.css";

export function Header() {
  const path = usePathname();
  return <Navigation key={path} path={path} />;
}

function Navigation({ path }: { path: string }) {
  const [mode, setMode] = useState<"closed" | "hover" | "pinned">("closed");
  const open = mode !== "closed";
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!menu.current?.contains(event.target as Node)) setMode("closed");
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  const trigger = useRef<HTMLButtonElement>(null);
  const active = path.startsWith("/showcase/") || path.startsWith("/thoughts/");
  return (
    <header className={styles.header}>
      <Container>
        <div className={active ? `${styles.inner} ${styles.stacked}` : styles.inner}>
          <Link href="/" className={styles.name}>
            {site.name}
          </Link>
          <div className={styles.end}>
            <nav aria-label="Main" className={styles.nav}>
              {site.nav.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                >
                  {label}
                </Link>
              ))}
              <div
                ref={menu}
                className={styles.menu}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget))
                    setMode("closed");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setMode("closed");
                    trigger.current?.focus();
                  }
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse")
                    setMode((current) =>
                      current === "closed" ? "hover" : current,
                    );
                }}
                onPointerLeave={(e) => {
                  if (
                    mode === "hover" &&
                    e.pointerType === "mouse" &&
                    !e.currentTarget.matches(":focus-within")
                  )
                    setMode("closed");
                }}
              >
                <button
                  ref={trigger}
                  aria-expanded={open}
                  aria-controls="categories"
                  className={active ? styles.selected : undefined}
                  onClick={() =>
                    setMode(mode === "pinned" ? "closed" : "pinned")
                  }
                >
                  Showcase{" "}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                  >
                    <path
                      d="m2 4 4 4 4-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                  </svg>
                </button>
                <div
                  id="categories"
                  className={styles.dropdown}
                  onClick={() => setMode("closed")}
                >
                  <NavLinks path={path} />
                </div>
              </div>
            </nav>
            <ThemeToggle />
          </div>
        </div>
        {active && (
          <nav className={styles.secondary} aria-label="Showcase">
            <NavLinks path={path} />
          </nav>
        )}
      </Container>
    </header>
  );
}
