import type { Metadata } from "next";
import Link from "next/link";
import Icon from "../icons";
import PagePhotoGallery from "../page-photo-gallery";
import { contacts, site } from "../lib/satrex";
import { pagePhotoSets } from "../lib/page-photos";

export const metadata: Metadata = {
  title: "Грузоперевозки на Крайний Север из Самары по железной дороге — с зимником",
  description:
    "Вагонные перевозки из Самары на северные узлы: Лабытнанги, Усинск, Ноябрьск. Упаковка, схема крепления, стыковка зимника и реки. Полувагон от 60 000 ₽. ☎ +7-903-335-24-47",
  alternates: { canonical: "/gruzoperevozki-na-sever/" },
  openGraph: {
    title: "Грузоперевозки на Крайний Север из Самары по железной дороге",
    description:
      "Железнодорожное плечо со станции Кряж до северных узлов, упаковка и накопление партии, стыковка сезонного отрезка по зимнику или реке.",
    url: "/gruzoperevozki-na-sever/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "САТРЭКС — грузоперевозки на Крайний Север из Самары, станция Кряж",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Грузоперевозки на Крайний Север из Самары по железной дороге",
    description:
      "Железнодорожное плечо со станции Кряж до северных узлов, упаковка и накопление партии, стыковка сезонного отрезка по зимнику или реке.",
    images: ["/og.png"],
  },
};

const nodes: [string, string, string, string][] = [
  [
    "Лабытнанги (ЯНАО)",
    "Ж/д до станции Лабытнанги",
    "Через переправу на левый берег Оби — Салехард и посёлки Ямала: зимой по зимнику, летом рекой",
    "Стройматериалы, оборудование для месторождений",
  ],
  [
    "Ноябрьск, Новый Уренгой (ЯНАО)",
    "Ж/д круглый год",
    "Зимником — в тундровые посёлки и на объекты без круглогодичной дороги",
    "Трубы, модульные здания, техника",
  ],
  [
    "Усинск, Воркута (Коми)",
    "Ж/д до станции назначения",
    "Автотранспортом по существующим дорогам; в труднодоступные точки — по зимнику",
    "Оборудование, ЖБИ, металлоконструкции",
  ],
  [
    "Нижневартовск (ХМАО)",
    "Ж/д до станции Нижневартовск",
    "Зимником и по Оби в северные районы округа",
    "Буровые установки, трубы, химреагенты",
  ],
  [
    "Усть-Кут и Лена (Якутия)",
    "Ж/д до Усть-Кута",
    "Речной отрезок по Лене в навигацию; зимой — зимником в Якутск и северные районы республики",
    "Проектные грузы, стройматериалы",
  ],
];

const seasons = [
  {
    h: "Круглый год — железная дорога",
    p: "Вагонное плечо из Самары работает без сезонных ограничений: подача вагона на станцию Кряж — 1–3 рабочих дня с момента согласования заявки. Поэтому железнодорожный этап не нужно привязывать к погоде — под сезон подстраивается только финальный отрезок.",
  },
  {
    h: "Лето — навигация и река",
    p: "В тёплый сезон груз доходит речным транспортом: например, по Лене — в Якутию или по Оби — в северные районы ХМАО. Речное окно короче зимнего и зависит от уровня воды, поэтому летнюю схему планируем так же заранее, как зимнюю.",
  },
  {
    h: "Зима — зимние автодороги",
    p: "Когда реки встают, в тундру и северные посёлки идут по зимникам — сезонным дорогам по льду рек и мёрзлому грунту. Точные даты открытия и закрытия каждый год свои и зависят от участка, поэтому фиксированной даты «отправки по зимнику» не существует: подстраиваем прибытие вагона в узел под прогноз конкретного участка.",
  },
  {
    h: "Главный риск — не успеть к закрытию окна",
    p: "Если партия не успела уйти до закрытия зимника или навигации, её придётся хранить в узле до следующего окна либо менять схему целиком. Чтобы этого не случилось, начинайте с расчёта маршрута и данных груза: время на схему крепления для негабарита — ещё 3–7 дней согласования.",
  },
];

const packaging = [
  {
    h: "Деревянная обрешётка и тара",
    p: "Для ценного и хрупкого оборудования, которое в пути будут многократно перегружать, нужна надёжная упаковка: при перегрузке с железной дороги на автотранспорт и сезонный отрезок каждая перевалка — новый риск.",
  },
  {
    h: "Пакетирование труб и металла",
    p: "Трубы, арматура и металлопрокат увязываем связками и пакетами: груз не разваливается при строповке, а на приёмке его удобно считать по местам.",
  },
  {
    h: "Защита от влаги и коррозии",
    p: "Долгая дорога с перепадами температур приводит к образованию конденсата. Металл и оборудование защищаем плёнкой или термоусадкой там, где это уместно для такого груза, особенно перед хранением на площадке в ожидании окна.",
  },
  {
    h: "Маркировка каждого места",
    p: "На каждом месте — масса, габариты и отметка «верх»: так груз правильно стропят и не теряют при перевалке. Габариты и массу для подбора вагона и схемы крепления считаем уже с упаковкой.",
  },
];

const checklist = [
  "Род груза и масса брутто — с упаковкой",
  "Габариты каждого места: длина × ширина × высота",
  "Количество грузовых мест и тип требуемой упаковки",
  "Станции отправления и назначения, а также конечный посёлок или объект",
  "Есть ли до конечной точки круглогодичная дорога или этот отрезок сезонный (зимник, река)",
  "К какой дате груз нужен на объекте. Для негабарита — габариты, масса и схема груза со всеми выступающими частями",
];

const priceFactors = [
  "Тариф РЖД по маршруту Самара — северный узел и тип подвижного состава: полувагон, платформа или транспортёр",
  "Подача и уборка вагона, погрузочно-разгрузочные работы на станции Кряж",
  "Схема размещения и крепления по ТУ/НТУ для негабарита — от 35 000 ₽",
  "Упаковка и, если партия ждёт сезонного окна, хранение на открытой площадке — от 150 ₽/м² в месяц",
  "Финальный отрезок от узла до посёлка: зимник, река или автотранспорт — считается отдельно под конкретный пункт назначения",
];

const steps: [string, string][] = [
  [
    "Данные и расчёт маршрута",
    "Присылаете род груза, массу, габариты и конечный пункт назначения. Считаем тариф РЖД, стоимость подачи вагона и ПРР и проверяем, каким отрезком груз дойдёт от узла дальше.",
  ],
  [
    "Упаковка и схема",
    "Упаковываем партию на площадке станции Кряж, для негабарита разрабатываем схему крепления по ТУ/НТУ и согласовываем её с РЖД.",
  ],
  [
    "Железнодорожный этап",
    "Подаём вагон, грузим кранами КК-32 и КК-16/20 или своим ходом по эстакаде, взвешиваем и отправляем. Движение контролируем и сообщаем дислокацию по запросу.",
  ],
  [
    "Стыковка сезонного отрезка",
    "Партию накапливаем в узле к окну зимника или навигации и стыкуем дальнейшую перевозку с перевозчиками этого отрезка под ваш конечный пункт назначения.",
  ],
];

const faq: [string, string][] = [
  [
    "Можно ли отправить груз из Самары на Крайний Север?",
    "Да. Вагоном со станции Кряж отправляем на северные узлы, с которыми у нас есть опыт работы: Лабытнанги, Усинск, Ноябрьск, Нижневартовск и другие станции сети. До посёлков без круглогодичной дороги груз идёт дальше по сезону — зимой по зимнику, летом рекой.",
  ],
  [
    "Собственным ли транспортом вы возите груз по зимнику и рекам?",
    "Нет, собственного северного флота и собственных зимних автодорог у нас нет — и мы этого не обещаем. Наше плечо — железная дорога из Самары, терминальная обработка на станции Кряж, упаковка, схемы крепления и накопление партии. Финальный сезонный отрезок мы стыкуем с перевозчиками, работающими на зимних автодорогах и речном транспорте, под конкретный пункт назначения и называем сроки после расчёта маршрута.",
  ],
  [
    "Когда отправлять груз, если дальше нужен зимник?",
    "Отправляйте так, чтобы груз прибыл в северный узел до закрытия зимника на вашем участке. Даты открытия и закрытия зимних автодорог каждый сезон разные и зависят от района, поэтому мы подстраиваем отправку вагона под прогноз участка, а не под календарную дату. Для негабарита заложите ещё 3–7 дней на согласование схемы крепления.",
  ],
  [
    "Что будет, если груз не успеет до закрытия зимника?",
    "Партию придётся хранить в узле до следующего окна — это месяцы ожидания — либо менять схему доставки целиком, где это физически возможно. Поэтому северную отправку планируем с запасом по времени: сначала считаем маршрут, потом подаём вагон.",
  ],
  [
    "Нужна ли специальная упаковка для северной перевозки?",
    "Да, для большинства грузов на длинном маршруте с перевалками специальная упаковка нужна. На площадке станции Кряж делаем деревянную обрешётку и тару для ценного и хрупкого оборудования, пакетируем трубы и металлопрокат, при необходимости защищаем груз от влаги плёнкой или термоусадкой. Массу и габариты для вагона и схемы крепления считаем уже с упаковкой — пришлите данные груза, подберём вариант.",
  ],
  [
    "Сколько стоит перевозка из Самары на Север?",
    "Итог складывается из тарифа РЖД по маршруту, подачи и уборки вагона, ПРР на станции Кряж, схемы крепления и упаковки. Ориентиры: полувагон под погрузку с нашей подачей — от 60 000 ₽, разработка и согласование схемы крепления — от 35 000 ₽, хранение на открытой площадке — от 150 ₽/м² в месяц. Финальный сезонный отрезок от узла до посёлка считается отдельно. Пришлите род груза, вес, габариты и конечный пункт назначения — расчёт подготовим в течение одного рабочего дня.",
  ],
  [
    "Как отследить груз на северном маршруте?",
    "Железнодорожный этап мы контролируем на всём пути: по запросу сообщаем дислокацию вагона, а о прибытии в узел назначения информируем получателя. По сезонному отрезку статус уточняем у перевозчика этого отрезка и передаём вам.",
  ],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Грузоперевозки на Крайний Север из Самары по железной дороге",
      serviceType: "Железнодорожные грузоперевозки с сезонной стыковкой",
      description:
        "Вагонные перевозки со станции Кряж в Самаре на северные узлы: Лабытнанги, Усинск, Ноябрьск, Новый Уренгой, Нижневартовск. Упаковка, схема крепления по ТУ/НТУ, накопление партии и стыковка финального отрезка по зимнику или реке.",
      url: `${site.url}/gruzoperevozki-na-sever/`,
      dateModified: "2026-12-19",
      areaServed: [
        "Самара",
        "Самарская область",
        "Ямало-Ненецкий автономный округ",
        "Ханты-Мансийский автономный округ",
        "Республика Коми",
        "Республика Саха (Якутия)",
      ],
      provider: {
        "@type": "LocalBusiness",
        "@id": `${site.url}/#organization`,
        name: site.name,
        telephone: contacts.phoneHref.replace("tel:", ""),
        email: contacts.email,
        address: {
          "@type": "PostalAddress",
          addressCountry: "RU",
          addressRegion: "Самарская область",
          addressLocality: "Самара",
          streetAddress: "Грузовая станция Кряж, Куйбышевская железная дорога",
        },
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "RUB",
        description: "Полувагон под погрузку на станции Кряж — от 60 000 ₽",
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "RUB",
          minPrice: 60000,
        },
        url: `${site.url}/gruzoperevozki-na-sever/`,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: `${site.url}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Грузоперевозки на Крайний Север",
          item: `${site.url}/gruzoperevozki-na-sever/`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function NorthPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="text-sm text-slate-400" aria-label="Хлебные крошки">
        <Link href="/" className="transition hover:text-white">
          Главная
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-200">Грузоперевозки на Крайний Север</span>
      </nav>

      <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/50 p-6 md:p-10">
        <span className="inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
          Самара → Север по железной дороге
        </span>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
          Грузоперевозки на Крайний Север из Самары
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Вагонное плечо со станции Кряж до северных узлов —{" "}
          <b className="text-white">Лабытнанги, Усинска, Ноябрьска, Нижневартовска</b> — и
          стыковка финального отрезка до посёлков без круглогодичной дороги: зимой по
          зимнику, летом рекой. Подберём вагон под груз и маршрут, упакуем партию,
          разработаем схему крепления для негабарита и подготовим расчёт за рабочий день.
        </p>
        <p className="mt-3 text-xs text-slate-500">
          Обновлено: <time dateTime="2026-12-19">19 декабря 2026</time>
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "Ж/д из Самары круглый год",
            "Стыковка зимника и реки",
            "Упаковка на площадке станции Кряж",
            "Полувагон от 60 000 ₽",
          ].map((c) => (
            <span
              key={c}
              className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-200"
            >
              {c}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={contacts.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            <Icon name="phone" className="h-4 w-4" />
            Позвонить: {contacts.phone}
          </a>
          <a
            href={`mailto:${contacts.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-white/50"
          >
            <Icon name="mail" className="h-4 w-4" />
            Заявка на почту
          </a>
        </div>
      </div>

      <section id="nodes" className="mt-14 scroll-mt-24">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Северные узлы: где заканчивается железная дорога
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-400">
          Железная дорога доходит не до каждого северного посёлка. Груз едет вагоном до
          ближайшего узла с круглогодичным сообщением, а дальше идёт сезонный отрезок.
          Ниже — типовые узлы стыковки: конечный пункт и схему под ваш груз считаем
          индивидуально.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/50">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead className="bg-slate-900/80 text-slate-300">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Узел
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Железнодорожное плечо
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Дальше по сезону
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Типовые грузы
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {nodes.map(([node, rail, nextLeg, cargo]) => (
                <tr key={node}>
                  <th scope="row" className="px-5 py-4 text-left font-semibold text-white">
                    {node}
                  </th>
                  <td className="px-5 py-4 text-slate-300">{rail}</td>
                  <td className="px-5 py-4 text-slate-300">{nextLeg}</td>
                  <td className="px-5 py-4 text-emerald-400">{cargo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-400">
          Честно о границах услуги: собственного северного флота и собственных зимних
          автодорог у САТРЭКС нет. Железнодорожный этап из Самары, упаковку,
          разработку схемы крепления и накопление партии на станции Кряж мы берём
          на себя, а финальный сезонный отрезок стыкуем с перевозчиками зимника
          и речного транспорта.
        </p>
      </section>

      <section id="seasons" className="mt-14 scroll-mt-24">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Сезонность: зимник, навигация и запас по времени
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {seasons.map((s) => (
            <article
              key={s.h}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-6"
            >
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                <Icon name="clock" className="h-4 w-4 shrink-0 text-emerald-400" />
                {s.h}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{s.p}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="packaging" className="mt-14 scroll-mt-24">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Упаковка для долгой северной перевозки
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-400">
          Северный маршрут — это несколько перевалок и долгая дорога с перепадами
          температуры. Упаковку делаем на открытой площадке станции Кряж вместе с
          терминальными услугами: приём, хранение, выдача частями. Габариты и массу
          груза для подбора вагона и{" "}
          <Link
            href="/uslugi/shemy-pogruzki/"
            className="text-emerald-300 hover:underline"
          >
            схемы крепления
          </Link>{" "}
          считаем уже с упаковкой.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {packaging.map((s) => (
            <article
              key={s.h}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-6"
            >
              <h3 className="flex items-center gap-2 text-base font-semibold text-white">
                <Icon name="box" className="h-4 w-4 shrink-0 text-emerald-400" />
                {s.h}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.p}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="checklist" className="mt-14 scroll-mt-24">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Что нужно для расчёта северной отправки
        </h2>
        <ul className="mt-6 grid gap-3 text-slate-300 sm:grid-cols-2">
          {checklist.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 rounded-xl border border-white/10 bg-slate-900/40 p-4 text-sm"
            >
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-400">
          Не хватает какого-то параметра — пришлите, что есть. Поможем определить тип
          вагона: полувагон 68–70 т, крытый вагон 60–66 т или платформу 60–65 т под технику и
          негабарит. Подробнее о{" "}
          <Link href="/uslugi/arenda-poluvagonov/" className="text-emerald-300 hover:underline">
            подвижном составе
          </Link>{" "}
          и{" "}
          <Link href="/uslugi/negabaritnye-gruzy/" className="text-emerald-300 hover:underline">
            перевозке негабарита
          </Link>
          .
        </p>
      </section>

      <section id="price" className="mt-14 scroll-mt-24">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          От чего зависит цена северной перевозки
        </h2>
        <ul className="mt-6 space-y-3">
          {priceFactors.map((item) => (
            <li key={item} className="flex items-start gap-3 text-slate-300">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-400">
          Партия меньше вагона — обсудим консолидацию на площадке и отправку по мере
          комплектации, а также{" "}
          <Link
            href="/uslugi/terminalno-skladskie-uslugi/"
            className="text-emerald-300 hover:underline"
          >
            хранение с выдачей частями
          </Link>
          . Полный цикл — от вагона до выдачи груза — описан в разделе об услуге{" "}
          <Link href="/uslugi/kompleksnaya-logistika/" className="text-emerald-300 hover:underline">
            комплексного транспортного обслуживания
          </Link>
          .
        </p>
      </section>

      <section id="steps" className="mt-14 scroll-mt-24">
        <h2 className="text-2xl font-bold text-white md:text-3xl">Как мы работаем</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {steps.map(([title, text], i) => (
            <li
              key={title}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-6"
            >
              <span className="text-sm font-bold text-emerald-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="faq" className="mt-14 scroll-mt-24">
        <h2 className="text-2xl font-bold text-white md:text-3xl">Вопрос — ответ</h2>
        <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-slate-900/50">
          {faq.map(([q, a]) => (
            <details key={q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white marker:hidden">
                {q}
                <Icon
                  name="arrow"
                  className="h-4 w-4 shrink-0 rotate-90 text-emerald-400 transition group-open:rotate-[270deg]"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-14 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-white">
          Рассчитаем северную отправку из Самары
        </h2>
        <p className="mt-2 max-w-2xl text-slate-300">
          Пришлите род груза, вес с упаковкой, габариты и конечный пункт назначения — с посёлком,
          если дорога до него сезонная. Расчёт тарифа, схему и сроки сезонного окна
          подготовим за рабочий день.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={contacts.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            <Icon name="phone" className="h-4 w-4" />
            {contacts.phone}
          </a>
          <a
            href={`mailto:${contacts.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 font-semibold text-white transition hover:border-white/60"
          >
            <Icon name="mail" className="h-4 w-4" />
            {contacts.email}
          </a>
        </div>
      </div>

      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-slate-500">
        Материал подготовлен командой ООО «Самарская транспортная экспедиция»
        (оператор грузового терминала на станции Кряж, код 639608; опыт
        железнодорожной логистики — 10 лет, включая отправки в Нижневартовск,
        Лабытнанги, Ноябрьск и Усинск). Цены и условия актуализируются при
        изменении тарифов РЖД.
      </p>
      <PagePhotoGallery photos={pagePhotoSets.north} contained />
    </section>
  );
}
