import Link from "next/link";

export function NavLinks({ path }: { path: string }) {
  return ["Overview", "Websites", "Games", "Thoughts"].map((label) => {
    const href = "/showcase/" + label.toLowerCase();
    const active =
      path === href || path.startsWith(href + "/") || (label === "Thoughts" && path.startsWith("/thoughts/"));
    return (
      <Link key={href} href={href} aria-current={active ? "page" : undefined}>
        {label}
      </Link>
    );
  });
}
