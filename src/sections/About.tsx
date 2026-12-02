import { BadgeCheck, Clock, Flower2, Leaf, Truck, Wallet } from "lucide-react";
import { ADDRESS, VK_WRITE } from "@/data";

const features = [
  {
    icon: Clock,
    title: "Ежедневно 09:00–21:00",
    text: "Работаем без выходных — закажите букет в удобное время.",
  },
  {
    icon: Truck,
    title: "Доставка день в день",
    text: "Быстрая доставка по тарифу Яндекса в любую точку города.",
  },
  {
    icon: Flower2,
    title: "Свежие авторские букеты",
    text: "Собираем каждую композицию вручную под ваш повод и бюджет.",
  },
  {
    icon: Leaf,
    title: "Средство для цветов в подарок",
    text: "К каждому заказу добавляем средство для продления жизни букета.",
  },
  {
    icon: BadgeCheck,
    title: "Гарантия свежести 24 часа",
    text: "Уверены в качестве цветов и отвечаем за каждый букет.",
  },
  {
    icon: Wallet,
    title: "Удобная оплата",
    text: "Предоплата 50%, остаток — по фото готового букета или на месте.",
  },
];

export function About() {
  return (
    <section id="about" className="bg-accent py-16 text-accent-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="reveal mb-12 max-w-2xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground/70">
            О нас
          </p>
          <h2 className="text-3xl font-bold md:text-5xl">
            Соберём со всей душой и доставим в любую точку города
          </h2>
          <p className="mt-4 text-accent-foreground/80">
            Подготовим букет к самовывозу по адресу {ADDRESS} или отправим с
            курьером — перед отправкой обязательно пришлём фото готовой работы.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="reveal rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
              style={{ transitionDelay: `${(i % 3) * 60}ms` }}
            >
              <f.icon className="mb-4 h-8 w-8 text-[#DCC4C2]" aria-hidden="true" />
              <h3 className="text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-accent-foreground/75">{f.text}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 flex flex-wrap items-center gap-5">
          <a
            href={VK_WRITE}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#DCC4C2] px-8 py-4 text-base font-bold text-[#454743] transition-all hover:-translate-y-0.5 hover:bg-[#E8D9D5] hover:shadow-xl hover:shadow-black/30 active:translate-y-0"
          >
            Оформить заказ
          </a>
          <p className="max-w-md text-sm text-accent-foreground/70">
            Напишите нам в VK — подберём цветы под повод, бюджет и любимые оттенки.
          </p>
        </div>
      </div>
    </section>
  );
}
