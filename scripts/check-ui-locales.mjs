import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {languages} from '../public/language-core.mjs';
import {saigCopy} from '../public/saig-copy.mjs';
import {editorialCopy,localizedUtility} from '../public/editorial-language-copy.mjs';
import {extraUiCopy} from '../public/ui-language-copy.mjs';
import {travelPlannerCopy} from '../public/travel-copy.mjs';
import {settingsUiCopy} from '../public/settings-language-copy.mjs';

const modulePath=process.env.WUHAN_PLAYWRIGHT_MODULE;
const {chromium}=await import(modulePath?pathToFileURL(modulePath).href:'playwright');
const browser=await chromium.launch(process.env.WUHAN_CHROMIUM_EXECUTABLE?{executablePath:process.env.WUHAN_CHROMIUM_EXECUTABLE}:{});
const origin=process.env.WUHAN_TEST_ORIGIN||'http://127.0.0.1:3210';
const page=await browser.newPage({locale:'zh-CN',reducedMotion:'reduce',viewport:{width:1440,height:900}});
const errors=[];
page.on('pageerror',error=>errors.push(error.message));
await page.route('**/api/presenter/speech',route=>route.fulfill({status:503,json:{error:'声音不可用'}}));
await page.route('**/assets/presenter/voices/**',route=>route.fulfill({status:503,json:{error:'声音不可用'}}));
const select='#language-select',storage='jiang-xiaotun-language-v1';
const switchTo=async code=>{
  await page.selectOption(select,code);
  await page.waitForFunction(value=>document.documentElement.lang===value,code);
  await page.waitForFunction(()=>!document.querySelector('#language-select').disabled);
};
const nav=mode=>page.locator(`.main-nav [data-mode="${mode}"]`).click();
const read=selector=>page.locator(selector).first().innerText();
try{
  await page.goto(origin+'/?mode=travel');
  const initial=page.locator('#quick-trip-form');
  await initial.locator('[name=days]').selectOption('6-10');
  await initial.locator('[name=people]').selectOption({index:1});
  const selection=await initial.locator('[name=people]').inputValue();
  let checks=0;
  for (const code of [...languages.map(l=>l.code),'ja','zh-TW','zh-CN']){
    await nav('travel');
    await switchTo(code);
    const expected=key=>extraUiCopy(code,key)??localizedUtility(code,key)??settingsUiCopy(code,key)??key;
    assert.equal(await page.locator('html').getAttribute('dir'),code==='ar'?'rtl':'ltr');
    assert.equal(await read('.session-launch'),expected('我的对话'));
    assert.equal(await read('.presenter-quick span'),expected('小豚讲解'));
    assert.equal(await read('.trip-start h2'),expected('你的武汉，从这里开始。'));
    assert.equal(await read('[data-trip-label=days]'),travelPlannerCopy(code).range);
    assert.equal(await initial.locator('[name=days]').inputValue(),'6-10');
    assert.equal(await initial.locator('[name=people]').inputValue(),selection);
    assert.equal(await read('[data-exp-title]'),expected('天气预览'));
    await page.locator('.trip-refine').click();
    assert.equal(await page.locator('#planner-dialog').evaluate(el=>el.open),true);
    assert.equal(await read('[data-travel-form-copy=range]'),travelPlannerCopy(code).range);
    await page.keyboard.press('Escape');
    await page.locator('.session-launch').click();
    assert.equal(await read('.session-library h2'),expected('每段对话，都能接着聊。'));
    await page.locator('[data-session-close]').click();
    await page.locator('.journey-launch').click();
    assert.equal(await read('.journey-library h2'),expected('我的旅行清单'));
    assert.equal(await read('.journey-library .saved-search span'),expected('地点或街区'));
    await page.locator('[data-journey-close]').click();
    await page.locator('.experience-memory').click();
    assert.equal(await read('.companion-memory-dialog h2'),expected('记住我的喜欢'));
    assert.equal(await read('.companion-memory-dialog .memory-save'),expected('保存偏好'));
    await page.keyboard.press('Escape');
    await page.locator('.presenter-quick').click();
    assert.equal(await read('.presenter-subtitle span'),expected('小豚说'));
    assert.equal(await page.locator('#presenter-question').getAttribute('placeholder'),expected('问问小豚，或者让她接着讲…'));
    await page.locator('.presenter-close').click();
    for(const [opener,body] of [['.sidebar-bottom [data-open-atlas]','#atlas-dialog'],['#library-button','#library-dialog']]){
      await page.locator(opener).click();
      assert.ok((await read(`${body} h2`)).trim());
      await page.keyboard.press('Escape');
    }
    await nav('saig');
    assert.equal(await read('#arena-title'),saigCopy(code).title);
    assert.equal(await read('[data-saig-copy=cta]'),expected('阅读四项赛题'));
    for(let i=0;i<4;i++){
      await page.locator(`[data-scroll-mission="${i}"]`).click();
      assert.ok((await read('[data-mission-title]')).trim());
      if(editorialCopy(code))assert.equal(await read('[data-mission-copy]'),editorialCopy(code).missions[i]);
    }
    await nav('community');
    assert.equal(await read('[data-community-explore] [data-community-copy=cta]'),expected('看看社区的作品'));
    if(editorialCopy(code))assert.equal(await read('.community-project p'),editorialCopy(code).projects[0]);
    await nav('wuhan');
    assert.equal(await read('[data-wuhan-story-link=poetry] strong'),expected('诗意江湖'));
    if(code==='zh-TW')assert.match(await read('#hero-title'),/來武漢，\s*赴一場/);
    checks++;
  }
  for (const code of ['zh-TW','ja','ar']){
    await page.evaluate(([key,value])=>localStorage.setItem(key,value),[storage,code]);
    for(const chapter of ['poetry','courage','everyday','future']){
      await page.goto(`${origin}/wuhan-${chapter}.html`);
      await page.waitForFunction(value=>document.documentElement.lang===value,code);
      if(code==='zh-TW')assert.match(await read('.chapter-back'),/認識武漢/);
      else assert.equal(await page.locator('main').getAttribute('lang'),'zh-CN');
      checks++;
    }
  }
  await page.goto(origin+'/?mode=saig');
  await page.waitForFunction(()=>document.documentElement.lang==='ar');
  assert.equal(await read('#arena-title'),saigCopy('ar').title);
  assert.deepEqual(errors,[]);
  console.log(`${checks} locale/page combinations and reload persistence verified.`);
} finally {
  await browser.close();
}
