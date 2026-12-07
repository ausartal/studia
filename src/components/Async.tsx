import type { ReactNode } from "react";
import type { Loaded } from "../content/loaders.ts";

/** Menampilkan status muat/gagal; isi hanya dirender saat data siap. */
export function Async<T>({ state, children }: { state: Loaded<T>; children: (data: T) => ReactNode }) {
  if (state.status === "loading") return <p role="status" className="py-10 text-center text-muted">Memuat...</p>;
  if (state.status === "error") return <p role="alert" className="note">Konten gagal dimuat. Muat ulang halaman.</p>;
  return <>{children(state.data)}</>;
}
