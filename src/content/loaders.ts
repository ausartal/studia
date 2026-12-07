import { useEffect, useState } from "react";
import type { ContentKind, ContentMap } from "./schema.ts";

// Satu berkas JSON per jenis konten, dimuat lazy sehingga halaman awal tetap ringan.
const modules = import.meta.glob<unknown>("./generated/*/*.json", { import: "default" });
const cache = new Map<string, Promise<unknown>>();

export function loadContent<K extends ContentKind>(slug: string, kind: K): Promise<ContentMap[K]> {
  const key = `./generated/${slug}/${kind}.json`;
  const loader = modules[key];
  if (!loader) return Promise.resolve([] as ContentMap[K]);
  let pending = cache.get(key);
  if (!pending) {
    pending = loader();
    cache.set(key, pending);
  }
  return pending as Promise<ContentMap[K]>;
}

export type Loaded<T> = { status: "loading" } | { status: "error" } | { status: "ready"; data: T };

export function useContent<K extends ContentKind>(slug: string, kind: K): Loaded<ContentMap[K]> {
  const [state, setState] = useState<Loaded<ContentMap[K]>>({ status: "loading" });
  useEffect(() => {
    let live = true;
    setState({ status: "loading" });
    loadContent(slug, kind).then(
      (data) => live && setState({ status: "ready", data }),
      () => live && setState({ status: "error" }),
    );
    return () => { live = false; };
  }, [slug, kind]);
  return state;
}
