function toggleMenu(open){
 $("header").classList.toggle("expanded",open)
 $("#menu").setAttribute("aria-expanded",open)
 $("#menu").textContent=open?"×":"☰"
}
$("#menu").onclick=()=>toggleMenu(!$("header").classList.contains("expanded"))
document.addEventListener("keydown",e=>{if(e.key==="Escape")toggleMenu(false)})
$("#top").onclick=()=>scrollTo(0,0)
function scrollState(){
 $("header").classList.toggle("solid",!!page||scrollY>35)
 $("#top").hidden=scrollY<400
}
scrollState()
addEventListener("scroll",scrollState,{passive:true})
