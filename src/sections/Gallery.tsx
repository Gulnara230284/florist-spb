import { galleryImages } from "@/data";
import { openLightbox } from "@/components/Lightbox";

export function Gallery() {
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
              onClick={() =>
                openLightbox({
                  images: galleryImages,
                  index: i,
                  alt: `Авторский букет салона «Флорист»`,
                })
              }
              className="reveal block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-primary"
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
    </section>
  );
}
