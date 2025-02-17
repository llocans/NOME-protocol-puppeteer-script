import puppeteer from 'puppeteer';

(async () => {
  const browserURL = 'http://localhost:9222'; 
  const browser = await puppeteer.connect({ browserURL });
  const page = await browser.newPage();

  await page.goto('https://app.nome.gg/claim');
  await page.setViewport({ width: 1920, height: 1080 });

  const runScript = async () => {
    await page.reload({ waitUntil: 'networkidle2' });

    const column1 = '.card.pool_type_nome-honey.pool_variant_claim .button.button_type_primary.button_size_s:not([disabled])';
    const column2 = '.card.pool_type_usdb-honey.pool_variant_claim .button.button_type_primary.button_size_s:not([disabled])';

    const metamaskExtensionId = 'nkbihfbeogaeaoehlefnkodbefgpgknn';
    const metamaskConfirmSelector = '[data-testid="confirm-footer-button"]';

    const confirmMetaMask = async () => {
      const pages = await browser.pages();
      const mmPage = pages.find(p => 
        p.url().startsWith(`chrome-extension://${metamaskExtensionId}`) && 
        (p.url().includes('home.html') || p.url().includes('notification.html'))
      );

      if (mmPage) {
        await mmPage.bringToFront();
        try {
          await mmPage.waitForSelector(metamaskConfirmSelector, { timeout: 20000 });
          await mmPage.click(metamaskConfirmSelector);
        } catch (error) {
          console.error('MetaMask Confirm button not found within 20 seconds:', error);
        }
      }
    };

    await new Promise(resolve => setTimeout(resolve, 5000));

    const button1 = await page.$(column1);
    if (button1) {
      await button1.click();
      await new Promise(resolve => setTimeout(resolve, 5000)); // Allow popup to open
      await confirmMetaMask();
    }

    await new Promise(resolve => setTimeout(resolve, 30000));

    const button2 = await page.$(column2);
    if (button2) {
      await button2.click();
      await new Promise(resolve => setTimeout(resolve, 5000)); // Allow popup to open
      await confirmMetaMask();
    }

    setTimeout(runScript, 30000);
  };

  runScript();
})();
