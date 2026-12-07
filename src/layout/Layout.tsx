import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";
import { catalogOf } from "../content/catalog.ts";
import { LEGACY_SUBJECT } from "../content/legacy.ts";
import { mapLegacyHash } from "../legacy/legacyHash.ts";
import { Header } from "./Header.tsx";
import { Footer } from "./Footer.tsx";
import { PromoDialog } from "../components/PromoDialog.tsx";

export function Layout() {
  const navigate = useNavigate();

  // Tautan situs lama memakai hash (#/materi/3); alihkan sekali saat dibuka.
  useEffect(() => {
    const target = mapLegacyHash(window.location.hash, catalogOf(LEGACY_SUBJECT).materi.map((m) => m.slug));
    if (target) navigate(target, { replace: true });
  }, [navigate]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#isi" className="skip-link">Lompat ke isi</a>
      <Header />
      <main id="isi" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <PromoDialog />
    </div>
  );
}
