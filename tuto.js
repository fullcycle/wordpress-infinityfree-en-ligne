"use strict";
const CLE="wp-infinityfree";
let etat={};try{etat=JSON.parse(localStorage.getItem(CLE))||{}}catch{}
const garde=()=>{try{localStorage.setItem(CLE,JSON.stringify(etat))}catch{}};
document.querySelectorAll("input[data-k]").forEach(c=>{
  const maj=()=>c.closest(".etape").classList.toggle("faite",c.checked);
  c.checked=!!etat[c.dataset.k];maj();
  c.addEventListener("change",()=>{if(c.checked)etat[c.dataset.k]=1;else delete etat[c.dataset.k];garde();maj()});
});
const page=document.body.dataset.page;
if(page!=="index"){etat["vu:"+page]=1;garde()}
function sommaire(){
  let suite=null,commence=false;
  document.querySelectorAll("a[data-c]").forEach(a=>{
    const s=a.dataset.c,n=+a.dataset.n,f=Object.keys(etat).filter(k=>k.startsWith(s+":")).length;
    const fini=n?f>=n:!!etat["vu:"+s];
    if(f||etat["vu:"+s])commence=true;
    a.classList.toggle("fini",fini);
    a.querySelector(".av").textContent=fini?"terminé":f?f+" sur "+n+(f>1?" étapes faites":" étape faite"):"";
    if(!fini&&!suite)suite=a;
  });
  const go=document.getElementById("go");
  if(suite)go.href=suite.getAttribute("href");
  go.textContent=commence?"Reprendre":"Commencer";
}
if(page==="index"){
  sommaire();
  window.addEventListener("pageshow",()=>{try{etat=JSON.parse(localStorage.getItem(CLE))||etat}catch{}sommaire()});
  document.getElementById("raz").addEventListener("click",()=>{etat={};garde();sommaire()});
}
document.querySelectorAll(".quiz").forEach(q=>{
  const bs=[...q.querySelectorAll("button")],r=q.querySelector(".ret");
  bs.forEach((b,i)=>b.addEventListener("click",()=>{
    bs.forEach(x=>x.classList.remove("bon","non"));
    const ok=i===+q.dataset.ok;b.classList.add(ok?"bon":"non");
    r.textContent=ok?"Oui ! "+r.dataset.ex:"Pas tout à fait. Relis la question et essaie encore.";
  }));
});
const vue=document.getElementById("vue"),grande=vue.querySelector("img");
document.querySelectorAll(".zoom").forEach(a=>a.addEventListener("click",e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();grande.src=a.href;grande.alt=a.querySelector("img").alt;vue.showModal();
}));
document.getElementById("fermer").addEventListener("click",()=>vue.close());
vue.addEventListener("click",e=>{if(e.target.className==="defile")vue.close()});
