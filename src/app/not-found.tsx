import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <header className="page-header">
        <h1>Not found</h1>
        <p>This page doesn&apos;t exist, or no longer does.</p>
      </header>
      <p>
        <Link href="/">Go to the homepage</Link>
      </p>
    </>
  );
}
