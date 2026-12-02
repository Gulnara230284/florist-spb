import { Flower2, Phone } from "lucide-react";
import { HOURS, PHONE, PHONE_HREF, VK_GROUP, VK_WRITE } from "@/data";

export function Footer() {
  return (
    <footer className="bg-accent py-10 text-accent-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Flower2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-semibold">Флорист</span>
        </div>

        <p className="text-sm text-accent-foreground/75">
          Авторские букеты и композиции с доставкой по Санкт-Петербургу.
          <br />
          {HOURS}
        </p>

        <div className="flex flex-col items-center gap-2 md:items-end">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 font-bold transition-colors hover:text-primary-foreground"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {PHONE}
          </a>
          <div className="flex gap-4 text-sm font-semibold">
            <a
              href={VK_GROUP}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors hover:underline"
            >
              Группа VK
            </a>
            <a
              href={VK_WRITE}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 transition-colors hover:underline"
            >
              Написать нам
            </a>
          </div>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-accent-foreground/50">
        © 2026 Салон цветов «Флорист», Санкт-Петербург. Информация на сайте не является публичной офертой.
      </p>
    </footer>
  );
}
