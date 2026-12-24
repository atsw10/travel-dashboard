// Keep the source and destination together so reordered days cannot inherit stale legs.
const cities={'布魯塞爾':'Brussels','布魯日':'Bruges','根特':'Ghent','安特衛普':'Antwerp'}
const guide=[
 [0,60,'Grand Place','廣場四周嘅公會大樓鋪滿金色雕飾，市政廳尖塔就喺其中一邊。企喺廣場中央比較各座山牆，再行近睇屋頂嘅雕像。'],
 [1,45,'Royal Saint-Hubert Galleries','玻璃拱頂將自然光引入長廊，兩旁係朱古力店同咖啡室。由皇后長廊行到國王長廊，沿途留意櫥窗同拱頂嘅對稱線條。', '4–6','由廣場沿 Rue de la Colline 行到 Place du Marché aux Herbes，認住 Galerie de la Reine 嘅拱門入口。'],
 [2,60,'Saint Catherine’s Square','聖凱瑟琳教堂旁邊係舊魚市場一帶，附近有多間海鮮餐廳。可以試白酒煮青口配薯條，食完沿長方形水池散步。','12–16','由皇后長廊南口沿 Rue du Marché aux Herbes 行向證券交易所 Bourse。經聖尼各老堂附近接 Rue Sainte-Catherine，直行到教堂前廣場。','聖凱瑟琳廣場'],
 [3,45,'Mont des Arts','花園兩邊嘅樹列沿中軸線伸向舊城。行上大階梯回望，試吓將花圃同市政廳尖塔一齊影入相。','18–23','沿 Rue Sainte-Catherine 返回 Bourse，經大廣場沿 Rue de la Madeleine 上斜。到 Place de l’Albertine 後沿花園行上階梯。'],
 [4,45,'Market Square','市集廣場一邊係彩色階梯山牆，另一邊係高聳嘅鐘樓。由中央雕像開始行一圈，比較各幢屋嘅屋頂輪廓。'],
 [5,60,'Belfry of Bruges','鐘樓下面係昔日交易用嘅市場大廳，可以先走入內院望上去。想睇紅瓦屋頂同運河分布，可以考慮登塔。','1–3','由 Markt 中央雕像行向廣場南面嘅鐘樓，穿過塔底拱門入內院。'],
 [6,30,'Rosary Quay','運河喺呢度轉彎，可以同時望到老屋、水面同遠處嘅鐘樓。沿石欄搵個角度，等遊船過後影倒影。','6–9','由 Markt 沿 Breidelstraat 到 Burg 廣場，穿過市政廳旁嘅 Blinde-Ezelstraat。過橋後沿魚市場右邊經 Huidenvettersplein 到河彎。'],
 [7,45,'Lake of Love','湖岸有樹蔭、石橋同水鳥，適合慢慢行。沿湖邊小徑行到南面石橋，回望湖畔建築。','16–22','沿 Dijver 河岸向聖母教堂行，經 Mariastraat 同 Katelijnestraat，轉入 Wijngaardstraat。到修道院入口附近沿水邊向南行到湖畔。'],
 [8,60,'Saint Bavo’s Cathedral','教堂入面有高聳拱頂同彩色玻璃，最出名係《根特祭壇畫》。欣賞畫作時可以留意珠寶、衣料同植物嘅細節。'],
 [9,20,'Saint Michael’s Bridge','企喺橋上向舊城望，可以見到聖尼各老堂、鐘樓同主教座堂三座塔。轉身向河面就見到兩岸嘅歷史建築。','6–9','由 Sint-Baafsplein 經鐘樓沿 Cataloniëstraat 直行，過聖尼各老堂後沿 Sint-Michielshelling 上橋。'],
 [6,45,'Graslei Quay','昔日港口嘅倉庫同公會大樓沿河排開。可以坐喺石岸睇遊船，再由河邊回望聖米迦勒橋。','2–4','行到橋東端靠聖尼各老堂一側，落樓梯到河面高度，沿東岸向北行入 Graslei。'],
 [10,90,'Castle of the Counts','城堡外圍有護城河同鋸齒形城牆。可以由入口石橋睇城門，再上城牆望舊城屋頂。','6–9','沿 Graslei 向北到 Grasbrug，繼續沿東岸經 Korenmarkt 北面嘅 Groentenmarkt，再過 Vleeshuisbrug往 Sint-Veerleplein 城堡入口。'],
 [11,30,'Antwerp Central Station','石造大堂嘅穹頂同月台上方嘅鋼架玻璃頂各有特色。先喺大階梯前望向大鐘，再到大堂側邊睇唔同樓層嘅鐵路結構。',null,null,'安特衛普中央車站','Antwerpen-Centraal'],
 [8,60,'Cathedral of Our Lady','高聳嘅哥德式尖塔係安特衛普舊城地標。入內可以欣賞魯本斯嘅大型祭壇畫，留意畫中人物嘅光暗對比。','22–28','由 Antwerpen-Centraal 嘅 Koningin Astridplein 出口出發，沿 De Keyserlei 向西，過大路接 Leysstraat 同 Meir。經 Groenplaats 行到 Handschoenmarkt 正門。'],
 [4,45,'Antwerp Market Square','廣場中央係布拉博噴泉，四周有市政廳同公會大樓。由噴泉旁望向屋頂，搵吓各座山牆頂嘅金色雕像。','2–4','由教堂正門行出 Handschoenmarkt，沿 Torfbrug 向北行入 Grote Markt，認住布拉博噴泉。'],
 [6,90,'Museum aan de Stroom (MAS)','博物館外牆由紅砂岩同波浪形玻璃交錯組成。沿館內走廊逐層欣賞碼頭景色，再到水邊睇建築倒影。','17–22','由市政廳旁沿 Suikerrui 行向河邊，喺 Het Steen 城堡附近轉向北。沿河岸行到 Sint-Aldegondiskaai，再向紅色 MAS 大樓行。']
]
const stops=new Map()
demo.forEach(([,items],d)=>items.forEach((item,i)=>{
 const [icon,minutes,en,description,duration,walk,zh,station]=guide[d*4+i]
 stops.set(item[2],{icon,minutes,en,description,zh,station,from:items[i-1]?.[2],duration,walk})
}))
function infoFor(item){
 const [,name,place,,english,local,summary]=item
 const base=stops.get(place)||{icon:item[9]?11:3,symbol:item[9]?'🚆':/jazz|music village/i.test(place)?'🎷':/restaurant|餐|午飯|晚飯/i.test(name+' '+place)?'🍴':/museum|博物館/i.test(name+' '+place)?'🏛️':/wintercircus/i.test(place)?'💡':/de krook/i.test(place)?'📚':/atomium/i.test(place)?'⚛️':/market|市集|bourse|sainte-catherine/i.test(name+' '+place)?'🎄':/station|車站|midi|central|pancras/i.test(name+' '+place)?'🚉':/graffiti/i.test(place)?'🎨':'📍'}
 return {...base,zh:base.zh||name,en:english||base.en||place,station:local||trip.fieldGuide?.local?.[place]||base.station,description:summary||base.description||'自訂行程，未填簡介。可喺編輯行程補充景點特色同活動。'}
}
function titles(node,item){
 const data=infoFor(item)
 el('small',node,data.en).className='english'
 if(data.station)el('strong',node,data.station).className='station'
}
function legFor(items,i){
 const item=items[i],previous=items[i-1],data=infoFor(item)
 const [, ,place,,,,,origin,walkIn,board,line,direction,exit,transfer,walkOut,anchor]=item
 const from=previous?.[2]||trip.days[day][2]||origin
 const custom=anchor===from && [walkIn,board,line,direction,exit,transfer,walkOut].some(Boolean)
 const transit=custom && [board,line,direction,exit,transfer,walkOut].some(Boolean)
 const walk=!custom && from && from===data.from
 const box=$('leg')
 box.replaceChildren()
 el('h3',box,i?'由上一站點去':'由今日起點去第一站')
 if(!i)el('button',box,'設定今日起點（本機）').onclick=editHotel
 if(!from){
  el('div',box,'今日第一站 · 未提供起點，暫未有路線。')
  return
 }
 el('b',box,(previous?infoFor(previous).zh:(from==='PRIVATE_MEETING_POINT'?'私人集合點':from))+' → '+data.zh)
 if(transit){
  el('small',box,'行程時間 '+displayTime(item)+' · 以景點簡介所列出發／到達時間為準，非指定班次。')
  const dl=el('dl',box)
  for(const [key,value] of [['步行去站',walkIn],['上車站',board],['路線',line],['方向／終點',direction],['落車站',exit],['轉車',transfer],['落車後',walkOut]]){
   el('dt',dl,key)
   el('dd',dl,value||'待核實')
  }
 }else if(custom) el('div',box,walkIn)
 else if(walk) el('div',box,'步行約 '+data.duration+' 分鐘 · '+data.walk)
 else el('div',box,'未有呢段路線資料。可喺編輯行程補充。')
 el('small',box,transit?(line==='STIB Metro 6'&&trip.start==='2026-12-22'?'已核對 12/25 計劃班表。臨時改線、月台及即時到站以現場為準。':'實際班次及月台請以車票同營運商公布為準。'):'建議路線未按出行日核實，步行時間只供參考。')
 const sourceLinks=[
 [/Eurostar|St Pancras/i,'Eurostar 報到及交通公告','https://www.eurostar.com/uk-en/travel-info/travel-updates'],
 [/SNCB/i,'SNCB 班次及車票','https://www.belgiantrain.be/en'],
 [/De Lijn/i,'De Lijn 路線查詢','https://www.delijn.be/en/'],
 [/STIB/i,'STIB 市內交通','https://www.stib-mivb.be/'],
 [/Wintercircus/i,'Wintercircus 營業時間','https://www.wintercircus.be/en/practical/visit-us'],
 [/De Krook/i,'De Krook 營業時間','https://visit.gent.be/nl/zien-doen/de-krook'],
 [/Design Museum Gent/i,'Design Museum Gent 門票及時間','https://designmuseumgent.be/en/visit'],
 [/Aux Armes de Bruxelles/i,'Aux Armes de Bruxelles 餐牌','https://auxarmesdebruxelles.com/en/menu/'],
 [/The Music Village/i,'23號 Jazz 演出及門票','https://www.themusicvillage.com/en/concerts/2026-12-23-20-30'],
 [/Sewer Museum/i,'Sewer Museum 營業時間','https://sewermuseum.brussels/plan-your-visit/'],
 [/Atomium/i,'Atomium 購票及開放時間','https://atomium.be/atomium-opening_hours'],
 [/Design Museum Brussels/i,'Design Museum Brussels 開放時間','https://designmuseum.brussels/en/visit-prices/'],
 [/市集|Christmas Market|Sainte-Catherine/i,'Brussels Winter Wonders','https://www.brussels.be/winter-wonders'],
 [/Korenmarkt/i,'Ghent Winterfestivities','https://gentsewinterfeesten.be/faq'],
 [/Paddington|GWR|Boxing Day/i,'英國 Boxing Day 鐵路公告','https://www.nationalrail.co.uk/engineering-works/major-engineering-work-london-paddington-20261226/']
 ]
 for(const [pattern,title,href] of sourceLinks){if(pattern.test([item[1],item[2],item[6],item[10]].join(' '))){const a=el('a',box,title);a.href=href;a.target='_blank';a.rel='noopener'}}
 const url=new URL($('directions').href)
 if(from!=='PRIVATE_MEETING_POINT'&&place!=='PRIVATE_MEETING_POINT'&&from!==place)url.searchParams.set('origin',mapPlace(from))
 if(walk||(custom&&!transit&&from!=='PRIVATE_MEETING_POINT'&&place!=='PRIVATE_MEETING_POINT'))url.searchParams.set('travelmode','walking');if(from==='PRIVATE_MEETING_POINT'||place==='PRIVATE_MEETING_POINT')url.searchParams.set('travelmode','driving')
 if(transit)url.searchParams.set('travelmode','transit')
 $('directions').href=url.href
}

function trainLinks(){
 const links=$('trains')
 links.replaceChildren()
 trip.days.forEach(([,items],d)=>items.forEach((a,i)=>{
  if(d!==day)return
  const vehicle=transportScenes[sceneFor(a)]
  if(!vehicle&&!a[9]&&!a[10])return
  const btn=el('button',links,(vehicle?.icon||'🚉')+' '+displayTime(a)+' · '+(a[10]||a[4]||a[1])+(a[12]?' → '+a[12]:''))
  btn.onclick=()=>{
   day=d
   prevDay=d
   selected=i
   render()
   jump('details')
  }
 }))
 links.hidden=!links.childElementCount
 if(!links.hidden)links.prepend('今日交通 · 撳入睇路線')
}

function readPlan(raw){
 const data=JSON.parse(raw)
 const validText=value=>typeof value==='string'&&value.trim().length>0
 if(!data||!Array.isArray(data.days)||!data.days.length)throw Error('需要最少一日行程')
 if(data.start&&(!/^\d{4}-\d\d-\d\d$/.test(data.start)||new Date(data.start+'T00:00Z').toISOString().slice(0,10)!==data.start))throw Error('日期格式應為 YYYY-MM-DD')
 for(const row of data.days){
  if(!Array.isArray(row)||!validText(row[0])||!Array.isArray(row[1]))throw Error('每日需要城市及活動列表')
  for(const a of row[1]){
   if(!Array.isArray(a)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(a[0])||!validText(a[1])||!validText(a[2])||a.some(v=>v!=null&&typeof v!=='string'))throw Error('活動需要時間、名稱及地圖地點')
  }
 }
 new Intl.DateTimeFormat('en',{timeZone:data.zone||'Europe/Brussels'})
 return {fieldGuide:data.fieldGuide,journeys:Array.isArray(data.journeys)?data.journeys:[],demo:!!data.demo,title:data.title||'Travel Companion',country:data.country??'Belgium',cities:data.cities||{},zone:data.zone||'Europe/Brussels',days:data.days,start:data.start||'',season:['spring','summer','autumn','winter'].includes(data.season)?data.season:'auto',done:Array.isArray(data.done)?data.done.filter(n=>Number.isInteger(n)&&n>=0&&n<6):[],trainVersion:1,changed:true}
}
$('importFile').onchange=async e=>{
 const file=e.target.files[0]
 if(!file)return
 e.target.value=''
 try{
  const next=readPlan(await file.text())
  const preview=next.days.map(([city,items],n)=>'Day '+(n+1)+' · '+city+' · '+items.length+' 站').join('\n')
  if(!confirm(preview+'\n\n匯入會取代呢個瀏覽器目前嘅行程及清單，舊版會自動備份。繼續？'))return
  localStorage.setItem('be-trip-backup',JSON.stringify(trip))
  localStorage.setItem('be-trip-v1',JSON.stringify(next))
  location.reload()
 }catch(err){alert('未能匯入：'+err.message)}
}
$('restore').hidden=!localStorage.getItem('be-trip-backup')
$('restore').onclick=()=>{
 if(confirm('還原上次匯入前嘅行程？')){
  localStorage.setItem('be-trip-v1',localStorage.getItem('be-trip-backup'))
  location.reload()
 }
}
$('exportFile').onclick=()=>{
 const link=document.createElement('a')
 link.download='travel-companion.json'
 link.href=URL.createObjectURL(new Blob([JSON.stringify(trip,null,2)],{type:'application/json'}))
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),10000)
}

function mapPlace(place){return /(?:,\s*(UK|United Kingdom|Belgium))$/i.test(place)?place:trip.country?place+', '+trip.country:place}
async function loadPublic(){
 const response=await fetch('itinerary.json',{cache:'no-store'})
 if(!response.ok)throw Error('行程讀取失敗')
 const text=await response.text()
 const plan=readPlan(text)
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))
 return {plan,version:Array.from(new Uint8Array(hash)).join('-')}
}
async function boot(){
 try{
  const {plan,version}=await loadPublic()
  const old=localStorage.getItem('be-trip-v1')
  if(!old||(!trip.journeys?.length&&plan.journeys.length&&!trip.changed)||localStorage.getItem('publicVersion')!==version){
   if(old){
    localStorage.setItem('be-trip-backup',old)
    $('restore').hidden=false
    if(!localStorage.getItem('publicVersion')&&!trip.changed&&!trip.trainVersion){
     plan.start=trip.start||''
     plan.season=trip.season||'auto'
     plan.done=trip.done||[]
    }
   }
   trip=plan
   localStorage.setItem('be-trip-v1',JSON.stringify(plan))
   localStorage.setItem('publicVersion',version)
  }
  const refresh=async()=>{
   if(document.hidden||$('box').open||$('vault').open)return
   try{if((await loadPublic()).version!==version)location.reload()}catch{}
  }
  document.addEventListener('visibilitychange',refresh)
  setInterval(refresh,120000)
 }catch{
  $('notice').textContent='公開行程暫時讀取唔到，顯示本機或示例資料。'
 }
 const requested=Number(new URLSearchParams(location.search).get('day'))
 if(Number.isInteger(requested)&&requested>0&&requested<=trip.days.length)day=requested-1
 $('season').value=trip.season||'auto'
 $('start').value=trip.start||''
 $('railHelp').hidden=trip.country!=='Belgium'
 $('title').textContent=trip.title||'本機行程'
 document.title=$('title').textContent+' · Travel Companion'
 tick()
 render()
}

function editHotel(){
 const row=trip.days[day],first=row[1][0]
 const address=row[2]||first?.[7]||''
 form('設定今日起點',['地點名稱及地址'],[address],([next])=>{
  row[2]=next
  if(next!==address&&first){
   first[7]=next
   for(let j=8;j<=15;j++)first[j]=''
  }
  selected=0
 })
}

function journeyCards(items,index){
 const area=$('connections')
 area.replaceChildren()
 const available=(trip.journeys||[]).filter(j=>j.day===day && (j.edge==='first'?index===0:items[index]?.[2]===j.stop))
 for(const j of available){
  const panel=el('div',area)
  panel.className='connection'
  el('h3',panel,j.title)
  if(trip.days[j.hotel]?.[2]!==j.anchor){
   el('p',panel,'酒店起點已更改，原有接駁路線唔再適用。')
   continue
  }
  for(const segment of j.legs){
   const card=el('div',panel)
   card.className='segment'
   if(segment.simulated)el('small',card,'模擬 · 虛構資料，切勿用作乘車或登機')
   el('b',card,segment.title)
   el('div',card,segment.origin+' → '+segment.destination)
   const steps=el('ol',card)
   for(const step of segment.steps)el('li',steps,step)
   if(segment.mode!=='flight'){
    const a=el('a',card,'Google Maps · 呢段路線 ↗')
    a.href='https://www.google.com/maps/dir/?'+new URLSearchParams({api:1,origin:segment.origin,destination:segment.destination,travelmode:segment.mode})
    a.target='_blank'
    a.rel='noopener'
   }
  }
 }
 area.hidden=!available.length
 $('leg').before(area)
 if(index!==0)$('directions').after(area)
}
function journeyLinks(){
 const links=$('journeyLinks')
 links.replaceChildren()
 for(const j of trip.journeys||[]){
  const items=trip.days[j.day]?.[1]
  if(!items?.length)continue
  const n=j.edge==='first'?0:items.findIndex(a=>a[2]===j.stop)
  if(n<0)continue
  el('button',links,j.title).onclick=()=>{
   day=prevDay=j.day
   selected=n
   render()
   jump('connections')
  }
 }
 if(links.childElementCount)links.prepend(trip.demo?'全程交通 · 模擬':'全程交通')
}


function outside(node,text,url){
 const a=el('a',node,text+' ↗')
 a.href=url
 a.target='_blank'
 a.rel='noopener noreferrer'
 return a
}
function directLink(node,place){
 if(!place||place==='PRIVATE_MEETING_POINT')return
 const dest=trip.fieldGuide?.places?.[place]||mapPlace(place)
 const bar=el('div',node)
 bar.className='spotNav'
 outside(bar,'📍 地點','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(dest))
 outside(bar,'由我目前位置出發','https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(dest))
 if(/Anneessens/.test(place))el('small',bar,'住宿區參考點，非酒店地址')
 else if(!trip.fieldGuide?.places?.[place])el('small',bar,'地名搜尋 · 入口未核實')
}
function airDistance(lat,lon,[,y,x]){
 const r=Math.PI/180
 const a=Math.sin((y-lat)*r/2)**2+Math.cos(lat*r)*Math.cos(y*r)*Math.sin((x-lon)*r/2)**2
 return Math.round(12742000*Math.asin(Math.min(1,Math.sqrt(a))))
}
function stationPicker(panel,stops){
 if(!stops.every(s=>s.length===3&&s.slice(1).every(Number.isFinite)))return
 const select=el('select',panel)
 select.setAttribute('aria-label','手動選站')
 stops.forEach(([name],i)=>el('option',select,name).value=i)
 const gps=el('button',panel,'用 GPS 搵最近 3 站')
 el('small',panel,'只計以上方向所列站點。定位只喺本機計算，唔儲存。直線距離，非步行距離。')
 const result=el('div',panel)
 result.setAttribute('aria-live','polite')
 function link([name,y,x],distance=''){
  outside(result,name+' '+distance+' · 步行','https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+y+','+x)
 }
 let request=0
 function manual(msg=''){
  request++
  result.replaceChildren()
  if(msg)el('p',result,msg)
  link(stops[select.value])
 }
 select.onchange=()=>manual()
 manual()
 gps.onclick=()=>{
  const id=++request
  const fail=()=>{if(id===request)manual('未能定位。請用上面選單揀站，或直接查看站序。')}
  result.textContent='定位中…'
  try{
   navigator.geolocation.getCurrentPosition(({coords:c})=>{
    if(id!==request)return
    result.replaceChildren()
    el('b',result,'直線距離 · 非步行距離（定位誤差約 '+Math.round(c.accuracy)+' 米）')
    stops.map(s=>[s,airDistance(c.latitude,c.longitude,s)]).sort((a,b)=>a[1]-b[1]).slice(0,3).forEach(([s,m])=>link(s,m+' 米'))
   },fail,{timeout:9000,maximumAge:0,enableHighAccuracy:true})
  }catch{fail()}
 }
}
function lineGuide(){
 const box=$('lines')
 box.replaceChildren()
 const city=trip.days[day][0],guide=trip.fieldGuide
 if(!guide||!Array.isArray(guide.lines))return
 if(city===guide.flexDay){
  const plan=el('div',box)
  plan.className='holiday'
  el('b',plan,'12 月 25 日 · 瞓醒先出發，今日一個重點')
  el('div',plan,'Atomium 12:00–18:00，17:30 截止入場。排隊太長可留廣場影九球倒影。想入室內就行約 150 米去設計館（13:00–19:00），原子球塔票已包。')
  el('div',plan,'午餐可睇 Bruparck 有咩開門。攰就直接返去，仲有精神先行魚市場睇燈、搵嘢食。')
  outside(plan,'原子球塔時間','https://atomium.be/atomium-opening_hours')
  outside(plan,'套票','https://atomium.be/atomium-price')
  outside(plan,'設計館','https://designmuseum.brussels/en/visit-prices/')
  outside(plan,'市集','https://www.plaisirsdhiver.be/en/practical-info/')
 }
 const lines=guide.lines.filter(l=>l.days.includes(city))
 if(!lines.length)return
 el('h3',box,'交通主線 · 揀方向睇站序')
 if(trip.start!=='2026-12-22')el('b',box,'日期已改，以下只適用原定 2026 年 12 月 22–26 日。')
 el('small',box,'當地計劃時間，非即時到站。突發改線及停駛未確認，請對照現場電子牌。站表載入後可離線睇，地圖導航需連線。')
 for(const l of lines){
  const card=el('details',box)
  el('summary',card,l.name)
  el('div',card,l.note)
  el('p',card,'車票 · '+l.fare)
  for(const [direction,description,stations] of l.dirs){
   const sub=el('details',card)
   el('summary',sub,direction)
   el('p',sub,description)
   el('div',sub,stations.map(([s])=>s).join(' → ')).className='sequence'
   if(stations.length>2){
    const diagram=el('div',sub)
    diagram.style.cssText='display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin:8px 0'
    el('small',diagram,'站點示意 · 按營運商 GTFS 繪製，非官方地圖')
    const canvas=el('canvas',diagram)
    canvas.width=540;canvas.height=300
    canvas.style.cssText='width:100%;max-width:390px;background:#fffaf2;border-radius:12px'
    const ctx=canvas.getContext('2d'),xs=stations.map(s=>s[2]*.63),ys=stations.map(s=>s[1])
    const left=Math.min(...xs),top=Math.max(...ys)
    const scale=Math.min(450/(Math.max(...xs)-left),226/(top-Math.min(...ys)))
    const pts=xs.map((x,i)=>[45+(x-left)*scale,37+(top-ys[i])*scale])
    ctx.strokeStyle='#28594e';ctx.lineWidth=5;ctx.beginPath()
    for(const pt of pts)ctx.lineTo(...pt)
    ctx.stroke()
    ctx.font='bold 18px sans-serif';ctx.textAlign='center'
    pts.forEach(([x,y],i)=>{
     ctx.beginPath();ctx.arc(x,y,7,0,2*Math.PI);ctx.fillStyle=i===0||i===pts.length-1?'#ab461e':'#28594e';ctx.fill()
     if(!i||i===pts.length-1)ctx.fillText(i?'終點':'起點',x,y>150?y+24:y-13)
    })
   }
   stationPicker(sub,stations)
  }
  const urls={3675:'https://www.stib-mivb.be/',3689:'https://assets.ctfassets.net/',3677:'https://www.belgiantrain.be/',0:'https://www.b-europe.com/'}
  if(urls[l.source]&&l.url.startsWith(urls[l.source]))outside(card,[3675,0].includes(l.source)?'官方交通資訊 · 路線圖未確認':'官方路線圖',l.url)
  if(l.source===3675)outside(card,'Atomium 官方交通指引','https://atomium.be/atomium-access')
  if([3675,3689,3677].includes(l.source))outside(card,'班表來源 · GTFS','https://mobilitydatabase.org/feeds/mdb-'+l.source)
 }
}
