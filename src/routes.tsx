import { lazy, Suspense, type ComponentType, type ReactNode } from "react";
import { Route, Routes } from "react-router";
import type { Feature } from "./content/subjects.ts";
import { Layout } from "./layout/Layout.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";
import { SubjectLayout } from "./subject/SubjectLayout.tsx";
import { useSubject } from "./subject/context.ts";

/** Pecah kode per rute: tiap halaman baru diunduh saat dibuka. */
const page = <M,>(load: () => Promise<M>, pick: (m: M) => ComponentType) =>
  lazy(() => load().then((m) => ({ default: pick(m) })));

const SubjectHome = page(() => import("./pages/subject/SubjectHome.tsx"), (m) => m.default);
const MateriList = page(() => import("./pages/subject/MateriList.tsx"), (m) => m.default);
const MateriPage = page(() => import("./pages/subject/MateriPage.tsx"), (m) => m.default);
const KamusPage = page(() => import("./pages/subject/KamusPage.tsx"), (m) => m.default);
const KartuPage = page(() => import("./features/KartuPage.tsx"), (m) => m.default);
const KuisPage = page(() => import("./features/KuisPage.tsx"), (m) => m.default);
const PgPage = page(() => import("./features/PgPage.tsx"), (m) => m.default);
const UjianPage = page(() => import("./features/UjianPage.tsx"), (m) => m.default);
const PlaygroundPage = page(() => import("./features/PlaygroundPage.tsx"), (m) => m.default);
const KasusList = page(() => import("./features/KasusPages.tsx"), (m) => m.KasusList);
const KasusPage = page(() => import("./features/KasusPages.tsx"), (m) => m.KasusPage);
const IsianPage = page(() => import("./features/PracticePages.tsx"), (m) => m.IsianPage);
const EsaiPage = page(() => import("./features/EsaiPage.tsx"), (m) => m.default);
const CodingPage = page(() => import("./features/PracticePages.tsx"), (m) => m.CodingPage);
const RefactorPage = page(() => import("./features/PracticePages.tsx"), (m) => m.RefactorPage);
const DiagramExercisePage = page(() => import("./features/PracticePages.tsx"), (m) => m.DiagramExercisePage);
const ProgresPage = page(() => import("./pages/ProgresPage.tsx"), (m) => m.ProgresPage);
const TentangPage = page(() => import("./pages/TentangPage.tsx"), (m) => m.TentangPage);

/** Rute mata kuliah hanya hidup bila fiturnya terdaftar di registry. */
function Gate({ feature, children }: { feature: Feature; children: ReactNode }) {
  const { subject } = useSubject();
  return subject.features.includes(feature) ? <>{children}</> : <NotFoundPage />;
}

const wait = (node: ReactNode) => <Suspense fallback={<p role="status" className="py-16 text-center text-muted">Memuat...</p>}>{node}</Suspense>;

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="progres" element={wait(<ProgresPage />)} />
        <Route path="tentang" element={wait(<TentangPage />)} />
        <Route path=":subject" element={<SubjectLayout />}>
          <Route index element={<SubjectHome />} />
          <Route path="materi" element={<Gate feature="materi"><MateriList /></Gate>} />
          <Route path="materi/:slug" element={<Gate feature="materi"><MateriPage /></Gate>} />
          <Route path="kamus" element={<Gate feature="kamus"><KamusPage /></Gate>} />
          <Route path="kartu" element={<Gate feature="kartu"><KartuPage /></Gate>} />
          <Route path="kuis" element={<Gate feature="kuis"><KuisPage /></Gate>} />
          <Route path="kasus" element={<Gate feature="kasus"><KasusList /></Gate>} />
          <Route path="kasus/:id" element={<Gate feature="kasus"><KasusPage /></Gate>} />
          <Route path="latihan/pg" element={<Gate feature="pg"><PgPage /></Gate>} />
          <Route path="latihan/isian" element={<Gate feature="isian"><IsianPage /></Gate>} />
          <Route path="latihan/esai" element={<Gate feature="esai"><EsaiPage /></Gate>} />
          <Route path="latihan/coding" element={<Gate feature="coding"><CodingPage /></Gate>} />
          <Route path="latihan/refactor" element={<Gate feature="refactor"><RefactorPage /></Gate>} />
          <Route path="latihan/diagram" element={<Gate feature="diagram"><DiagramExercisePage /></Gate>} />
          <Route path="alat/diagram" element={<Gate feature="alat-diagram"><PlaygroundPage /></Gate>} />
          <Route path="ujian" element={<Gate feature="ujian"><UjianPage /></Gate>} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
