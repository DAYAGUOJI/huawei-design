async (page) => {
  await page.locator('.screen').evaluate(async element=>{await Promise.all(element.getAnimations().map(a=>a.finished))});
  await page.screenshot({path:'output/playwright/mobile.png',fullPage:true});
  await page.goto('http://127.0.0.1:8765/');
  await page.setViewportSize({width:1440,height:1000});
  await page.screenshot({path:'output/playwright/desktop.png'});
  await page.pdf({path:'output/playwright/shizi-design-proposal.pdf',format:'A4',printBackground:true,preferCSSPageSize:true});
  return {pdf:'output/playwright/shizi-design-proposal.pdf',screenshots:['desktop.png','mobile.png']};
}
