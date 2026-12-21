const stops=[
['9:00 AM','Starbucks Reserve','646 N Michigan Ave','Start a short walk from the garage. Ride the curved escalator, watch the beans travel through the copper tubes and split a pastry. Save room for a second coffee.','https://www.starbucksreserve.com/locations/chicago-roastery'],
['10:00 AM','POP MART & souvenirs','540 N Michigan Ave, Suite 210','Browse the blind boxes at The Shops at North Bridge. For a Chicago sweatshirt or magnet, try Chicago Souvenir Company at 600 N Michigan on the way down.','https://www.theshopsatnorthbridge.com/directory'],
['10:45 AM','Venteux Café','224 N Michigan Ave','Cross the river and ask for the rotating Chicago skyline cup before ordering. This looks like the café we meant. Stock can vary, and the café closes at 3:30.','https://www.venteuxchicago.com/cafe/'],
['11:20 AM','The Chicago Theatre','175 N State St','Just the marquee! Stand across State Street for the full vertical sign, then take one close up under the lights.','https://www.msg.com/directions/'],
['11:45 AM','Christkindlmarket','50 W Washington St','Lunch at Daley Plaza. Do a lap for ornaments, then warm up with a bratwurst and hot chocolate. Open 11 AM to 8 PM this Monday. Allow extra time for lines.','https://www.christkindlmarket.com/daleyplaza/'],
['1:45 PM','Photo strips at KPOP NARA','545 S State St','The Strip Club Photobooth Studio closes Mondays. Try the Life4Cuts booth here instead. The shop is open 10 AM to 7 PM. Check the booth before shopping for merch.','https://kpopnara.com/locations/chicago'],
['3:00 PM','The Bean','Cloud Gate, Millennium Park','Head north through the park. Get the skyline in the reflection, then walk underneath for a second shot. Skip this detour if the market ran long.','https://chicago.gov/city/en/depts/dca/supp_info/chicago_s_publicartcloudgateinmillenniumpark.html'],
['4:00 PM','Millennium Park tree','Michigan Ave & Washington St','Catch the city Christmas tree as the sky gets dark. The tree is confirmed through January 10. We couldn’t pin down the exact red-bow tree.','https://chicago.gov/Holiday'],
['4:45 PM','LondonHouse & river lights','85 E Wacker Dr','Ask the host about rooftop access and any minimum spend. The winter igloos require separate arrangements. For a free view, walk onto DuSable Bridge and frame the Wrigley Building clock above the river.','https://londonhousechicago.com/press-releases/2026/11/19/rudolphs-rooftop-winter-igloos/'],
['6:00 PM','The Cookie Bar','161 E Huron St','Walk north under the Mag Mile lights. Pick two Summer House cookies to split after dinner. Open until 8 PM Monday. Finish with dinner near Rush Street and walk back to ROW.','https://www.lettuce.com/restaurants/the-cookie-bar-by-summer-house/']
]
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={heart:'M12 21 3 12C-3 5 6-1 12 6 18-1 27 5 21 12Z',walk:'M3 7V4l6-2 6 3 6-2v16l-6 2-6-3-6 2V7M9 2v16M15 5v16',park:'M9 18V6h4a4 4 0 010 8H9M5 2h14q3 0 3 3v14q0 3-3 3H5q-3 0-3-3V5q0-3 3-3',list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',pin:'M12 22S4 14 4 10a8 8 0 0116 0c0 4-8 12-8 12M15 10a3 3 0 11-6 0 3 3 0 116 0',share:'M12 15V2M7 7l5-5 5 5M5 10H3v11h18V10h-2'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const tabs=all('nav button')
tabs.forEach((t,i)=>{
 t.innerHTML=icon(['list','walk','park'][i])+t.innerHTML
 t.onclick=()=>{tabs.forEach((b,j)=>b.setAttribute('aria-selected',j===i));all('section').forEach((s,j)=>s.hidden=i!==j);if($('nav').getBoundingClientRect().top<=1)scrollTo(0,$('.hero').getBoundingClientRect().bottom+scrollY+parseFloat(getComputedStyle($('.hero')).marginBottom))}
})
const garage='606 N Rush St', dest=a=>encodeURIComponent(a+', Chicago, IL')
const maps=a=>'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+dest(a)
const snapshot=/^#day-([0-5]{10})$/.exec(location.hash)?.[1]
const key=()=> 'chicago-dec21:'+ (snapshot||'main')
function read(){
 const defaults={}
 if(snapshot)Array.from(snapshot, (v,i)=>{
 defaults['s'+i]=v%3
 defaults['h'+i]=Math.floor(v/3)
 })
 try{return JSON.parse(localStorage.getItem(key()))||defaults}catch{return defaults}
}
let data=read(),local=true
function save(){try{localStorage.setItem(key(),JSON.stringify(data))}catch{local=false}}
const value=k=>data[k]||0
function status(){
 const n=stops.filter((_,i)=>value('s'+i)==1).length
 $('#count').textContent=n+' of 10 done'
 $('#status').textContent=n+' of 10 done · '+(local?(snapshot?'Your copy · saved on device':'Saved on this device'):'Device storage unavailable')
}
function render(){
 status()
 const filter=$('#filter').selectedIndex
 $('#list').innerHTML=stops.map(([time,name,address,desc,url],i)=>{
 const s=value('s'+i),h=value('h'+i)
 if(![true,!s,h,s===1,s===2][filter])return ''
 return `<article class="${['','done','skip'][s]}" data-i="${i}"><span class=num>${s===1?'✓':s===2?'–':String(i+1).padStart(2,'0')}</span><button class=heart aria-label="Favorite ${name}" aria-pressed="${!!h}" data-do="0">${icon('heart')}</button><time>${time}</time><h3>${name}</h3><div class=addr>${address} · <a href="${url}" target=_blank>Details ›</a></div><p>${desc}</p><div class=actions><a target=_blank href="${maps(address)}">${icon('pin')}Directions</a><button data-do="1" aria-pressed="${s===1}">${s===1?'✓ Done':'Mark done'}</button><button data-do="2">${s===2?'Restore':'Skip'}</button></div></article>`
 }).join('')||'<p>No stops in this view. Choose All stops to see the full day.</p>'
 const active=stops.filter((_,i)=>value('s'+i)!==2)
 let html='<h2>The walking loop</h2><p>Start and finish at ROW. Each leg opens in Google Maps with up to three intermediate stops. For directions from your current location, tap any individual stop.</p><aside>Cold out? The photo booth is the farthest south. Take a short ride there from the market and back to Millennium Park to save the longest stretch on foot.</aside>'
 const places=[['Start','ROW Garage',garage],...active,['Return','ROW Garage',garage]]
 for(let i=0;i<places.length-1&&active.length;i+=4){
 const leg=places.slice(i,i+5),via=leg.slice(1,-1).map(a=>dest(a[2])).join('%7C')
 const url=maps(leg.at(-1)[2])+'&origin='+dest(leg[0][2])+(via?'&waypoints='+via:'')
 html+='<h3>Leg '+(i/4+1)+'</h3>'+leg.map(([t,n,a])=>'<div class=row><time>'+t+'</time><a target=_blank href="'+maps(a)+'">'+n+' ›</a></div>').join('')+'<p><a class="pill primary" target=_blank href="'+url+'">Walk this leg ›</a></p>'
 }
 $('#route').innerHTML=html+(active.length?'':'All stops skipped. Restore a stop on the itinerary.')
}
$('#filter').onchange=render
$('#list').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const i=b.closest('article').dataset.i,a=+b.dataset.do,k=(a?'s':'h')+i
 const v=value(k)===(a||1)?0:a||1
 data[k]=v;save();render()
 $('#list').querySelector('[data-i="'+i+'"] [data-do="'+a+'"]')?.focus({preventScroll:true})
 }
function settings(){
 const code=stops.map((_,i)=>value('s'+i)+3*value('h'+i)).join('')
 $('input').value=location.href.split('#')[0]+'#day-'+code
 $('#msg').textContent=''
 $('dialog').showModal()
}
$('#share').innerHTML=icon('share')+'Share day'
$('#share').onclick=$('#sharing').onclick=settings
$('#close').onclick=()=>$('dialog').close()
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('#msg').textContent='Copied. Send this link to your travel partner.'}catch{$('input').select();$('#msg').textContent='Copy the selected link.'}}

window.onhashchange=()=>{data=read();$('#filter').selectedIndex=0;render()}
render()
