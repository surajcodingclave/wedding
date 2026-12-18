if(route===14){
 const params=new URLSearchParams(location.search)
 const selected=(key,list)=>params.has(key)&&list[params.get(key)]?Number(params.get(key)):-1
 const plan=selected("package",hall.packages)
 const dropdown=(name,list,index=-1)=>`<label>${name}<select name="${name}" required><option value="">Select</option>${list.map((v,i)=>`<option ${index===i?"selected":""}>${v}</option>`).join("")}</select></label>`
 const today=new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Kolkata"})
 $("#enquiry").innerHTML=`<p>Review your plans, then save a demo enquiry on this device. This does not send a request or reserve a date.</p><form id="request">
 ${field("Customer full name","Name","text",'required maxlength="80" pattern=".*\\S.*"')}
 ${field("Mobile number","Mobile","tel",'required pattern="\\+?[0-9]{10,15}" placeholder="10–15 digits" title="Enter 10 to 15 digits with an optional leading +"')}
 ${field("Email address","Email","email")}
 ${dropdown("Event type",hall.events.map(e=>e[0]).concat("Other"),plan<0?selected("event",hall.events):hall.packages[plan][6])}
 ${dropdown("Preferred venue",hall.spaces.map(e=>e[0]).concat("Help me choose"),selected("space",hall.spaces))}
 ${field("Number of guests","Guests","number",'min="1" required')}
 ${field("Event date","Date","date",'required min="'+today+'"')}
 ${field("Alternative date (optional)","Alternative","date",'min="'+today+'"')}
 ${dropdown("Package",["Custom quote",...hall.packages.map(e=>e[0])],plan+1)}
 ${dropdown("Decoration preference",["Traditional","Contemporary","Floral","None","Undecided"])}
 ${dropdown("Food preference",["Vegetarian","Jain","Vegan","Mixed menu","No catering","Undecided"])}
 ${dropdown("Budget range",["Under ₹1 lakh","₹1–2 lakh","₹2–4 lakh","₹4–7 lakh","Above ₹7 lakh","Undecided"],5)}
 <fieldset><legend>Required services · select any</legend>${hall.services.map(([s])=>'<label><input type="checkbox" name="Service" value="'+s+'"> '+s+'</label>').join("")}</fieldset>
 <label>Additional requirements<textarea name="Requirements" maxlength="350"></textarea></label>
 <label>Message<textarea name="Message" maxlength="350"></textarea></label>
 <button>Review enquiry →</button></form>`
 const request=$("#request")
 request.oninput=()=>{
 const {Date:d,Alternative:a}=request.elements
 a.setCustomValidity(a.value&&a.value===d.value?"Choose a different backup date":"")
 }
 request.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(request)
 const summary=[...data].filter(([k,v])=>v.trim()).map(([k,v])=>k+": "+v.trim()).join("\n")

 panel.innerHTML='<div class="paper"><small>Check your details</small><h3>Review enquiry</h3><pre></pre><p>Saving keeps your contact details in this browser, including on shared devices.</p><button id="saveDemo">Save demo enquiry</button> <button id="editDemo">Edit details</button></div>'
 $("article pre").textContent=summary
 $("#editDemo").onclick=()=>modal.close()
 $("#saveDemo").onclick=()=>{
 const entries=read("gulmohar.history",[])
 entries.unshift({summary,time:new Date().toLocaleString()})
 if(!save("gulmohar.history",entries)){
 $("#saveDemo").textContent="Storage unavailable"
 return
 }
 renderHistory()
 showEntry(summary,true)
 }
 modal.showModal()
 modal.scrollTop=0
 }
 request.insertAdjacentHTML("afterend",'<section id="history"><h2>Enquiry history</h2><p>Demo enquiries saved on this device only</p><div></div></section>')
 function showEntry(summary,fresh){
 panel.innerHTML='<div class="paper">'+(fresh?lotus+'<h3>Your booking enquiry has been prepared successfully. Please contact the venue to confirm availability and booking.</h3>':'<h3>Saved demo enquiry</h3>')+'<pre></pre><p>Nothing has been sent. '+(hall.phone?'':'Choose a recipient in WhatsApp.')+'</p><a class="btn" target="_blank" rel="noopener">Share via WhatsApp</a> <button>Done</button></div>'
 $("article pre").textContent=summary
 $("article a").href=wa(hall.name+" enquiry\n"+summary)
 $("article button").onclick=()=>modal.close()
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 }
 function renderHistory(){
 const entries=read("gulmohar.history",[])
 const area=$("#history div")
 area.textContent=entries.length?"":"No saved enquiries yet."
 entries.forEach((item,i)=>{
 const row=document.createElement("div")
 row.innerHTML="<span></span><button>View & share</button><button>Delete</button>"
 row.firstChild.textContent=item.time
 row.children[1].onclick=()=>showEntry(item.summary,false)
 row.lastChild.onclick=()=>{
 entries.splice(i,1)
 if(save("gulmohar.history",entries))renderHistory()
 }
 area.append(row)
 })
 }
 renderHistory()
}
