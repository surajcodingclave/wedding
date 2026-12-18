if(page===7){
 const form=$("form"), boxes=all("fieldset input[type=checkbox]")
 function validate(){
 const attending=form.elements.reply.value==="Attending"
 $("fieldset").disabled=!attending
 boxes[0].required=attending&&!boxes.some(b=>b.checked)
 form.elements.phone.setCustomValidity(form.elements.phone.value.replace(/\D/g,"").length<7?"Enter at least seven digits":"")
 }
 validate()
 form.oninput=validate
 form.onsubmit=e=>{
 e.preventDefault()
 const guestName=form.elements.guest.value.trim()
 form.innerHTML=lotus+"<h3>Thank you, <span></span>!</h3><p>Demo complete · "+form.elements.reply.value+". No response was sent or saved.</p>"+link(2)
 $("form span").textContent=guestName
 form.scrollIntoView({block:"center"})
 }

}

