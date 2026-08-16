const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
function section(id){$$(".section").forEach(x=>x.classList.remove("active"));$("#"+id).classList.add("active");$$(".nav").forEach(x=>x.classList.toggle("active",x.dataset.section===id));}
$$(".nav").forEach(x=>x.onclick=()=>section(x.dataset.section));$$("[data-go]").forEach(x=>x.onclick=()=>section(x.dataset.go));
setInterval(()=>$("#clock").textContent=new Date().toLocaleTimeString(),1000);

let tv=null;
function loadChart(symbol){
  const box=$("#tv_chart");box.innerHTML="";
  if(!window.TradingView){box.innerHTML="<p style='padding:20px;color:#8aa'>TradingView is still loading. Refresh if needed.</p>";return}
  tv=new TradingView.widget({autosize:true,symbol:symbol,interval:"15",timezone:"Africa/Nairobi",theme:"dark",style:"1",locale:"en",enable_publishing:false,hide_top_toolbar:false,hide_legend:false,save_image:false,container_id:"tv_chart"});
}
window.addEventListener("load",()=>loadChart("FX:EURUSD"));
$$(".symbol").forEach(b=>b.onclick=()=>{ $$(".symbol").forEach(x=>x.classList.remove("active"));b.classList.add("active"); const s=b.dataset.symbol; const name=b.textContent; $("#followTitle").textContent="Following: "+name; loadChart(s); });

let side="";
$$(".buttons button").forEach(b=>b.onclick=()=>{side=b.dataset.side;$$(".buttons button").forEach(x=>x.style.outline="none");b.style.outline="2px solid white"});
$("#review").onclick=()=>{
 const r=$("#reason").value.trim();
 if(!side){$("#result").innerHTML="<div class='shield'>🛑</div><h3>Trade paused</h3><p>Choose BUY or SELL first.</p>";return}
 if(r.length<15){$("#result").innerHTML="<div class='shield'>🛑</div><h3>Trade paused</h3><p>Your reasoning is not detailed enough. Explain the evidence behind your decision before recording the practice trade.</p>";return}
 $("#result").innerHTML="<div class='shield'>🛡</div><h3>Guardian review</h3><p>Your reasoning can be reviewed as a virtual practice decision. Remember: live market data does not make a future price move certain.</p>";
};

$("#chat").onsubmit=e=>{e.preventDefault();const q=$("#q").value.trim();if(!q)return;const m=$("#messages");m.insertAdjacentHTML("beforeend",`<div class="msg"><p>${escapeHtml(q)}</p></div>`);$("#q").value="";setTimeout(()=>m.insertAdjacentHTML("beforeend",`<div class="msg ai"><b>FOREX AI COACH</b><p>${reply(q)}</p></div>`),400)};
function reply(q){q=q.toLowerCase();if(q.includes("buy")||q.includes("sell"))return"I can help you test the reasoning, but I won't claim certainty about the next move. Check structure, key levels, confirmation, volatility and what evidence would prove your idea wrong.";if(q.includes("support"))return"Treat support as an area to study, not an automatic buy signal. Watch the reaction and the broader market structure.";if(q.includes("mistake")||q.includes("wrong"))return"Start with four questions: What is the trend? What is the key level? What confirms your idea? What would invalidate it?";return"Let's treat this as a lesson: describe the market structure first, then key levels, momentum and confirmation. If the evidence conflicts, waiting can be the best practice decision."}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
