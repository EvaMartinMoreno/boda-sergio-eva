const list=document.getElementById('guests');
const template=document.getElementById('guest-template');
const form=document.getElementById('rsvp-form');
const msg=document.getElementById('message');
const submit=document.getElementById('submit');

function numberGuests(){
  [...list.querySelectorAll('.guest')].forEach((card,i)=>{
    card.querySelector('.number').textContent=i+1;
    card.querySelector('.remove').style.visibility=list.children.length>1?'visible':'hidden';
  });
}
function addGuest(){
  const node=template.content.cloneNode(true),card=node.querySelector('.guest');
  card.querySelector('.remove').onclick=()=>{card.remove();numberGuests();};
  const diet=card.querySelector('[name=diet]'),extra=card.querySelector('.diet-extra');
  diet.onchange=()=>extra.classList.toggle('hidden',diet.value!=='Sí');
  list.append(node);numberGuests();
}
document.getElementById('add').onclick=addGuest;
addGuest();

function value(card,name){
  const el=card.querySelector(`[name="${name}"]`);
  return el ? el.value.trim() : '';
}
form.addEventListener('submit',async e=>{
  e.preventDefault();msg.className='';msg.textContent='';
  if(!form.reportValidity())return;
  const url=window.WEDDING_CONFIG?.googleAppsScriptUrl?.trim();
  if(!url){msg.textContent='El formulario todavía no está conectado. Nos falta configurar Google Sheets.';msg.className='error';return;}
  const guests=[...list.querySelectorAll('.guest')].map(card=>({
    fullName:value(card,'fullName'),
    diet:value(card,'diet'),
    dietDetails:value(card,'dietDetails'),
    accessibility:value(card,'accessibility'),
    accommodation:value(card,'accommodation'),
    stayDays:[...card.querySelectorAll('[name=stayDays]:checked')].map(x=>x.value).join(', '),
    song:value(card,'song'),
    notes:value(card,'notes')
  }));
  const payload={
    contactName:form.elements.contactName.value.trim(),
    email:form.elements.email.value.trim(),
    phone:form.elements.phone.value.trim(),
    groupName:form.elements.groupName.value.trim(),
    guests
  };
  submit.disabled=true;submit.textContent='ENVIANDO INSCRIPCIÓN…';
  try{
    await fetch(url,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});
    msg.textContent='¡Inscripción enviada! Gracias por confirmar. Nos vemos en la meta.';
    msg.className='success';form.reset();list.innerHTML='';addGuest();
  }catch(err){
    msg.textContent='No se ha podido enviar. Comprueba tu conexión o contacta con los novios.';
    msg.className='error';
  }finally{submit.disabled=false;submit.textContent='CONFIRMAR MI INSCRIPCIÓN';}
});

