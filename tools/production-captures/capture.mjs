import {chromium} from 'playwright';
import {mkdir, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const out=fileURLToPath(new URL('../../public/captures/',import.meta.url));
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true});
const manifest=[];
try {
  for (const target of [
    {name:'auronforge-design-system',url:'https://auronforge-design-system.vercel.app/',heading:/ecossistema AuronForge/i},
    {name:'auronforge-ai-hub',url:'https://auronforge-ai-hub-site.vercel.app/',heading:/Ferramentas de IA/i},
    {name:'cadastro-pastoral',url:'https://pastorapp.com.br/',heading:/Cadastro da Pastoral/i},
    {name:'praxis-engenharia',url:'https://site-praxis-engenharia.vercel.app/',heading:/Engenharia Cl.nica/i}
  ]) {
    const context=await browser.newContext({viewport:{width:1440,height:960},deviceScaleFactor:1,locale:'pt-BR',colorScheme:'light'});
    const page=await context.newPage();
    await page.route('**/*',route=>['GET','HEAD','OPTIONS'].includes(route.request().method())?route.continue():route.abort());
    await page.goto(target.url,{waitUntil:'domcontentloaded',timeout:30000});
    await page.getByRole('heading',{level:1}).waitFor({state:'visible',timeout:15000});
    const heading=await page.getByRole('heading',{level:1}).innerText();
    if(!target.heading.test(heading))throw Error('Unexpected public page: '+target.name);
    if(new URL(page.url()).origin!==new URL(target.url).origin)throw Error('Unexpected redirect');
    await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,5000))]));
    await page.locator('img').evaluateAll(images=>Promise.all(images.filter(image=>image.getBoundingClientRect().top<innerHeight).map(image=>image.complete?Promise.resolve():new Promise(resolve=>{image.addEventListener('load',resolve,{once:true});image.addEventListener('error',resolve,{once:true});setTimeout(resolve,4000)}))));
    if(target.name==='cadastro-pastoral'){
      const populated=await page.locator('input[type="text"],input[type="email"],input[type="tel"],input[type="date"],textarea').evaluateAll(inputs=>inputs.filter(input=>input.value.trim()).length);
      if(populated)throw Error('Refusing to capture a populated form');
    }
    await page.screenshot({path:out+target.name+'.jpg',type:'jpeg',quality:88,fullPage:false,animations:'disabled'});
    manifest.push({file:target.name+'.jpg',url:page.url(),title:await page.title(),viewport:{width:1440,height:960},capturedAt:new Date().toISOString(),submitted:false});
    console.log('CAPTURE_OK '+target.name);
    await context.close();
  }
  await writeFile(out+'manifest.json',JSON.stringify(manifest,null,2)+'\n');
} finally { await browser.close(); }
