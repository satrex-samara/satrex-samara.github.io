import { test, expect } from "@playwright/test";

test("homepage shows contact phone", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("+7-903-335-24-47").first()).toBeVisible();
});

test("homepage terminal photo uses a local responsive image", async ({ page }) => {
  await page.goto("/");
  const image = page.getByRole("img", {
    name: "Подъём многоосного полуприцепа автомобильным краном над железнодорожным вагоном",
  });

  await expect(image).toHaveAttribute("loading", "eager");
  await expect(image).toHaveAttribute("src", "/gallery/20.jpg");
  await expect(image).toHaveClass(/w-full/);
  await expect(image).toHaveAttribute("width", "1600");
  await expect(image).toHaveAttribute("height", "764");
  await expect
    .poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
});

test("mobile contact actions and footer links have usable targets", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const contactBar = page.getByRole("navigation", {
    name: "Связаться с САТРЭКС",
  });
  await expect(contactBar).toBeVisible();
  await expect(contactBar.getByRole("link", { name: "Позвонить" })).toHaveAttribute(
    "href",
    "tel:+79033352447",
  );
  await expect(contactBar.getByRole("link", { name: "E-mail" })).toHaveAttribute(
    "href",
    "mailto:samara@satrex.ru",
  );

  const contactBarBox = await contactBar.boundingBox();
  const cookieBannerBox = await page.locator(".cookie-banner").boundingBox();
  expect(contactBarBox).not.toBeNull();
  expect(cookieBannerBox).not.toBeNull();
  expect(cookieBannerBox!.y + cookieBannerBox!.height).toBeLessThanOrEqual(
    contactBarBox!.y,
  );

  const serviceCardLink = page.getByRole("link", { name: "Все услуги и цены →" });
  const serviceCardBox = await serviceCardLink.boundingBox();
  expect(serviceCardBox?.height).toBeGreaterThanOrEqual(44);

  const footerLinkHeights = await page.locator("footer a").evaluateAll((links) =>
    links.map((link) => link.getBoundingClientRect().height),
  );
  expect(footerLinkHeights.length).toBeGreaterThan(0);
  expect(footerLinkHeights.every((height) => height >= 44)).toBe(true);

  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(contactBar).toBeHidden();
});

test("service page renders price and FAQ", async ({ page }) => {
  await page.goto("/uslugi/arenda-poluvagonov/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.getByText("от 60 000 ₽", { exact: true })).toBeVisible();
});

test("cookie banner shows, accepts and stays hidden", async ({ page }) => {
  await page.goto("/");
  const banner = page.getByText("Аналитические и рекламные cookie");
  await expect(banner).toBeVisible();
  await page.getByRole("button", { name: "Принять" }).click();
  await expect(banner).toBeHidden();
  await page.reload();
  await expect(banner).toBeHidden();
});

test("privacy policy page opens from footer", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Принять" }).click();
  await page
    .locator("footer")
    .getByRole("link", { name: "Политика обработки персональных данных" })
    .click();
  await expect(page).toHaveURL(/\/privacy\/?$/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Политика в отношении обработки персональных данных",
    }),
  ).toBeVisible();
});

test("railway address page shows consignee requisites", async ({ page }) => {
  await page.goto("/uslugi/zheleznodorozhnyj-adres/");
  await expect(page.getByText("639608", { exact: true })).toBeVisible();
  await expect(page.getByText("Код ЕЛС", { exact: true })).toBeVisible();
  await expect(page.getByText("1005368550", { exact: true })).toBeVisible();
});

test("page-specific photo galleries use distinct local images", async ({
  page,
}) => {
  const photoPages = [
    { path: "/", ids: [14, 3] },
    { path: "/uslugi/", ids: [4, 2] },
    { path: "/gruzoperevozki-gazel/", ids: [17] },
    { path: "/privacy/", ids: [11] },
    { path: "/uslugi/arenda-poluvagonov/", ids: [1, 16] },
    { path: "/uslugi/negabaritnye-gruzy/", ids: [8, 22] },
    { path: "/uslugi/zheleznodorozhnyj-adres/", ids: [19, 20] },
    {
      path: "/uslugi/pogruzochno-razgruzochnye-raboty/",
      ids: [5, 23],
    },
    { path: "/uslugi/terminalno-skladskie-uslugi/", ids: [18, 10] },
    { path: "/uslugi/podacha-uborka-vagonov/", ids: [6, 9] },
    { path: "/uslugi/vzveshivanie-gruzov/", ids: [12, 26] },
    { path: "/uslugi/shemy-pogruzki/", ids: [7, 24] },
    { path: "/uslugi/kompleksnaya-logistika/", ids: [13, 25] },
    { path: "/photo-section-missing-route/", ids: [15] },
  ];
  const usedImageIds = new Set<number>();

  for (const { path, ids } of photoPages) {
    await page.goto(path);
    const gallery = page.getByRole("region", { name: "Фото работ САТРЭКС" });
    await expect(gallery).toBeVisible();

    const images = gallery.locator("figure img");
    await expect(images, `Photo count on ${path}`).toHaveCount(ids.length);
    await images.first().scrollIntoViewIfNeeded();

    for (const [index, id] of ids.entries()) {
      usedImageIds.add(id);
      await expect(images.nth(index)).toHaveAttribute(
        "src",
        `/gallery/thumbs/${String(id).padStart(2, "0")}.jpg`,
      );
      await expect
        .poll(() =>
          images
            .nth(index)
            .evaluate((element) => (element as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
    }

    await expect(gallery.locator("figure a").first()).toHaveAttribute(
      "href",
      `/fotogalereya/#photo-${ids[0]}`,
    );
  }

  expect(usedImageIds.size).toBe(
    photoPages.reduce((count, { ids }) => count + ids.length, 0),
  );

  await page.goto("/fotogalereya/");
  await expect(page.locator("h1")).toContainText("Фотогалерея");
  await expect(page.getByRole("img").first()).toBeVisible();

  await page.goto("/");
  await page
    .getByRole("region", { name: "Фото работ САТРЭКС" })
    .locator("figure a")
    .first()
    .click();
  await expect(page).toHaveURL(/\/fotogalereya\/#photo-14$/);
  const dialog = page.getByRole("dialog", { name: "Просмотр фотографии" });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("img", {
      name: "Погрузка по торцевой эстакаде негабаритного H2200 бульдозера на железнодорожную платформу",
    }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Закрыть просмотр" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).not.toHaveURL(/#photo-/);
});

test("gallery lightbox opens by keyboard and returns focus on Escape", async ({
  page,
}) => {
  await page.goto("/fotogalereya/");
  const trigger = page.getByRole("button", {
    name: "Погрузка железнодорожных вагонов на станции Кряж Куйбышевской ЖД",
  });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog", { name: "Просмотр фотографии" });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Закрыть просмотр" })).toBeFocused();
  await expect(page).toHaveURL(/#photo-1$/);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page).not.toHaveURL(/#photo-/);
});
