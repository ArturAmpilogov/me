import { About, Links } from "./resume";

import { aboutme, links } from "@/data";

export default function HomePage() {
  return (
    <main>
      <About name="Artur Ampilogov" photoUrl="/img/photo_2023.jpg">
        {aboutme}
      </About>
      <Links items={links} />
      <section aria-label="CV download">
        <h2>CV</h2>
        <a href="/AI%20Architect.pdf" target="_blank" rel="noreferrer">
          AI Architect.pdf
        </a>
      </section>
    </main>
  );
}
