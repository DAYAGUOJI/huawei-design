async (page) => {
  const checks=[];
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const assert=(condition,message)=>{if(!condition)throw new Error(message);checks.push(message)};
  const clickText=(name)=>page.getByRole('button',{name,exact:true}).click();
  const scenario=(value)=>page.getByRole('combobox',{name:'演示场景'}).selectOption(value);
  const compose=()=>page.getByRole('button',{name:'保存这份心意 ↓',exact:true}).waitFor({state:'visible'});
  await page.goto('http://127.0.0.1:8765/prototype.html');
  await page.evaluate(()=>localStorage.removeItem('shizi-drafts'));
  await page.reload();
  await clickText('发现我的生活字母 ↗');
  assert(await page.getByRole('button',{name:'使用示例相册开始'}).isVisible(),'首次进入解释用途并选择示例范围');
  await clickText('使用示例相册开始');await compose();
  assert(await page.locator('.letter-slot').count()===14,'圣诞祝福包含14个物体字母');
  await page.getByRole('button',{name:'编辑字母 M，第1行第1个',exact:true}).click();
  assert(await page.getByRole('dialog').isVisible(),'逐字详情包含来源示意');
  await page.locator('[data-action="variant"][data-variant="1"]').click();
  await page.getByRole('slider',{name:'调整字母大小'}).focus();await page.keyboard.press('End');
  await clickText('用这个字母');
  await clickText('新年快乐');
  assert(await page.locator('.letter-slot').count()===12,'新年祝福包含12个物体字母');
  await clickText('圣诞快乐');
  await page.getByRole('button',{name:'编辑字母 M，第1行第1个',exact:true}).click();
  assert(await page.locator('[data-action="variant"][data-variant="1"]').getAttribute('aria-pressed')==='true','切换主题后保留该主题的字母调整');
  await page.keyboard.press('Escape');
  await clickText('逐字编辑 · 查看大图 ↗');
  const targets=await page.locator('.large-letter-list button').evaluateAll(buttons=>buttons.map(b=>({w:b.getBoundingClientRect().width,h:b.getBoundingClientRect().height})));
  assert(targets.every(t=>t.w>=48&&t.h>=48),'大字母编辑入口全部达到48×48 CSS px');
  await page.getByRole('button',{name:'编辑 E，第1行第2个',exact:true}).click();
  assert(await page.getByRole('heading',{name:'E，藏在木架的一角里'}).isVisible(),'大按钮可进入同一字母详情');
  await clickText('用这个字母');await clickText('存草稿');
  await clickText('返回');await clickText('♡ 作品');
  assert(await page.locator('.draft-item').count()===1,'草稿写入并可从我的作品找回');
  await page.locator('.draft-item').first().click();await compose();
  await scenario('missing');
  assert(await page.getByRole('button',{name:'补齐字母后保存'}).isDisabled(),'缺字时阻止不完整成品保存');
  await clickText('或换一句「LOVE」');await compose();
  assert(await page.locator('.letter-slot').count()===4,'缺字可换为完整的LOVE短句');
  await scenario('missing');await clickText('＋ 选示例照片补齐 R');await compose();
  assert(await page.locator('.letter-slot.missing').count()===0,'补入示例候选后缺字状态解除');
  await scenario('save-error');await clickText('保存这份心意 ↓');
  assert((await page.getByRole('alert').textContent()).includes('保存失败'),'保存失败持续显示并保留编辑');
  await clickText('存草稿');
  await scenario('empty');
  assert(await page.getByRole('button',{name:'换一组示例照片'}).isVisible(),'空结果提供明确的恢复入口');
  await clickText('换一组示例照片');await compose();
  await scenario('analysis-error');await clickText('重新发现');await compose();
  assert(true,'发现失败后可重试回到编辑');
  await scenario('denied');
  assert(await page.getByRole('button',{name:'暂不使用'}).isVisible(),'未授权状态允许暂不使用');
  await scenario('normal');await compose();
  const downloads=[];
  for(const [name,filename] of [['圣诞快乐','shizi-merry-christmas.png'],['新年快乐','shizi-happy-new-year.png'],['日常心意','shizi-love.png']]){
    await clickText(name);
    const pending=page.waitForEvent('download');await clickText('保存这份心意 ↓');const download=await pending;
    assert(download.suggestedFilename()===filename,`${name}生成正确命名的PNG文件`);
    await download.saveAs('output/playwright/'+filename);downloads.push(filename);
    await clickText('继续调整');
  }
  await clickText('圣诞快乐');
  await page.setViewportSize({width:390,height:844});await page.locator('.screen').evaluate(async element=>{await Promise.all(element.getAnimations().map(a=>a.finished))});await page.screenshot({path:'output/playwright/mobile.png',fullPage:true});
  for(const width of [320,375,390,768,1440]){
    await page.setViewportSize({width,height:1000});
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
    assert(!overflow,`原型${width}px宽度无页面横向溢出`);
  }
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('http://127.0.0.1:8765/');await page.screenshot({path:'output/playwright/desktop.png'});
  await page.pdf({path:'output/playwright/shizi-design-proposal.pdf',format:'A4',printBackground:true,margin:{top:'12mm',bottom:'12mm',left:'8mm',right:'8mm'}});
  for(const width of [320,390,1440]){
    await page.setViewportSize({width,height:1000});
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
    assert(!overflow,`项目提案${width}px宽度无页面横向溢出`);
  }
  assert(errors.length===0,'浏览器未出现JavaScript运行错误');
  return {date:'2026-12-03',browser:await page.evaluate(()=>navigator.userAgent),checks,downloads,errors};
}
