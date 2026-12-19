import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Фотогалерея — погрузка и выгрузка вагонов на станции Кряж",
  description:
    "Фото работ на станции Кряж: выгрузка полувагонов и платформ, погрузка экскаваторов, труб и ЖБИ кранами КК-32 и КК-16/20, отправка по сети РЖД.",
  alternates: { canonical: "/fotogalereya/" },
  openGraph: {
    title: "Фотогалерея — погрузка и выгрузка вагонов на станции Кряж",
    description:
      "26 фотографий погрузочно-разгрузочных работ на грузовой станции Кряж: вагоны, платформы, краны, эстакада, негабарит.",
    url: "/fotogalereya/",
    images: [
      {
        url: "/gallery-og.jpg",
        width: 1200,
        height: 630,
        alt: "Погрузка железнодорожных вагонов на станции Кряж",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Фотогалерея — погрузка и выгрузка вагонов на станции Кряж",
    description:
      "26 фотографий погрузочно-разгрузочных работ на грузовой станции Кряж: вагоны, платформы, краны, эстакада, негабарит.",
    images: ["/gallery-og.jpg"],
  },
};

type Photo = { n: number; src: string; thumb: string; alt: string; w: number; h: number };

const photos: Photo[] = [
  { n: 1, src: "/gallery/01.jpg", thumb: "/gallery/thumbs/01.jpg", alt: "Погрузка железнодорожных вагонов на станции Кряж Куйбышевской ЖД", w: 1536, h: 1536 },
  { n: 2, src: "/gallery/02.jpg", thumb: "/gallery/thumbs/02.jpg", alt: "Приём и выгрузка полувагона с трубой большого диаметра", w: 1600, h: 765 },
  { n: 3, src: "/gallery/03.jpg", thumb: "/gallery/thumbs/03.jpg", alt: "Выгрузка железнодорожной платформы с экскаватором по торцевой эстакаде станции Кряж", w: 1600, h: 765 },
  { n: 4, src: "/gallery/04.jpg", thumb: "/gallery/thumbs/04.jpg", alt: "Выгрузка козловым краном металлоконструкций на открытую площадку станции Кряж", w: 1600, h: 764 },
  { n: 5, src: "/gallery/05.jpg", thumb: "/gallery/thumbs/05.jpg", alt: "Выгрузка автомобильным краном трубной продукции со специализированных платформ", w: 1600, h: 766 },
  { n: 6, src: "/gallery/06.jpg", thumb: "/gallery/thumbs/06.jpg", alt: "Погрузка автобуса-лаборатории на железнодорожную платформу", w: 1600, h: 765 },
  { n: 7, src: "/gallery/07.jpg", thumb: "/gallery/thumbs/07.jpg", alt: "Погрузка и крепление экскаваторов на универсальных платформах", w: 1600, h: 765 },
  { n: 8, src: "/gallery/08.jpg", thumb: "/gallery/thumbs/08.jpg", alt: "Приём колодцевого транспортёра с крупногабаритным грузом", w: 1536, h: 734 },
  { n: 9, src: "/gallery/09.jpg", thumb: "/gallery/thumbs/09.jpg", alt: "Погрузка асфальтоукладчика по торцевой эстакаде грузовой станции Кряж", w: 1600, h: 765 },
  { n: 10, src: "/gallery/10.jpg", thumb: "/gallery/thumbs/10.jpg", alt: "Погрузка и отправка трубоукладчика на железнодорожной платформе", w: 1066, h: 510 },
  { n: 11, src: "/gallery/11.jpg", thumb: "/gallery/thumbs/11.jpg", alt: "Погрузка и отправка полувагона с ЖБИ на Дальний Восток", w: 1536, h: 1535 },
  { n: 12, src: "/gallery/12.jpg", thumb: "/gallery/thumbs/12.jpg", alt: "Приём и выгрузка сцепа из двух универсальных железнодорожных платформ с железобетонными столбами", w: 1066, h: 510 },
  { n: 13, src: "/gallery/13.jpg", thumb: "/gallery/thumbs/13.jpg", alt: "Выгрузка металлических конструкций из вагонов для строительства Кировского моста в Самаре", w: 1536, h: 1536 },
  { n: 14, src: "/gallery/14.jpg", thumb: "/gallery/thumbs/14.jpg", alt: "Погрузка по торцевой эстакаде негабаритного H2200 бульдозера на железнодорожную платформу", w: 1536, h: 1536 },
  { n: 15, src: "/gallery/15.jpg", thumb: "/gallery/thumbs/15.jpg", alt: "Погрузка шасси автомобильного крана на железнодорожную платформу станции Кряж", w: 1536, h: 1536 },
  { n: 16, src: "/gallery/16.jpg", thumb: "/gallery/thumbs/16.jpg", alt: "Приём и разгрузка полувагонов с железобетонными трубами на станции Кряж", w: 1536, h: 1536 },
  { n: 17, src: "/gallery/17.jpg", thumb: "/gallery/thumbs/17.jpg", alt: "Погрузка железобетонных труб в автомобильный транспорт на открытой площадке", w: 1600, h: 2133 },
  { n: 18, src: "/gallery/18.jpg", thumb: "/gallery/thumbs/18.jpg", alt: "Выгрузка металлоконструкций из вагонов на грузовой станции Кряж в Самаре", w: 1600, h: 765 },
  { n: 19, src: "/gallery/19.jpg", thumb: "/gallery/thumbs/19.jpg", alt: "Закрепление гусеничного экскаватора CAT 325D на железнодорожной платформе растяжками у торцевой эстакады", w: 1066, h: 510 },
  { n: 20, src: "/gallery/20.jpg", thumb: "/gallery/thumbs/20.jpg", alt: "Подъём многоосного полуприцепа автомобильным краном над железнодорожным вагоном", w: 1600, h: 764 },
  { n: 21, src: "/gallery/21.jpg", thumb: "/gallery/thumbs/21.jpg", alt: "Сегмент трубы большого диаметра, закреплённый на крытом вагоне", w: 1066, h: 510 },
  { n: 22, src: "/gallery/22.jpg", thumb: "/gallery/thumbs/22.jpg", alt: "Перевозка автобуса на железнодорожной платформе зимой", w: 1066, h: 510 },
  { n: 23, src: "/gallery/23.jpg", thumb: "/gallery/thumbs/23.jpg", alt: "Крупный кольцевой элемент, установленный на железнодорожном транспортёре", w: 1600, h: 766 },
  { n: 24, src: "/gallery/24.jpg", thumb: "/gallery/thumbs/24.jpg", alt: "Дорожная фреза CAT PM200 на железнодорожной платформе", w: 1066, h: 510 },
  { n: 25, src: "/gallery/25.jpg", thumb: "/gallery/thumbs/25.jpg", alt: "Секции решётчатых металлоконструкций на железнодорожной платформе зимой", w: 1066, h: 510 },
  { n: 26, src: "/gallery/26.jpg", thumb: "/gallery/thumbs/26.jpg", alt: "Крепление гусеничного крана на железнодорожной платформе зимой", w: 1066, h: 510 },
];

const photoGroups: {
  title: string;
  text: string;
  href: string;
  linkLabel: string;
  ids: number[];
}[] = [
  {
    title: "Погрузка техники и негабарита",
    text: "Погружаем экскаваторы, трубоукладчики, дорожную технику, автобусы и гусеничные краны своим ходом по торцевой эстакаде и кранами, крепим растяжками по схемам ТУ и НТУ.",
    href: "/uslugi/negabaritnye-gruzy/",
    linkLabel: "Перевозка негабаритных грузов",
    ids: [3, 6, 7, 8, 9, 10, 14, 15, 19, 22, 23, 24, 26],
  },
  {
    title: "Выгрузка труб, ЖБИ и металлоконструкций",
    text: "Принимаем полувагоны с трубами большого диаметра и железобетоном, выгружаем их козловыми кранами КК-32 и КК-16/20 на открытую площадку и перегружаем в автомобильный транспорт.",
    href: "/uslugi/pogruzochno-razgruzochnye-raboty/",
    linkLabel: "Погрузочно-разгрузочные работы",
    ids: [2, 4, 5, 11, 12, 13, 16, 17, 18, 21, 25],
  },
  {
    title: "Станция Кряж и инфраструктура",
    text: "На фото — грузовые операции на станции Кряж Куйбышевской железной дороги: подъездные пути, открытые площадки и фронт подачи вагонов.",
    href: "/uslugi/arenda-poluvagonov/",
    linkLabel: "Аренда полувагонов",
    ids: [1, 20],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: "https://satrex.ru/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Фотогалерея",
          item: "https://satrex.ru/fotogalereya/",
        },
      ],
    },
    {
      "@type": "ImageGallery",
      name: "Фотогалерея погрузочно-разгрузочных работ на станции Кряж",
      url: "https://satrex.ru/fotogalereya/",
      dateModified: "2026-12-19",
      author: {
        "@type": "Organization",
        "@id": "https://satrex.ru/#organization",
        name: "САТРЭКС",
      },
      copyrightHolder: {
        "@type": "Organization",
        "@id": "https://satrex.ru/#organization",
        name: "САТРЭКС",
      },
      image: photos.map((p) => ({
        "@type": "ImageObject",
        contentUrl: `https://satrex.ru${p.src}`,
        caption: p.alt,
        width: p.w,
        height: p.h,
      })),
    },
  ],
};

export default function FotoPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="text-sm text-slate-400" aria-label="Хлебные крошки">
        <Link href="/" className="transition hover:text-white">
          Главная
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-200">Фотогалерея</span>
      </nav>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
        Фотогалерея работ на станции Кряж
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-300">
        26 фотографий с грузовой станции Кряж: выгрузка полувагонов и платформ,
        погрузка экскаваторов, труб большого диаметра, металлоконструкций и ЖБИ,
        работа козловых кранов КК-32 и КК-16/20, торцевая эстакада и крепление
        негабарита. Нажмите на фото, чтобы открыть его крупнее.
      </p>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-300">
        На фотографиях — повседневные операции терминала: выгрузка полувагонов
        с трубами большого диаметра и ЖБИ, приём платформ с экскаваторами и
        трубоукладчиками по торцевой эстакаде, погрузка техники своим ходом и
        козловыми кранами КК-32 и КК-16/20, крепление металлоконструкций и
        отправка грузов по сети РЖД — от Урала и Сибири до Дальнего Востока и
        Крайнего Севера. Подписи под фотографиями уточняют груз и операцию;
        так выглядит работа грузовой станции Кряж без постановочных кадров и ретуши.
        Отдельные кадры показывают крепление техники растяжками, подъём
        полуприцепов автокраном и погрузку гусеничных машин зимой. Площадка
        терминала принимает грузы с вагонов и автотранспорта, хранит их под
        охраной и выдаёт по заявкам.
      </p>
      <p className="mt-3 text-xs text-slate-500">
        Обновлено: <time dateTime="2026-12-19">19 декабря 2026</time>
      </p>

      {photoGroups.map((g) => (
        <section key={g.title} className="mt-12">
          <h2 className="text-2xl font-bold text-white">{g.title}</h2>
          <p className="mt-2 max-w-3xl text-slate-400">
            {g.text}{" "}
            <Link
              href={g.href}
              className="font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              {g.linkLabel} →
            </Link>
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos
              .filter((p) => g.ids.includes(p.n))
              .map((p) => (
                <figure
                  key={p.n}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50"
                >
                  <a
                    href={`#photo-${p.n}`}
                    className="block overflow-hidden"
                    aria-label={`Открыть фото: ${p.alt}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.thumb}
                      srcSet={`${p.thumb} 800w, ${p.src} ${p.w}w`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      alt={p.alt}
                      width={800}
                      height={Math.round((800 * p.h) / p.w)}
                      loading={p.n <= 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </a>
                  <figcaption className="px-3 py-2 text-xs leading-snug text-slate-400">
                    {p.alt}
                  </figcaption>
                </figure>
              ))}
          </div>
        </section>
      ))}

      {photos.map((p) => (
        <div key={`lb-${p.n}`} id={`photo-${p.n}`} className="lightbox">
          <a href="#" className="lightbox__backdrop" aria-label="Закрыть просмотр" />
          <figure className="lightbox__content">
            <div
              role="img"
              aria-label={p.alt}
              style={{
                width: `min(1600px, calc(100vw - 24px), calc(84vh * ${p.w / p.h}))`,
                aspectRatio: `${p.w} / ${p.h}`,
                backgroundImage: `url(${p.src})`,
                backgroundSize: "contain",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            />
            <figcaption>{p.alt}</figcaption>
          </figure>
          <a href="#" className="lightbox__close" aria-label="Закрыть">
            Закрыть &#10005;
          </a>
        </div>
      ))}

      <div className="mt-12 rounded-2xl border border-white/10 bg-slate-900/50 p-6">
        <h2 className="text-lg font-semibold text-white">Смотрите также</h2>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {[
            ["/uslugi/", "Все услуги"],
            ["/gruzoperevozki-gazel/", "Грузоперевозки Газелью"],
            ["/uslugi/arenda-poluvagonov/", "Аренда полувагонов"],
            ["/uslugi/pogruzochno-razgruzochnye-raboty/", "Погрузочно-разгрузочные работы"],
            ["/uslugi/shemy-pogruzki/", "Схемы погрузки"],
            ["/#contacts", "Контакты"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                className="text-emerald-400 transition hover:text-emerald-300"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
