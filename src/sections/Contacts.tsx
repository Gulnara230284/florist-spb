import { Clock, Flower2, MapPin, MessageCircle, Phone } from "lucide-react";
import { ADDRESS, HOURS, MAX_LINK, PHONE, PHONE_HREF, VK_GROUP, VK_WRITE } from "@/data";

const mapSrc =
  "https://yandex.ru/map-widget/v1/?text=" +
  encodeURIComponent("Санкт-Петербург, улица Ударников, 42") +
  "&z=16";

export function Contacts() {
  return (
    <section id="contacts" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="reveal mb-12 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Мы на связи
          </p>
          <h2 className="text-3xl font-bold md:text-5xl">Контакты</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="reveal flex flex-col gap-4">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-4 rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-muted-foreground">Телефон</span>
                <span className="block text-lg font-extrabold">{PHONE}</span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-3xl border border-border bg-card p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-muted-foreground">
                  Самовывоз из цветочной мастерской
                </span>
                <span className="block text-lg font-extrabold">{ADDRESS}</span>
              </span>
            </div>

            <div className="flex items-center gap-4 rounded-3xl border border-border bg-card p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-muted-foreground">Часы работы</span>
                <span className="block text-lg font-extrabold">{HOURS}</span>
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <a
                href={VK_WRITE}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Написать в VK
              </a>
              <a
                href={VK_GROUP}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border-2 border-foreground/15 px-4 py-4 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
              >
                <Flower2 className="h-5 w-5" aria-hidden="true" />
                Группа VK
              </a>
              <a
                href={MAX_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border-2 border-foreground/15 px-4 py-4 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Написать в MAX
              </a>
            </div>
          </div>

          <div className="reveal overflow-hidden rounded-3xl border border-border shadow-lg">
            <iframe
              title="Салон цветов «Флорист» на карте — Санкт-Петербург, улица Ударников, 42"
              src={mapSrc}
              className="h-[320px] w-full lg:h-full lg:min-h-[460px]"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
