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
 const base=stops.get(place)||{}
 return {...base,zh:base.zh||name,en:english||base.en||place,station:local||base.station,description:summary||base.description||'自訂行程，未填簡介。可喺編輯行程補充景點特色同活動。'}
}
function titles(node,item){
 const data=infoFor(item)
 el('small',node,data.en).className='english'
 if(data.station)el('strong',node,data.station).className='station'
}
function legFor(items,i){
 const item=items[i],previous=items[i-1],data=infoFor(item)
 const [, ,place,,,,,origin,walkIn,board,line,direction,exit,transfer,walkOut,anchor]=item
 const from=previous?.[2]||origin
 const custom=anchor===from && [walkIn,board,line,direction,exit,transfer,walkOut].some(Boolean)
 const transit=custom && [board,line,direction,exit,transfer,walkOut].some(Boolean)
 const walk=!custom && from && from===data.from
 const box=$('leg')
 box.replaceChildren()
 el('h3',box,'由上一站點去')
 if(!from){
  el('div',box,'今日第一站 · 未提供起點，暫未有路線。')
  return
 }
 el('b',box,(previous?infoFor(previous).zh:from)+' → '+data.zh)
 if(transit){
  const dl=el('dl',box)
  for(const [key,value] of [['步行去站',walkIn],['上車站',board],['路線',line],['方向／終點',direction],['落車站',exit],['轉車',transfer],['落車後',walkOut]]){
   el('dt',dl,key)
   el('dd',dl,value||'待核實')
  }
 }else if(custom) el('div',box,walkIn)
 else if(walk) el('div',box,'步行約 '+data.duration+' 分鐘 · '+data.walk)
 else el('div',box,'未有呢段路線資料。可喺編輯行程補充。')
 el('small',box,transit?'未核實出行日路線、假期班次及月台，請以營運商公布為準。':'建議路線未按出行日核實，步行時間只供參考。')
 const url=new URL($('directions').href)
 url.searchParams.set('origin',from+', Belgium')
 if(walk)url.searchParams.set('travelmode','walking')
 if(transit)url.searchParams.set('travelmode','transit')
 $('directions').href=url.href
}
