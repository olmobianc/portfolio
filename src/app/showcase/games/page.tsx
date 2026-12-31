import { Gallery } from "@/components/Gallery";
import { games } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

const description = "Playable experiments and interactive worlds.";
export const metadata = pageMetadata({
  title: "Games",
  description,
  path: "/showcase/games",
});

export default function GamesPage() {
  return (
    <>
      <header className="page-header">
        <h1>Games</h1>
        <p>{description}</p>
      </header>
      <Gallery projects={games} />
    </>
  );
}
