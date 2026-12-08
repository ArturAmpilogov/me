import { AboutProps } from "./About.props";
import styles from "./About.module.scss";
import clsx from "clsx";
import { JSX } from "react";
import Image from "next/image";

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
      <p>
        <a href={cvUrl} download>
          Download CV (PDF)
        </a>
      </p>
      <div className={styles.description}>
        <Image src={photoUrl} alt={`Photo ${name}`} width={160} height={168} />
        <div>
          {children.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
