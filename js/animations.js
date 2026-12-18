if(!reduced){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){
 target.animate([{opacity:0,transform:"translateY(25px)"},{opacity:1,transform:"none"}],{duration:700,easing:"ease-out"})
 observer.unobserve(target)
 }
 }))
 all("section,.preview").forEach(s=>observer.observe(s))
}
if(!reduced){
 const counter=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting)return
 const el=entry.target, end=Number(el.textContent), start=performance.now()
 counter.unobserve(el)
 function frame(now){
 const progress=Math.min(1,(now-start)/1100)
 el.textContent=Math.round(end*(1-(1-progress)**3))
 if(progress<1)requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
 }))
 all(".stats strong").forEach(el=>counter.observe(el))
}
