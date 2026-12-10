import { links } from "@/data/links";
import { StackOverflowBadge } from "../Links/StackOverflowBadge";
import { AboutProps } from "./About.props";
import styles from "./About.module.scss";
import clsx from "clsx";
import { JSX } from "react";
import Image from "next/image";

const badges = [
  {
    name: "Google Cloud Professional Agentic Architect",
    issued: "December 2026",
    image: "/img/badges/agentic-architect.png",
    id: "cff4596f-91dd-4a15-8370-860978e607a0",
  },
  {
    name: "Microsoft MCSA: Web Applications",
    image: "/img/badges/mcsa.png",
    id: "15d422bd-1a58-4fc5-a54f-686b050146be",
  },
  {
    name: "Microsoft MCSD: App Builder",
    image: "/img/badges/mcsd.png",
    id: "3ded6e27-e842-4410-b89e-bf8080db52f2",
  },
];

export const About = ({
  children,
  name,
  headline,
  cvUrl,
  photoUrl,
  ...props
}: AboutProps): JSX.Element => {
  return (
    <div {...props} className={clsx(styles.container, props.className)}>
      <h1 className={styles.name}>{name}</h1>
      <h2>{headline}</h2>
      <p className={styles.actions}>
        <a href={cvUrl} download>
          Download CV (PDF)
        </a>
        {links.map(({ name, url }) => (
          <a key={url} href={url} target="_blank" rel="noreferrer">
            {name}
          </a>
        ))}
      </p>
      <div className={styles.description}>
        <div>
          <Image src={photoUrl} alt={`Photo ${name}`} width={160} height={168} />
          <ul className={styles.badges} aria-label="Verified certifications">
            {badges.map((badge) => (
              <li key={badge.id}>
                <a
                  href={`https://www.credly.com/badges/${badge.id}`}
                  title={`Verify ${badge.name} on Credly`}
                >
                  <Image
                    src={badge.image}
                    alt={`Verify ${badge.name} on Credly`}
                    width={112}
                    height={112}
                  />
                </a>
                {badge.issued && <small className={styles.issued}>{badge.issued}</small>}
              </li>
            ))}
          </ul>
          <StackOverflowBadge />
        </div>
        <div>
          {children.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
