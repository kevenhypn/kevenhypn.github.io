const stops=[
['9:00 AM','Starbucks Reserve','646 N Michigan Ave','Start a short walk from the garage. Ride the curved escalator, watch the beans travel through the copper tubes and split a pastry. Save room for a second coffee.','https://www.starbucksreserve.com/locations/chicago-roastery'],
['10:00 AM','POP MART & souvenirs','540 N Michigan Ave, Suite 210','Browse the blind boxes at The Shops at North Bridge. For a Chicago sweatshirt or magnet, try Chicago Souvenir Company at 600 N Michigan on the way down.','https://www.theshopsatnorthbridge.com/directory'],
['10:45 AM','Venteux Café','224 N Michigan Ave','Cross the river and ask for the rotating Chicago skyline cup before ordering. This looks like the café we meant. Stock can vary, and the café closes at 3:30.','https://www.venteuxchicago.com/cafe/'],
['11:20 AM','The Chicago Theatre','175 N State St','Just the marquee! Stand across State Street for the full vertical sign, then take one close up under the lights.','https://www.msg.com/directions/'],
['11:45 AM','Christkindlmarket','50 W Washington St','Lunch at Daley Plaza. Do a lap for ornaments, then warm up with a bratwurst and hot chocolate. Open 11 AM to 8 PM this Monday. Allow extra time for lines.','https://www.christkindlmarket.com/daleyplaza/'],
['1:45 PM','Photo strips at KPOP NARA','545 S State St','The Strip Club Photobooth Studio closes Mondays. Try the Life4Cuts booth here instead. The shop is open 10 AM to 7 PM. Check the booth before shopping for merch.','https://kpopnara.com/locations/chicago'],
['3:00 PM','The Bean','Cloud Gate, Millennium Park','Head north through the park. Get the skyline in the reflection, then walk underneath for a second shot. ','https://chicago.gov/city/en/depts/dca/supp_info/chicago_s_publicartcloudgateinmillenniumpark.html'],
['4:00 PM','Millennium Park tree','Michigan Ave & Washington St','Catch the city Christmas tree as the sky gets dark. The tree is confirmed through January 10. We couldn’t pin down the exact red-bow tree.','https://chicago.gov/Holiday'],
['4:45 PM','LondonHouse & river lights','85 E Wacker Dr','Ask the host about rooftop access and any minimum spend. The winter igloos require separate arrangements. For a free view, walk onto DuSable Bridge and frame the Wrigley Building clock above the river.','https://londonhousechicago.com/press-releases/2026/11/19/rudolphs-rooftop-winter-igloos/'],
['6:00 PM','The Cookie Bar','161 E Huron St','Pick two Summer House cookies to split after dinner. Open until 8 PM Monday. ','https://www.lettuce.com/restaurants/the-cookie-bar-by-summer-house/'],
['','Garrett Popcorn','625 N Michigan Ave','Take a bag of Garrett Mix back to the car. The caramel and cheese popcorn are meant to be eaten together.','https://www.garrettpopcorn.com/'],
['','Macy’s holiday windows','111 N State St','Walk along the State Street windows under the big clock. If there’s time, ask about viewing the Great Tree on the seventh floor. Access to the Walnut Room can be limited.','https://www.macys.com/stores/il/chicago/state-street_215.html'],
['','Chicago Cultural Center','78 E Washington St','Warm up inside this former library across from Millennium Park. Look for Preston Bradley Hall’s Tiffany glass dome on the third floor. Free entry, building open 10 AM to 5 PM. Rooms can close for events.','https://chicago.gov/city/en/depts/dca/supp_info/ccc.html'],
['','Apple Michigan Avenue','401 N Michigan Ave','Follow the steps along the glass store from Pioneer Court toward the water. Stay up on the plaza if the stairs are icy. Look across the river for LondonHouse.','https://www.apple.com/retail/michiganavenue/'],
['','Wrigley Building','400 N Michigan Ave','Look up at the white clock tower from the opposite sidewalk. Cross at the lights and look through the arch for a second frame.','https://www.architecture.org/online-resources/buildings-of-chicago/wrigley-building'],
['','Quartino','626 N State St','Finish with Italian small plates in River North. Split a pasta, pick a pizza and check for a table before walking over.','https://quartinoristorante.com/chicago/'],
['','Giordano’s','740 N Rush St','Split a stuffed deep dish near the garage. Ask about the bake time before sitting down and leave room for a walk back.','https://giordanos.com/locations/gold-coast-magnificent-mile/'],
['','Navy Pier','600 E Grand Ave','Explore the pier for free or head to Festival Hall for indoor Winter WonderFest. Same-day tickets are $32 each, subject to availability. Head outside around 4:10 PM for skyline photos before sunset. Mark done when you leave the pier.','https://navypier.org/pier-events/wintrust-winter-wonderfest/'],
['','RAMEN-SAN Deluxe','165 E Huron St','Dinner in Streeterville, right beside The Cookie Bar. The dinner allowance is an estimate, not the actual bill.','https://www.ramensan.com/']
]
gallery[18]=[['https://storage.googleapis.com/ramensan_bucket/wp-content/uploads/e29c5e9d-ramen-san_tonkotsu-ramen-bowl-with-traditional-broth-chashu-molten-egg-1003.jpg','https://www.ramensan.com/']]
gallery[17]=[
 ['https://navypier.org/wp-content/uploads/2025/08/navy-pier-crowd-chicago-skyline-scaled.jpg','https://navypier.org/'],
 ['https://navypier.org/wp-content/uploads/2026/12/Navy-Pier-Winter-WonderFest-2026_01.jpg',stops[17][4]]
]
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={camera:'M2 6H7L9 3H15L17 6H22V20H2ZM17 13a5 5 0 11-10 0 5 5 0 1110 0',heart:'M12 21 3 12C-3 5 6-1 12 6 18-1 27 5 21 12Z',walk:'M3 7V4l6-2 6 3 6-2v16l-6 2-6-3-6 2V7M9 2v16M15 5v16',park:'M9 18V6h4a4 4 0 010 8H9M5 2h14q3 0 3 3v14q0 3-3 3H5q-3 0-3-3V5q0-3 3-3',list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',pin:'M12 22S4 14 4 10a8 8 0 0116 0c0 4-8 12-8 12M15 10a3 3 0 11-6 0 3 3 0 116 0',share:'M12 15V2M7 7l5-5 5 5M5 10H3v11h18V10h-2'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const tabs=all('nav button')
tabs.forEach((t,i)=>{
 t.innerHTML=icon(['list','walk','park','camera'][i])+t.innerHTML
 t.onclick=()=>{tabs.forEach((b,j)=>b.setAttribute('aria-selected',j===i));all('section').forEach((s,j)=>s.hidden=i!==j);if($('nav').getBoundingClientRect().top<=1)scrollTo(0,$('.hero').getBoundingClientRect().bottom+scrollY+parseFloat(getComputedStyle($('.hero')).marginBottom))}
})
const garage='630 N Rush St', dest=a=>encodeURIComponent(a+', Chicago, IL')
const maps=a=>'https://maps.apple.com/directions?mode=walking&destination='+dest(a)
// IDs 0–9 keep progress from the original itinerary and shared links.
// Latitude, longitude, minutes on site, allowance for two, earliest visit, photo prompt.
const notes=[
[41.89453,-87.62462,48,24,0,'Two cups under the copper tubes'],
[41.89211,-87.62508,30,0,600,'A blind box reveal at North Bridge'],
[41.88636,-87.62460,23,16,0,'Line up the skyline cup with the real skyline'],
[41.88539,-87.62798,10,0,0,'A full-length portrait under the red marquee'],
[41.88395,-87.63014,75,45,660,'Two mugs in front of the market stalls'],
[41.87505,-87.62766,28,15,600,'A four-frame strip with a different pose in each'],
[41.88266,-87.62330,24,0,0,'Find both of you in the Bean’s reflection'],
[41.88323,-87.62427,20,0,960,'A portrait under the city tree at dusk'],
[41.88780,-87.62569,30,0,0,'River lights from the roof or the bridge'],
[41.89484,-87.62316,15,14,660,'A cookie toast under the lights'],
[41.89347,-87.62413,12,15,660,'The blue bag against the Mag Mile lights'],
[41.88397,-87.62758,16,0,0,'Pose under the great clock'],
[41.88378,-87.62499,20,0,600,'A wide-angle shot looking up at the glass dome'],
[41.88940,-87.62372,10,0,0,'Frame the river with the glass walls'],
[41.88955,-87.62493,10,0,0,'The clock tower over your shoulders'],
[41.89331,-87.62811,75,90,1050,'A dinner photo before the first bite'],
[41.89602,-87.62563,85,65,1050,'The first cheese pull'],
[41.8917,-87.6092,135,0,855,'Look west from the south promenade for a skyline selfie at sunset'],
[41.89484,-87.62298,36,50,0,'A close-up of the ramen bowls']
]
const optional=[6,8,10,11,12,13,14]
const base=[41.893656,-87.62548], garageStop={name:'630 N Rush Garage',address:garage,xy:base}
const snapshot=/^#day-([0-5]{10})$/.exec(location.hash)?.[1]
const shared=/^#trip-([0-9a-v]{17,19})([01])((?:-[0-9a-i][0-9a-z]{3}){0,19})(?:~([01])([01]))?(!)?$/.exec(location.hash)
const key='chicago-dec21:'+(snapshot||shared?.[0]||'main')
let local=true,data=null
try{data=JSON.parse(localStorage.getItem(key))}catch{local=false}
if(!data){
 data={}
 if(snapshot)Array.from(snapshot,(v,i)=>{data['s'+i]=v%3;data['h'+i]=Math.floor(v/3)})
 if(shared){
  data.d=Number(shared[2])
  data.pier=Number(shared[1].length>=18)
  data.evening=Number(shared[1].length===19)
  data.walkBack=Number(shared[4]||0)
  data.tickets=Number(shared[5]||0)
  if(shared[6])data.carTime=17*60+52
  for(const entry of shared[3].split('-').slice(1)){
   const id=parseInt(entry[0],36),minute=parseInt(entry.slice(1),36)
   if(minute<2880)data['finish'+id]=minute
  }
  Array.from(shared[1],(v,i)=>{
   const n=parseInt(v,32)
   if((n&3)<3)data['s'+i]=n&3
   data['h'+i]=(n>>2)&1;data['p'+i]=(n>>3)&1;data['c'+i]=(n>>4)&1
  })
 }
}
const value=k=>data[k]||0
// Merge only fields edited in this tab, so older open copies cannot undo other stops.
let baseline={...data}
function save(){
 try{
  const stored=JSON.parse(localStorage.getItem(key))||{...data}
  for(const k of new Set([...Object.keys(data),...Object.keys(baseline)])){
   if(data[k]===baseline[k])continue
   if(k in data)stored[k]=data[k]
   else delete stored[k]
  }
  const serialized=JSON.stringify(stored)
  localStorage.setItem(key,serialized)
  local=localStorage.getItem(key)===serialized
  if(local){data=stored;baseline={...data}}
 }catch{local=false}
}
function refreshPlan(){
 if(!local)return
 try{
  const latest=JSON.parse(localStorage.getItem(key))
  if(latest && JSON.stringify(latest)!==JSON.stringify(baseline)){
   data=latest;baseline={...latest};render()
  }
 }catch{local=false}
}
window.addEventListener('storage',e=>{if(e.key===key)refreshPlan()})
window.addEventListener('pageshow',refreshPlan)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshPlan()})

// A recovery link fills gaps in the current plan, including on a new phone.
const pageUrl=new URL(location.href)
const resume=pageUrl.searchParams.get('resume')
let restoredId
if(resume && !snapshot && !shared && /^(?:1[0-8]|[0-9])[.](?:x|[0-9]{1,4})(?:-(?:1[0-8]|[0-9])[.](?:x|[0-9]{1,4})){0,16}$/.test(resume)){
 for(const pair of resume.split('-')){
  const [id,minute]=pair.split('.')
  if(minute==='x'){
   if(!('s'+id in data))data['s'+id]=2
  }else if(+minute<2880){
   restoredId=id
   if(data['s'+id]===1 && Number.isInteger(data['finish'+id]))continue
   data['s'+id]=1
   data['finish'+id]=Number(minute)
  }
 }
 save()
 pageUrl.searchParams.delete('resume')
 if(local)history.replaceState(null,'',pageUrl)
}
// Apply a single correction to this browser's plan without replacing the other stops.
const correction=/^#finish-(1[0-8]|[0-9])-([01]\d|2[0-3])([0-5]\d)$/.exec(location.hash)
function recordFinish(i,minute){
 data['s'+i]=1
 data['finish'+i]=minute
 save()
}
if(correction){
 recordFinish(+correction[1],Number(correction[2])*60+Number(correction[3]))
 if(local)history.replaceState(null,'',location.pathname+location.search)
}
// Resume the afternoon once. Keep subsequent manual edits, including undo.
const eveningPage=/\/(evening|finished|recap)\.html$/.test(location.pathname)
const pierPage=eveningPage || location.pathname.endsWith('/pier.html')
const afternoon=pierPage || location.pathname.endsWith('/afternoon.html')
const morning=[0,1,2,3,11]
const matchingMorning=morning.every(i=>data['s'+i]===1) && data.s4===2 && data.s5===2
if(!shared && !snapshot && !correction && !resume && !data.afternoonApplied &&
   (afternoon || (matchingMorning && !data.s12 && !data.s6))){
 if(afternoon){
  for(const i of morning)if(!data['s'+i])data['s'+i]=1
  for(const i of [4,5])if(!data['s'+i])data['s'+i]=2
 }
 if(data.s12!==1 || !Number.isInteger(data.finish12)){
  data.s12=1
  data.finish12=13*60+7
 }
 data.afternoonApplied=true
 save()
 restoredId='12'
}
// Only seed the new route once. Keep all actual finish times and later edits.
if(!shared && !snapshot && !data.pier && (pierPage || (matchingMorning && data.s12===1 && data.s6===1))){
 data.pier=1
 data.s6=1
 for(const i of [7,14,10])if(!data['s'+i])data['s'+i]=2
 save()
}
if(eveningPage && !shared && !snapshot && !data.evening){
 data.evening=1
 data.s17=1
 data.walkBack=0
 data.s18=1
 data.finish18=17*60+2
 save()
}
if(data.evening && !shared && !snapshot && !data.carTime){
 data.s9=1
 data.finish9=17*60+36
 data.carTime=17*60+52
 save()
}
// Reconcile the completed trip once per device. Later edits take precedence.
const recordedEnds={0:622,1:632,2:697,3:708,11:743,12:787,6:828,17:926,8:954,18:1022,9:1056}

if(data.carTime && !data.timelineRestored && !shared && !snapshot){
 for(const [id,end] of Object.entries(recordedEnds)){
  data['s'+id]=1
  data['finish'+id]=end
 }
 for(const id of [4,5,7,10,13,14])if(data['s'+id]!==1)data['s'+id]=2
 data.walkBack=0
 data.timelineRestored=true
 save()
}
const clock=m=>(Math.floor(m/60)%12||12)+':'+String(m%60).padStart(2,'0')+(m%1440<720?' AM':' PM')+(m>=1440?' +1 day':'')
const chicagoClock=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Chicago',hourCycle:'h23',hour:'2-digit',minute:'2-digit'})
function finishNow(i){
 const [hours,minutes]=chicagoClock.format(new Date()).split(':').map(Number)
 const now=hours*60+minutes
 // Carry a late-night walk across midnight without shifting early morning test taps.
 const prior=day.plan.slice(0,day.plan.findIndex(x=>x.i===i)).filter(x=>x.timed).at(-1)
 return prior && data['finish'+prior.i]>=1200 && now<360 ? now+1440 : now
}
function walk(a,b){
 const miles=69*Math.abs(a[0]-b[0])+51.4*Math.abs(a[1]-b[1])
 const min=Math.ceil(miles*24)+1
 return {miles,min,label:miles.toFixed(2)+' mi · '+min+' min'}
}
function buildPlan(){
 let prev=base,t=536,miles=0,budget=0,minutes=0
 const plan=[],removed=[]
 for(const i of [0,1,2,3,11,4,5,12,6,7,...(data.pier?[17]:[]),8,13,14,10,...(data.evening?[18,9]:[9,15+value('d')])]){
  const [,name,address,desc,url]=stops[i]
  const [lat,lon,duration,cost,earliest,shot]=notes[i]
  const item={i,name,address,desc,url,duration,cost,shot,xy:[lat,lon],must:optional.includes(i)===!!value('p'+i),done:value('s'+i)===1}
  if(value('s'+i)===2){removed.push(item);continue}
  const leavingPier=plan.at(-1)?.i===17
  const leg=data.carTime && i===17?{ride:true,min:7,miles:0,label:'Lyft · 2:07 PM · 1.3 mi'}:
   data.carTime && i===8?{ride:true,min:6,miles:0,label:'Lyft · 3:32 PM · 1.4 mi'}:
   i===9 && plan.at(-1)?.i===18?{min:1,miles:0.01,label:'Next door · 1 min'}:i===17?{ride:true,min:20,miles:0,label:'Uber to Navy Pier'}:
   leavingPier && !data.walkBack?{ride:true,min:20,miles:0,label:data.evening?'Lyft · ~20 min':'Suggested ride · ~20 min'}:walk(prev,item.xy)
  if(data.pier && value('s17')!==2){
   if(i===17)item.cost=data.tickets?64:0
   if(i===8)item.duration=15
   if(i===9)item.duration=10
   if(i===13)item.duration=8
   if(i===15)item.duration=60
  }
  const finish=data['finish'+i]
  const timed=item.done && Number.isInteger(finish)
  const arrival=Math.max(earliest,t+leg.min)
  item.wait=item.done||i===17?0:arrival-t-leg.min
  if(i===17 && !data.evening)item.duration=Math.max(0,985-arrival)
  const time=timed?'Done '+clock(finish):item.done?'Done':data.carTime?'Unconfirmed':clock(arrival)
  plan.push({...item,leg,timed,time,num:plan.length+1})
  t=timed?finish:arrival+item.duration
  prev=item.xy;budget+=item.cost;miles+=leg.miles;if(!leg.ride)minutes+=leg.min
 }
 const back=plan.length?walk(prev,base):{miles:0,min:0}
 return {plan,removed,budget,miles:miles+back.miles,minutes:minutes+back.min,back,late:!data.carTime && t+back.min>1140,end:clock(data.carTime || t+back.min)}
}
let day
const direction=x=>x.leg.ride?maps(x.address).replace('mode=walking','mode=driving'):maps(x.address)
// The optional spending import lives in the URL fragment, never in a server request.
const spendKey='chi-dec21-spending'
const amountOK=n=>Number.isInteger(n)&&n>=0&&n<=99999999
function validBook(book){
 if(!Array.isArray(book)||book.length!==2)return false
 const [items,extra]=book
 return items && typeof items==='object' && !Array.isArray(items) &&
  Object.entries(items).every(([k,v])=>/^(?:[0-9]|1[0-8]|L[12])$/.test(k)&&amountOK(v)) &&
  Array.isArray(extra)&&extra.length<=30&&extra.every(line=>Array.isArray(line)&&line.length===2&&
   typeof line[0]==='string'&&/^[a-zA-Z0-9 .'-]{1,40}$/.test(line[0])&&amountOK(line[1]))
}
let book=[{},[]],spendNotice=''
const persistBook=()=>{
 try{localStorage.setItem(spendKey,JSON.stringify(book));return true}
 catch{return false}
}
if(!shared && !snapshot){
 try{
  const prior=JSON.parse(localStorage.getItem(spendKey))
  if(validBook(prior))book=prior
 }catch{}
 const token=/^#costs-([a-zA-Z0-9_-]{1,5000})$/.exec(location.hash)
 if(token){
  try{
   const imported=JSON.parse(atob(token[1].replaceAll('-','+').replaceAll('_','/')))
   if(!validBook(imported))throw Error()
   // Reopening a link must not reset later corrections.
   if(!Object.keys(book[0]).length && !book[1].length)book=imported
   if(persistBook())history.replaceState(null,'',location.pathname+location.search)
   else spendNotice='Storage unavailable. Keep your original link.'
  }catch{spendNotice='Unable to read amounts. Open the complete spending link.'}
 }
}
const money=n=>amountOK(n)?'$'+(n/100).toFixed(2):'—'
const sum=values=>values.reduce((total,v)=>total+v,0)
function ledger(plan){
 const [items,other]=book
 const done=plan.filter(x=>x.done)
 const rows=[]
 for(const x of done){
  if(x.i===17)rows.push(['L1','Lyft to Navy Pier','2:07 PM'])
  if(x.i===8)rows.push(['L2','Lyft to LondonHouse','3:32 PM'])
  const label=({1:'POP MART',3:'Chicago Theatre',8:'LondonHouse',11:'Macy’s',12:'Cultural Center'})[x.i]||x.name
  rows.push([String(x.i),label,x.timed?clock(data['finish'+x.i]):'—'])
 }
 const recorded=rows.map(([id])=>items[id]).filter(amountOK)
 const subtotal=sum(recorded),extras=sum(other.map(x=>x[1]))
 const total=recorded.length||other.length?money(subtotal+extras):'—'
 const line=(name,time,cents,id,style='')=>`<div class="stamp ${style}"><span>${name}</span><b>${time}</b><button type=button data-cost="${id}" aria-label="Edit ${name} amount">${money(cents)}</button></div>`
 const recap=$('#recap')
 recap.innerHTML='<small>December 21 · Chicago time</small><h3>Our day in Chicago</h3>'+
  '<div class="stamp headings"><span>Stop</span><b>Done</b><b>Spent</b></div>'+
  rows.map(([id,name,time])=>line(name,time,items[id],id,id.startsWith('L')?'taxi':'')).join('')+
  '<div class=stamp><span>Back in the car</span><b>'+day.end+'</b><b>—</b></div>'+
  '<div class=balance>Stops &amp; rides <b>'+(recorded.length?money(subtotal):'—')+'</b></div>'+
  (other.length?'<h4>Other charges today</h4>'+other.map(([name,cents],i)=>line(name,'',cents,'other'+i)).join(''):'')+
  '<div class="balance grand">Recorded total <b>'+total+'</b></div>'+
  '<p>Tap an amount to edit. A dash means no amount recorded. Pending charges may change.</p>'+
  '<div class=addr role=status>'+spendNotice+'</div>'
 recap.onclick=e=>{
  const button=e.target.closest('[data-cost]')
  if(!button)return
  const id=button.dataset.cost
  const entry=id.startsWith('other')?other[Number(id.slice(5))]:null
  const input=$('#amount')
  $('#expenseName').textContent=button.closest('.stamp').firstChild.textContent
  input.value=button.textContent==='—'?'':button.textContent.slice(1)
  $('#expenseForm').onsubmit=event=>{
   event.preventDefault()
   const str=input.value.trim().replace(',','.')
   const cents=Math.round(Number(str)*100)
   if(str && (!/^\d+(?:[.]\d{1,2})?$/.test(str)||!amountOK(cents))){
    input.setCustomValidity('Enter a dollar amount with up to two decimals.');input.reportValidity();return
   }
   if(entry){if(str)entry[1]=cents;else other.splice(other.indexOf(entry),1)}
   else if(str)items[id]=cents
   else delete items[id]
   spendNotice=shared||snapshot?'Amounts are temporary in a shared snapshot.':persistBook()?'Saved on this device.':'Storage unavailable. Changes are temporary.'
   $('#expense').close()
   render()
  }
  input.setCustomValidity('')
  input.oninput=()=>input.setCustomValidity('')
  $('#expense').showModal()
  input.select()
 }
 $('#summary span:last-child').innerHTML='<b>'+total+'</b>Recorded'
}
const price=x=>data.carTime?(amountOK(book[0][x.i])?money(book[0][x.i])+' spent':'Amount unrecorded'):x.i===17?(x.cost?'$64 for two':'Free pier access'):x.cost?'$'+x.cost+' for two':x.i===8?'Free bridge option':x.i===1?'Shopping extra':'Free'
function render(){
 day=buildPlan()
 const {plan,removed,miles,budget,minutes}=day
 const count=plan.filter(x=>x.done).length+' of '+plan.length+' done'
 $('#count').textContent=count
 $('#status').textContent=count+' · '+(local?'Saved on this device':'Device storage unavailable')+(removed.length?' · '+removed.length+' removed':'')
 $('#summary').innerHTML='<span><b>'+miles.toFixed(1)+' mi</b>On foot</span><span><b>'+minutes+' min</b>Walking</span><span><b>~$'+budget+'</b>For two</span>'
 const pier=plan.find(x=>x.i===17)
 tabs[1].lastChild.textContent=pier?'Route':'Walk'
 $('#pierPanel').hidden=!pier || !!data.evening
 $('#dinner').closest('label').hidden=!!data.evening
 const recap=$('#recap')
 recap.hidden=!data.carTime
 $('#meal').closest('details').hidden=!!data.carTime
 $('#weather').hidden=!!data.carTime
 if(data.carTime)ledger(plan)
 if(pier && !data.carTime){
  $('#backMode').selectedIndex=value('walkBack')
  $('#tickets').checked=!!data.tickets
  $('#eta').textContent='Garage estimate · '+day.end+(day.late?' · Past 7 PM. Skip a stop or shorten dinner.':'')
  $('#pierTip').textContent=pier.done?'Pier visit complete. Times below follow your actual finish.':'Sunset around 4:22 PM. Aim to leave at 4:25 PM. Tap Mark done as you leave to adjust the rest of the day.'
 }
 $('#dinner').selectedIndex=value('d')
 const dinner=data.evening?18:15+value('d')
 $('#meal').textContent=stops[dinner][3]+' Allow $'+notes[dinner][3]+' for two.'+(value('s'+dinner)===2?' Removed from the plan.':'')
 const indoor=plan.filter(x=>![3,4,6,7,8,13,14].includes(x.i))
 $('#indoor').innerHTML='<b>Warm-up stops</b><p>'+ (indoor.map(x=>'<a href="'+maps(x.address)+'">'+x.name+'</a>').join(' · ')||'Add an indoor stop for a break.')+'</p>'
 const filter=$('#filter').selectedIndex
 const visible=filter===4?removed:plan.filter(x=>[true,!x.done && (!data.evening || [9,18].includes(x.i)),value('h'+x.i),x.done,false,x.must,!x.must][filter])
 $('#list').innerHTML=visible.map(x=>{
  const {i,name,address,time,desc,done,must,leg}=x
  const h=!!value('h'+i)
  if(filter===4)return '<article data-i="'+i+'"><h3>'+name+'</h3><button class=pill data-do="2">Restore stop</button></article>'
  return `<article class="${done?'done':''}" data-i="${i}"><span class=num>${done?'✓':String(x.num).padStart(2,'0')}</span>
  <button class=heart aria-label="Favorite ${name}" aria-pressed="${h}" data-do="0">${icon('heart')}</button>
  <time>${time}</time><button class=priority aria-label="Toggle priority for ${name}" aria-pressed="${must}" data-do="p">${must?'Must-do':'Optional'}</button>
  <h3><button class=stop data-do="guide"><img loading=lazy alt="" src="${gallery[i][0][0]}"><span>${name}<span class=hint>Photos &amp; details ›</span></span></button></h3>
  <div class=addr>${address}</div>
  ${i===17 && !done?'<p>Free pier stroll or <a href="'+x.url+'">Winter WonderFest</a> ($32 each). Skyline photos at 4:10 PM · Leave around 4:25 PM.</p>':''}
  <div class=meta>${leg.ride?'':'Walk '}${leg.label} · ${price(x)}${x.wait>=15?'<br>'+x.wait+' min of free time before this stop':''}</div>
  <div class=actions><a href="${direction(x)}">${icon('pin')}Apple Maps</a><button data-do="1" aria-pressed="${done}">${done?'✓ Done':'Mark done'}</button><button data-do="2">Remove</button></div></article>`
 }).join('')||(data.evening && filter===1?'<p>All set. Select All stops to review your day.</p>':'<p>No stops here. '+(plan.length?'Try another filter.':'Choose Removed to restore stops.')+'</p>')
 route()
 shots()
}
function route(){
 const {plan,back,end}=day
 let html='<h2>Our route</h2>'
 if(!plan.length){$('#route').innerHTML=html+'<p>Restore stops on the itinerary to build your walk.</p>';return}
 html+='<p>'+(plan.some(x=>x.timed)?'Updated from your checkmarks':'Leave the garage at 8:56 AM')+(data.carTime?' · Back in the car ':' · Estimated return ')+end+'. Tap any stop for directions from here. Each leg starts at the previous leg’s finish.</p>'
 if(plan.some(x=>x.i===5))html+='<aside>The photo booth is the farthest south. Consider a short ride there if it’s cold.</aside>'
 const places=[{...garageStop,time:'Start'},...plan,{...garageStop,time:data.carTime?end:'Return',leg:data.carTime?{...back,label:'Returned to car'}:back}]
 let start=0,number=1
 while(start<places.length-1){
  const ride=places[start+1].leg.ride
  let endIndex=start+1
  while(!ride && endIndex<places.length-1 && endIndex-start<4 && !places[endIndex+1].leg.ride)endIndex++
  const leg=places.slice(start,endIndex+1)
  const url=direction(leg.at(-1))+'&source='+dest(leg[0].address)+leg.slice(1,-1).map(x=>'&waypoint='+dest(x.address)).join('')
  html+='<h3>Leg '+number+++' · '+(ride?'Ride':'Walk')+'</h3>'+leg.map((x,n)=>'<div class=row><time>'+x.time+'</time><a href="'+(n?direction(x):maps(x.address))+'">'+x.name+' ›'+(n?'<br><span>'+x.leg.label+'</span>':'')+'</a></div>').join('')+'<p><a class="pill primary" href="'+url+'">'+(ride?'View drive':'Walk this leg')+' ›</a></p>'
  start=endIndex
 }
 $('#route').innerHTML=html
}
function creditLine(i,j,url){
 const attribution={'3-0':['Daniel Schwen','4.0'],'3-1':['Victorgrigas','3.0'],'12-0':['Grant Henninger','4.0'],'14-1':['daryl_mitchell','2.0']}[i+'-'+j]
 const domain=new URL(url).hostname.replace('www.','')
 if(!attribution)return '<a target=_blank href="'+url+'">'+domain+' ›</a>'
 return '<a target=_blank href="'+url+'">'+attribution[0]+'</a> · <a target=_blank href="https://creativecommons.org/licenses/by-sa/'+attribution[1]+'/">CC BY-SA '+attribution[1]+'</a>'
}
function guide(x){
 const pictures=gallery[x.i].map(([src,credit],j)=>`<div><a href="${src}" target=_blank><img src="${src}" alt="${x.name} · photo ${j+1}"></a>${creditLine(x.i,j,credit)}</div>`).join('')
 $('#info').innerHTML=`<h2>${x.name}</h2><div class=addr>${x.address} · ${data.carTime?x.time:x.duration+' min'} · ${price(x)}</div><div class=strip>${pictures}</div><p>${x.desc}</p><aside><b>Photo idea</b><br>${x.shot}</aside><div class=actions><a href="${direction(x)}">Apple Maps</a><a target=_blank href="${x.url}">Visit website</a><button id=addHere>Add photos</button></div>`
 const form=document.createElement('form')
 form.style.marginTop='18px'
 form.innerHTML='<label>Finish time (Chicago) <input type=time required></label><button class="pill primary">Save as done</button>'
 const field=form.querySelector('input')
 if(x.timed){
  const minutes=data['finish'+x.i]%1440
  field.value=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const [hour,minute]=field.value.split(':').map(Number)
  recordFinish(x.i,hour*60+minute)
  $('#details').close()
  render()
 }
 $('#info').append(form)
 $('#addHere').onclick=()=>{$('#details').close();tabs[3].click();$('#pick').value=x.i;$('#add').click()}
 $('#details').showModal();$('#details').scrollTop=0
}
document.addEventListener('error',e=>{if(e.target.matches?.('.strip img,.stop img'))e.target.src.endsWith('winter.svg')?e.target.hidden=true:e.target.src='winter.svg'},true)
let timer
function edit(k,v){data[k]=v;save();render()}
$('#list').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const i=+b.closest('article').dataset.i,a=b.dataset.do
 if(a==='guide')return guide(day.plan.find(x=>x.i===i))
 const k=({0:'h',1:'s',2:'s',p:'p'})[a]+i,old=value(k)
 const v=a==='2'?2:1
 if(a==='1'){
  if(old===1)delete data['finish'+i]
  else data['finish'+i]=finishNow(i)
 }
 $('#toast').hidden=true
 edit(k,old===v?0:v)
 if(a==='2'){
  const toast=$('#toast');clearTimeout(timer);toast.hidden=false
  toast.innerHTML=stops[i][1]+(old===2?' restored':' removed')+'<button>Undo</button>'
  toast.querySelector('button').onclick=()=>{edit(k,old);toast.hidden=true}
  timer=setTimeout(()=>toast.hidden=true,6500)
 }
}
$('#backMode').onchange=e=>edit('walkBack',e.target.selectedIndex)
$('#tickets').onchange=e=>edit('tickets',Number(e.target.checked))
$('#filter').onchange=render
$('#dinner').onchange=e=>edit('d',e.target.selectedIndex)
function settings(){
 const code=stops.slice(0,data.evening?19:data.pier?18:17).map((_,i)=>(value('s'+i)+4*value('h'+i)+8*value('p'+i)+16*value('c'+i)).toString(32)).join('')
 const times=stops.map((_,i)=>{
  const minute=data['finish'+i]
  return value('s'+i)===1 && Number.isInteger(minute)?'-'+i.toString(36)+minute.toString(36).padStart(3,'0'):''
 }).join('')
 $('#sharebox input').value=pageUrl.href.split('#')[0]+'#trip-'+code+value('d')+times+(data.pier?'~'+value('walkBack')+value('tickets'):'')+(data.carTime?'!':'')
 $('#msg').textContent=''
 $('#sharebox').showModal()
}
$('#share').innerHTML=icon('share')+'Share day'
$('#share').onclick=$('#sharing').onclick=settings
$('#close').onclick=()=>$('#sharebox').close()
$('#copy').onclick=async()=>{const input=$('#sharebox input');try{await navigator.clipboard.writeText(input.value);$('#msg').textContent='Copied. Send this link to your travel partner.'}catch{input.select();$('#msg').textContent='Copy the selected link.'}}
window.onhashchange=()=>location.reload()
function shots(){
 const current=$('#pick').value
 const {plan}=day
 $('#pick').innerHTML='<option value="">Whole day</option>'+plan.map(x=>'<option value="'+x.i+'">'+x.name+'</option>').join('')
 if(plan.some(x=>String(x.i)===current))$('#pick').value=current
 $('#shotcount').textContent='Photo checklist · '+plan.filter(x=>value('c'+x.i)).length+'/'+plan.length
 $('#shots').innerHTML=plan.map(x=>`<label><input type=checkbox data-i="${x.i}" ${value('c'+x.i)?'checked':''}><span><small>${x.name}</small>${x.shot}</span></label>`).join('')
}
$('#shots').onchange=e=>edit('c'+e.target.dataset.i,Number(e.target.checked))
const notice=$('#notice')
let dbPromise
function database(){
 if(!dbPromise)dbPromise=new Promise((ok,fail)=>{
  const req=indexedDB.open('chicago-originals-2026',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('album',{autoIncrement:true})
  req.onsuccess=()=>ok(req.result)
  req.onerror=()=>fail(req.error)
 })
 return dbPromise
}
async function albumOp(fn){
 const db=await database()
 return new Promise((ok,fail)=>{
  const tx=db.transaction('album','readwrite')
  const request=fn(tx.objectStore('album'))
  tx.oncomplete=()=>ok(request.result)
  tx.onabort=()=>fail(tx.error)
 })
}
let previewURLs=[]
async function album(){
 try{
  const ids=await albumOp(s=>s.getAllKeys())
  const grid=$('.album')
  previewURLs.forEach(url=>URL.revokeObjectURL(url));previewURLs=[]
  grid.replaceChildren()
  for(const id of ids.reverse()){
   const item=await albumOp(s=>s.get(id))
   if(!item)continue
   const {blob,name,tag}=item
   const card=document.createElement('div')
   const url=URL.createObjectURL(blob);previewURLs.push(url)
   const img=new Image();img.loading='lazy';img.alt='Original file · preview unavailable'
   img.onerror=()=>{img.replaceWith(document.createTextNode('Preview unavailable · '))}
   if(!/video|quicktime/.test(blob.type))img.src=url;else img.hidden=true
   card.append(img,document.createTextNode((tag===''?'Our day':stops[tag][1])+' · '+name+' · '+(blob.size/1048576).toFixed(2)+' MB'),document.createElement('br'))
   const link=document.createElement('a');link.textContent='Save original';link.download=name;link.href=url;card.append(link)
   const files=[new File([blob],name,{type:blob.type})]
   if(navigator.canShare?.({files})){
    const share=document.createElement('button');share.textContent='Share'
    share.onclick=async()=>{try{await navigator.share({files})}catch(e){if(e.name!=='AbortError')notice.textContent='Use Save original to share from Files.'}}
    card.append(share)
   }
   const remove=document.createElement('button');remove.textContent='Delete'
   remove.onclick=async()=>{
    if(!confirm('Delete this album copy of '+name+' from this browser?'))return
    try{await albumOp(s=>s.delete(id));notice.textContent='Album copy deleted.';await album()}catch{notice.textContent='Could not delete this file.'}
   }
   card.append(remove);grid.append(card)
  }
 }catch{notice.textContent='Browser storage unavailable. Keep originals in Photos or Files.'}
}
$('#add').onclick=()=>$('#upload').click()
$('#upload').onchange=async e=>{
 const files=Array.from(e.target.files),tag=$('#pick').value
 let saved=0
 $('#add').disabled=true
 for(const file of files){
  if(!file.size||!(/^(image|video)\//.test(file.type)||/\.(heic|heif|dng|mov)$/i.test(file.name)))continue
  notice.textContent='Saving '+file.name+'…'
  try{await albumOp(s=>s.add({name:file.name,blob:file.slice(0,file.size,file.type),tag}));saved++}catch{break}
 }
 e.target.value='';$('#add').disabled=false
 notice.textContent=saved+' of '+files.length+' saved on this device.'+(saved<files.length?' Check file type and free storage.':'')
 await album()
}
async function weather(){
 let label='Weather unavailable · <a href="https://forecast.weather.gov/MapClick.php?lat=41.89&lon=-87.63">Chicago forecast</a>'
 try{
  const res=await fetch('https://api.open-meteo.com/v1/forecast?latitude=41.89&longitude=-87.63&current=temperature_2m,apparent_temperature,weather_code&temperature_unit=fahrenheit&timezone=America%2FChicago',{signal:AbortSignal.timeout(9000)})
  const {current:c}=await res.json()
  const w=c.weather_code
  const sky=w===0?'Clear':w<3?'Partly cloudy':w===3?'Overcast':w<50?'Fog':w<60?'Drizzle':w<70?'Rain':w<80?'Snow':w<85?'Showers':w<95?'Snow showers':'Thunderstorms'
  if(![c.temperature_2m,c.apparent_temperature,w].every(Number.isFinite)||!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(c.time))throw Error()
  label='<b>Chicago · '+Math.round(c.temperature_2m)+'°F</b> · '+sky+' · Feels like '+Math.round(c.apparent_temperature)+'°F · <a href="https://open-meteo.com/">Open-Meteo '+clock(Number(c.time.slice(11,13))*60+Number(c.time.slice(-2)))+'</a>'
 }catch{}
 $('#weather').innerHTML=label
}
render();album();if(!data.carTime){weather();setInterval(weather,900000)}

if(data.pier && !correction && !resume && (!shared || data.carTime) && !snapshot){
 restoredId=undefined
 if(pierPage || afternoon){
  $('#filter').selectedIndex=data.carTime?3:1
  render()
  $(data.evening?'#recap':'#pierPanel').scrollIntoView({block:data.carTime?'start':'center'})
 }
}else if(afternoon && !shared && !snapshot && data.s12===1)restoredId='12'
if(correction || restoredId){
 const card=$('article[data-i="'+(restoredId??correction[1])+'"]')
 card?.scrollIntoView({block:'center'})
 if(card){
  const message=document.createElement('p')
  message.setAttribute('role','status')
  message.textContent=local?$('#count').textContent+' · Saved on this device':'Keep this tab open. Device storage is unavailable.'
  card.append(message)
 }
}
