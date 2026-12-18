if(route===15&&!reduced){
 const film=$("video")
 film.src="assets/videos/0.mp4"
 film.play().catch(()=>film.removeAttribute("src"))
}
if(route===17){
 $("#films").innerHTML=["Wedding Highlights","Before the Wedding","Meet the Couple","Engagement","Family Moments"].map((t,i)=>`<button>${img([5,1,7,12,9][i])}<span>▶　${t}</span></button>`).join("")
 all("#films button").forEach((b,i)=>b.onclick=()=>{
 panel.innerHTML='<video playsinline controls src="assets/videos/'+(i+1)+'.mp4"></video>'
 modal.showModal()
 $("video").play().catch(()=>toast("Press play to start"))
 })
}


if(route===0||route===4){
 const movies=[
 ["Complete Marriage Hall Tour","tour0",1616113,"Tour"],
 ["Luxury Wedding Decoration","5224",5224,"Décor"],
 ["Stage Decoration","tour1",169198,"Décor"],
 ["Reception Arrangements","5227",5227,"Reception"],
 ["Catering and Food","tour2",958545,"Dining"],
 ["Lighting and Sound","5213",5213,"Production"],
 ["Guest Experience","tour3",3171798,"Guests"],
 ["Pre-Wedding Event Setup","tour4",2788488,"Décor"],
 ["Wedding Ceremony","5217",5217,"Guests"],
 ["Haldi Ceremony Setup","story0","new9","Rituals"],
 ["Mehendi Function","story1","new11","Rituals"],
 ["Wedding Entry Decorations","story2","new29","Décor"],
 ["Grand Wedding Stage Setup","story3","new31","Décor"],
 ["Complete Wedding Highlights","story4","new25","Highlights"],
 ["Catering Service","service","new47","Dining"],
 ["Food Preparation · Fruit & Yogurt","prep","prep","Dining"]]
 const groups=["All",...new Set(movies.map(m=>m[3]))]
 const initialGroup=new URLSearchParams(location.search).get("group")
 $("#reels").innerHTML=groups.map(t=>"<button>"+t+"</button>").join("")
 all("#reels button").forEach((btn,i)=>btn.onclick=()=>{
 all("#reels button").forEach(el=>el.setAttribute("aria-pressed",el===btn))
 const list=movies.filter(m=>!i||m[3]===groups[i])
 $("#films").innerHTML=list.map(([name,file,id])=>"<button>"+picture(id)+"<span>▶　"+name+"</span></button>").join("")
 function playMovie(j){
 j=(j+list.length)%list.length
 panel.innerHTML='<video playsinline controls autoplay src="assets/videos/'+list[j][1]+'.mp4"></video>'
 if(!modal.open)modal.showModal()
 panel.insertAdjacentHTML('beforeend','<div class="tools"><button>Previous</button><span>'+list[j][0]+' · '+(j+1)+' / '+list.length+'</span><button>Next</button></div>')
 const controls=all('.tools button')
 controls[0].onclick=()=>playMovie(j-1)
 controls[1].onclick=()=>playMovie(j+1)
 panel.querySelector("video").onended=()=>{if(j+1<list.length)playMovie(j+1)}
 }
 all('#films button').forEach((b,j)=>b.onclick=()=>playMovie(j))
 })
 all("#reels button")[Math.max(0,groups.indexOf(initialGroup))].click()
}
if(route===0){
 const scenes=[["5227","Grand reception"],["5213","Evening lights"],["5224","Table styling"],["tour0","Banquet halls"]]
 let index=0,paused=false
 const pause=$("#pause")
 function changeScene(step){
 index=(index+step+scenes.length)%scenes.length
 const [file,title]=scenes[index]
 $(".slidebar span").textContent="0"+(index+1)+"  /  "+title
 $("#scene").innerHTML='<video autoplay muted playsinline preload="auto" poster="assets/images/'+(file==="tour0"?1616113:file)+'.webp"></video>'
 const video=$("#scene video")
 video.muted=true
 video.autoplay=true
 video.onended=()=>changeScene(1)
 if(!paused){
  video.src="assets/videos/"+file+".mp4"
  video.load()
  video.play().catch(()=>setPaused(true))
 }
 }
 function setPaused(value){
 paused=value
 pause.textContent=paused?"▶":"Ⅱ"
 pause.ariaLabel=paused?"Play slideshow":"Pause slideshow"
 }
 setPaused(paused)
 changeScene(0)
 pause.onclick=()=>{
 const video=$("#scene video")
 setPaused(!paused)
 if(paused)video.pause()
 else if(video.getAttribute("src"))video.play().catch(()=>setPaused(true))
 else changeScene(0)
 }
 all(".slidebar button").slice(0,2).forEach((b,i)=>b.onclick=()=>changeScene(i?1:-1))
}



