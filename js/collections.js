// Each style opens an edited selection from the same gallery.
const themes=[
 ["Royal Wedding",22,"Chandeliers, warm gold and a layered floral mandap.",[22,25,31,37]],
 ["Modern Wedding",34,"Colour washes and sculptural lighting frame the aisle.",[34,33,35,40]],
 ["Minimal Wedding",30,"Choose white blooms and natural textures with room to breathe.",[30,32,41,24]],
 ["Traditional Indian Wedding",21,"Marigolds, bold fabrics and joyful pre-wedding rituals.",[21,1,11,27]],
 ["Floral Wedding",31,"Build the stage around trailing flowers and an arch of roses.",[31,23,39,17]],
 ["Destination Wedding",23,"Open skies and distant hills become part of the ceremony.",[23,24,28,29]],
 ["Luxury Reception",26,"Candlelit tables and a dramatic entrance for dinner.",[26,39,37,44]],
 ["Elegant Engagement",40,"A soft palette of blush and ivory for a smaller gathering.",[40,35,49,48]]
]
const collection={
 "Wedding":[25,21,16,13,14,1,5759215,2053852],
 "Luxury decoration":[22,26,39,37,35,2788492],
 "Stage":[31,33,30,32,34,40,169198],
 "Haldi":[9,2,4,1,5,6,7,8,10,3],
 "Mehendi":[27,11,17,19,20,12,14,15,18,29],
 "Reception":[37,39,40,26,35,3171837,1449791],
 "Floral":[23,21,31,32,17,2959192,1128783,2253846],
 "Dining":[41,49,44,47,43,48,45,42,46,50,1395967,958545,1395966],
 "Lighting":[34,26,22,33,5213],
 "Indoor":[39,22,30,37,1616113,265947,2788792],
 "Outdoor":[28,24,23,29,27,25,2788488,1395969]
}
const shot=(id,full=false,alt="")=>id>50?picture(id,alt,full):
 `<img src="assets/images/new${id}${full?"":"-s"}.webp" alt="${alt}" loading="${full?"eager":"lazy"}">`
const photoLink=id=>"gallery.html?photo="+id
async function sharePage(href,title){
 const url=new URL(href,location.href).href
 try{if(navigator.share){await navigator.share({title,url});return}}catch(err){if(err.name==="AbortError")return}
 try{await navigator.clipboard.writeText(url);toast("Link copied")}catch{prompt("Copy this link",url)}
}
const inspirations=()=>'<div class="grid themes">'+themes.map(([title,id,desc],i)=>go(3,shot(id)+'<h3>'+title+'</h3><p>'+desc+'</p>',"","?style="+i)).join("")+'</div>'
