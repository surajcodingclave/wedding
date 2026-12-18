if(route===3){
 const params=new URLSearchParams(location.search)
 const pool=[...new Set(Object.values(collection).flat())]
 const tags=id=>[...Object.keys(collection).filter(k=>collection[k].includes(id)),...themes.filter(t=>t[3].includes(id)).map(t=>t[0])].join(" · ")
 const choices=["All","Favourites","Recently viewed",...Object.keys(collection)]
 const filters=$("#filters"), album=$("#album")
 filters.insertAdjacentHTML("beforebegin",'<div class="search"><input type="search" placeholder="Search photos, e.g. floral" aria-label="Search gallery"><select aria-label="Wedding style"><option value="">All styles</option>'+themes.map(([t],i)=>'<option value="'+i+'">'+t+'</option>').join("")+'</select></div>')
 const search=$(".search input"),style=$(".search select")
 style.value=themes[params.get("style")]?params.get("style"):""
 let active=choices.includes(params.get("category"))?params.get("category"):"All"
 let saved=read("gulmohar.photos",[]), recent=read("gulmohar.recent",[])
 let visible=[], index=0
 function favorite(id){
 const next=saved.includes(id)?saved.filter(n=>n!==id):[id,...saved]
 if(save("gulmohar.photos",next))saved=next
 }
 function show(i){
 index=(i+visible.length)%visible.length
 const id=visible[index]
 recent=[id,...recent.filter(n=>n!==id)].slice(0,20)
 save("gulmohar.recent",recent)
 panel.innerHTML=shot(id,true,tags(id))+'<button aria-label="Previous" class="prev">‹</button><button aria-label="Next" class="next">›</button><div class="tools"><span>'+ (index+1)+' / '+visible.length+'</span><button id="heart"></button><button id="sharePhoto">Share photo</button></div>'
 const heart=$("#heart")
 function sync(){heart.textContent=saved.includes(id)?"♥ Saved":"♡ Save"}
 sync()
 heart.onclick=()=>{favorite(id);sync()}
 $("#sharePhoto").onclick=()=>sharePage(photoLink(id),tags(id))
 $(".prev").onclick=()=>show(index-1)
 $(".next").onclick=()=>show(index+1)
 if(!modal.open)modal.showModal()
 }
 modal.addEventListener("close",draw)
 modal.onkeydown=e=>{
 if(e.key==="ArrowRight")show(index+1)
 if(e.key==="ArrowLeft")show(index-1)
 }
 filters.innerHTML=choices.map(t=>"<button>"+t+"</button>").join("")
 function draw(){
 all("#filters button").forEach(b=>b.setAttribute("aria-pressed",b.textContent===active))
 const source=active==="Favourites"?saved:active==="Recently viewed"?recent:collection[active]||pool
 const words=search.value.toLowerCase().trim().split(/\s+/)
 visible=source.filter(id=>pool.includes(id)&&(!style.value||themes[style.value][3].includes(id))&&words.every(word=>tags(id).toLowerCase().includes(word)))
 album.innerHTML=visible.map(id=>'<div><button>'+shot(id,false,tags(id))+'</button><button aria-label="Toggle favourite" aria-pressed="'+saved.includes(id)+'">'+(saved.includes(id)?"♥":"♡")+'</button></div>').join("")||"<p>No photos here yet. Try All or change your search.</p>"
 all("#album div").forEach((card,j)=>{
 card.firstChild.onclick=()=>show(j)
 card.lastChild.onclick=()=>{favorite(visible[j]);draw()}
 })
 }
 all("#filters button").forEach(b=>b.onclick=()=>{
 active=b.textContent
 if(["All","Recently viewed","Favourites"].includes(active)){style.value="";search.value=""}
 draw()
 })
 search.oninput=draw
 style.onchange=()=>{active="All";draw()}
 draw()
 const start=visible.indexOf(Number(params.get("photo")))
 if(start>=0)show(start)
}
