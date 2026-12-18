const money=value=>"₹"+value.toLocaleString("en-IN")
const dropdownLinks={
 6:go(6,"Find a space")+go(13,"Compare packages","","#compare")+go(0,"Virtual tour","","#reels"),
 3:go(3,"All photography")+go(0,"Inspiration","","#inspiration")+go(4,"Venue films")+go(3,"Favourites","","?category=Favourites"),
 2:go(2,"Occasions")+go(0,"Upcoming events","","#upcoming")+go(15,"Sample wedding")
}
all("nav a").forEach((anchor,j)=>{
 const items=dropdownLinks[navItems[j]]
 if(!items)return
 const group=document.createElement("div")
 group.className="navGroup"
 anchor.replaceWith(group)
 group.append(anchor)
  group.insertAdjacentHTML("beforeend",'<div hidden>'+items+'</div>')
  function expand(open){group.lastChild.hidden=!open}
  group.addEventListener("mouseenter",()=>expand(true))
  group.addEventListener("mouseleave",()=>expand(false))
  group.addEventListener("focusin",()=>expand(true))
  group.addEventListener("focusout",e=>{if(!group.contains(e.relatedTarget))expand(false)})
  document.addEventListener("keydown",e=>{if(e.key==="Escape")expand(false)})
})
$("nav").addEventListener("click",e=>{if(e.target.closest("a"))toggleMenu(false)})
$(".columns>div:nth-child(2)").insertAdjacentHTML("beforeend",go(0,"Wedding inspiration","","#inspiration")+go(14,"Enquiry history","","#history"))
$(".columns>div:nth-child(3)").insertAdjacentHTML("beforeend",go(12,"All facilities"))
$(".wa").insertAdjacentHTML("beforebegin",'<button id="contactTab" aria-expanded="false" aria-label="Contact options">✉</button><div id="contactBox" hidden>'+go(14,"Prepare enquiry")+go(14,"Saved enquiries","","#history")+go(9,"Contact & directions")+'<a href="'+whats+'">WhatsApp ↗</a></div>')
const contactTab=$("#contactTab")
function widget(open){$("#contactBox").hidden=!open;contactTab.setAttribute("aria-expanded",open)}
contactTab.onclick=()=>widget($("#contactBox").hidden)
document.addEventListener("click",e=>{if(e.target!==contactTab)widget(false)})
document.addEventListener("keydown",e=>{if(e.key==="Escape")widget(false)})

if($(".rooms")){
 const options=(label,values)=>'<label>'+label+'<select><option value="">Any</option>'+values.map(([key,value])=>'<option value="'+key+'">'+value+'</option>').join("")+'</select></label>'
 $(".rooms").insertAdjacentHTML("beforebegin",`<p>Explore our spaces by setup. Starting prices and capacities are illustrative.</p>
 <div class="finder"><label>Guests<input type="number" min="1" placeholder="Any"></label>
 ${options("Event",hall.events.map(([name],i)=>[i,name]))}
 ${options("Venue type",hall.discovery.map(([name])=>[name,name]))}
 ${options("Maximum price",[50000,100000,150000,250000].map(n=>[n,money(n)]))}
 ${options("Setting",[["Indoor","Indoor"],["Outdoor","Outdoor"]])}
 <button>Reset</button></div><p id="matches" role="status"></p>`)
 const controls=all(".finder input,.finder select")
 const cards=all(".rooms section")
 cards.forEach((card,i)=>{
 const [name,setting,cost]=hall.discovery[i]
 card.id="space"+i
 card.querySelector("small").insertAdjacentHTML("afterend",'<p class="rate">'+name+" · "+setting+"<br>From "+money(cost)+'</p>')
 card.querySelector("div").insertAdjacentHTML("beforeend",'<button class="shareSpace">Share venue ↗</button>')
 card.querySelector(".shareSpace").onclick=()=>sharePage("venue.html#space"+i,hall.spaces[i][0])
 })
 function filterSpaces(){
 const [count,event,type,price,area]=controls.map(el=>el.value)
 let total=0
 cards.forEach((card,i)=>{
 const [name,setting,cost,types]=hall.discovery[i]
 card.hidden=!!((count&&+count>hall.spaces[i][2])||(event&&!types.includes(+event))||(type&&name!==type)||(price&&cost>+price)||(area&&area!==setting))
 if(!card.hidden)total++
 })
 $("#matches").textContent=total?total+" matching "+(total===1?"space":"spaces"):"No matching spaces. Adjust your filters or reset."
 }
 $(".finder").oninput=filterSpaces
 $(".finder button").onclick=()=>{controls.forEach(el=>el.value="");filterSpaces()}
 filterSpaces()
}

if(route===13||route===0){
 const group=$('a[href="booking.html?package=0"]').closest(".grid")
 group.insertAdjacentHTML("beforebegin",'<section id="compare"><h3>Compare packages</h3><div class="actions"></div><div id="comparison"></div></section>')
 const selectPlan=()=>'<select>'+hall.packages.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join("")+'</select>'
 $("#compare .actions").innerHTML=selectPlan()+selectPlan()
 const [first,second]=all("#compare select")
 first.ariaLabel="First package";second.ariaLabel="Second package";second.value="1"
 function compare(){
 const entries=[first,second].map(s=>hall.packages[s.value])
 $("#comparison").innerHTML=first.value===second.value?"Select two different packages.":'<table><tbody>'+["Package","Sample price","Guests","Services","Décor","Catering"].map((t,i)=>"<tr><th>"+t+"</th>"+entries.map(a=>"<td>"+(i===1?money(a[i]):a[i])+"</td>").join("")+"</tr>").join("")+'<tr><td></td>'+[first,second].map(s=>"<td>"+book("Enquire","?package="+s.value)+"</td>").join("")+'</tr></tbody></table>'
 }
 first.onchange=second.onchange=compare
 compare()
}
if(route===0){
 const landing=$(".landing")
 const previews=hall.events.slice(6).map(([name,id,d],j)=>go(14,picture(id)+"<h3>"+name+"</h3><p>"+d+"</p>","","?event="+(j+6))).join("")
 $(".stats").insertAdjacentHTML("afterend",`<div class="feature" id="inspiration">${intro("Wedding setup showcase","Find your wedding style")}<p>Browse eight decoration styles and save the ideas you love.</p>${inspirations()}</div>`)
 $("#films").insertAdjacentHTML("afterend",`<div class="feature">${intro("Featured events","Before the wedding")}<div class="grid themes duo">${previews}</div></div>
 <section class="split"><div>${intro("Food & catering","From the first bite")}<p>Bring your guests together over live counters, a shared feast and a table of small desserts.</p>${go(3,"Dining inspiration","btn","?category=Dining")} ${go(4,"Catering films","btn","?group=Dining")}</div>${shot(43)}</section>
 <div class="feature">${intro("Wedding photography","Through the lens")}<div class="slider"><button aria-label="Previous photograph">‹</button><a></a><button aria-label="Next photograph">›</button></div>${go(3,"Browse all photos","btn")}</div>`)
 const picks=[14,4,20,16,5,18,7,13]
 let current=0
 function slide(step){
 current=(current+step+picks.length)%picks.length
 const a=$(".slider a")
 a.href=photoLink(picks[current])
 a.innerHTML=shot(picks[current],true,"Open wedding photograph "+(current+1))
 a.firstChild.loading="lazy"
 }
 all(".slider button").forEach((b,i)=>b.onclick=()=>slide(i?1:-1))
 slide(0)
 const upcoming=hall.calendar.filter(e=>date(e[1])>new Date()).sort((a,b)=>date(a[1])-date(b[1]))
 $(".quotes").insertAdjacentHTML("afterend",`<div id="upcoming" class="feature">${intro("Sample calendar","Upcoming events")}<p id="until"></p><div class="grid">${upcoming.map(([title,s,id,d])=>'<section>'+shot(id)+'<div><small>'+fmt(s)+' · '+fmt(s,true)+' IST</small><h3>'+title+'</h3><p>'+d+'</p><a class="btn" href="'+wa("I would like to ask about "+title)+"\">Ask about event</a></div></section>").join("")}</div></div>`)
 function updateEvent(){
 const next=upcoming.find(e=>date(e[1])>new Date())
 if(!next){$("#until").textContent="New dates will be announced here.";return}
 const secs=Math.floor((date(next[1])-Date.now())/1000)
 $("#until").textContent="Next event in "+Math.floor(secs/86400)+" days · "+Math.floor(secs/3600)%24+"h "+Math.floor(secs/60)%60+"m "+secs%60+"s"
 }
 updateEvent();setInterval(updateEvent,1000)
 landing.insertAdjacentHTML("beforeend",'<div class="quotes">'+lotus+'<h2>Let’s plan your celebration</h2>'+book("Start your enquiry")+'</div>')
}
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())



