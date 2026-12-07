const { chromium } = require('playwright');
(async()=>{
  const browser=await chromium.launch({headless:true});
  const page=await browser.newPage({viewport:{width:1280,height:720}});
  const shots=[['cover','#/1'],['toc','#/2'],['earth','#/4'],['pycsep','#/16'],['volcano','#/20'],['explosion','#/27'],['refs','#/40']];
  for (const [name,hash] of shots) {
    await page.goto('http://127.0.0.1:8080/index.html'+hash,{waitUntil:'networkidle'});
    await page.waitForTimeout(700);
    await page.screenshot({path:`/tmp/${name}.png`});
  }
  await browser.close();
})();
