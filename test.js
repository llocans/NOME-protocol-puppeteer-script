import puppeteer from 'puppeteer';

(async () => {
  const browserURL = 'http://localhost:9222'; 
  const browser = await puppeteer.connect({ browserURL });

  const page = await browser.newPage();
  await page.goto('https://app.nome.gg/claim');
  await page.setViewport({ width: 1920, height: 1080 });

  const runScript = async () => {
    await page.reload({ waitUntil: 'networkidle2' }); // Refresh the page before running the script

    const column1 = '.card.pool_type_nome-honey.pool_variant_claim .button.button_type_primary.button_size_s:not([disabled])';
    const column2 = '.card.pool_type_usdb-honey.pool_variant_claim .button.button_type_primary.button_size_s:not([disabled])';

    await new Promise(resolve => setTimeout(resolve, 5000));

    const button1 = await page.$(column1);
    if (button1) {
      await button1.click();
    }

    await new Promise(resolve => setTimeout(resolve, 25000));

    const button2 = await page.$(column2);
    if (button2) {
      await button2.click();
    }

    setTimeout(runScript, 30000); // Run again
  };

  runScript(); // Initial call
})();
