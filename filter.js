(() => {
 const form=document.getElementById('filters');if(!form)return;
 const fields={day:form.elements.namedItem('day'),format:form.elements.namedItem('format')};
 const sessions=[...document.querySelectorAll('.session')], count=document.getElementById('count'), none=document.getElementById('none');
 const allowed={};for(const k of Object.keys(fields)) allowed[k]=new Set([...fields[k].options].map(x=>x.value));
 const params=new URLSearchParams(location.search);
 for(const k of Object.keys(fields)){const v=params.get(k)||''; fields[k].value=allowed[k].has(v)?v:'';}
 function update(sync){
  let show=0;
  const motion=sync&&typeof window!=='undefined'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(const s of sessions){
   const hidden=Object.keys(fields).some(k=>fields[k].value&&fields[k].value!==s.dataset[k]);
   const returning=s.hidden&&!hidden;
   s.hidden=hidden;
   if(!hidden){
    if(returning&&motion&&s.animate)s.animate([{clipPath:'inset(0 0 100% 0)',opacity:.5},{clipPath:'inset(0)',opacity:1}],{duration:470,easing:'cubic-bezier(.25,.7,.35,1)'});
    show++;
   }
  }
  count.textContent=show+' '+(show===1?'session':'sessions');none.hidden=show!==0;
  if(sync){const q=new URLSearchParams();for(const k of Object.keys(fields)) if(fields[k].value)q.set(k,fields[k].value);history.replaceState(null,'',location.pathname+(q.size?'?'+q.toString():'')+location.hash);}
 }
 form.addEventListener('submit',e=>e.preventDefault());
 form.addEventListener('change',()=>update(true));
 form.addEventListener('reset',e=>{e.preventDefault();for(const field of Object.values(fields))field.value='';update(true);});
 update(false);
})();


const printDesk = document.querySelector("[data-print-desk]");
if (printDesk) {
  const dates = [...printDesk.querySelectorAll("[data-print-day]")];
  const proofs = [...printDesk.querySelectorAll("[data-print-proof]")];
  function showProof(current) {
    dates.forEach(date => date.setAttribute("aria-pressed", String(current === date)));
    proofs.forEach(proof => {
      const active = proof.dataset.printProof === current.dataset.printDay;
      proof.hidden = !active;
      if (active && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && proof.animate) {
        proof.animate([{ clipPath: "inset(0 0 100% 0)", opacity: .4 }, { clipPath: "inset(0)", opacity: 1 }], { duration: 510, easing: "cubic-bezier(.25,.7,.35,1)" });
      }
    });
  }
  dates.forEach(date => {
    date.setAttribute("role", "button");
    date.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showProof(date);
    });
    date.addEventListener("keydown", event => {
      if (event.key !== " ") return;
      event.preventDefault();
      showProof(date);
    });
  });
  showProof(dates[0]);
}
