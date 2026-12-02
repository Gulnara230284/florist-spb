import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryImages } from "@/data";

export function Gallery() {
  const [current, setCurrent] = useState<number | null>(null);

  const close = useCallback(() => setCurrent(null), []);
  const prev = useCallback(
    () => setCurrent((c) => (c === null ? null : (c - 1 + galleryImages.length) % galleryImages.length)),
    [],
  );
  const next = useCallback(
    () => setCurrent((c) => (c === null ? null : (c + 1) % galleryImages.length)),
    [],
  );

  useEffect(() => {
    if (current === null) return;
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
  }, [current, close, prev, next]);

  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="reveal mb-12 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Наши работы
          </p>
          <h2 className="text-3xl font-bold md:text-5xl">Галерея букетов</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Каждая фотография — реальная работа нашего салона. Нажмите, чтобы
            рассмотреть букет ближе.
          </p>
        </div>

        <div className="columns-2 gap-4 md:columns-3 [&>button]:mb-4">
          {galleryImages.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setCurrent(i)}
              className="reveal block w-full overflow-hidden rounded-2xl border border-border transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`Открыть фото букета ${i + 1}`}
            >
              <img
                src={src}
                alt={`Авторский букет салона «Флорист», фото ${i + 1}`}
                loading="lazy"
                className="w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {current !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Фото букета ${current + 1} из ${galleryImages.length}`}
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
          <img
            src={galleryImages[current]}
            alt={`Авторский букет салона «Флорист», фото ${current + 1}`}
            className="max-h-[85vh] max-w-full rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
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
        </div>
      )}
    </section>
  );
}
