const paths=["index","our-story","events","gallery","videos","invitation","venue","rsvp","guestbook","contact","404","about","facilities","packages","booking","celebration","schedule","highlights"]
const titles=["Home","Our Story","Events","Gallery","Venue Films","Invitation","Our Banquet Halls","RSVP","Guestbook","Contact","Page not found","About Us","Facilities","Packages","Book Now","Sample wedding","Schedule","Highlights"]
const navItems=[0,11,6,12,3,2,13,9]
const go=(i,text=titles[i],cls="",query="")=>`<a href="${paths[i]}.html${query}" class="${cls}" ${i===route?'aria-current="page"':''}>${text}</a>`
const book=(text="Book Now",query="")=>go(14,text,"btn",query)
const picture=(id,alt="",eager=false)=>String(id).startsWith("new")?shot(Number(id.slice(3)),eager,alt):`<img src="assets/images/${id}.webp" ${[1616113,265947,2788488,1395966,169198,2788492,1128782,2959192,1449793,262978,958545,3171798,1449791,260922,262047,3171815,1395964,2253846,587741,265920,3171837,949592,2788792,1128783,949586,1395967,1395969,2253842].includes(id)?'srcset="assets/images/'+id+'-s.webp 680w, assets/images/'+id+'.webp 1600w" sizes="'+(eager?'100vw':'(max-width:720px) 95vw, 38vw')+'"':''} loading="${eager?'eager':'lazy'}" alt="${alt}">`
const brand=go(0,lotus+'<span>'+hall.name+'<small>Banquets & Lawns</small></span>',"brand")
const wa=text=>"https://wa.me/"+hall.phone+"?text="+encodeURIComponent(text)
const whats=wa("Hello, I would like to enquire about hosting an event at "+hall.name+".")
const queryMap=encodeURIComponent(hall.address)
const directions="https://www.google.com/maps/dir/?api=1&destination="+queryMap
const contactInfo=`<p>${hall.address}</p>${hall.phone?'<a href="tel:+'+hall.phone+'">Call +'+hall.phone+'</a>':'<span>Phone unavailable in demo</span>'}<a href="mailto:${hall.email}">${hall.email}</a><p>${hall.hours}</p><a href="${directions}">Get directions ↗</a><a href="${whats}">WhatsApp enquiry ↗</a>`
const servicesLinks=hall.events.map(([name],i)=>go(2,name,"","#event"+i)).join("")+go(12,"Catering Services","","#service3")+go(12,"Decoration Services","","#service0")
const shareUrl=encodeURIComponent(location.href)
const socials=[["Facebook","f","https://www.facebook.com/sharer/sharer.php?u="],["LinkedIn","in","https://www.linkedin.com/sharing/share-offsite/?url="],["X","𝕏","https://twitter.com/intent/tweet?url="]].map(([network,icon,url])=>`<a aria-label="${hall.social[network]?network:"Share on "+network}" href="${hall.social[network]||url+shareUrl}">${icon}</a>`).join("")
$("header").innerHTML=brand+"<nav>"+navItems.map(i=>go(i)).join("")+"</nav>"+book()+'<button id="menu" aria-label="Menu" aria-expanded="false">☰</button>'
$("footer").innerHTML=`<div class="columns"><div>${brand}<p>Wedding halls, garden celebrations and private dining in ${hall.location}.</p><div class="social">${socials}</div>${book()}</div>
<div><h3>Quick links</h3>${navItems.map(i=>go(i)).join("")}${go(4)}${go(15)}</div>
<div><h3>Our services</h3>${servicesLinks}</div>
<div><h3>Visit us</h3>${contactInfo}</div></div>
<div class="newsletter"><div><h3>Letters from ${hall.name}</h3>Seasonal menus and styling ideas · Demo only</div><form id="news"><input required type="email" aria-label="Newsletter email" placeholder="Your email address"><button>Subscribe</button></form></div>
<div class="legal">© ${new Date().getFullYear()} ${hall.name} · Illustrative venue, pricing and contact details <button>Privacy Policy</button><button>Terms & Conditions</button></div>
<button id="top" aria-label="Back to top">↑</button><a class="wa" aria-label="WhatsApp enquiry" href="${whats}"><svg viewBox="0 0 32 32" width="29" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 23A13 13 0 1 1 10 27L3 29Z"/><path fill="currentColor" stroke="none" d="M10 8q-5 4 3 12t11 1l-5-3-2 2q-4-2-5-6l2-2-2-4Z"/></svg></a>`
$("#news").onsubmit=e=>{e.preventDefault();e.target.reset();toast("Demo complete. No email was saved or subscribed.")}
all(".legal button").forEach((b,i)=>b.onclick=()=>{
 panel.innerHTML='<div class="paper"><h2>'+b.textContent+'</h2><p>'+(i?"All spaces, reviews, photos and prices are illustrative. Confirm dates, services and payment terms directly with the venue before making plans.":"Saved demo enquiries, favourites and recent photos stay in this browser until removed. WhatsApp receives enquiry details only when you open the share link. Sample wedding wishes and music preferences use browser storage. Maps, social and WhatsApp links use third-party services.")+'</p></div>'
 modal.showModal()
})
const spaces=()=>'<div class="grid rooms">'+hall.spaces.map(([title,id,n,d,f,more],i)=>`<section>${picture(id,title)}<div><small>Seats ${n}</small><h3>${title}</h3><p>${d}</p><b>${f}</b><details><summary>View details</summary>${more}</details>${book("Book This Space","?space="+i)}</div></section>`).join("")+'</div>'
const facilities=()=>'<div class="grid facilities">'+hall.services.map(([name,id,icon,d],i)=>`<section id="service${i}">${picture(id)}<div><span>${icon}</span><h3>${name}</h3>${d}</div></section>`).join("")+'</div>'
const packages=()=>'<p>Illustrative starting prices only. Request a quote for your dates and guest count.</p><div class="grid">'+hall.packages.map(([name,cost,n,features,decor,food],i)=>`<section>${picture(hall.events[hall.packages[i][6]][1])}<div><small>From ₹${cost.toLocaleString("en-IN")} · Up to ${n}</small><h3>${name}</h3><p>${features}<br>${decor}<br>${food}</p>${book("Book Now","?package="+i)}</div></section>`).join("")+'</div>'
const about=()=>`<section class="split">${picture(1395969,"Outdoor wedding dining")}<div>${intro("Why choose "+hall.name,"A place at our table")}<p>For ${hall.years} years, our Jaipur team has hosted garden ceremonies, intimate dinners and grand receptions. A single planner coordinates your tasting, seating and ceremony timings.</p><p>Host the wedding indoors, step out for photographs and join your guests for dinner without another journey.</p>${go(12,"Our facilities","btn")}</div></section>
<div class="stats">${[[hall.years,"Years hosting"],[hall.spaces.length,"Event spaces"],[Math.max(...hall.spaces.map(s=>s[2])),"Largest seating"],[hall.parking,"Parking spaces"]].map(([n,t])=>'<div><strong>'+n+'</strong><small>'+t+'</small></div>').join("")}</div>`
const films='<div id="reels"></div><div id="films" class="grid"></div>'
const faq=()=>intro("Before you visit","Frequently asked questions")+[
 ["How do I check a date?","Prepare an enquiry with your preferred date and a backup. Only the venue can confirm availability."],
 ["Can we arrange a tasting?","Request a tasting in your enquiry and list any allergies or dietary needs."],
 ["Can we bring our own decorators?","Include your supplier details so the venue can review access, power and setup times."],
 ["Where can our guests stay?",hall.nearby]].map(([q,a])=>'<details><summary>'+q+'</summary>'+a+'</details>').join("")
const visit=()=>`<section class="split visit"><iframe title="Area map" loading="lazy" src="https://maps.google.com/maps?q=${queryMap}&output=embed"></iframe><div>${intro("Sample location","Plan a visit")}${contactInfo}<p>${hall.nearby}</p>${book()}</div></section>`
const home=()=>`<div class="showcase"><div id="scene"></div><div class="headline"><small>${hall.location}　 /　 Banquets & Lawns</small><h1>Where celebrations<br><em>come to life</em></h1><p>From garden vows to grand receptions, gather the people you love in the heart of Jaipur.</p><div class="actions">${book("Book Your Event")}${go(6,"Explore Our Venue","btn glass")}</div></div>
<div class="slidebar"><button aria-label="Previous view">←</button><span></span><button aria-label="Next view">→</button><button aria-label="Pause slideshow" id="pause">Ⅱ</button></div><a class="scroll" href="#spaces">Scroll<span>↓</span></a></div>
<div class="wrap landing" id="spaces">${intro("Explore the estate","Our banquet halls & lawns")}${spaces()}${about()}${intro("A closer look","Virtual tour & wedding films")}${films}
${intro("At your service","The finishing touches")}${facilities()}${intro("Plan your occasion","Packages")}${packages()}
<section class="split">${picture(5759215)}<div>${intro("Wedding highlights",names)}<p>Explore a sample celebration, from the invitation to the wedding films.</p>${go(15,"Explore wedding","btn")} ${go(17,"Highlights","btn")}</div></section>
<div class="quotes"><small>Guest stories · Sample reviews</small><h3></h3><p></p><button aria-label="Previous review">←</button><button aria-label="Next review">→</button></div>${faq()}${visit()}</div>`
const renderers={
 0:home,2:()=>'<div class="grid">'+hall.events.map(([name,id,d],i)=>`<section id="event${i}">${picture(id)}<div><h3>${name}</h3><p>${d}</p>${book("Plan this event","?event="+i)}</div></section>`).join("")+'</div>'+go(17,"Wedding highlights","btn"),
 3:()=>'<div id="filters"></div><div id="album"></div>',4:()=>films,6:spaces,9:()=>visit()+faq(),10:()=>go(0,"Home","btn"),11:about,12:facilities,13:packages,14:()=>'<div id="enquiry"></div>'
}
if(sample){
 $("main").insertAdjacentHTML("beforeend",'<div class="sampleLinks">'+[15,1,16,5,7,8,17].map(i=>go(i)).join(" · ")+'</div>')
}else{
 document.title=titles[route]+" | "+hall.name
 $("main").innerHTML=route?`<div class="wrap">${lotus}<small>${hall.name} · Sample venue</small><h1>${route===14?"Booking enquiry":titles[route]}</h1>${renderers[route]()}</div>`:home()
}
if(!route){
 let review=0
 function quote(step){
 review=(review+step+hall.quotes.length)%hall.quotes.length
 $(".quotes h3").textContent="“"+hall.quotes[review][0]+"”"
 $(".quotes p").textContent=hall.quotes[review][1]
 }
 quote(0)
 all(".quotes button").forEach((b,i)=>b.onclick=()=>quote(i?1:-1))
}




