import { ArrowUpRight } from "lucide-react";
import { articles, VK_GROUP } from "@/data";
import { openLightbox } from "@/components/Lightbox";

export function Articles() {
  return (
    <section id="articles" className="bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Полезное о цветах
            </p>
            <h2 className="text-3xl font-bold md:text-5xl">Статьи и новости</h2>
          </div>
          <a
            href={VK_GROUP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold text-primary transition-colors hover:text-primary/80"
          >
            Все публикации в нашем VK
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article, i) => (
            <article
              key={article.title}
              className="reveal group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <button
                type="button"
                className="cursor-zoom-in overflow-hidden"
                onClick={() =>
                  openLightbox({ images: [article.image], index: 0, alt: article.title })
                }
                aria-label={`Увеличить фото: ${article.title}`}
              >
                <img
                  src={article.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <div className="flex flex-1 flex-col p-6">
                <time className="text-sm font-semibold text-muted-foreground">{article.date}</time>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug">
                  {article.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {article.excerpt}
                </p>
                <a
                  href={VK_GROUP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary transition-colors hover:text-primary/80"
                >
                  Читать полностью
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
