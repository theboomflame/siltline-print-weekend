(() => {
 const form=document.getElementById('filters');if(!form)return;
 const fields={day:form.elements.namedItem('day'),format:form.elements.namedItem('format')};
 const sessions=[...document.querySelectorAll('.session')], count=document.getElementById('count'), none=document.getElementById('none');
 const allowed={};for(const k of Object.keys(fields)) allowed[k]=new Set([...fields[k].options].map(x=>x.value));
 const params=new URLSearchParams(location.search);
 for(const k of Object.keys(fields)){const v=params.get(k)||''; fields[k].value=allowed[k].has(v)?v:'';}
 function update(sync){
  let show=0;
  for(const s of sessions){s.hidden=Object.keys(fields).some(k=>fields[k].value && fields[k].value!==s.dataset[k]);if(!s.hidden)show++;}
  count.textContent=show+' '+(show===1?'session':'sessions');none.hidden=show!==0;
  if(sync){const q=new URLSearchParams();for(const k of Object.keys(fields)) if(fields[k].value)q.set(k,fields[k].value);history.replaceState(null,'',location.pathname+(q.size?'?'+q.toString():'')+location.hash);}
 }
 form.addEventListener('submit',e=>e.preventDefault());
 form.addEventListener('change',()=>update(true));
 form.addEventListener('reset',e=>{e.preventDefault();for(const field of Object.values(fields))field.value='';update(true);});
 update(false);
})();

