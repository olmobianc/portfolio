import Link from "next/link";
import { site } from "@/data/site";
import { Container } from "./Container";
import { NavLinks } from "./NavLinks";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <Link href="/" className={styles.name}>
            {site.name}
          </Link>
          <nav aria-label="Main">
            <NavLinks />
          </nav>
        </div>
      </Container>
    </header>
  );
}
