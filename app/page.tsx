import { About, Links } from "./resume";

import { aboutme, links } from "@/data";

export default function HomePage() {
  return (
    <main>
      <About
        name="Artur Ampilogov"
        headline="AI Solutions Architect for Healthcare"
        photoUrl="/img/photo_2023.jpg"
        cvUrl="/AI%20Architect.pdf"
      >
        {aboutme}
      </About>
      <Links items={links} />
    </main>
  );
}
