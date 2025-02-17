import puppeteer from 'puppeteer';

(async () => {
  const browserURL = 'http://localhost:9222'; // Connect to existing Chrome instance
  const browser = await puppeteer.connect({ browserURL });

  const page1 = await browser.newPage();
  const page2 = await browser.newPage();

  await page1.goto('https://app.nome.gg/claim');
  await page1.setViewport({ width: 1920, height: 1080 });

  await page2.goto('https://hub.berachain.com/pools/0x54270bea720a79db0a34645053b02740ebcbfad5000200000000000000000097/deposit/');
  await page2.setViewport({ width: 1920, height: 1080 });

  const metamaskExtensionId = 'nkbihfbeogaeaoehlefnkodbefgpgknn';
  const metamaskConfirmSelector = '[data-testid="confirm-footer-button"]';

  const confirmMetaMask = async () => {
    const pages = await browser.pages();
    const mmPage = pages.find(p => p.url().startsWith(`chrome-extension://${metamaskExtensionId}`) && (p.url().includes('home.html') || p.url().includes('notification.html')));
    if (mmPage) {
      await mmPage.bringToFront();
      try {
        await mmPage.waitForSelector(metamaskConfirmSelector, { timeout: 30000 });
        await mmPage.click(metamaskConfirmSelector);
      } catch (error) {
        console.error('MetaMask Confirm button not found within 20 seconds:', error);
      }
    }
  };

  const runAutomation = async () => {
    await page1.bringToFront();
    await new Promise(resolve => setTimeout(resolve, 3000));
    await page1.reload({ waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 3000));
    const tab1Selectors = [
      '.card.pool_type_nome-honey.pool_variant_claim .button.button_type_primary.button_size_s:not([disabled])',
      '.card.pool_type_usdb-honey.pool_variant_claim .button.button_type_primary.button_size_s:not([disabled])'
    ];

    for (const selector of tab1Selectors) {
      const button = await page1.$(selector);
      if (button) {
        await button.click();
        await new Promise(resolve => setTimeout(resolve, 5000));
        await confirmMetaMask();
        await new Promise(resolve => setTimeout(resolve, 30000));
      }
    }
    await new Promise(resolve => setTimeout(resolve, 30000));

    await page2.bringToFront();
    await new Promise(resolve => setTimeout(resolve, 3000));
    await page2.reload({ waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 3000));

    const tab2Selectors = [
      '.flex.select-none.flex-row.items-center.gap-1.text-xs.text-muted-foreground.underline',
      '.w-full button[data-sentry-source-file="txn-preview.tsx"]',
      '.w-full button.bg-primary.text-primary-foreground'
    ];

    for (const selector of tab2Selectors) {
      const button = await page2.$(selector);
      if (button) {
        await button.click();
        await new Promise(resolve => setTimeout(resolve, 5000));
      }
    }
    await confirmMetaMask();
    await new Promise(resolve => setTimeout(resolve, 30000));

    setTimeout(runAutomation, 30000);
  };

  runAutomation();
})();
