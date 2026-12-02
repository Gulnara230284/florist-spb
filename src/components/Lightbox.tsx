import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxRequest {
  images: string[];
  index: number;
  alt: string;
}

/** Open the shared lightbox from anywhere. */
export function openLightbox(req: LightboxRequest) {
  window.dispatchEvent(new CustomEvent<LightboxRequest>("open-lightbox", { detail: req }));
}

export function Lightbox() {
  const [state, setState] = useState<LightboxRequest | null>(null);

  const close = useCallback(() => setState(null), []);
  const prev = useCallback(
    () =>
      setState((s) =>
        s ? { ...s, index: (s.index - 1 + s.images.length) % s.images.length } : null,
      ),
    [],
  );
  const next = useCallback(
    () => setState((s) => (s ? { ...s, index: (s.index + 1) % s.images.length } : null)),
    [],
  );

  useEffect(() => {
    const onOpen = (e: Event) =>
      setState((e as CustomEvent<LightboxRequest>).detail);
    window.addEventListener("open-lightbox", onOpen);
    return () => window.removeEventListener("open-lightbox", onOpen);
  }, []);

  useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [state, close, prev, next]);

  if (!state) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${state.alt}, фото ${state.index + 1} из ${state.images.length}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      onClick={close}
    >
      <button
        type="button"
        onClick={close}
        aria-label="Закрыть просмотр"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
      >
        <X className="h-6 w-6" aria-hidden="true" />
      </button>
      {state.images.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          aria-label="Предыдущее фото"
          className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 md:left-6"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
      )}
      <img
        src={state.images[state.index]}
        alt={state.alt}
        className="max-h-[85vh] max-w-full rounded-2xl object-contain"
        onClick={(e) => e.stopPropagation()}
      />
      {state.images.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          aria-label="Следующее фото"
          className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 md:right-6"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
