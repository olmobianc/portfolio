"use client";

// Client component only to mark the current section with aria-current.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import styles from "./Header.module.css";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className={styles.nav}>
      {site.nav.map(({ href, label }) => {
        const current = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link href={href} aria-current={current ? "page" : undefined}>
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
