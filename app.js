
const C=window.CONFIG,$=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);

const el=(tag,text,parent)=>{
  const n=document.createElement(tag);
  if(text)n.textContent=text;
  parent?.append(n);
  return n;
};

for(const [k,v] of Object.entries(C.colores))
  document.documentElement.style.setProperty('--'+k,v);

$$('[data-t]').forEach(n=>n.textContent=C[n.dataset.t]);

const photo=(box,src,alt)=>{
  if(!src)return;
  const i=el('img');
  i.src=src;
  i.alt=alt;
  box.replaceChildren(i);
};

$$('[data-foto]').forEach(n=>photo(n,C.fotos[n.dataset.foto],n.dataset.alt));

const form=$('#form'),sel=form.tratamiento;

const treatmentImages=[
  'img/Gemini_Generated_Image_fd34f7dcaeb16a7d.jpeg',
  'img/Gemini_Generated_Image_b662d8dc486e1dd5.jpeg',
  'img/Gemini_Generated_Image_fc937550b6a6446d.jpeg',
  'img/Gemini_Generated_Image_6a4374d8c9c4b43b.jpeg',
  'img/Gemini_Generated_Image_ea9ad47255ba41ed.jpeg',
  'img/Gemini_Generated_Image_fd34f7dcaeb16a7d.jpeg'
];

C.servicios.forEach(([name,desc],index)=>{
  const card=el('li','',$('#services'));
  card.className='treatment-card';

  const media=el('div','',card);
  media.className='treatment-image';

  const img=el('img','',media);
  img.src=treatmentImages[index%treatmentImages.length];
  img.alt='ÁUREA Clínica Dental - '+name;
  img.loading='lazy';

  const content=el('div','',card);
  content.className='treatment-content';

  el('h3',name,content);
  el('p',desc,content);

  const a=el('a','Solicitar valoración',content);
  a.href='#cita';
  a.className='treatment-link';
  a.setAttribute('aria-label','Solicitar valoración para '+name);

  a.onclick=()=>{
    reset();
    sel.value=name;
  };

  el('option',name,sel);
});

C.equipo.forEach(([name,role,src])=>{
  const li=el('li','',$('#team'));
  const p=el('div','Fotografía de muestra pendiente',li);
  p.className='photo arch';
  photo(p,src,name);
  el('h3',name,li);
  el('p',role+' (ficticio)',li);
});

C.faq.forEach(([q,a])=>{
  const d=el('details','',$('#faq'));
  el('summary',q,d);
  el('p',a,d);
});

C.horarios.forEach(h=>{
  el('span',h,$('#hours'));
  el('br','',$('#hours'));
});

$('#phone').textContent=C.telefono||'Teléfono pendiente de sustitución';

const menu=$('#menu'),nav=$('#nav');
const toggle=o=>{
  nav.classList.toggle('open',o);
  menu.setAttribute('aria-expanded',o);
  menu.textContent=o?'Cerrar':'Menú';
};

menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=e=>{
  if(e.target.closest('a'))toggle(false);
};

addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){
    toggle(false);
    menu.focus();
  }
});

const now=new Date();
form.fecha.min=new Date(now-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);

function check(f){
  const v=f.value.trim();
  let m='';

  if(f.required&&!v)m='Completa este campo.';
  else if(f.name==='nombre'&&v.length<2)m='Escribe tu nombre.';
  else if(f.name==='telefono'&&!/^\+?[\d\s()-]+$/.test(v)||f.name==='telefono'&&v.replace(/\D/g,'').length<10)m='Escribe al menos 10 dígitos.';
  else if(f.name==='fecha'&&v<f.min)m='Elige hoy o una fecha posterior.';

  f.parentNode.querySelector('.err')?.remove();
  f.setAttribute('aria-invalid',!!m);

  if(m){
    const s=el('span',m,f.parentNode);
    s.className='err';
    s.setAttribute('role','alert');
  }

  return !m;
}

form.onsubmit=e=>{
  e.preventDefault();
  const bad=[...form.querySelectorAll('[required]')].filter(f=>!check(f));
  if(bad.length)return bad[0].focus();

  $('#summary').textContent=`${form.nombre.value.trim()}, ${sel.value}, fecha preferida: ${form.fecha.value.split('-').reverse().join('/')}.`;
  form.hidden=true;
  $('#done').hidden=false;
  $('#done').focus();
};

function reset(){
  form.reset();
  form.querySelectorAll('.err').forEach(n=>n.remove());
  form.querySelectorAll('[aria-invalid]').forEach(n=>n.removeAttribute('aria-invalid'));
  form.hidden=false;
  $('#done').hidden=true;
}

$('#again').onclick=reset;

$('#wa').onclick=()=>{
  const n=C.whatsapp.replace(/\D/g,'');
  n?window.open(`https://wa.me/${n}?text=${encodeURIComponent('Hola, quiero solicitar una cita.')}`,'_blank','noopener'):$('#wadlg').showModal();
};
