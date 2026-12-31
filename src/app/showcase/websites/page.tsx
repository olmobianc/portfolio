import { Gallery } from "@/components/Gallery";
import { websites } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

const description = "Websites, applications and products I've built.";
export const metadata = pageMetadata({
  title: "Websites",
  description,
  path: "/showcase/websites",
});

export default function WebsitesPage() {
  return (
    <>
      <header className="page-header">
        <h1>Websites</h1>
        <p>{description}</p>
      </header>
      <Gallery projects={websites} />
    </>
  );
}
