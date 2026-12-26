// Playwright. Isolierte Browserkontexte, ausschließlich synthetische Daten.
const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'offline-test-')),src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),file=path.join(dir,'index.html'),url=pathToFileURL(file).href
const errors=[],requests=[]
const hooks='saveHostState,get state(){return hostState},setRole,playerState,handlePacket,buildPublicView,attach:bindDC,sendPlayerRoll'
const cut=src.lastIndexOf('})();',src.indexOf('// Native Schaltflächen')-1)
assert.ok(cut>0)
fs.writeFileSync(file,src.slice(0,cut)+'\nwindow.testApi={'+hooks+'};\n'+src.slice(cut))
async function twoWindows(browser,localFile,source,action){
 for(const web of [false,true]){
  const context=await browser.newContext({viewport:{width:1280,height:940}})
  try{
   const target=web?'https://offline.invalid/example/index.html':localFile
   await context.route(/^https?:/,route=>route.request().url().split('?')[0]===target?route.fulfill({contentType:'text/html',body:source}):route.abort())
   const a=await context.newPage(),b=await context.newPage()
   for(const p of [a,b]){
    p.setDefaultTimeout(5800)
    p.on('dialog',d=>d.accept())
    await p.goto(target);await p.waitForTimeout(325)
   }
   const token='Synchronprobe841'
   const [menu,control]=await action(a,b,token)
   await b.bringToFront()
   await b.waitForFunction(t=>document.body.innerText.includes(t)||[...document.querySelectorAll('input,textarea')].some(e=>e.value===t),token)
   if(control==='#btnExpMd')await b.locator('[data-rec]').filter({hasText:token}).click()
   if(menu)await b.click(menu)
   const [file]=await Promise.all([b.waitForEvent('download'),b.click(control)])
   const data=fs.readFileSync(await file.path(),'utf8')
   assert.ok(data.includes(token),'Empfangener Inhalt fehlt im Export')
   if(control==='#io-exp')assert.doesNotMatch(data,/secretNote|secretIniBonus|SL-Detail/)
   console.log(web?'Gemeinsamer Testursprung OK':'Lokale Datei OK')
  }finally{await context.close()}
 }
}

const fileAction=async(a,b,token)=>{
  await b.click('#mode-player');await b.click('#p-connect')
  assert.equal(await b.getAttribute('#mode-player','aria-pressed'),'true')
  assert.equal(await b.getAttribute('#mode-host','aria-pressed'),'false')
  assert.equal(await a.getAttribute('#mode-host','aria-pressed'),'true')
  await a.fill('#new-fig-name',token)
  await a.click('#h-add-fig')
  await b.waitForFunction(t=>document.querySelector('#p-ini-body').innerText.includes(t),token)
  if(a.url().startsWith('file:')){
   const publicTraffic=await b.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('spieltisch-arena:live:')).map(k=>localStorage.getItem(k)).join())
   assert.doesNotMatch(publicTraffic,/secretNote|secretIniBonus|SL-Detail|hiddenFigures|\\?"hp\\?"/)
  }
  const n=await a.locator('#h-log .log-item').count()
  const pixels=()=>b.locator('#p-grid-canvas').evaluate(canvas=>{
   const data=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data
   return data.some((value,i)=>i%4===3&&value!==0)
  })
  assert.ok(await pixels())
  assert.ok(await b.isDisabled('#p-roll-ini'))
  assert.ok(await b.isEnabled('[data-p-die="20"]'))
  await b.selectOption('#p-figure',{index:1})
  assert.ok(await b.isEnabled('#p-roll-ini'))
  await b.click('[data-p-die="20"]')
  await b.waitForFunction(()=>document.querySelector('#p-last-roll-num').textContent.trim()!=='—')
  await b.fill('#p-room','Abstand');await b.click('#p-connect')
  assert.doesNotMatch(await b.innerText('#p-conn-status'),/Verbunden mit Host/)
  assert.ok(!(await b.innerText('#p-ini-body')).includes(token))
  assert.ok(await b.locator('#p-roll-ini').evaluate(el=>getComputedStyle(el).backgroundColor===getComputedStyle(document.body).backgroundColor))
  assert.equal(await pixels(),false,'Das Raster zeigt den vorherigen Raum')
  assert.equal(await b.locator('#p-figure option').count(),1)
  assert.ok(await b.isDisabled('#p-figure'))
  assert.ok(await b.isDisabled('#p-roll-ini'))
  assert.ok(await b.isDisabled('[data-p-die="20"]'))
  assert.equal(await b.innerText('#p-round'),'—')
  assert.equal(await b.locator('#top-latency.live').count(),0)
  for(const id of ['#p-roll-ini','[data-p-die="20"]']){
   const rect=await b.locator(id).boundingBox()
   await b.mouse.click(rect.x+rect.width/2,rect.y+rect.height/2)
  }
  await a.fill('#new-fig-name','Raumprobe');await a.click('#h-add-fig')
  await b.waitForTimeout(600)
  assert.ok(!(await b.innerText('#p-ini-body')).includes('Raumprobe'))
  assert.doesNotMatch(await b.innerText('#p-conn-status'),/Verbunden mit Host/)
  assert.equal(await a.locator('#h-log .log-item').count(),n+1)
  await b.fill('#p-room','ARENA-2026');await b.click('#p-connect')
  await b.waitForFunction(()=>document.querySelector('#p-ini-body').innerText.includes('Raumprobe'))
  await b.waitForTimeout(360)
  assert.equal(await a.locator('#h-log .log-item').count(),n+1)
  assert.ok(await pixels())
  assert.equal(await b.inputValue('#p-figure'),'')
  assert.ok(await b.isDisabled('#p-roll-ini'))
  assert.ok(await b.isEnabled('[data-p-die="20"]'))
  await b.selectOption('#p-figure',{index:1})
  await b.click('#p-roll-ini')
  await a.waitForFunction(count=>document.querySelectorAll('#h-log .log-item').length===count,n+2)
  await b.reload();await b.click('#mode-player');await b.click('#p-connect')
  await b.waitForFunction(()=>document.querySelector('#p-ini-body').innerText.includes('Raumprobe'))
  assert.equal(await a.locator('#h-log .log-item').count(),n+2)
  return ['#btn-io','#io-exp']
}
async function main(engine){
 const browser=await pw[engine].launch(engine==='chromium'?{executablePath:process.env.CHROMIUM_PATH}:{})
 async function page(profile='',context){
  const c=context||await browser.newContext({offline:engine==='chromium'&&profile!=='rtc',timezoneId:'Europe/Berlin'})
  await c.route(/^https?:/,r=>r.abort())
  const p=await c.newPage();p.setDefaultTimeout(12000)
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())})
  p.on('dialog',d=>d.dismiss())
  if(profile==='absent')await p.addInitScript(()=>{
    Object.defineProperty(window,'toolManager',{value:undefined})
    Object.defineProperty(document,'modelContext',{value:undefined})
  })
  if(['draft','chrome','both'].includes(profile))await p.addInitScript(mode=>{
    // Testdoubles für die beiden Plattformprofile, niemals in der Anwendung
    window.registered=[]
    if(mode!=='chrome')Object.defineProperty(window,'toolManager',{value:{registerTool:t=>registered.push(['draft',t])}})
    if(mode!=='draft')Object.defineProperty(document,'modelContext',{value:{registerTool:t=>registered.push(['chrome',t])}})
  },profile)
  await p.goto(url);await p.waitForTimeout(150)
  assert.ok(await p.evaluate(()=>!!window.testApi),errors.join('\n'))
  return p
 }
 try{
 await twoWindows(browser,url,src,fileAction)
 {
  const leader=await page('rtc'),visitor=await page('rtc')
  await visitor.click('#mode-player')
  for(const tab of [leader,visitor]){
   await tab.setViewportSize({width:320,height:820})
   await tab.click('#btn-net');await tab.fill('#net-ice','')
   assert.match(await tab.textContent('#rtcProgress'),/Nicht verbunden/)
   assert.ok(await tab.isDisabled('#rtcDisconnect'))
  }
  const local=async tab=>assert.match(await tab.innerText("#net-status"),/^Lokaler Raum/)
  for(const tab of [leader,visitor])await local(tab)
  await visitor.fill('#rtc-sdp','{}');await visitor.click('#rtc-answer')
  await visitor.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.includes('vollständige Angebot'))
  for(let i=0;i<2;i++){
   await leader.click('#rtc-offer');await leader.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Angebot bereit'))
   await visitor.fill('#rtc-sdp',await leader.inputValue('#rtc-sdp'))
   await visitor.click('#rtc-answer');await visitor.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Antwort bereit'))
   for(const tab of [leader,visitor])await local(tab)
   await leader.fill('#rtc-sdp',await visitor.inputValue('#rtc-sdp'));await leader.click('#rtc-accept')
   await leader.waitForFunction(()=>/aufgebaut|Nachrichtenkanal offen/.test(document.querySelector('#rtcProgress').innerText))
   for(const tab of [leader,visitor]){
    await local(tab)
    if(engine==='chromium')await tab.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Nachrichtenkanal offen'))
    assert.equal(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true)
   }
   await leader.click('#rtcDisconnect')
   if(engine==='webkit'&&await visitor.isEnabled('#rtcDisconnect'))await visitor.click('#rtcDisconnect')
   for(const tab of [leader,visitor]){
    await tab.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Nicht verbunden'))
    await local(tab)
   }
   assert.match(await visitor.innerText('#rtcProgress'),/Als Gast.*Angebot der Leitung.*Schritt 2/)
   assert.ok(await visitor.isDisabled('#rtc-offer'))
   assert.ok(await visitor.isEnabled('#rtc-answer'))
   assert.ok(await leader.isEnabled('#rtc-offer'))
  }
  console.log('Lokaler Raum und zwei Verbindungsversuche OK')
  await visitor.context().close();await leader.context().close()
 }
 const p=await page(),click=s=>p.locator(s).click(),fill=(s,v)=>p.locator(s).fill(v),val=s=>p.inputValue(s),txt=s=>p.locator(s).textContent()
 assert.match(await p.locator('[data-p-die="20"]').getAttribute('title'),/20 Seiten anfragen/)
 const single=await page()
 await single.addInitScript(()=>Object.defineProperty(navigator,'locks',{value:undefined}))
 single.removeAllListeners('dialog')
 let warned=0
 single.on('dialog',d=>{assert.match(d.message(),/zweite Spielleitung/);if(warned++)d.accept();else d.dismiss()})
 await single.reload();await single.waitForSelector('#view-player')
 await single.click('#mode-host');await single.waitForSelector('#grid-canvas')
 assert.equal(warned,2)
 assert.match(await single.innerText('#moveHelp'),/Pfeiltasten/)
 await single.context().close()
 assert.equal(await txt('#mode-player'),'Mitspielen')
 assert.equal(await txt('#mode-host'),'Spielleitung')
 for(const width of [320,390,768,1280]){
  await p.setViewportSize({width,height:860});await p.emulateMedia({colorScheme:width%3?'dark':'light'})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Breite '+width)
 }
 await p.keyboard.press('Tab');assert.notEqual(await p.evaluate(()=>document.activeElement.tagName),'BODY')
 const expected={"get_initiative_order": ["figures", "round"], "request_dice_roll": ["requested"]}
 const absent=await page('absent')
 assert.equal(await absent.evaluate(()=>!!window.toolManager||!!document.modelContext),false)
 await absent.context().close()
 for(const profile of ['both','draft','chrome']){
  const t=await page(profile),results=await t.evaluate(async()=>{
    const data=[]
    for(const [kind,x] of registered){
      const props=kind==='draft'?x.naturalLanguageProperties:x
      const input=x.name==='check_json'?{json:'{"private":"SYNTHETIC_1729"}'}:{}
      const value=await x.execute(input)
      data.push({kind,name:x.name,props:JSON.parse(JSON.stringify(props)),value})
      if(x.name==='check_json'&&(await x.execute({json:'{'})).valid!==false)throw Error('JSON')
    }
    return data
  })
  assert.deepEqual(results.map(x=>x.name).sort(),Object.keys(expected).sort())
  for(const {kind,name,props,value} of results){
   assert.equal(kind,profile==='chrome'?'chrome':'draft')
   assert.ok(props.description.length)
   const {inputSchema:input,outputSchema:output}=props
   assert.equal(input.type,'object');assert.equal(input.additionalProperties,false)
   assert.deepEqual(input.required,name==='check_json'?['json']:[])
   assert.deepEqual(Object.keys(input.properties),input.required)
   assert.equal(output.type,'object');assert.equal(output.additionalProperties,false)
   assert.deepEqual(Object.keys(output.properties).sort(),[...expected[name]].sort())
   assert.deepEqual(output.required.sort(),[...expected[name]].sort())
   assert.deepEqual(Object.keys(value).sort(),[...expected[name]].sort())
   for(const key of expected[name]){
    const flag=key==='requested'||key==='valid'
    assert.equal(output.properties[key].type,flag?'boolean':'integer')
    if(flag)assert.equal(value[key],key==='valid')
    else assert.ok(Number.isSafeInteger(value[key])&&value[key]>=0)
   }
   assert.equal(props.annotations.readOnlyHint,!('requested' in value))
  }
  await t.context().close()
 }
 await p.emulateMedia({colorScheme:'light'})
 await p.click('#toGrid')
 const grid=p.locator('#grid-canvas')
 const r=await grid.boundingBox()
 const piece=()=>p.evaluate(()=>testApi.buildPublicView().publicFigures.find(f=>f.id==='f1').gx)
 const down=async()=>{
  await p.mouse.move(r.x+r.width*2.5/12,r.y+r.height*3.5/8)
  await p.mouse.down()
  await p.mouse.move(r.x+r.width*7.5/12,r.y+r.height*4.5/8,{steps:5})
 }
 assert.equal(await piece(),2)
 await down()
 assert.match(await p.innerText('#gridStatus'),/C4 → H5/)
 assert.equal(await piece(),2,'Vorschau gelangt an Mitspieler')
 await grid.dispatchEvent('pointercancel',{pointerId:991})
 assert.match(await p.innerText('#gridStatus'),/C4 → H5/)
 await p.keyboard.press('Escape')
 await p.mouse.up()
 assert.equal(await piece(),2)
 await down()
 await p.evaluate(()=>window.dispatchEvent(new Event('blur')))
 await p.mouse.up()
 assert.equal(await piece(),2)
 await down()
 await p.mouse.up()
 assert.equal(await piece(),7)
 await p.click('[data-step=ArrowRight]')
 assert.match(await p.innerText('#gridStatus'),/L2/)
 await p.click('[data-step=ArrowLeft]')
 await grid.focus()
 await p.keyboard.press('ArrowDown')
 assert.match(await p.innerText('#gridStatus'),/K3/)
 const pub=await p.evaluate(()=>{
   const {state,buildPublicView,handlePacket}=testApi
   state.figures[0].secretNote='SL_TEST';state.figures[1].hidden=true
   const c={type:'HELLO',clientId:'test',playerName:'Gast',figureId:state.figures[0].id}
   handlePacket(c,'Test')
   const m={...c,type:'ROLL_REQ',requestId:'A',kind:'init',sides:20,count:1,bonus:0}
   const size=state.log.length;handlePacket(m);handlePacket(m);handlePacket({...m,requestId:'B',sides:1.5})
   return [state.log.length-size,JSON.stringify(buildPublicView()),state.figures[1].name]
 })
 assert.equal(pub[0],1);assert.doesNotMatch(pub[1],/SL_TEST|SL-Detail|secret|Bonus|"hp"/);assert.ok(!pub[1].includes(pub[2]))
 await p.click('#btn-net');await p.fill('#net-room','SPIELPROBE')
 await p.click('#net-apply-room');await p.keyboard.press('Escape')
 assert.equal(await txt('#top-room'),'SPIELPROBE')
 const q=await page('',p.context());await q.click('#mode-player');await q.fill('#p-room','SPIELPROBE');await q.click('#p-connect')
 if(engine==='chromium'){
  await q.waitForFunction(()=>testApi.playerState.connected)
  assert.equal(await q.locator('#h-ini-body').innerHTML(),'')
  const logs=await p.evaluate(()=>testApi.state.log.length)
  await p.getByRole('button',{name:'Wurfprotokoll leeren'}).press('Enter')
  assert.equal(await p.evaluate(()=>testApi.state.log.length),logs)
  const fig=await p.evaluate(()=>testApi.state.figures[0])
  assert.equal(await q.inputValue('#p-figure'),'')
  assert.ok(await q.isDisabled('#p-roll-ini'))
  await q.selectOption('#p-figure',fig.id)
  assert.ok(await q.isEnabled('#p-roll-ini'))
  const oldLog=await q.innerText('#p-log')
  await q.click('#p-roll-ini')
  await q.waitForFunction(old=>document.querySelector('#p-log').innerText!==old,oldLog)
  assert.match(await q.innerText('#p-log'),/Initiative/)
  assert.doesNotMatch(await q.innerText('#p-log'),/SL-Detail|Bonus/)
  const name='Figur „'+fig.name+'“ löschen'
  const del=p.getByRole('button',{name,exact:true})
  await del.press('Enter')
  assert.equal(await del.count(),1);assert.equal(await q.inputValue('#p-figure'),fig.id)
  p.removeAllListeners('dialog')
  p.on('dialog',d=>d.accept())
  const original=await p.evaluate(()=>testApi.state.figures)
  await p.click('#btn-io')
  const [backup]=await Promise.all([p.waitForEvent('download'),p.click('#io-exp')])
  const file=await backup.path()
  assert.doesNotMatch(fs.readFileSync(file,'utf8'),/secretNote|SL_TEST|secretIniBonus|"hp"/)
  await p.setInputFiles('#io-imp',file)
  await p.waitForSelector('#dlg-io',{state:'hidden'})
  assert.deepEqual(await p.evaluate(()=>testApi.state.figures),original)
  await p.click('#h-clear-log')
  await q.waitForFunction(()=>testApi.playerState.view.publicLog.length===0)
  assert.equal(await p.evaluate(()=>testApi.state.log.length),0)
  await del.click()
  await q.waitForFunction(id=>!testApi.playerState.view.publicFigures.some(f=>f.id===id),fig.id)
  assert.equal(await del.count(),0);assert.ok(await q.isDisabled('#p-roll-ini'))
  if(await q.evaluate(()=>!!navigator.locks)){
   await q.click('#mode-host');await q.waitForTimeout(120)
   assert.ok(await q.isVisible('#view-player'))
  }
 }

 if(engine==='chromium'){
  const host=await page('rtc'),guest=await page('rtc')
  const connect=async()=>{
   for(const [p,init] of [[host,true],[guest,false]])await p.evaluate(init=>{
    const pc=window.peer=new RTCPeerConnection({iceServers:[]})
    const attach=ch=>{window.link=ch;window.packets=[];ch.addEventListener('message',e=>packets.push(e.data));testApi.attach(ch)}
    if(init)attach(pc.createDataChannel('offline'));else pc.ondatachannel=e=>attach(e.channel)
    window.negotiate=async desc=>{
     if(desc)await pc.setRemoteDescription(desc)
     await pc.setLocalDescription(desc?await pc.createAnswer():await pc.createOffer())
     if(pc.iceGatheringState!=='complete')await new Promise(r=>pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r()})
     return pc.localDescription.toJSON()
    }
   },init)
   const offer=await host.evaluate(()=>negotiate()),answer=await guest.evaluate(d=>negotiate(d),offer)
   await host.evaluate(d=>peer.setRemoteDescription(d),answer)
   for(const p of [host,guest])await p.waitForFunction(()=>window.link?.readyState==='open')
  }
  await guest.evaluate(()=>testApi.setRole('player'))
  await connect()
  await host.evaluate(()=>link.send('{'))
  await host.waitForTimeout(140)
  await guest.waitForFunction(()=>testApi.playerState.connected)
  await guest.evaluate(()=>testApi.sendPlayerRoll('custom',20))
  await guest.waitForFunction(()=>packets.some(s=>s!=='{'&&JSON.parse(s).type==='ROLL_RESULT'))
  await guest.waitForFunction(()=>testApi.playerState.rttMs>=0&&packets.some(s=>s.includes('RTT_INFO')))
  await host.click('#h-next-turn');await guest.waitForTimeout(140)
  assert.deepEqual(await guest.evaluate(()=>testApi.playerState.view.publicFigures),await host.evaluate(()=>testApi.buildPublicView().publicFigures))
  assert.doesNotMatch(await guest.evaluate(()=>packets.join('')),/secretIniBonus|secretNote|SL-Detail/)
  await host.evaluate(()=>link.close());await guest.waitForFunction(()=>link.readyState==='closed')
  for(const p of [host,guest])await p.evaluate(()=>peer.close())
  await connect()
  await guest.waitForFunction(()=>packets.length>0)
  for(const p of [host,guest])await p.evaluate(()=>peer.close())
 }

 // Testdoubles for both storage backends, scoped to this temporary page.
 const denied=await page()
 await denied.evaluate(async()=>{
   const fail=()=>{throw new DOMException('Test','QuotaExceededError')}
   IDBDatabase.prototype.transaction=fail
   Storage.prototype.setItem=fail
   await testApi.saveHostState()
 })
 assert.ok(await denied.isVisible('#writeProblem'))
 assert.doesNotMatch(await denied.locator('body').innerText(),/Lokal gespeichert/)
 await denied.context().close()
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
 console.log(engine,'OK')
 }finally{await browser.close()}
}
;(async()=>{try{for(const engine of (process.argv.slice(2).length?process.argv.slice(2):['chromium','webkit']))await main(engine)}finally{fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exitCode=1})
