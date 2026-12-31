import { site } from "@/data/site";
import { Container } from "./Container";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.inner}>
          <ul className={styles.links}>
            <li>
              <a href={`mailto:${site.email}`}>Email</a>
            </li>
            <li>
              <a href={site.social.github}>GitHub</a>
            </li>
            <li>
              <a href={site.social.linkedin}>LinkedIn</a>
            </li>
            <li>
              <a href="/rss.xml">RSS</a>
            </li>
          </ul>
          <p>
            © 2027 {site.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
