import puppeteer from 'puppeteer';

(async () => {
  const browserURL = 'http://localhost:9222';
  const browser = await puppeteer.connect({ browserURL });

  const page1 = await browser.newPage();
  const page2 = await browser.newPage();
  const page3 = await browser.newPage();


  await page1.goto('https://app.nome.gg/claim');
  await page1.setViewport({ width: 1920, height: 1080 });
  // await page1.setViewport({ width: 1024, height: 768 });


  await page2.goto('https://hub.berachain.com/pools/0x54270bea720a79db0a34645053b02740ebcbfad5000200000000000000000097/deposit/');
  await page2.setViewport({ width: 1920, height: 1080 });
  // await page2.setViewport({ width: 1024, height: 768 });


  await page3.goto('https://app.nome.gg/stake?type=nome-honey');
  await page3.setViewport({ width: 1920, height: 1080 });
  // await page3.setViewport({ width: 1024, height: 768 });


  const metamaskExtensionId = 'nkbihfbeogaeaoehlefnkodbefgpgknn';
  const metamaskConfirmSelectors = [
    '[data-testid="confirm-footer-button"]', 
    '[data-testid="confirm-btn"]'
  ];

    /***  MetaMask ***/
  const confirmMetaMask = async () => {
    const pages = await browser.pages();
    const mmPage = pages.find(p => 
      p.url().startsWith(`chrome-extension://${metamaskExtensionId}`) 
      && (p.url().includes('home.html') || p.url().includes('notification.html')));
    if (mmPage) {
      let retries = 4;
      while (retries > 0) {
        await mmPage.bringToFront();
        try {
          for (const selector of metamaskConfirmSelectors) {
            if (await mmPage.$(selector)) {
              await mmPage.waitForSelector(selector, { timeout: 5000 });
              await mmPage.click(selector);
              return;
            }
          }
        } catch (error) {
          retries--;
        }
      }
    }
  };

  const runAutomation = async () => {
    /***  TAB 1 ***/
    await page1.bringToFront();
    await new Promise(resolve => setTimeout(resolve, 3000));
    await page1.reload({ waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Check if wallet is connected. NEED TO PUT AS GLOBAL FUNCTION, but can be used in tab1, tab3
    const connect1WalletButtonSelector = 'button.button_type_primary.button_size_l';
    const connect1WalletButton = await page1.$(connect1WalletButtonSelector);
    if (connect1WalletButton) {
      await connect1WalletButton.click();
      await new Promise(resolve => setTimeout(resolve, 3000));
      await page1.waitForSelector('text=MetaMask'); // This just clicks the 4th option
      await new Promise(resolve => setTimeout(resolve, 3000));
      await page1.click('text=MetaMask'); // This just clicks the 4th option
      await new Promise(resolve => setTimeout(resolve, 5000));
      await confirmMetaMask();
      await new Promise(resolve => setTimeout(resolve, 5000));
    }

    const nomeHoneySelector = '.card.pool_type_nome-honey.pool_variant_claim .button.button_type_primary:not([disabled])';
    const usdbHoneySelector = '.card.pool_type_usdb-honey.pool_variant_claim .button.button_type_primary:not([disabled])';
    const closeButtonSelector = '.modal__close';

    await page1.waitForSelector(nomeHoneySelector, { timeout: 30000 });
    const nomeHoneyButton = await page1.$(nomeHoneySelector);
    if (nomeHoneyButton) {
      await nomeHoneyButton.click();
      await new Promise(resolve => setTimeout(resolve, 5000));
      await confirmMetaMask();
      await new Promise(resolve => setTimeout(resolve, 5000));
      if (await page1.$(closeButtonSelector)) {
        await page1.click(closeButtonSelector);
      }
    }

    await new Promise(resolve => setTimeout(resolve, 30000)); 

    await page1.reload({ waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 5000));

    await page1.waitForSelector(usdbHoneySelector, { timeout: 30000 });
    const usdbHoneyButton = await page1.$(usdbHoneySelector);
    if (usdbHoneyButton) {
      await usdbHoneyButton.click();
      await new Promise(resolve => setTimeout(resolve, 5000));
      await confirmMetaMask();
      await new Promise(resolve => setTimeout(resolve, 5000));
      if (await page1.$(closeButtonSelector)) {
        await page1.click(closeButtonSelector);
      }
    }

    await new Promise(resolve => setTimeout(resolve, 30000));

    /*** TAB 2 ***/
    await page2.bringToFront();
    await new Promise(resolve => setTimeout(resolve, 3000));
    await page2.reload({ waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Check if wallet is connected. NEED TO PUT AS GLOBAL FUNCTION, but can be used in tab1, tab3
    const connect2WalletButtonSelector = '.button.button--padding-large.button--primary.connect-button.w-full';
    const connect2WalletButton = await page2.$(connect2WalletButtonSelector);
    if (connect2WalletButton) {
      await connect2WalletButton.click();
      await page2.waitForSelector('text=MetaMask');
      await new Promise(resolve => setTimeout(resolve, 3000));
      await page2.click('text=MetaMask');
      await new Promise(resolve => setTimeout(resolve, 5000));
      await confirmMetaMask();
      await new Promise(resolve => setTimeout(resolve, 5000));
    }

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


    /*** TAB 3 ***/
    await page3.bringToFront();
    await new Promise(resolve => setTimeout(resolve, 3000));
    await page3.reload({ waitUntil: 'networkidle2' });
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Check if wallet is connected. NEED TO PUT AS GLOBAL FUNCTION, but can be used in tab1, tab3
    const connect3WalletButtonSelector = 'button.button_type_primary.button_size_l';
    const connect3WalletButton = await page3.$(connect3WalletButtonSelector);
    if (connect3WalletButton) {
      await connect3WalletButton.click();
      await page3.waitForSelector('text=MetaMask');
      await new Promise(resolve => setTimeout(resolve, 3000));
      await page3.click('text=MetaMask');
      await new Promise(resolve => setTimeout(resolve, 5000));
      await confirmMetaMask();
      await new Promise(resolve => setTimeout(resolve, 5000));
    }

    const tab3Selectors = [
        '.card.pool_type_nome-honey.pool_variant_stake .stake-input__max',
        '.card.pool_type_nome-honey.pool_variant_stake .button.button_type_primary.button_size_m.stake-input__button'
      ];

    for (const selector of tab3Selectors) {
      const button = await page3.$(selector);
      if (button) {
        await button.click();
        await new Promise(resolve => setTimeout(resolve, 5000));
      }
    }
    await confirmMetaMask();
    await new Promise(resolve => setTimeout(resolve, 5000));


    /*** REPEAT ***/
    setTimeout(runAutomation, 720000); // 12 minutes for repeat, ~15 minutes total
  };

  runAutomation();
})();
