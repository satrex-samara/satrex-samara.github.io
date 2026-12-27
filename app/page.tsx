import type { Metadata } from "next";
import Link from "next/link";
import Icon from "./icons";
import PagePhotoGallery from "./page-photo-gallery";
import {
  contacts,
  containerTypes,
  directions,
  homeFaq,
  includedAt,
  services,
  site,
  stats,
  steps,
  wagonTypes,
} from "./lib/satrex";
import { pagePhotoSets } from "./lib/page-photos";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const serviceIcons: Record<string, Parameters<typeof Icon>[0]["name"]> = {
  "arenda-poluvagonov": "wagon",
  "negabaritnye-gruzy": "crane",
  "zheleznodorozhnyj-adres": "pin",
  "pogruzochno-razgruzochnye-raboty": "crane",
  "terminalno-skladskie-uslugi": "box",
  "podacha-uborka-vagonov": "train",
  "vzveshivanie-gruzov": "scale",
  "shemy-pogruzki": "doc",
  "kompleksnaya-logistika": "route",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: `${site.url}/`,
      image: `${site.url}/og.png`,
      logo: `${site.url}/og.png`,
      telephone: contacts.phoneHref.replace("tel:", ""),
      email: contacts.email,
      priceRange: "от 15 000 ₽",
      address: {
        "@type": "PostalAddress",
        streetAddress: contacts.street,
        addressLocality: "Самара",
        addressRegion: "Самарская область",
        postalCode: contacts.postalCode,
        addressCountry: "RU",
      },
      geo: { "@type": "GeoCoordinates", latitude: 53.1229753, longitude: 50.0729263 },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: contacts.phoneHref.replace("tel:", ""),
        email: contacts.email,
        availableLanguage: "Russian",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "16:00",
      },
      areaServed: ["Самара", "Самарская область", "Россия", "СНГ"],
      sameAs: [
        "https://vk.com/satrexru",
        "https://dzen.ru/satrex",
        "https://satrex02.blogspot.com/",
        "https://www.google.com/maps/place?q=place_id:ChIJJc6eIgGnaEER8CIPUEjPtxg",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Услуги железнодорожной логистики в Самаре",
        itemListElement: services.map((s) => {
          const digits = s.price.replace(/\s/g, "").match(/\d+/);
          return {
            "@type": "Offer",
            name: s.h1,
            url: `${site.url}${s.url}`,
            ...(digits
              ? {
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: Number(digits[0]),
                    priceCurrency: "RUB",
                  },
                }
              : {}),
            itemOffered: {
              "@type": "Service",
              name: s.h1,
              description: s.summary,
              url: `${site.url}${s.url}`,
              provider: { "@id": `${site.url}/#organization` },
            },
          };
        }),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: `${site.url}/`,
      inLanguage: "ru-RU",
      dateModified: "2026-12-19",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: homeFaq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_70%_0%,rgba(0,187,127,0.16),transparent_65%)]"
        />
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="hero-glow pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-start">
            <div>
              <p className="mb-4 flex items-center gap-2.5 text-sm font-semibold uppercase tracking-widest text-emerald-400">
                <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-emerald-400" />
                Самара · станция Кряж · Куйбышевская ЖД
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                Железнодорожные грузоперевозки в Самаре
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-slate-300">
                Принимаем и отправляем грузы. Работаем с полувагонами и
                платформами, подаём и убираем вагоны, занимаемся
                погрузочно-разгрузочными работами и организуем перевозки по всей
                сети РЖД. У нас собственные подъездные пути и прямые договоры с РЖД.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={contacts.phoneHref}
                  className="btn-shine inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  <Icon name="phone" className="h-5 w-5" />
                  {contacts.phone}
                </a>
                <Link
                  href="/uslugi/"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-white/50"
                >
                  Наши услуги
                  <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="card rounded-2xl border border-white/10 bg-slate-900/50 p-4"
                  >
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="stat-value block text-xl font-bold">
                        {s.value}
                      </span>
                      <span className="mt-1 block text-xs text-slate-400">
                        {s.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside className="card rounded-2xl border border-emerald-500/30 bg-slate-900/60 p-6">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-emerald-400">
                <Icon name="spark" className="h-4 w-4" />
                Инфраструктура терминала
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="flex gap-3">
                  <Icon name="crane" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  Открытая тяжеловесная площадка, козловые краны КК-32 и КК-16/20
                </li>
                <li className="flex gap-3">
                  <Icon name="train" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  Собственные подъездные пути и широкий фронт подачи вагонов
                </li>
                <li className="flex gap-3">
                  <Icon name="wagon" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  Торцевая эстакада для погрузки техники своим ходом
                </li>
                <li className="flex gap-3">
                  <Icon name="box" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  Повышенный путь для выгрузки щебня и сыпучих грузов
                </li>
                <li className="flex gap-3">
                  <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  Круглосуточная охрана, весовой контроль, упаковка
                </li>
              </ul>
              <figure className="mt-5 overflow-hidden rounded-xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/gallery/20.jpg"
                  srcSet="/gallery/thumbs/20.jpg 800w, /gallery/20.jpg 1600w"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 560px"
                  alt="Подъём многоосного полуприцепа автомобильным краном над железнодорожным вагоном"
                  width={1600}
                  height={764}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />
              </figure>
              <Link
                href="/uslugi/zheleznodorozhnyj-adres/"
                className="mt-6 inline-block text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"
              >
                Реквизиты станции Кряж (код 639608) →
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="reveal border-b border-white/10 bg-slate-900/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 text-sm text-slate-400">
          <span className="font-semibold text-slate-200">
            Работаем по стандартам РЖД:
          </span>
          <span>заявка ГУ-12</span>
          <span aria-hidden="true">·</span>
          <span>ЕЛС и ТГНЛ</span>
          <span aria-hidden="true">·</span>
          <span>схемы ТУ/НТУ</span>
          <span aria-hidden="true">·</span>
          <span>раскредитование</span>
          <span aria-hidden="true">·</span>
          <span>единый технологический процесс</span>
        </div>
      </section>

      {/* About */}
      <section id="about" className="reveal border-b border-white/10 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            О компании
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Логистический терминал у станции Кряж
          </h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="max-w-3xl space-y-4 text-slate-300">
              <p>
                САТРЭКС оказывает транспортно-логистические услуги на грузовых
                станциях Самары. Перевозим и отправляем грузы разной
                номенклатуры, выполняем погрузочно-разгрузочные работы на станциях
                Куйбышевской железной дороги.
              </p>
              <p>
                Наша база — станция Кряж Куйбышевской ЖД: открытая площадка для
                тяжеловесных грузов, широкий фронт подачи вагонов, два козловых
                крана КК-32 и КК-16/20 и всё, что нужно для приёма, отправки и
                хранения.
              </p>
              <p>
                За 10 лет мы принимали и отправляли грузы универсальным
                подвижным составом в Нижневартовск, Лабытнанги, Ноябрьск, Усинск,
                на Сахалин, на Урал, в Сибирь и на Дальний Восток. Берём проектные
                грузы: буровые установки, химреагенты, модульные здания, ЖБИ.
              </p>
              <p className="text-sm text-slate-400">
                {site.legalName} · терминал: {contacts.addressFull} ·{" "}
                {contacts.position.toLowerCase()}: {contacts.director}. Работаем
                по стандартам РЖД: заявка ГУ-12, единый лицевой счёт, схемы
                погрузки и крепления по ТУ и НТУ.
              </p>
            </div>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="rounded-xl border border-white/10 bg-slate-900/50 p-4">
                <span className="font-semibold text-white">10 лет опыта</span>
                <p className="mt-1 text-slate-400">
                  Поставки на объекты нефтегаза, энергетики и строительства по
                  всей сети РЖД.
                </p>
              </li>
              <li className="rounded-xl border border-white/10 bg-slate-900/50 p-4">
                <span className="font-semibold text-white">Прямые договоры</span>
                <p className="mt-1 text-slate-400">
                  С собственниками вагонов, владельцами инфраструктуры и
                  подразделениями РЖД.
                </p>
              </li>
              <li className="rounded-xl border border-white/10 bg-slate-900/50 p-4">
                <span className="font-semibold text-white">Без простоев</span>
                <p className="mt-1 text-slate-400">
                  Контролируем сроки подачи и уборки — исключаем штрафы за
                  сверхнормативное пользование вагонами.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Key answers */}
      <section id="answers" className="reveal border-b border-white/10 bg-slate-900/30 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Коротко о главном
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Прямые ответы о ценах, адресе и сроках
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="card rounded-2xl border border-white/10 bg-slate-950/40 p-6">
              <h3 className="text-lg font-semibold leading-snug text-white">
                Сколько стоит железнодорожная перевозка из Самары и от чего
                зависит цена?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Цена складывается из тарифа РЖД по маршруту, подачи и уборки
                вагона на станции Кряж, погрузочно-разгрузочных работ и
                дополнительных услуг — схемы крепления, хранения, автовывоза.
                Ориентировочные цены: полувагон под погрузку с нашей подачей —
                от 60 000 ₽, разработка и согласование схемы крепления по
                типовым и нестандартным техническим условиям (ТУ и НТУ) —
                от 35 000 ₽, приём вагона на наш железнодорожный адрес
                грузополучателя — от 15 000 ₽. Точную цену назовём под ваш груз:
                учитываем род груза, вес и объём, тип подвижного состава
                (полувагон 68–70 тонн, крытый вагон 60–66 тонн, универсальная
                платформа 60–65 тонн), а также маршрут и сроки. Пришлите род
                груза, вес, объём и станции отправления и назначения. За один
                рабочий день посчитаем тариф РЖД, стоимость подачи вагона и ПРР. Расчёт
                ни к чему не обязывает: после него решать вам, отправлять ли
                груз через наш терминал.
              </p>
            </div>
            <div className="card rounded-2xl border border-white/10 bg-slate-950/40 p-6">
              <h3 className="text-lg font-semibold leading-snug text-white">
                Можно ли отправить или принять вагон на станции Кряж без
                своего подъездного пути?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Нет, без своего подъездного пути и договора с РЖД принять
                вагон на свой адрес нельзя. Эту задачу решает услуга
                железнодорожного адреса грузополучателя. Оформим приём вашего
                вагона на станции Кряж Куйбышевской железной дороги на имя ООО
                «Самарская транспортная экспедиция»: встретим вагон, выгрузим
                его кранами КК-32 и КК-16/20, разместим груз на открытой
                площадке и выдадим автотранспортом в удобный срок. Все реквизиты
                для перевозочных документов имеются: код станции назначения —
                639608, код грузополучателя ТГНЛ — 7262, код ЕЛС — 1005368550,
                почтовый адрес — 443047, г. Самара, ул. Красный Кряжок, д. 1.
                Грузовая станция Кряж открыта для грузовой работы. Нашими
                услугами пользуются компании Самары и области, у которых нет
                собственного подъездного пути: берём вагоны с металлом,
                стройматериалами, ЖБИ и оборудованием из любого региона России,
                оформляем раскредитование и сообщаем о прибытии. Отправителю
                достаточно указать в накладной наши реквизиты и контактные
                данные грузовладельца. По этим данным мы свяжем вагон с вашей
                заявкой.
              </p>
            </div>
            <div className="card rounded-2xl border border-white/10 bg-slate-950/40 p-6">
              <h3 className="text-lg font-semibold leading-snug text-white">
                Как быстро вы подаёте вагон под погрузку и какие грузы
                перевозите?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Стандартно вагон под погрузку на станции Кряж подаём за 1–3
                рабочих дня с момента согласования заявки ГУ-12. Точный срок
                зависит от маршрута и наличия подвижного состава: свои
                подъездные пути и прямые договоры с подразделениями РЖД
                позволяют подать вагон точно под погрузку или выгрузку без общей очереди.
                Сроки подачи и уборки контролируем, чтобы не платить штрафы за
                сверхнормативное пользование вагонами. Перевозим массовые и
                генеральные грузы: ЖБИ, металлопрокат, трубы, лес, щебень,
                стройматериалы, оборудование — в полувагонах 68–70 тонн и крытых
                вагонах 60–66 тонн. Также перевозим технику и негабарит:
                экскаваторы, трубоукладчики, буровые установки и модульные
                здания на универсальных платформах 60–65 тонн и транспортёрах. База —
                станция Кряж в Самаре, отправляем по всей сети РЖД: на Урал,
                в Сибирь, на Дальний Восток, на Крайний Север и в страны СНГ.
                Опыт 10 лет. Не
                знаете, какой вагон нужен под ваш груз? Позвоните, подберём
                подвижной состав и посчитаем тариф в течение одного рабочего дня.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="reveal border-b border-white/10 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Услуги
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Девять направлений — от вагона до полного цикла
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/uslugi/${s.slug}/`}
                className="card group flex flex-col rounded-2xl border border-white/10 bg-slate-900/50 p-6"
              >
                <span className="card-icon grid h-10 w-10 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Icon name={serviceIcons[s.slug] ?? "box"} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-white">
                  {s.h1}
                </h3>
                <p className="mt-2 flex-1 text-sm text-slate-400">{s.summary}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-emerald-400">{s.price}</span>
                  <span className="text-sm text-slate-400 transition group-hover:text-emerald-400">
                    Подробнее →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Gazelle promo */}
      <section className="reveal border-b border-white/10 bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-slate-900/70 to-slate-900/70">
            <div className="p-6 md:p-9">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
                Автоперевозки
              </span>
              <h2 className="mt-4 text-2xl font-bold leading-snug text-white md:text-3xl">
                Грузоперевозки бортовой Газелью
              </h2>
              <p className="mt-3 max-w-2xl text-slate-300">
                Открытый борт 5,2 × 2 м, до 1,5 тонны, дизель. Самара и
                Самарская область: пиломатериалы, металлопрокат, трубы и
                кровельные материалы, стройматериалы на паллетах, оборудование.
                Безналичный расчёт с НДС, ТН и счёт-фактура.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/gruzoperevozki-gazel/"
                  className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  Подробнее и цены
                </Link>
                <a
                  href="tel:+79033352447"
                  className="rounded-xl border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-300"
                >
                  +7 903 335-24-47
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="reveal border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Как мы работаем
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Четыре шага перевозки
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="card rounded-2xl border border-white/10 bg-slate-900/50 p-6"
              >
                <span className="text-sm font-bold text-emerald-400">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Included */}
      <section className="reveal border-b border-white/10 bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Что входит
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Полный цикл: вагон, погрузка и выдача груза
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="card rounded-2xl border border-white/10 bg-slate-900/50 p-6">
              <h3 className="text-lg font-semibold text-white">
                На станции отправления
              </h3>
              <ul className="mt-4 space-y-2.5">
                {includedAt.from.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-300">
                    <Icon
                      name="check"
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card rounded-2xl border border-white/10 bg-slate-900/50 p-6">
              <h3 className="text-lg font-semibold text-white">
                На станции назначения
              </h3>
              <ul className="mt-4 space-y-2.5">
                {includedAt.to.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-300">
                    <Icon
                      name="check"
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Wagon types */}
      <section className="reveal border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Подвижной состав
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Подбираем вагон под груз
          </h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-900/80 text-slate-300">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Тип вагона
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Грузоподъёмность · объём
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Для каких грузов
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {wagonTypes.map((w) => (
                  <tr key={w.name} className="bg-slate-950/40">
                    <th
                      scope="row"
                      className="px-5 py-4 text-left font-semibold text-white"
                    >
                      {w.name}
                    </th>
                    <td className="whitespace-nowrap px-5 py-4 text-emerald-400">
                      {w.capacity}
                    </td>
                    <td className="px-5 py-4 text-slate-300">{w.cargo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Не знаете, какой вагон нужен? Позвоните, подберём подвижной состав и
            посчитаем тариф. Массу груза считайте вместе с упаковкой и
            крепёжными материалами: именно они определяют, помещается ли партия
            в вагон по грузоподъёмности, а на северных и дальних отправках
            упаковка может занимать заметную долю объёма.
          </p>
        </div>
      </section>

      {/* Containers */}
      <section id="containers" className="reveal border-b border-white/10 bg-slate-900/30 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Контейнеры
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Контейнерные перевозки по сети РЖД
          </h2>
          <p className="mt-3 max-w-3xl text-slate-400">
            Отправка грузов в контейнерах со станции Кряж: закрытая конструкция
            защищает груз от осадков и пыли, а контейнерные поезда сокращают срок
            доставки за счёт отсутствия промежуточных остановок. В таблице ниже
            DC — стандартные (сухие) контейнеры, HC (High Cube) — контейнеры
            повышенной высоты. Работаем «от двери до двери»: подача порожнего
            контейнера, погрузка, терминальная обработка, вывоз контейнера
            получателю.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-slate-900/80 text-slate-300">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Тип контейнера
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Грузоподъёмность
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Наружные габариты, Д × Ш × В
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {containerTypes.map((c) => (
                    <tr key={c.type}>
                      <td className="px-5 py-4 font-medium text-white">{c.type}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-emerald-400">
                        {c.payload}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-slate-300">
                        {c.size}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card rounded-2xl border border-white/10 bg-slate-900/50 p-6">
              <h3 className="text-lg font-semibold text-white">
                Что берём на себя
              </h3>
              <ul className="mt-4 space-y-2.5">
                {includedAt.from.slice(0, 5).map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-300">
                    <Icon
                      name="check"
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    />
                    {item}
                  </li>
                ))}
                <li className="flex gap-3 text-sm text-slate-300">
                  <Icon
                    name="check"
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  />
                  Погрузка груза в контейнер и паллетирование
                </li>
                <li className="flex gap-3 text-sm text-slate-300">
                  <Icon
                    name="check"
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  />
                  Вывоз контейнера получателю автотранспортом
                </li>
              </ul>
              <Link
                href="/uslugi/"
                className="mt-5 inline-block text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"
              >
                Все услуги и цены →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Directions */}
      <section id="directions" className="reveal border-b border-white/10 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            География
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Приоритетные направления
          </h2>
          <p className="mt-3 max-w-3xl text-slate-400">
            Отправляем грузы по всей сети РЖД. Чаще всего они идут на Урал,
            в Сибирь и на Дальний Восток — туда, где востребованы негабарит,
            техника и проектные грузы.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {directions.map((d) => (
              <div
                key={d.title}
                className="card rounded-2xl border border-white/10 bg-slate-900/50 p-5"
              >
                <h3 className="flex items-center gap-2 font-semibold text-white">
                  <Icon name="route" className="h-4 w-4 text-emerald-400" />
                  {d.title}
                </h3>
                <p className="mt-2 text-sm text-emerald-400">{d.text}</p>
                <p className="mt-1 text-sm text-slate-400">{d.points}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* North */}
      <section id="north" className="reveal border-b border-white/10 bg-slate-900/30 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Крайний Север
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Отправки на Север по сезонам
          </h2>
          <p className="mt-3 max-w-3xl text-slate-400">
            Железная дорога из Самары работает круглый год, а финальный отрезок
            до посёлков без круглогодичной дороги идёт только по сезону:
            зимой по зимнику, летом рекой. Собственного северного флота
            у нас нет. Железнодорожный этап, упаковку и накопление партии на
            станции Кряж мы берём на себя, а сезонный отрезок стыкуем с
            перевозчиками под ваш конечный пункт назначения.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="card rounded-2xl border border-white/10 bg-slate-900/50 p-5">
              <h3 className="flex items-center gap-2 font-semibold text-white">
                <Icon name="train" className="h-4 w-4 text-emerald-400" />
                Ж/д до северного узла
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Вагоном доставляем в Лабытнанги, Усинск, Ноябрьск, Новый Уренгой и
                Нижневартовск. Подача вагона на станцию Кряж занимает 1–3 рабочих дня.
              </p>
            </div>
            <div className="card rounded-2xl border border-white/10 bg-slate-900/50 p-5">
              <h3 className="flex items-center gap-2 font-semibold text-white">
                <Icon name="clock" className="h-4 w-4 text-emerald-400" />
                Зимник и навигация
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Даты открытия и закрытия зимних автодорог каждый сезон свои. Главное —
                успеть привести партию в узел до закрытия окна, иначе придётся
                ждать следующего сезона.
              </p>
            </div>
            <div className="card rounded-2xl border border-white/10 bg-slate-900/50 p-5">
              <h3 className="flex items-center gap-2 font-semibold text-white">
                <Icon name="box" className="h-4 w-4 text-emerald-400" />
                Упаковка и накопление
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Деревянная обрешётка, пакетирование труб и металла, влагозащита.
                Партию накапливаем на площадке и выдаём, как только она готова к
                сезонному окну.
              </p>
            </div>
          </div>
          <Link
            href="/gruzoperevozki-na-sever/"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"
          >
            Грузоперевозки на Крайний Север из Самары: узлы, сезоны, упаковка и цены
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Documents */}
      <section className="reveal border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 md:p-8">
            <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Нужен железнодорожный адрес в Самаре?
                </h2>
                <p className="mt-2 text-slate-300">
                  Принимаем вагоны на станции Кряж: выгрузка, хранение и выдача
                  автотранспортом. Готовые реквизиты для накладной — код станции
                  639608, код ЕЛС 1005368550, ТГНЛ 7262.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
                <Link
                  href="/uslugi/zheleznodorozhnyj-adres/"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  Реквизиты и условия
                  <Icon name="arrow" className="h-4 w-4" />
                </Link>
                <a
                  href={contacts.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 font-semibold text-white transition hover:border-white/60"
                >
                  <Icon name="phone" className="h-4 w-4" />
                  Позвонить
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="reveal border-b border-white/10 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Вопросы и ответы
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Частые вопросы грузоотправителей
          </h2>
          <div className="mt-8 max-w-3xl divide-y divide-white/10 rounded-2xl border border-white/10 bg-slate-900/50">
            {homeFaq.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white marker:hidden">
                  {f.q}
                  <Icon
                    name="arrow"
                    className="h-4 w-4 shrink-0 rotate-90 text-emerald-400 transition group-open:rotate-[270deg]"
                  />
                </summary>
                <p className="mt-3 text-sm text-slate-300">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contacts */}
      <section id="contacts" className="reveal scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Контакты
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Рассчитаем перевозку за день
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400">
            Пришлите род груза, вес, объём и станции отправления и назначения —
            подготовим расчёт тарифа и схему перевозки.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <a
              href={contacts.phoneHref}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition hover:border-emerald-500/50"
            >
              <Icon name="phone" className="h-6 w-6 text-emerald-400" />
              <p className="mt-3 text-sm text-slate-400">Телефон</p>
              <p className="mt-1 text-lg font-semibold text-white">
                {contacts.phone}
              </p>
            </a>
            <a
              href={`mailto:${contacts.email}`}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition hover:border-emerald-500/50"
            >
              <Icon name="mail" className="h-6 w-6 text-emerald-400" />
              <p className="mt-3 text-sm text-slate-400">E-mail</p>
              <p className="mt-1 text-lg font-semibold text-white">
                {contacts.email}
              </p>
            </a>
            <div className="card rounded-2xl border border-white/10 bg-slate-900/50 p-6">
              <Icon name="clock" className="h-6 w-6 text-emerald-400" />
              <p className="mt-3 text-sm text-slate-400">Режим работы</p>
              <p className="mt-1 text-lg font-semibold text-white">
                {contacts.hours}
              </p>
              <p className="mt-1 text-sm text-slate-400">{contacts.address}</p>
            </div>
            <div className="card rounded-2xl border border-white/10 bg-slate-900/50 p-6">
              <Icon name="pin" className="h-6 w-6 text-emerald-400" />
              <p className="mt-3 text-sm text-slate-400">Адрес</p>
              <p className="mt-1 text-base font-semibold text-white">
                {contacts.addressFull}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                {contacts.position}: {contacts.director}
              </p>
            </div>
          </div>
          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-500">
            Материалы сайта готовит команда ООО «Самарская транспортная
            экспедиция» (оператор грузового терминала на станции Кряж, код
            639608; опыт железнодорожной логистики — 10 лет). Цены и
            условия обновляются при изменении тарифов РЖД. Обновлено:{" "}
            <time dateTime="2026-12-19">19 декабря 2026</time>.
          </p>
        </div>
      </section>
      <PagePhotoGallery photos={pagePhotoSets.home} />
    </>
  );
}
