// One encrypted notebook per browser. No network calls or plaintext persistence.
;(()=>{
 const storage='travel-private-v1',modal=$('vault'),pass=$('secret'),note=$('memo')
 const enc=new TextEncoder(),aad=enc.encode(storage)
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
 const base=b=>btoa(String.fromCharCode(...new Uint8Array(b)))
 let record,session=0,timer,busy=false
 const message=s=>$('vaultStatus').textContent=s
 function clear(){
  password=""
  session++
  clearTimeout(timer)
  pass.value=note.value=$('repeat').value=''
  record=null
  $('memoArea').hidden=true
  $('unlockArea').hidden=false
  message('')
  busy=false
 }
 function lock(){modal.close();clear()}
 function timeout(){clearTimeout(timer);timer=setTimeout(lock,120000)}
 modal.oncancel=lock
 $('lock').onclick=lock
 modal.oninput=timeout
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&modal.open)lock()})
 window.addEventListener('pagehide',lock)
 window.openSharedNote=data=>{
  try{
   if(data.v!==1||bytes(data.salt).length!==16||bytes(data.iv).length!==12||typeof data.ct!=='string'||data.ct.length>54000||bytes(data.ct).length<16)throw Error()
   open({v:1,salt:data.salt,iv:data.iv,ct:data.ct},true)
   note.readOnly=true
   $('saveVault').hidden=true
  }catch{alert('行程密文格式錯誤')}
 }
 function open(data,importing=false){
  note.readOnly=false
  $("saveVault").hidden=false
  clear()
  record=data
  $('repeatArea').hidden=!!data
  $('unlock').textContent=data?'解鎖':'建立私人備註'
  $('exportVault').hidden=!data
  $('saveVault').textContent=importing?'儲存並取代本機備註':'加密儲存'
  modal.showModal()
  timeout()
 }
 $('private').onclick=()=>open(JSON.parse(localStorage.getItem(storage)))
 $('loadVault').onchange=async e=>{
  const f=e.target.files[0]
  e.target.value=''
  if(!f)return
  try{
   if(f.size>100000)throw Error()
   const data=JSON.parse(await f.text())
   if(data.v!==1||bytes(data.salt).length!==16||bytes(data.iv).length!==12||typeof data.ct!=='string'||bytes(data.ct).length<16||bytes(data.ct).length>40016)throw Error()
   lock()
   open({v:1,salt:data.salt,iv:data.iv,ct:data.ct},true)
  }catch{alert('無法讀取加密備註檔')}
 }
 $('exportVault').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(record)],{type:'application/json'}))
  a.download='travel-private.locked.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 // Password stays only in this dialog's memory until save or lock.
 let password=''
 modal.addEventListener('close',()=>{if(!modal.open)password=''})
 async function key(salt,usage){
  const material=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey'])
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},material,{name:'AES-GCM',length:256},false,[usage])
 }
 $('unlock').onclick=async()=>{
  if(busy)return
  if(!pass.value || (!record&&(pass.value.length<14||pass.value!==$('repeat').value)))return message('請輸入密碼。新密碼最少 14 個字元，兩次要相同。')
  const id=session
  busy=true
  password=pass.value
  pass.value=$('repeat').value=''
  try{
   let value=''
   if(record){
    const k=await key(bytes(record.salt),'decrypt')
    value=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(record.iv),additionalData:aad},k,bytes(record.ct)))
   }
   if(id!==session)return
   note.value=value
   $('unlockArea').hidden=true
   $('memoArea').hidden=false
   message('切換分頁或閒置兩分鐘會鎖定，未儲存嘅修改會清除。')
   note.focus()
   timeout()
  }catch{if(id===session){password='';message('密碼錯誤或檔案損壞。')}}
  finally{if(id===session)busy=false}
 }
 $('saveVault').onclick=async()=>{
  if(busy||!password)return
  const id=session
  busy=true
  try{
   const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
   const content=enc.encode(note.value)
   const k=await key(salt,'encrypt')
   const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},k,content)
   if(id!==session)return
   localStorage.setItem(storage,JSON.stringify({v:1,salt:base(salt),iv:base(iv),ct:base(ct)}))
   lock()
   $('private').textContent='🔒 私人備註 · 已鎖定'
  }catch{if(id===session)message('未能儲存，請檢查瀏覽器儲存空間。')}
  finally{if(id===session)busy=false}
 }
})()
