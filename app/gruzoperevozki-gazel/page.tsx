import type { Metadata } from "next";
import Link from "next/link";
import PagePhotoGallery from "../page-photo-gallery";
import { pagePhotoSets } from "../lib/page-photos";

export const metadata: Metadata = {
  title: "Грузоперевозки бортовой Газелью в Самаре и области",
  description:
    "Бортовая Газель 5,2 м, до 1,5 т: перевозки пиломатериалов и других грузов по Самаре и области для юридических лиц. Дизель, безналичный расчёт с НДС, ТН и счёт-фактура, без посредников. +7-903-335-24-47",
  alternates: { canonical: "/gruzoperevozki-gazel/" },
  openGraph: {
    title: "Грузоперевозки бортовой Газелью в Самаре и области",
    description:
      "Открытый борт 5,2 × 2 м, до 1,5 тонны, дизель. Самара и Самарская область, юридические лица, безналичный расчёт с НДС.",
    url: "/gruzoperevozki-gazel/",
    images: [
      {
        url: "/gazel/og.png",
        width: 1200,
        height: 630,
        alt: "САТРЭКС — грузоперевозки бортовой Газелью в Самаре",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Грузоперевозки бортовой Газелью в Самаре и области",
    description:
      "Открытый борт 5,2 × 2 м, до 1,5 тонны, дизель. Самара и Самарская область, юридические лица, безналичный расчёт с НДС.",
    images: ["/gazel/og.png"],
  },
};

const specs: [string, string][] = [
  ["Двигатель", "дизельный"],
  ["Грузоподъёмность", "до 1,5 тонны"],
  ["Кузов", "бортовой, открытый, откидные борта"],
  ["Тент", "без тента (есть крепления под тент)"],
  ["Длина кузова", "5,2 м (удлинённая модель; стандарт — до 3 м)"],
  ["Ширина кузова", "2 м"],
  ["Высота погрузки", "до 2,5 м — борт открытый, крыши фургона нет"],
  ["Способ погрузки", "сверху краном или кран-балкой, сбоку вилочным погрузчиком через откинутый борт"],
  ["Кабина", "2 человека"],
  ["Документы", "ТН, счёт-фактура и акт выполненных работ"],
];

const cargos = [
  {
    h: "Пиломатериалы и длинномеры",
    p: "Доски, брус, фанера, листовой гипсокартон, сайдинг и пластиковые трубы длиной до 6 метров. Шестиметровый груз выступает за задний борт примерно на 0,8 м, листы возим плашмя на ровном основании; подробно — в разделе ниже.",
  },
  {
    h: "Металлопрокат и конструкции",
    p: "Арматура, профильная труба, уголок, швеллер и стальные трубы по 5–6 метров с металлобаз, а также заборы, ворота, секции ограждений и кованые изделия. Длинномер крепим в двух точках по длине, секции фиксируем в нескольких местах.",
  },
  {
    h: "Кровельные и фасадные материалы",
    p: "Металлочерепица, профнастил, водосточные желоба, сайдинг и сэндвич-панели. Листы длиной до 6 метров укладываем пакетами на ровное основание и защищаем кромки от загиба при погрузке погрузчиком.",
  },
  {
    h: "Строительные и отделочные материалы",
    p: "Кирпич, газоблоки, тротуарная плитка и бордюры на поддонах, сухие смеси в мешках на паллетах и рулонная гидроизоляция. Тяжёлые позиции упираются в лимит 1,5 т раньше объёма — массу считаем с поддонами.",
  },
  {
    h: "Объёмные грузы и тара",
    p: "Теплицы в разобранном виде, лестничные марши, рекламные конструкции, пластиковые септики и ёмкости для воды, малые бытовки, кабельные катушки, еврокубы и бочки. Катушки и еврокубы дополнительно фиксируем от сдвига и раскатывания; принимаем в пределах лимита 1,5 т.",
  },
  {
    h: "Оборудование и компактная техника",
    p: "Станки, прессы, генераторы, компрессоры, насосы, электродвигатели, бетономешалки и компактные мини-тракторы в пределах 1,5 т. Грузим кран-балкой, краном или вилочным погрузчиком, строповку обеспечивает грузоотправитель.",
  },
  {
    h: "Садовые и сельскохозяйственные грузы",
    p: "Саженцы с закрытой корневой системой, рулонный газон, грунт в мешках и удобрения в биг-бэгах и мешках. Рулонный газон рекомендуем возить сразу после покупки: на жаре он быстро теряет качество.",
  },
  {
    h: "Паллеты и тарно-штучные грузы",
    p: "Поддоны, ящики и упакованная продукция, в том числе техника в заводской упаковке. В кузов 5,2 × 2 м в один ярус входит до 8 европаллет, если суммарная масса с поддонами не превышает 1,5 т; грузим вилочным погрузчиком сбоку через откинутый борт.",
  },
  {
    h: "Переезды юридических лиц",
    p: "Офисная мебель, стеллажи, сейфы, крупный инвентарь при переезде между объектами.",
  },
];

const lumber = [
  {
    h: "Какие пиломатериалы берём",
    p: "Обрезную и необрезную доску, брус и брусок (в том числе профилированный и клеёный), вагонку, блок-хаус, имитацию бруса, половую доску, фанеру, ОСП и ДСП, а также стропильные системы для загородного строительства — пакетами и небольшими объёмами россыпью. Длину, сечение и породу укажите в заявке: от них зависят укладка и крепление.",
  },
  {
    h: "Длина до 5,2 м и шестиметровая доска",
    p: "Стандартная доска длиной 6 м целиком в кузов 5,2 м не входит: она выступит за задний борт примерно на 0,8 м. Такой выступ допустим без знака «Крупногабаритный груз», а выступ более 1 м требует знака и предварительного согласования. Напишите точную длину — подтвердим, помещается ли партия без деления.",
  },
  {
    h: "Упаковка от влаги и грязи",
    p: "Тента на машине нет, а пиломатериал боится намокания, пыли и дорожной грязи — особенно строганые изделия и вагонка. Пакеты обматывайте стрейч-плёнкой или укрывайте полиэтиленом, торцы ценных пиломатериалов защищайте от ударов; плёнку обеспечивает заказчик.",
  },
  {
    h: "Крепление и погрузка пакетами",
    p: "Стопы обвязывайте стреппинг-лентой, между рядами кладите прокладки. Пакеты грузим вилочным погрузчиком сбоку через откинутый борт или краном сверху; на объекте их принимают погрузчиком, краном или вручную по доскам. Крепление ремнями — ответственность грузоотправителя по ПП РФ № 2200.",
  },
];

const prep = [
  {
    h: "Проверьте вес и габариты",
    p: "Лимит такой: 1,5 т и 5,2 × 2 м. Считайте массу брутто, то есть с упаковкой и поддонами; на плотных породах древесины (дуб, лиственница) лимит массы достигается раньше объёма. За перегруз отвечает грузоотправитель по ст. 12.21.1 КоАП РФ.",
  },
  {
    h: "Защитите груз от осадков",
    p: "Тента нет. Технику, картон, мебель и пиломатериалы упакуйте в стрейч-плёнку или полиэтилен — плёнку обеспечивает заказчик.",
  },
  {
    h: "Организуйте погрузку",
    p: "Заранее сообщите, кто и чем грузит, нужен ли пропуск, есть ли весовой контроль и ограничение по высоте ворот.",
  },
  {
    h: "Закрепите груз",
    p: "Используйте ремни, цепи и распорки. Длинномер, трубы и металлопрокат крепите минимум в двух точках по длине, чтобы груз не сдвинулся при торможении. По ПП РФ № 2200 ответственность за крепление несёт грузоотправитель.",
  },
  {
    h: "Соблюдайте ПДД",
    p: "Выступ груза за задний габарит более чем на 1 м требует знака «Крупногабаритный груз». Груз не должен выступать за боковые и передний габариты автомобиля.",
  },
  {
    h: "Подготовьте реквизиты",
    p: "Наименование, количество мест, масса, реквизиты грузополучателя — так оформляются ТН и счёт-фактура на месте.",
  },
];

const notCarried = [
  "Опасные грузы (ADR) и материалы без паспорта безопасности",
  "Скоропортящиеся продукты, требующие температурного режима",
  "Грузы массой свыше 1,5 т и длиной более 5,2 м, которые нельзя разделить на части",
  "Наливные грузы в открытой таре без герметичной упаковки",
];

const priceFactors = [
  "Расстояние и маршрут: город или область",
  "Время подачи: рабочие часы, вечер, выходные",
  "Способ погрузки: ручная поштучно, пакетами вилочным погрузчиком или краном",
  "Ограниченный подъезд, несколько адресов погрузки и разгрузки, ожидание",
];

const extras = [
  "Страхование груза до 100 000 ₽",
  "Данные водителя для оформления пропуска на объект",
  "Погрузка краном, манипулятором или погрузчиком — по согласованию",
];

const zones = [
  ["Самара", "Все районы, промзоны, склады, объекты строительства"],
  ["Тольятти", "АвтоВАЗ, промышленные предприятия, склады"],
  ["Новокуйбышевск", "НПЗ, нефтехимические предприятия"],
  ["Сызрань", "Запад Самарской области, промышленные объекты"],
  ["Чапаевск, Кинель", "Промышленные объекты и склады"],
  ["Вся область", "Другие города и районы — расчёт по расстоянию"],
];

const steps = [
  ["Свяжитесь с нами", "Позвоните по телефону +7 903 335-24-47 или напишите на samara@satrex.ru. Работаем Пн–Пт, 09:00–16:00."],
  ["Укажите данные груза", "Нужны адреса, вес и габариты каждого грузового места, тип упаковки, способ погрузки и дата. Для пиломатериалов дополнительно укажите породу, длину и сечение досок и массу пакета."],
  ["Получите расчёт", "Считаем стоимость с НДС и согласуем дату и время подачи машины."],
  ["Перевозка и документы", "Машина приходит вовремя. Оформляем ТН, счёт-фактуру с НДС и акт выполненных работ."],
];

const faq = [
  ["Какой груз можно перевезти на бортовой Газели?", "Пиломатериалы, металлопрокат, трубы, кровельные и строительные материалы, оборудование, септики и еврокубы, паллеты, мебель и инвентарь при переездах юридических лиц. Вес от 300 кг до 1,5 т, кузов 5,2 × 2 м, открытый, без тента."],
  ["Что указать при заказе?", "Адреса отправления и назначения, вес и габариты каждого грузового места, тип упаковки, способ погрузки и дату перевозки."],
  ["Как оформить заказ?", "Позвоните +7 903 335-24-47 или отправьте заявку на samara@satrex.ru."],
  ["Какие способы оплаты?", "Только безналичный расчёт с НДС для юридических лиц. Наличный расчёт и расчёт без НДС не выполняются."],
  ["Предоставляете ли грузчиков?", "Нет. Погрузку и разгрузку организует заказчик."],
  ["Работаете ли с физическими лицами?", "Работаем с юридическими лицами по безналичному расчёту с НДС, цена договорная."],
  ["Можно ли перевезти длинномер?", "Да, борт 5,2 м подходит для труб, профиля, пиломатериалов, балок. При выступе более 1 м сзади нужен знак «Крупногабаритный груз»."],
  ["Можно ли перевезти доску длиной 6 метров?", "Да, с выступом за задний борт. Кузов 5,2 м, поэтому шестиметровая доска выступит примерно на 0,8 м. Это допустимо без знака «Крупногабаритный груз». Точную длину укажите в заявке: выступ более 1 м требует знака и согласования."],
  ["Как защитить пиломатериалы от дождя?", "Кузов открытый, тента нет. Пакеты обматывайте стрейч-плёнкой или укрывайте полиэтиленом — упаковку обеспечивает заказчик. Неупакованная доска при осадках может намокнуть и испачкаться дорожной грязью."],
  ["Сколько пиломатериалов войдёт в Газель?", "Зависит от породы, сечения и влажности: ограничивают и объём кузова 5,2 × 2 м, и лимит 1,5 т. Сухая доска хвойных пород обычно помещается пакетом целиком, а плотные породы и большие пакеты упираются в массу. Укажите породу, сечение, длину и массу пакета — подтвердим загрузку до подачи машины."],
  ["Как крепится груз?", "Борта фиксируются штатными запорами, крепление — ремнями, цепями или распорками заказчика. Ответственность за крепление — на грузоотправителе (ПП РФ № 2200)."],
  ["Какие документы оформляете?", "Транспортную накладную по форме ПП РФ № 2200, счёт-фактуру с НДС и акт выполненных работ."],
  ["Защищён ли груз от дождя и пыли?", "Нет, кузов открытый. Влагочувствительные грузы заказчик упаковывает сам."],
  ["Есть ли Газель с тентом?", "У нас есть бортовая Газель без тента. Для чувствительных грузов нужна упаковка заказчика."],
  ["Работаете ли по области?", "Да: Тольятти, Сызрань, Новокуйбышевск, Чапаевск, Кинель и другие населённые пункты. Стоимость — по расстоянию."],
  ["Можно ли загрузить краном или погрузчиком?", "Да, открытый борт позволяет загрузку кран-балкой, вилочным погрузчиком или манипулятором — сообщите способ при заказе."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://satrex.ru/gruzoperevozki-gazel/#service",
      name: "Грузоперевозки на бортовой Газели",
      serviceType: "Автомобильные грузоперевозки",
      description:
        "Перевозка пиломатериалов и других грузов бортовой Газелью 5,2 м, до 1,5 тонны, по Самаре и Самарской области для юридических лиц: безналичный расчёт с НДС, оформление ТН, счёт-фактуры и акта по ПП РФ № 2200.",
      provider: { "@id": "https://satrex.ru/#organization" },
      areaServed: [
        { "@type": "City", name: "Самара" },
        { "@type": "AdministrativeArea", name: "Самарская область" },
      ],
      url: "https://satrex.ru/gruzoperevozki-gazel/",
      dateModified: "2026-12-19",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: "https://satrex.ru/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Грузоперевозки Газелью",
          item: "https://satrex.ru/gruzoperevozki-gazel/",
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

export default function GazelPage() {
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
        <span className="text-slate-200">Грузоперевозки Газелью</span>
      </nav>

      <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/50 p-6 md:p-10">
        <span className="inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
          Самара и Самарская область
        </span>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
          Грузоперевозки бортовой Газелью
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Открытая бортовая Газель <b className="text-white">5,2 метра</b>, до{" "}
          <b className="text-white">1,5 тонны</b>, дизель. Перевозки по Самаре и
          области для юридических лиц: цена договорная с НДС, без посредников,
          полный пакет документов.
        </p>
        <p className="mt-3 text-xs text-slate-500">
          Обновлено: <time dateTime="2026-12-19">19 декабря 2026</time>
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Дизель", "До 1,5 т", "Кузов 5,2 × 2 м", "Без тента", "Пиломатериалы", "Без посредников"].map(
            (c) => (
              <span
                key={c}
                className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-200"
              >
                {c}
              </span>
            ),
          )}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="tel:+79033352447"
            className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Позвонить: +7 903 335-24-47
          </a>
          <a
            href="mailto:samara@satrex.ru"
            className="rounded-xl border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-300"
          >
            Заявка на почту
          </a>
        </div>
      </div>

      <section id="harakteristiki" className="mt-14">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Характеристики автомобиля
        </h2>
        <p className="mt-2 text-slate-400">
          Удлинённая бортовая Газель подходит для перевозки крупногабаритных и
          тяжёлых грузов по городу и области.
        </p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50">
          {specs.map(([k, v]) => (
            <div
              key={k}
              className="flex flex-col gap-1 border-b border-dashed border-white/10 px-5 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <span className="text-sm text-slate-400">{k}</span>
              <b className="text-sm font-semibold text-white sm:text-right">{v}</b>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-emerald-500/25 border-l-4 border-l-emerald-500 bg-emerald-500/5 p-5">
          <b className="text-emerald-300">Почему открытый борт удобнее фургона:</b>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-300">
            <li>нет ограничения по высоте загрузки — груз не упирается в крышу;</li>
            <li>погрузка краном, кран-балкой или вилочным погрузчиком через борт;</li>
            <li>длинномеры до 5,2 м помещаются без деления на части;</li>
            <li>пакеты пиломатериалов и поддонов заводятся погрузчиком сбоку целиком;</li>
            <li>удобно грузить со стеллажа, поддона или причала.</li>
          </ul>
        </div>
      </section>

      <section id="gruzy" className="mt-14">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Какие грузы перевозим
        </h2>
        <p className="mt-2 text-slate-400">
          Возим со склада прямо на объект. Работаем только с юридическими лицами, расчёт — безналичный, с НДС.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cargos.map((c) => (
            <article
              key={c.h}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-5"
            >
              <h3 className="text-base font-semibold text-white">{c.h}</h3>
              <p className="mt-2 text-sm text-slate-400">{c.p}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-amber-500/25 border-l-4 border-l-amber-500 bg-amber-500/5 p-5">
          <b className="text-amber-300">Что мы не перевозим:</b>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-300">
            {notCarried.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="pilomaterialy" className="mt-14">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Пиломатериалы: что возим и как готовим
        </h2>
        <p className="mt-2 max-w-3xl text-slate-400">
          Пиломатериалы — один из самых частых грузов бортовой Газели: возим со
          складов лесоторговых баз и пилорам на строительные объекты, в
          деревообрабатывающие и мебельные производства по Самаре и области.
          Работают два ограничения кузова — 5,2 × 2 м и грузоподъёмность
          1,5 т: сухой пакет хвойной доски обычно помещается целиком, а плотные
          породы (дуб, лиственница) и большие пакеты упираются в лимит массы
          раньше, чем в габариты.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {lumber.map((c) => (
            <article
              key={c.h}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-5"
            >
              <h3 className="text-base font-semibold text-white">{c.h}</h3>
              <p className="mt-2 text-sm text-slate-400">{c.p}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="podgotovka" className="mt-14">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Как подготовить груз к перевозке
        </h2>
        <p className="mt-2 text-slate-400">
          Шесть моментов до подачи машины, которые экономят время и предотвращают
          спорные ситуации.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {prep.map((c) => (
            <article
              key={c.h}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-5"
            >
              <h3 className="text-base font-semibold text-white">{c.h}</h3>
              <p className="mt-2 text-sm text-slate-400">{c.p}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="stoimost" className="mt-14">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Стоимость перевозки
        </h2>
        <p className="mt-2 text-slate-400">
          Цена договорная, с НДС. Она зависит от расстояния, веса и условий
          погрузки.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
            <h3 className="text-base font-semibold text-white">По Самаре</h3>
            <p className="mt-2 text-sm text-slate-400">
              Почасовая ставка: время в пути и простой на адресе. Минимальный
              заказ — 2 часа, ставку уточняйте при заявке.
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
            <h3 className="text-base font-semibold text-white">
              По Самарской области
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Стоимость рассчитывается по километражу — от места погрузки до
              места выгрузки. Подача машины по Самаре оплачивается дополнительно.
            </p>
          </article>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
            <b className="text-white">Что влияет на цену</b>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-400">
              {priceFactors.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
            <b className="text-white">Дополнительно</b>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-400">
              {extras.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-400">
          Работаем только по безналичному расчёту с НДС. Счёт выставляем после
          согласования заявки.{" "}
          <b className="text-slate-300">Расчёт наличными и без НДС не выполняем.</b>
        </p>
      </section>

      <section id="zona" className="mt-14">
        <h2 className="text-2xl font-bold text-white md:text-3xl">Зоны доставки</h2>
        <p className="mt-2 text-slate-400">
          Выполняем перевозки по всей Самарской области.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {zones.map(([h, p]) => (
            <div
              key={h}
              className="rounded-xl border border-white/10 bg-slate-900/50 p-4"
            >
              <h3 className="text-sm font-semibold text-white">{h}</h3>
              <p className="mt-1 text-sm text-slate-400">{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="zakaz" className="mt-14">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Как заказать перевозку
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {steps.map(([h, p], i) => (
            <article
              key={h}
              className="relative rounded-2xl border border-white/10 bg-slate-900/50 p-5 pl-16"
            >
              <span className="absolute left-4 top-5 grid h-8 w-8 place-items-center rounded-full border border-emerald-500/45 bg-emerald-500/15 font-bold text-emerald-300">
                {i + 1}
              </span>
              <h3 className="text-base font-semibold text-white">{h}</h3>
              <p className="mt-2 text-sm text-slate-400">{p}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="mt-14">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Частые вопросы
        </h2>
        <div className="mt-6 space-y-2.5">
          {faq.map(([q, a]) => (
            <article
              key={q}
              className="rounded-2xl border border-white/10 bg-slate-900/50 px-5 py-4"
            >
              <h3 className="font-semibold text-white">{q}</h3>
              <p className="mt-2 text-sm text-slate-400">{a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="kontakty" className="mt-14">
        <h2 className="text-2xl font-bold text-white md:text-3xl">Контакты</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            ["Телефон", "+7 903 335-24-47", "tel:+79033352447"],
            ["Почта", "samara@satrex.ru", "mailto:samara@satrex.ru"],
          ].map(([k, v, href]) => (
            <div
              key={k}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-5"
            >
              <h3 className="text-sm uppercase tracking-wide text-slate-400">{k}</h3>
              <a
                href={href}
                className="mt-1 block text-lg font-semibold text-emerald-300 hover:underline"
              >
                {v}
              </a>
            </div>
          ))}
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
            <h3 className="text-sm uppercase tracking-wide text-slate-400">
              Время работы
            </h3>
            <p className="mt-1 font-semibold text-white">Пн–Пт: 09:00–16:00</p>
            <p className="text-sm text-slate-400">Сб–Вс — выходные</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
            <h3 className="text-sm uppercase tracking-wide text-slate-400">Адрес</h3>
            <p className="mt-1 font-semibold text-white">
              г. Самара, грузовая станция Кряж Куйбышевской ЖД
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-400">
          САТРЭКС — собственная площадка на станции Кряж. Железнодорожные
          перевозки представлены на{" "}
          <Link href="/" className="text-emerald-300 hover:underline">
            satrex.ru
          </Link>
          . Другие направления:{" "}
          <Link href="/uslugi/" className="text-emerald-300 hover:underline">
            все услуги
          </Link>
          ,{" "}
          <Link
            href="/uslugi/arenda-poluvagonov/"
            className="text-emerald-300 hover:underline"
          >
            аренда полувагонов
          </Link>
          ,{" "}
          <Link
            href="/uslugi/pogruzochno-razgruzochnye-raboty/"
            className="text-emerald-300 hover:underline"
          >
            погрузочно-разгрузочные работы
          </Link>
          .
        </p>
      </section>
      <PagePhotoGallery photos={pagePhotoSets.gazelle} contained />
    </section>
  );
}