import { About } from "./resume";

import { aboutme } from "@/data";

export default function HomePage() {
  return (
    <main>
      <About
        name="Artur Ampilogov"
        headline="AI Solutions Architect"
        photoUrl="/img/photo_2023.jpg"
        cvUrl="/AI%20Architect.pdf"
      >
        {aboutme}
      </About>
    </main>
  );
}
