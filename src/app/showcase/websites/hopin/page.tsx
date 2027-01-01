import { TechTags } from "@/components/Gallery";
import Image from "next/image";
import { hopin } from "@/data/career";
import { pageMetadata } from "@/lib/metadata";
import preview from "../../../../../public/images/hopin.webp";

export const metadata = pageMetadata({
  title: hopin.company,
  description: hopin.summary.join(" "),
  path: "/showcase/websites/hopin",
});

export default function HopInPage() {
  return (
    <article>
      <header className="page-header">
        <h1>{hopin.company}</h1>
        {hopin.summary.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <TechTags stack={hopin.stack} />
      </header>
      <figure className="page-figure">
        <Image
          src={preview}
          alt="HopIn’s coffee club homepage"
          sizes="(max-width: 719px) calc(100vw - 48px), 672px"
        />
      </figure>
    </article>
  );
}
