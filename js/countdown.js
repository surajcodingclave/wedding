function tick(){
 const now=Date.now()
 if(route===15){
 let seconds=Math.max(0,Math.floor((date(events[4][1])-now)/1000))
 if(!seconds){$("#clock").textContent="Our wedding day has arrived";return}
 ;[86400,3600,60,1].forEach((unit,i)=>{
 const value=String(Math.floor(seconds/unit)).padStart(2,"0")
 seconds%=unit
 const digit=all("#clock strong")[i]
 if(digit.textContent!==value){
 digit.textContent=value
 if(!reduced)digit.animate([{opacity:.45,transform:"translateY(-3px)"},{opacity:1}],350)
 }
 })
 }
 all("[data-status]").forEach(el=>{
 const days=Math.ceil((date(el.dataset.status)-now)/86400000)
 const t=days>0?"In "+days+(days===1?" day":" days"):"Start time passed"
 if(el.textContent!==t)el.textContent=t
 })
}
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches
if(route===15)$("#clock").innerHTML=["Days","Hours","Minutes","Seconds"].map(t=>'<div><strong></strong>'+t+'</div>').join("")
tick()
if(route===15||route===16)setInterval(tick,1000)
all("[data-event]").forEach(b=>b.onclick=()=>{
 const [title,s,v]=events[b.dataset.event]
 const stamp=d=>d.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z"
 const content=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Wedding//EN","BEGIN:VEVENT","UID:"+stamp(date(s))+"@wedding.example","DTSTAMP:"+stamp(new Date()),"DTSTART:"+stamp(date(s)),"DURATION:PT2H","SUMMARY:"+title+" - "+names,"LOCATION:"+[v,address,place].join(" - ").replaceAll(",","\\,"),"END:VEVENT","END:VCALENDAR",""].join("\r\n")
 const a=document.createElement("a")
 a.href=URL.createObjectURL(new Blob([content],{type:"text/calendar"}))
 a.download=title+".ics";a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
})

