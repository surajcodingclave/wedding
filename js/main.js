const $ = s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const route=+document.body.dataset.page
const page=({15:0,16:2,17:4})[route]??route
const {bride,groom,city,state,address,map,email,events}=wedding
const names=bride+" & "+groom, place=city+", "+state
const routes="index our-story events gallery videos invitation venue rsvp guestbook contact".split(" ")
const labels=["Home","Our Story","Events","Gallery","Films","Invitation","Venue","RSVP","Guestbook","Contact"]
const link=(i,t=labels[i],cls="btn")=>`<a class="${cls}" href="${({0:"celebration",2:"schedule",4:"highlights"})[i]||routes[i]}.html">${t}</a>`
const ids=[3872614,3872615,3872616,3872617,1444442,2053852,5759215,730055,1444443,5759223,2306277,784879,3585799,3889928,1589216,1721937]
const photo=i=>"assets/images/"+ids[i]+".webp"
const img=(i,alt="")=>`<img loading="lazy" src="${photo(i)}" alt="${alt}">`
const lotus='<img class="lotus" src="assets/icons/lotus.svg" alt="">'
const date=s=>new Date(s+":00+05:30")
const fmt=(s,time=false)=>date(s).toLocaleString("en-GB",{timeZone:"Asia/Kolkata",...(time?{hour:"numeric",minute:"2-digit",hour12:true}:{day:"numeric",month:"long",year:"numeric"})})
const day=fmt(events[4][1]), hour=fmt(events[4][1],true)+" IST"
const where=encodeURIComponent(map)
let toastTimer
function toast(t){
 $('output').textContent=t
 clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>$('output').textContent="",3500)
}
function read(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{toast("Local storage unavailable");return false}}
const modal=$("dialog"), panel=$("article")
$(".close").onclick=()=>modal.close()
modal.onclose=()=>panel.replaceChildren()
modal.onclick=e=>{if(e.target===modal)modal.close()}
function cards(list){
 return '<div class="grid">'+list.map(([name,s,v,i,d])=>`<section>${img(i,name)}<div><small>${fmt(s)} · ${fmt(s,true)} IST</small><h3>${name}</h3><b>${v} · ${city}</b><p>${d}</p><span data-status="${s}"></span><button data-event="${events.findIndex(a=>a[0]===name)}">Add to Calendar ↓</button></div></section>`).join("")+'</div>'
}
const story=[
 ["2019","A borrowed book",13,"We reached for the same copy of The God of Small Things in a tiny bookshop. "+bride+" took the book. "+groom+" got a phone number."],
 ["2020","Our first date",1,"One cup of masala chai turned into three. We walked home the long way through the old city."],
 ["2021–24","Two cities",3,"Sunday train rides and midnight calls kept us close until we finally shared a postcode."],
 ["March 2026","Under the lanterns",2,"Halfway through a carefully practised speech, we were both laughing too hard to finish. The answer was yes."],
 ["December 2027","The engagement",12,"Our families will come together to exchange rings and share the sweets our grandmothers make."],
 [day,"We’re getting married",0,"Join us in "+city+" as we take seven steps together."]]
const venue=`<section class="split">${img(1,"Illustrative palace courtyard with couple")}<div><small>Our gathering place</small><h2>${place}</h2><p>${address}</p>${page===6?`<a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=${where}">Directions to ${city}</a>`:link(6,"Explore Venue")}</div></section>`
const field=(label,name,type="text",extra="required")=>`<label>${label}<input name="${name}" type="${type}" ${extra}></label>`
const guest=field("Your name","guest","text",'required pattern=".*\\S.*" maxlength="70"')
const message=req=>`<label>Personal message<textarea maxlength="600" ${req}></textarea></label>`
const intro=(k,t)=>`<small>${k}</small><h2>${t}</h2>`
const contents=[
 ()=>`<div class="hero"><video muted loop playsinline poster="${photo(0)}"></video><div class="shade"></div>
 <div class="copy"><div class="orn">${lotus}</div><small>We’re getting married</small>
 <h1>${bride} <em>&</em> ${groom}</h1>
 <div class="date">${day} <i>✦</i> ${place}</div>
 <div id="clock"></div><div class="actions">${link(1,"Explore Our Story")}${link(5,"View Invitation","btn outline")}</div></div>
 <a class="scroll" href="#welcome">Scroll <span>↓</span></a></div>
 <div class="wrap" id="welcome">${lotus}${intro("With love from our families","Welcome to our wedding")}<p>Three days in ${city}, two families and a dance floor we hope you’ll help us fill.</p>
 <section class="split">${img(3,names)}<div><h3>${bride}</h3><p>A book collector, amateur potter and the first one on the dance floor.</p><h3>${groom}</h3><p>A weekend photographer who makes a perfect cup of chai and never remembers where he left it.</p>${link(1)}</div></section>
 ${intro("Save the dates","The celebrations")}${cards(events.slice(2,5))}${link(2,"All Events")}
 ${intro("Our album","Little moments")}<div class="grid">${[1,4,2].map(i=>link(3,img(i,"View gallery"),"preview")).join("")}</div>${link(3,"View Gallery")}${venue}</div>`,
 ()=>story.map(([y,t,i,d])=>`<section class="split chapter">${img(i,t)}<div>${intro(y,t)}<p>${d}</p></div></section>`).join("")+link(5),
 ()=>cards(events)+link(7),
 ()=>'<div id="filters"></div><div id="album"></div>',
 ()=>'<div class="grid" id="films"></div>',
 ()=>`<button class="envelope">Open invitation</button><section id="invite" hidden>${lotus}<p>Together with their families</p><h2>${names}</h2><p>invite you to witness their seven vows</p><h3>${day}</h3>${hour} · ${events[4][2]}<p>${address}<br>${place}</p>Reception to follow<div class="actions"><button id="print">Print / Save PDF</button><button id="share">Share</button>${link(7)}</div></section>`,
 ()=>venue+`<p>Map shows the city until the family confirms the entrance.</p><iframe loading="lazy" title="Location" src="https://maps.google.com/maps?q=${where}&output=embed"></iframe><h2>Where to stay</h2><p>For a short city stay, explore hotels in C-Scheme or heritage guesthouses in Bani Park. Check travel times once the address is confirmed.</p><a class="btn" href="https://www.google.com/maps/search/hotels+near+${where}">Browse nearby hotels</a>`,
 ()=>`<form><p>Practice RSVP only. Nothing is sent or stored on a server.</p>${guest}${field("Email","email","email")}${field("Phone","phone","tel",'required pattern="\\+?[0-9 ]{7,20}"')}
 <label>Will you join us?<select required name="reply"><option value="">Choose</option><option>Attending</option><option>Not attending</option></select></label>
 <fieldset>${field("Guests including you","count","number",'required min="1" max="20" value="1"')}<legend>Celebration details</legend>Select events${events.map(e=>`<label><input type="checkbox"> ${e[0]}</label>`).join("")}<label>Food preference<select><option>Vegetarian</option><option>Vegan</option><option>Jain</option><option>No preference</option></select></label></fieldset>${message("")}<button>Confirm RSVP</button></form>`,
 ()=>`<form><p>Wishes are private to this browser.</p>${guest}${message("required")}<button>Add wish</button></form><div class="grid" id="wishes"></div>`,
 ()=>`<section class="split">${img(11,"Jaipur")}<div>${intro("Family desk","Planning your visit")}<p>For travel arrangements, accessibility or dietary requests, write to the family. This sample address is for illustration.</p><a href="mailto:${email}">${email}</a></div></section><details><summary>What should I wear?</summary>Festive Indian attire for the ceremony and comfortable shoes for dancing.</details><details><summary>When should I arrive?</summary>Allow thirty minutes before each event for greetings and seating.</details>${link(6)}`,
 ()=>link(0,"Return home")
]
const sample=[1,5,7,8,15,16,17].includes(route)
if(sample){
document.title=(labels[page]||"404")+" | "+names
$("main").innerHTML=page?`<div class="wrap">${lotus}<small>${names} · ${city}</small><h1>${["","Our Story","Wedding Events","Photo Gallery","Wedding Films","Your Invitation","The Venue","RSVP","Guestbook","Get in Touch","Page not found"][page]}</h1>${contents[page]()}</div>`:contents[0]()
}
if(page===5){
 $(".envelope").onclick=e=>{
 e.target.classList.add("open")
 setTimeout(()=>{e.target.hidden=true;$("#invite").hidden=false},550)
 }
 $("#print").onclick=()=>window.print()
 $("#share").onclick=async()=>{
 const text=names+" · "+day+" · "+hour+" · "+place+" "+location.href
 try{if(navigator.share)return await navigator.share({text})}catch(e){if(e.name==="AbortError")return}
 try{await navigator.clipboard.writeText(text);toast("Invitation copied")}catch{prompt("Copy invitation",text)}
 }
}

