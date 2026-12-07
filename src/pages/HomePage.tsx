import { ContributeNote } from "../components/landing/ContributeNote.tsx";
import { Hero } from "../components/landing/Hero.tsx";
import { HowItWorks } from "../components/landing/HowItWorks.tsx";
import { Library } from "../components/landing/Library.tsx";
import { libraryTotals, subjects } from "../content/subjects.ts";

export function HomePage() {
  const starter = subjects.find((s) => s.status === "ready");
  return (
    <>
      <Hero starter={starter} totals={libraryTotals(subjects)} />
      <Library subjects={subjects} />
      <HowItWorks />
      <ContributeNote />
    </>
  );
}
