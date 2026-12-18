if(page===8){
 const form=$("form"), wishes=read("wishes",[])
 function draw(){
 $("#wishes").replaceChildren()
 wishes.forEach(([name,note],i)=>{
 const card=document.createElement("section")
 card.innerHTML="<div><h3></h3><p></p><button>Delete wish</button></div>"
 card.querySelector("h3").textContent=name
 card.querySelector("p").textContent=note
 card.querySelector("button").onclick=()=>{wishes.splice(i,1);save("wishes",wishes);draw()}
 $("#wishes").append(card)
 })
 }
 draw()
 const note=$("textarea")
 note.oninput=()=>note.setCustomValidity(note.value.trim()?"":"Write a wish")
 form.onsubmit=e=>{
 e.preventDefault()
 wishes.unshift([form.elements.guest.value.trim(),note.value.trim()])
 if(save("wishes",wishes))toast("Wish saved in this browser")
 form.reset();draw()
 }
}
