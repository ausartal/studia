import { useOutletContext } from "react-router";
import type { Subject } from "../content/subjects.ts";
import { catalogOf, type CatalogEntry } from "../content/catalog.ts";

export interface SubjectContext { subject: Subject }

export function useSubject(): { subject: Subject; entry: CatalogEntry } {
  const { subject } = useOutletContext<SubjectContext>();
  return { subject, entry: catalogOf(subject.slug) };
}
