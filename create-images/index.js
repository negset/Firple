import puppeteer from "puppeteer";
import sharp from "sharp";
import { pathToFileURL } from "url";

const browser = await puppeteer.launch({
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
await page.goto(pathToFileURL("samples.html").href, {
  waitUntil: "load",
});

const elements = await page.$$(".sample");
for (const element of elements) {
  const id = await element.evaluate((el) => el.id);
  const pngPath = `../sample-${id}.png`;
  const webpPath = `../sample-${id}.webp`;

  await element.screenshot({
    path: pngPath,
    omitBackground: true,
    type: "png",
  });

  await sharp(pngPath)
    .webp({
      nearLossless: true,
    })
    .toFile(webpPath);
}

await browser.close();
