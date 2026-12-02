import { MessageCircle } from "lucide-react";
import { products, VK_WRITE } from "@/data";
import { openLightbox } from "@/components/Lightbox";

const productImages = products.map((p) => p.image);

export function Catalog() {
  return (
    <section id="catalog" className="bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="reveal mb-12 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Онлайн-витрина
          </p>
          <h2 className="text-3xl font-bold md:text-5xl">Каталог букетов</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Актуальные композиции из свежих цветов. Стоимость ориентировочная —
            уточняйте при заказе.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <article
              key={product.id}
              className="reveal group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              style={{ transitionDelay: `${(i % 3) * 60}ms` }}
            >
              <button
                type="button"
                className="relative cursor-zoom-in overflow-hidden"
                onClick={() =>
                  openLightbox({ images: productImages, index: i, alt: product.name })
                }
                aria-label={`Увеличить фото: ${product.name}`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-semibold leading-snug">
                  {product.name}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {product.composition.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={VK_WRITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                  aria-label={`Заказать: ${product.name}`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Заказать в VK
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
