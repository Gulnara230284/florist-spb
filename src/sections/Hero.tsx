import { MapPin, Sparkles, Truck } from "lucide-react";
import { VK_WRITE } from "@/data";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* soft decorative blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 md:grid-cols-2 md:px-6 md:pb-24 md:pt-20">
        <div className="reveal">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-semibold text-primary">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Санкт-Петербург · доставка день в день
          </p>
          <h1 className="text-balance text-4xl font-bold leading-[1.15] md:text-6xl">
            Авторские букеты, собранные{" "}
            <em className="text-primary">со всей душой</em>
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Свежие цветы каждый день, фирменная упаковка и средство для продления
            жизни букета в каждом заказе. Гарантия свежести — 24 часа.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#catalog"
              className="rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 active:translate-y-0"
            >
              Выбрать букет
            </a>
            <a
              href={VK_WRITE}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-foreground/15 px-8 py-[14px] text-base font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Написать в VK
            </a>
          </div>
          <dl className="mt-10 flex flex-wrap gap-8">
            <div className="flex items-center gap-3">
              <Truck className="h-6 w-6 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">Доставка</dt>
                <dd className="font-bold">по тарифу Яндекса</dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm text-muted-foreground">График</dt>
                <dd className="font-bold">ежедневно 09:00–21:00</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="reveal relative mx-auto w-full max-w-md md:max-w-none">
          <div className="arch overflow-hidden shadow-2xl shadow-primary/20">
            <img
              src="images/gallery-4.jpg"
              alt="Нежный букет в розовой шляпной коробке — работа салона «Флорист»"
              className="h-[420px] w-full object-cover md:h-[560px]"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 w-max -translate-x-1/2 rounded-2xl border border-border bg-card px-6 py-4 shadow-xl">
            <p className="font-display text-lg font-semibold">Более 6 видов букетов</p>
            <p className="text-sm text-muted-foreground">в актуальной онлайн-витрине</p>
          </div>
        </div>
      </div>
    </section>
  );
}
