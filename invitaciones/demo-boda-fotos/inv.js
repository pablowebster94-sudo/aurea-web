/* Motor de invitaciones AUREA.
   Cada invitación define window.INV con sus datos y este archivo dibuja la página completa.
   Enlace personalizado por invitado: ?para=Familia%20López&pases=3 */
(function(){
const C=window.INV;
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const [Y,M,D,h,mi]=C.fecha,fecha=new Date(Y,M-1,D,h,mi);
const lim=new Date(C.limite[0],C.limite[1]-1,C.limite[2]);
const hora=(H,m)=>`${(H%12)||12}:${String(m).padStart(2,'0')} ${H<12?'a. m.':'p. m.'}`;
const q=new URLSearchParams(location.search);
const para=(q.get('para')||(C.ejemplo&&C.ejemplo.para)||'').trim().slice(0,80);
const pases=Math.min(20,Math.max(0,parseInt(q.get('pases')||(C.ejemplo&&C.ejemplo.pases),10)||0));

/* Iconos */
const IC={
 vestido:'<path d="M18 5h12l2 9-4 4 8 25H12l8-25-4-4 2-9Z"/><path d="M20 18h8"/>',
 sobre:'<rect x="7" y="14" width="34" height="24" rx="2"/><path d="m7 16 17 13 17-13"/>',
 menu:'<circle cx="24" cy="26" r="12"/><circle cx="24" cy="26" r="7"/><path d="M6 12v28M4 12v7a2 2 0 0 0 4 0v-7M42 12c-3 2-4 7-4 12h4v16"/>',
 corazon:'<path d="M24 40S8 30 8 19a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 11-16 21-16 21Z"/>',
 manos:'<path d="M14 30c-4-4-6-10-2-12s7 4 10 8M34 30c4-4 6-10 2-12s-7 4-10 8"/><path d="M12 32h24l-3 8H15Z"/>',
 regalo:'<rect x="8" y="18" width="32" height="22" rx="2"/><path d="M6 12h36v6H6zM24 12v28M24 12c-4-8-12-6-10-1 1 3 10 1 10 1Zm0 0c4-8 12-6 10-1-1 3-10 1-10 1Z"/>',
 birrete:'<path d="M24 10 44 18 24 26 4 18Z"/><path d="M12 22v9c0 4 24 4 24 0v-9M40 20v10"/>'
};
const icon=k=>`<svg class="ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true">${IC[k]||IC.corazon}</svg>`;

/* Ilustraciones de portada, en trazo dorado sobre una mancha de acuarela */
const ILUS={
 anillos:`<circle cx="84" cy="138" r="40"/><circle cx="118" cy="138" r="40"/><path d="M118 98l-10-10 10-12 10 12Z" fill="var(--gold)" fill-opacity=".35"/><path d="M108 88h20M113 76l-5 12 10 10 10-10-5-12"/>`,
 caliz:`<circle cx="100" cy="50" r="20"/><path d="M100 38v24M88 50h24"/><path d="M100 22v-8M100 86v-4M72 50h-8M136 50h-8M80 30l-6-6M120 30l6-6M80 70l-6 6M120 70l6 6" opacity=".7"/><path d="M68 96h64c0 34-14 48-32 50-18-2-32-16-32-50Z"/><path d="M100 146v34M76 198c4-12 44-12 48 0Z"/><path d="M40 210c2-50 6-80 14-110M160 210c-2-50-6-80-14-110"/><g fill="var(--gold)" fill-opacity=".3"><ellipse cx="50" cy="120" rx="5" ry="10" transform="rotate(-20 50 120)"/><ellipse cx="60" cy="140" rx="5" ry="10" transform="rotate(20 60 140)"/><ellipse cx="47" cy="155" rx="5" ry="10" transform="rotate(-20 47 155)"/><ellipse cx="150" cy="120" rx="5" ry="10" transform="rotate(20 150 120)"/><ellipse cx="140" cy="140" rx="5" ry="10" transform="rotate(-20 140 140)"/><ellipse cx="153" cy="155" rx="5" ry="10" transform="rotate(20 153 155)"/></g>`,
 birrete:`<path d="M100 72 172 100 100 128 28 100Z" fill="var(--gold)" fill-opacity=".18"/><path d="M60 114v30c0 16 80 16 80 0v-30"/><path d="M100 100l48 12v40"/><path d="M144 152h8v18h-8Z" fill="var(--gold)" fill-opacity=".4"/><rect x="46" y="184" width="108" height="26" rx="13"/><path d="M64 184v26M136 184v26"/><circle cx="100" cy="197" r="7" fill="var(--gold)" fill-opacity=".4"/><path d="M96 204l-6 16 10-6 10 6-6-16"/>`,
 paloma:`<path d="M34 142c16-4 30-6 46-6 10-12 26-18 42-14 8-10 20-12 30-6-6 2-8 6-8 10 8 2 14 6 18 12-12-2-22 0-30 6-14 12-40 18-70 14 8-4 14-8 18-12-16 0-30-2-46-4Z" fill="var(--gold)" fill-opacity=".16"/><path d="M84 136c-8-30 4-62 34-82-2 26 2 46-6 70M98 132c6-26 26-46 56-54-10 18-14 34-26 48"/><circle cx="138" cy="118" r="2.4" fill="var(--gold)"/><path d="M154 122l12 4"/><path d="M166 128c8 10 12 22 12 34"/><g fill="var(--gold)" fill-opacity=".35"><ellipse cx="172" cy="138" rx="4" ry="8" transform="rotate(-30 172 138)"/><ellipse cx="180" cy="150" rx="4" ry="8" transform="rotate(30 180 150)"/><ellipse cx="174" cy="160" rx="4" ry="8" transform="rotate(-30 174 160)"/></g><path d="M60 196c20-10 60-10 80 0M72 212c16-6 40-6 56 0" opacity=".6"/>`,
 globo:`<path d="M100 40c32 0 48 26 42 54-5 24-26 38-42 44-16-6-37-20-42-44-6-28 10-54 42-54Z" fill="var(--gold)" fill-opacity=".14"/><path d="M100 40c-14 20-16 66 0 98M100 40c14 20 16 66 0 98"/><path d="M84 136l6 24M116 136l-6 24"/><rect x="88" y="160" width="24" height="18" rx="3"/><path d="M30 206c0-10 14-14 22-8 4-12 24-12 28 0 8-4 18 2 16 8ZM120 196c0-8 10-11 16-6 3-9 18-9 21 0 6-3 13 2 12 6Z" fill="var(--paper)"/><path d="M150 58l4 8 8 4-8 4-4 8-4-8-8-4 8-4Z" fill="var(--gold)" fill-opacity=".5"/>`,
 corona:''
};

/* Flores de acuarela */
const R0=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,s=(s+Math.imul(s^s>>>7,61|s))^s,((s^s>>>14)>>>0)/4294967296));
const F=C.flores,pick=(R,a)=>a[Math.floor(R()*a.length)];
function cluster(R,cx,cy,r,pal,n){let o='';for(let i=0;i<n;i++){const t=R()*6.283,d=Math.sqrt(R())*r;
  o+=`<use href="#flo" color="${pick(R,pal)}" opacity="${(.55+R()*.4).toFixed(2)}" transform="translate(${(cx+Math.cos(t)*d).toFixed(1)} ${(cy+Math.sin(t)*d*.9).toFixed(1)}) rotate(${Math.floor(R()*90)}) scale(${(.8+R()*.7).toFixed(2)})"/>`}return o}
function leaves(R,cx,cy,n){let o='';for(let i=0;i<n;i++){const a=R()*360,s=.9+R()*.9;o+=`<use href="#leaf" fill="${pick(R,F.leaf)}" opacity=".8" transform="translate(${cx} ${cy}) rotate(${a.toFixed(0)}) scale(${s.toFixed(2)})"/>`}return o}
const wash=(cx,cy,r,col)=>`<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*.8}" fill="${col}" opacity=".22"/>`;
function rose(R,x,y,s,pal){return pal&&pal.length?`<use href="#rose" color="${pick(R,pal)}" transform="translate(${x} ${y}) rotate(${Math.floor(R()*72)}) scale(${(s*(.9+R()*.2)).toFixed(2)})"/>`:''}
function bouquet(seed){const R=R0(seed);let g=leaves(R,150,150,12);
  if(F.h&&F.h.length)for(const [x,y,r] of [[104,122,38],[200,186,36],[186,92,26]])g+=wash(x,y,r*1.1,F.h[0])+cluster(R,x,y,r,F.h,Math.round(r*1.4));
  if(F.berry)for(let i=0;i<14;i++){const t=R()*6.283,d=95+R()*35;g+=`<circle cx="${(150+Math.cos(t)*d).toFixed(1)}" cy="${(150+Math.sin(t)*d*.85).toFixed(1)}" r="${(2+R()*2.5).toFixed(1)}" fill="${pick(R,F.berry)}" opacity=".85"/>`}
  for(const [x,y,s,k] of [[150,150,2.6,'r1'],[196,128,2.1,'r2'],[112,176,2.2,'r1'],[160,200,1.8,'r2'],[226,170,1.6,'r1'],[90,100,1.5,'r2'],[132,108,1.7,'r1']])g+=rose(R,x,y,s,F[k]);
  return `<g filter="url(#wc)">${g}</g>`}
function sprig(seed){const R=R0(seed);let g='';
  for(let i=0;i<6;i++){const up=i%2?-1:1;g+=`<use href="#leaf" fill="${F.leaf[i%F.leaf.length]}" opacity=".75" transform="translate(150 84) rotate(${i<3?180+up*18+i*8:-up*18-(i-3)*8}) translate(${10+i%3*22} 0) scale(.8)"/>`}
  if(F.h&&F.h.length)g+=wash(150,84,26,F.h[0])+cluster(R,138,88,22,F.h,26);
  g+=rose(R,160,80,1.7,F.r1)+rose(R,128,74,1.2,F.r2);
  if(F.berry&&!(F.r1||[]).length)for(let i=0;i<7;i++)g+=`<circle cx="${(120+R()*60).toFixed(0)}" cy="${(70+R()*28).toFixed(0)}" r="${(2.5+R()*2).toFixed(1)}" fill="${pick(R,F.berry)}"/>`;
  return `<g filter="url(#wc)">${g}</g>`}
function wreath(){const R=R0(77);let g='';
  for(let i=0;i<40;i++){const a=i/40*360,x=100+Math.cos(a*Math.PI/180)*62,y=124+Math.sin(a*Math.PI/180)*62;g+=`<use href="#leaf" fill="${pick(R,F.leaf)}" opacity=".85" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a+90+(R()*50-25)).toFixed(0)}) scale(${(.55+R()*.3).toFixed(2)}) translate(-24 0)"/>`}
  for(let i=0;i<18;i++){const a=R()*6.283,d=56+R()*14;g+=`<circle cx="${(100+Math.cos(a)*d).toFixed(1)}" cy="${(124+Math.sin(a)*d).toFixed(1)}" r="${(3+R()*2.5).toFixed(1)}" fill="${pick(R,F.berry)}"/>`}
  g+=`<path d="M100 186c-14-14-36-14-34 0 2 10 22 6 34 0Zm0 0c14-14 36-14 34 0-2 10-22 6-34 0Z" fill="${F.r1[0]}"/><path d="M100 186l-12 26M100 186l12 26" stroke="${F.r1[0]}" stroke-width="5" fill="none"/><circle cx="100" cy="186" r="6" fill="${F.r1[1]||F.r1[0]}"/>`;
  return `<g filter="url(#wc)">${g}</g><g fill="none" stroke="var(--gold)" stroke-width="1.6"><circle cx="100" cy="124" r="40" opacity=".5"/><path d="M100 98v8M92 106h16M100 84l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8Z" stroke-linejoin="round"/></g>`}

/* Página */
const nm=C.nombre.length>14?'nm long':'nm';
const cuenta=C.obsequio&&C.obsequio.cuenta;
const portada=C.foto&&C.arco
 ?`<div class="arch foto"><img src="${esc(C.foto)}" alt="${esc(C.fotoAlt||C.nombre)}"><svg class="fl b" viewBox="0 0 300 300" aria-hidden="true">${bouquet(37)}</svg><svg class="fl a" viewBox="0 0 300 300" aria-hidden="true">${bouquet(5)}</svg></div>`
 :C.foto
 ?`<div class="ph"><img src="${esc(C.foto)}" alt="${esc(C.nombre)}"><svg class="fl b" viewBox="0 0 300 300">${bouquet(37)}</svg><svg class="fl a" viewBox="0 0 300 300">${bouquet(5)}</svg></div>`
 :`<div class="arch"><svg class="il" viewBox="0 0 200 240" role="img" aria-label="Ilustración de ${esc(C.tipo)}"><ellipse cx="100" cy="130" rx="78" ry="70" fill="${F.h&&F.h.length?F.h[0]:F.leaf[0]}" opacity=".22" filter="url(#wc)"/>${C.ilus==='corona'?wreath():`<g fill="none" stroke="var(--gold)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ILUS[C.ilus]}</g>`}</svg><svg class="fl b" viewBox="0 0 300 300">${bouquet(37)}</svg><svg class="fl a" viewBox="0 0 300 300">${bouquet(5)}</svg></div>`;

const G=C.galeria&&C.galeria.fotos&&C.galeria.fotos.length?C.galeria:null;
const flecha=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg>`;
const galeria=G?`<section class="gal">
  <h2>${esc(G.t||'Nuestros momentos')}</h2>
  ${G.txt?`<p class="gtxt">${esc(G.txt)}</p>`:''}
  <div class="gs" id="gs" tabindex="0" role="group" aria-label="Galería de fotos, desliza para ver más">${G.fotos.map((f,i)=>`<button class="gf" data-i="${i}" aria-label="Ampliar foto ${i+1}: ${esc(f.alt)}"><img src="${esc(f.src)}" alt="" width="4" height="5" decoding="async"></button>`).join('')}</div>
  <div class="gn"><button id="gp" aria-label="Foto anterior">${flecha(-1)}</button><div class="gd" id="gd" aria-hidden="true">${G.fotos.map(()=>'<i></i>').join('')}</div><button id="gx" aria-label="Foto siguiente">${flecha(1)}</button></div>
  <p class="gtip">Toca una foto para verla en grande</p>
</section>`:'';
const visor=G?`<dialog id="vis" aria-label="Foto ampliada"><img id="vi" alt=""><button id="vc" class="vb" aria-label="Cerrar"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><button id="va" class="vb" aria-label="Foto anterior">${flecha(-1)}</button><button id="vs" class="vb" aria-label="Foto siguiente">${flecha(1)}</button><p id="vn"></p></dialog>`:'';

let html=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="wc" x="-25%" y="-25%" width="150%" height="150%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="10" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation=".8" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.1 1.35" result="ga"/><feComposite in="b" in2="ga" operator="in"/></filter>
<g id="flo"><g fill="currentColor"><ellipse cx="0" cy="-4.3" rx="3.5" ry="4.5"/><ellipse cx="0" cy="-4.3" rx="3.5" ry="4.5" transform="rotate(90)"/><ellipse cx="0" cy="-4.3" rx="3.5" ry="4.5" transform="rotate(180)"/><ellipse cx="0" cy="-4.3" rx="3.5" ry="4.5" transform="rotate(270)"/></g><circle r="1.2" fill="#fff" opacity=".75"/></g>
<g id="rose"><g fill="currentColor"><ellipse cx="0" cy="-6" rx="6.5" ry="5.2"/><ellipse cx="0" cy="-6" rx="6.5" ry="5.2" transform="rotate(72)"/><ellipse cx="0" cy="-6" rx="6.5" ry="5.2" transform="rotate(144)"/><ellipse cx="0" cy="-6" rx="6.5" ry="5.2" transform="rotate(216)"/><ellipse cx="0" cy="-6" rx="6.5" ry="5.2" transform="rotate(288)"/><circle r="5.6"/></g><circle r="5.2" fill="#000" opacity=".16"/><path d="M-3 1C-4-3 1-5 3-2 4 1 1 3-1 1-2-1 0-2 1-1" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="1.1"/></g>
<g id="leaf"><path d="M0 0C10-13 34-13 48 0 34 10 10 10 0 0Z"/><path d="M2 0H44" stroke="#fff" stroke-opacity=".35" stroke-width="1" fill="none"/></g>
</defs></svg>
${C.demo?'<div class="demo">Invitación de muestra</div>':''}
<div id="env"><div class="envc">
  <svg class="fl a" viewBox="0 0 300 300">${bouquet(11)}</svg><svg class="fl b" viewBox="0 0 300 300">${bouquet(23)}</svg>
  <p class="para">${para?'Para':'Tienes una invitación'}</p>
  <p class="quien">${esc(para||C.nombre)}</p>
  <p class="para">${pases?(pases===1?'Hemos reservado 1 pase para ti':`Hemos reservado ${pases} pases para ti`):esc(C.kicker)}</p>
  <button class="seal${C.sello.length>1?' sm':''}" id="abrir" aria-label="Abrir invitación">${esc(C.sello)}</button>
  <small>Toca el sello para abrir</small>
</div></div>
<main class="card">
<section class="hero">${portada}
  <p class="kick">${esc(C.kicker)}</p>
  <h1 class="script ${nm}">${esc(C.nombre)}</h1>
  ${C.ap?`<p class="ap">${esc(C.ap)}</p>`:''}
  ${C.sub?`<p class="sub">${esc(C.sub)}</p>`:''}
</section>
<section>
  <svg class="fl sprig" viewBox="0 0 300 168">${sprig(2)}</svg>
  <p class="msg">${esc(C.mensaje)}</p>
  ${C.firma?`<p class="firma">${esc(C.firma)}</p>`:''}
</section>
${galeria}
<section>
  <h2>Reserva la fecha</h2>
  <div class="fecha"><span>${DIA[fecha.getDay()]}</span><b>${fecha.getDate()}</b><span>${MES[fecha.getMonth()]}</span></div>
  <div class="cal" id="cal"></div>
  <p style="margin-top:30px;color:var(--soft)">Faltan</p>
  <div class="cd" id="cd"></div>
  <a class="btn o agcal" id="gcal" target="_blank" rel="noopener">Agregar a mi calendario</a>
</section>
<section class="tint">
  <svg class="fl sprig" viewBox="0 0 300 168">${sprig(6)}</svg>
  <div class="lugs">${C.lugares.map(l=>`<div class="lug"><h3>${esc(l.t)}</h3><p class="n">${esc(l.n)}</p><p class="d">${esc(l.d)}</p><p class="h">${esc(l.h)}</p>
    <div class="bts"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.q)}">Ver en Google Maps</a><a class="btn o" target="_blank" rel="noopener" href="https://waze.com/ul?q=${encodeURIComponent(l.q)}">Waze</a></div></div>`).join('')}</div>
</section>
${C.itin&&C.itin.length?`<section><h2>Itinerario</h2><div class="tl">${C.itin.map(([a,b])=>`<b>${esc(a)}</b><span>${esc(b)}</span>`).join('')}</div></section>`:''}
<section${C.itin&&C.itin.length?' class="tint"':''}>
  <div class="duo">
    ${(C.bloques||[]).map(b=>`<div>${icon(b.ic)}<h3>${esc(b.t)}</h3>${b.txt?`<p>${esc(b.txt)}</p>`:''}${b.items?`<ul class="lst">${b.items.map(([k,v])=>`<li>${k?`<b>${esc(k)}</b>`:''}${esc(v)}</li>`).join('')}</ul>`:''}</div>`).join('')}
    ${C.vest?`<div>${icon('vestido')}<h3>Código de vestimenta</h3><p>${esc(C.vest.t)}</p>${C.vest.hint?`<p class="hint">${esc(C.vest.hint)}</p>`:''}</div>`:''}
    ${C.obsequio?`<div>${icon(C.obsequio.ic||'sobre')}<h3>${esc(C.obsequio.t||'Obsequio')}</h3><p>${esc(C.obsequio.txt)}</p>${cuenta?`<button class="btn o" id="cuentaBtn" style="margin-top:14px" aria-expanded="false" aria-controls="cuenta">Ver cuenta</button><div id="cuenta" hidden><div class="cta">${esc(cuenta)}</div><button class="btn" id="copiar" style="margin-top:10px">Copiar datos</button></div>`:''}</div>`:''}
  </div>
</section>
<section class="tint">
  <h2>Confirma tu asistencia</h2>
  <p class="lim">Por favor confírmanos hasta el ${lim.getDate()} de ${MES[lim.getMonth()]}.</p>
  ${pases?`<div class="res"><b>${esc(para||'Para ti')}</b>${pases===1?'1 pase reservado':pases+' pases reservados'}</div>`:''}
  <div class="frm">
    <label for="nombre">Tu nombre</label><input id="nombre" autocomplete="name" placeholder="Nombre y apellido" value="${esc(para)}">
    <label for="pases">Asistiremos</label><select id="pases">${Array.from({length:pases||C.maxPases||4},(_,i)=>`<option value="${i+1}">${i?(i+1)+' personas':'1 persona'}</option>`).join('')}</select>
    <a class="btn" id="wa" target="_blank" rel="noopener">Confirmar por WhatsApp</a>
  </div>
  <a class="no" id="wano" target="_blank" rel="noopener">No podré asistir</a>
  <div id="prev" aria-live="polite"></div>
</section>
<section class="fin">
  <p class="script" style="font-size:62px">${esc(C.cierre||'Te esperamos')}</p>
  <svg class="fl" viewBox="0 0 300 300">${bouquet(17)}</svg>
  <p class="sig">AUREA, invitaciones digitales</p>
  ${C.musicaCredito?`<p class="cred">${esc(C.musicaCredito)}</p>`:''}
</section>
</main>${visor}${C.musica?`<button id="music" aria-label="Pausar música" aria-pressed="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path class="tch" d="M3 3l18 18"/></svg></button><audio id="aud" src="${esc(C.musica)}" loop preload="auto"></audio>`:''}`;
document.body.insertAdjacentHTML('afterbegin',html);
const $=id=>document.getElementById(id);

/* Galería: se desliza con el dedo, con las flechas o con el teclado; al tocar una foto se abre completa */
if(G){const gs=$('gs'),fs=[...gs.children],ds=[...$('gd').children],n=fs.length;let act=0,ver=0;
  const cerca=()=>{const m=gs.scrollLeft+gs.clientWidth/2;let b=0,bd=1e9;fs.forEach((f,i)=>{const d=Math.abs(f.offsetLeft-gs.offsetLeft+f.offsetWidth/2-m);if(d<bd){bd=d;b=i}});return b};
  const pinta=()=>{act=cerca();ds.forEach((d,i)=>d.classList.toggle('on',i===act));$('gp').disabled=act===0;$('gx').disabled=act===n-1};
  const ir=i=>{const f=fs[Math.max(0,Math.min(n-1,i))];gs.scrollTo({left:f.offsetLeft-gs.offsetLeft-(gs.clientWidth-f.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
  gs.addEventListener('scroll',()=>requestAnimationFrame(pinta),{passive:true});addEventListener('resize',pinta);pinta();
  $('gp').onclick=()=>ir(act-1);$('gx').onclick=()=>ir(act+1);
  gs.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();ir(act+1)}if(e.key==='ArrowLeft'){e.preventDefault();ir(act-1)}});
  const v=$('vis'),pon=i=>{ver=(i+n)%n;$('vi').src=G.fotos[ver].src;$('vi').alt=G.fotos[ver].alt;$('vn').textContent=`${ver+1} de ${n}`};
  fs.forEach((f,i)=>f.onclick=()=>{pon(i);v.showModal()});
  $('vc').onclick=()=>v.close();$('va').onclick=()=>pon(ver-1);$('vs').onclick=()=>pon(ver+1);
  v.addEventListener('close',()=>ir(ver));v.addEventListener('click',e=>{if(e.target===v)v.close()});
  v.addEventListener('keydown',e=>{if(e.key==='ArrowRight')pon(ver+1);if(e.key==='ArrowLeft')pon(ver-1)});
  let x0=null;v.addEventListener('touchstart',e=>{x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
  v.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>45)pon(ver+(dx<0?1:-1))},{passive:true})}

/* Calendario y cuenta regresiva */
let c=['L','M','M','J','V','S','D'].map(x=>`<i>${x}</i>`).join('');
const ini=(new Date(Y,M-1,1).getDay()+6)%7,dim=new Date(Y,M,0).getDate();
c+='<u></u>'.repeat(ini);for(let k=1;k<=dim;k++)c+=`<u${k===D?' class="on"':''}>${k}</u>`;
$('cal').innerHTML=c;
$('cd').innerHTML=['días','horas','min','seg'].map(t=>`<div><b>00</b><small>${t}</small></div>`).join('');
const nums=$('cd').querySelectorAll('b');
const tick=()=>{const s=Math.max(0,Math.floor((fecha-new Date())/1000));[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60].forEach((n,i)=>nums[i].textContent=String(n).padStart(2,'0'))};
tick();setInterval(tick,1000);
const p2=n=>String(n).padStart(2,'0'),st=`${Y}${p2(M)}${p2(D)}T${p2(h)}${p2(mi)}00`,en=new Date(fecha.getTime()+5*3600e3),et=`${en.getFullYear()}${p2(en.getMonth()+1)}${p2(en.getDate())}T${p2(en.getHours())}${p2(en.getMinutes())}00`;
$('gcal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(C.tipo+': '+C.nombre)+'&dates='+st+'/'+et+'&ctz=America/Guayaquil&location='+encodeURIComponent(C.lugares[C.lugares.length-1].q);

/* Obsequio */
if(cuenta){$('cuentaBtn').onclick=e=>{const o=$('cuenta').hidden;$('cuenta').hidden=!o;e.currentTarget.setAttribute('aria-expanded',o)};
  $('copiar').onclick=e=>{const b=e.currentTarget;try{navigator.clipboard.writeText(cuenta).then(()=>b.textContent='Datos copiados',()=>b.textContent='Mantén presionado el texto para copiarlo')}catch(_){b.textContent='Mantén presionado el texto para copiarlo'}}}

/* Confirmación */
$('pases').value=String(pases||1);
const txt=si=>{const n=$('nombre').value.trim()||'(tu nombre)',k=$('pases').value,de=pases?` de los ${pases} pases reservados`:'';
  return si?`Hola, soy ${n}. Confirmo mi asistencia a ${C.evento}: asistiremos ${k} ${k==='1'?'persona':'personas'}${de}. ¡Gracias por la invitación!`:`Hola, soy ${n}. Lamentablemente no podré asistir a ${C.evento}. ¡Les deseo un día hermoso!`};
const upd=()=>{if(C.whatsapp){$('wa').href='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(txt(1));$('wano').href='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(txt(0))}else{$('wa').href='#';$('wano').href='#'}};
$('nombre').addEventListener('input',upd);$('pases').addEventListener('change',upd);upd();
const send=si=>e=>{if(!$('nombre').value.trim()){e.preventDefault();$('nombre').focus();$('nombre').placeholder='Escribe tu nombre para confirmar';return}
  if(!C.whatsapp){e.preventDefault();$('prev').innerHTML=`<div class="prev">${esc(txt(si))}<small>Así llega la confirmación al WhatsApp de los anfitriones. En esta muestra no se envía nada.</small></div>`}};
$('wa').addEventListener('click',send(1));$('wano').addEventListener('click',send(0));
/* Música: empieza al tocar el sello, se silencia con el botón y se detiene si se sale de la página */
let suena=()=>{};
if(C.musica){const a=$('aud'),mb=$('music');let quiere=false;a.volume=.7;
  const ver=()=>{const on=!a.paused;mb.classList.toggle('off',!on);mb.setAttribute('aria-pressed',on);mb.setAttribute('aria-label',on?'Silenciar música':'Activar música')};
  suena=()=>{quiere=true;const r=a.play();if(r)r.catch(()=>{quiere=false;ver()})};
  a.addEventListener('play',ver);a.addEventListener('pause',ver);ver();
  mb.onclick=()=>{if(a.paused)suena();else{quiere=false;a.pause()}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)a.pause();else if(quiere)suena()})}
$('abrir').onclick=()=>{$('env').classList.add('off');scrollTo(0,0);suena()};
})();
