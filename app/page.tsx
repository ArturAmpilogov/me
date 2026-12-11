import { About } from "./resume";

import { aboutme, links } from "@/data";

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Artur Ampilogov",
    description: aboutme,
    sameAs: links.map((link) => link.url),
  },
};

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
      />
      <About
        name={profile.mainEntity.name}
        headline="Software Architecture & Product Leadership"
        photoUrl="/img/photo_2023.jpg"
        cvUrl="/AI%20Architect.pdf"
      >
        {aboutme}
      </About>
    </main>
  );
}
