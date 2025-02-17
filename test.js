import puppeteer from 'puppeteer';

(async () => {
  const browserURL = 'http://localhost:9222'; 
  const browser = await puppeteer.connect({ browserURL });

  const page = await browser.newPage();
  await page.goto('https://app.nome.gg/claim');
  await page.setViewport({ width: 1920, height: 1080 });

  // Selector for the Claim button in the provided column1 element
  const claimButtonSelector = '.card.pool_type_nome-honey.pool_variant_claim .button.button_type_primary.button_size_s:not([disabled])';
  await page.waitForSelector(claimButtonSelector, { visible: true });

  await new Promise(resolve => setTimeout(resolve, 2000));

  const button = await page.$(claimButtonSelector);
  if (button) {
    await button.click();
  }
  

})();
