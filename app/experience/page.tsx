import styles from "./ExperiencePage.module.scss";
import { Metadata } from "next";
import { ExperienceList } from "./ExperienceList";
import { ResumeSidebar } from "./ResumeSidebar";

import { languages, roles, technologies, education, certificates, experience } from "@/data";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work in clinical platform architecture and AI at Perci Health, Visari and Checkatrade, plus technical leadership and full-stack engineering experience.",
};

export default function ExperiencePage() {
  return (
    <div className={styles.container}>
      <main>
        <h1>Experience</h1>
        <ExperienceList items={experience} />
      </main>
      <ResumeSidebar
        roles={roles}
        languages={languages}
        technologies={technologies}
        education={education}
        certificates={certificates}
      />
    </div>
  );
}
