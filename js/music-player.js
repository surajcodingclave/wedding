if(sample){
const audio=new Audio()
audio.preload="none"
audio.loop=true
audio.src="assets/audio/dusk.wav"
$("aside").innerHTML=`<div id="sound" hidden><b>Dusk in Jaipur</b><input aria-label="Track progress" type="range" max="48" value="0" id="seek"><button id="mute"></button><input aria-label="Volume" type="range" id="volume" max="1" step=".01"></div>
<div class="player"><button id="play" aria-label="Play music">♫</button><button aria-label="Music settings" id="settings"><svg width="26" height="24" stroke="currentColor" stroke-width="2"><path d="M2 10v5M7 6v12M12 2v20M17 7v10M22 9v6"/></svg></button></div>`
const prefs=read("dusk",{})
audio.volume=$("#volume").value=prefs.volume??.35
audio.muted=prefs.muted??false
$("#seek").value=prefs.time||0
function persist(){save("dusk",{volume:audio.volume,muted:audio.muted,time:+$("#seek").value})}
function updateMute(){$("#mute").textContent=audio.muted?"Unmute":"Mute"}
updateMute()
$("#mute").onclick=()=>{audio.muted=!audio.muted;updateMute();persist()}
$("#volume").oninput=e=>{audio.volume=+e.target.value;persist()}
$("#settings").onclick=()=>$("#sound").hidden=!$("#sound").hidden
$("#seek").oninput=e=>audio.currentTime=+e.target.value
audio.ontimeupdate=()=>$("#seek").value=audio.currentTime
$("#play").onclick=async()=>{
 if(!audio.paused)return audio.pause()
 try{audio.currentTime=+$("#seek").value;await audio.play()}catch{toast("Music unavailable. Please try again.")}
}
audio.onplay=()=>{$("#play").textContent="Ⅱ";$("#play").ariaLabel="Pause music"}
audio.onpause=()=>{$("#play").textContent="♫";$("#play").ariaLabel="Play music";persist()}
addEventListener("pagehide",persist)
}
