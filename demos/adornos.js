// Line drawings that dress up a business page's header: a scroll in each top corner and a frame of rings and a
// crown of drawings around the logo. A business picks a set with "estilo.adornos" and the line color with
// "estilo.trazo" (see negocios/LEEME.md).
const Adornos=(()=>{
  // Each drawing fits a 48x48 box and is only strokes, so one color draws it.
  const I={
    taza:'<path d="M10 21h22v7a10 10 0 0 1-10 10h-2a10 10 0 0 1-10-10z"/><path d="M32 24h3a4 4 0 0 1 0 8h-3.5"/><path d="M6 42h30"/><path d="M15 9c-2 3 2 5 0 8M21 7c-2 3 2 5 0 8M27 9c-2 3 2 5 0 8"/>',
    grano:'<g transform="rotate(30 24 24)"><ellipse cx="24" cy="24" rx="10" ry="15"/><path d="M24 9c-5 7 5 23 0 30"/></g>',
    croissant:'<path d="M5 31c3-11 12-18 19-18s16 7 19 18c-4 2-8 1-10-1-2 4-6 6-9 6s-7-2-9-6c-2 2-6 3-10 1z"/><path d="M16 16l4 14M24 13v17M32 16l-4 14"/>',
    cupcake:'<path d="M12 26l4 15h16l4-15"/><path d="M19 26l1 15M24 26v15M29 26l-1 15"/><path d="M10 26c-3-6 2-10 7-9 0-6 14-6 14 0 5-1 10 3 7 9z"/><path d="M24 12V9"/><circle cx="24" cy="7" r="2.5"/>',
    pastel:'<rect x="9" y="24" width="30" height="15" rx="2"/><path d="M9 31c4 3 6-3 10 0s6 3 10 0 6-3 10 0"/><path d="M5 39h38"/><path d="M15 24v-6M24 24v-8M33 24v-6"/><path d="M15 15c-2-2 0-5 0-5s2 3 0 5zM24 13c-2-2 0-5 0-5s2 3 0 5zM33 15c-2-2 0-5 0-5s2 3 0 5z"/>',
    tajada:'<path d="M8 24l30-12v20L8 40z"/><path d="M8 32l30-6"/><path d="M14 22c2 3 4 0 6 1s3 3 6 0 3 2 6-1"/><circle cx="34" cy="9" r="2.5"/>',
    dona:'<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="5"/><path d="M13 18l3 1M29 12l-1 3M35 25l-3 1M18 33l2-2M29 34l-2-2M15 27l2-1"/>',
    galleta:'<circle cx="24" cy="24" r="15"/><circle cx="18" cy="19" r="1.6"/><circle cx="28" cy="16" r="1.6"/><circle cx="31" cy="27" r="1.6"/><circle cx="20" cy="30" r="1.6"/><circle cx="25" cy="23" r="1"/>',
    alfajor:'<path d="M8 21c0-8 32-8 32 0z"/><path d="M8 29c0 8 32 8 32 0z"/><path d="M7 25c3-2 5 2 8 0s5 2 8 0 5 2 8 0 5 2 9 0"/>',
    batidor:'<g transform="rotate(-30 24 24)"><path d="M24 45v-12"/><path d="M24 33c-8-6-8-24 0-29 8 5 8 23 0 29z"/><path d="M24 33c-3-6-3-23 0-29 3 6 3 23 0 29"/></g>',
    rodillo:'<g transform="rotate(-30 24 24)"><rect x="12" y="19" width="24" height="10" rx="3"/><path d="M4 24h8M36 24h8"/></g>',
    manga:'<path d="M8 10c9-4 22 2 28 9L24 38z"/><path d="M24 38l2 6"/><path d="M14 12l14 14"/>',
    cereza:'<circle cx="15" cy="34" r="6"/><circle cx="32" cy="36" r="6"/><path d="M15 28c2-10 8-16 14-20M32 30c-2-8 0-15-2-22"/><path d="M30 8c4-2 8 0 10 2-4 2-8 1-10-2z"/>',
    fresa:'<path d="M24 42c-10-6-14-16-12-22 2-5 8-6 12-4 4-2 10-1 12 4 2 6-2 16-12 22z"/><path d="M16 17c3 2 6 1 8-1 2 2 5 3 8 1"/><path d="M24 16v-7"/><circle cx="19" cy="25" r=".8"/><circle cx="28" cy="24" r=".8"/><circle cx="24" cy="31" r=".8"/><circle cx="20" cy="34" r=".8"/><circle cx="29" cy="32" r=".8"/>',
    corazon:'<path d="M24 40C10 30 6 22 8 16c2-6 10-8 16-1 6-7 14-5 16 1 2 6-2 14-16 24z"/>',
    brillo:'<path d="M24 6c1 10 4 14 14 18-10 3-13 7-14 18-1-11-4-15-14-18 10-4 13-8 14-18z"/>',
    estrella:'<path d="M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/>',
    puntos:'<circle cx="12" cy="14" r="2"/><circle cx="31" cy="10" r="1.5"/><circle cx="22" cy="27" r="2.5"/><circle cx="38" cy="30" r="1.8"/><circle cx="13" cy="38" r="1.5"/>',
    espiral:'<path d="M8 32c0-12 18-17 22-7 3 7-6 11-9 6-2-3 1-6 4-4"/><path d="M30 25c4 8 9 10 12 8"/>',
    rama:'<path d="M10 40C18 28 26 18 40 8"/><path d="M18 30c-6 0-8-4-8-8 6 0 8 4 8 8zM24 22c-2-6 0-10 4-12 2 6 0 10-4 12zM28 22c6 0 10 2 12 6-6 2-10 0-12-6zM34 14c0-6 2-8 6-10 0 6-2 8-6 10z"/>',
    flor:'<circle cx="24" cy="24" r="4"/><ellipse cx="24" cy="12" rx="5" ry="7"/><ellipse cx="24" cy="12" rx="5" ry="7" transform="rotate(72 24 24)"/><ellipse cx="24" cy="12" rx="5" ry="7" transform="rotate(144 24 24)"/><ellipse cx="24" cy="12" rx="5" ry="7" transform="rotate(216 24 24)"/><ellipse cx="24" cy="12" rx="5" ry="7" transform="rotate(288 24 24)"/>',
    mariposa:'<path d="M24 16v20"/><path d="M24 21c-4-10-16-12-17-6s6 10 17 8z"/><path d="M24 21c4-10 16-12 17-6s-6 10-17 8z"/><path d="M24 25c-6 2-14 6-12 11s9 2 12-6z"/><path d="M24 25c6 2 14 6 12 11s-9 2-12-6z"/><path d="M24 16c-1-4-3-6-5-7M24 16c1-4 3-6 5-7"/>',
    globo:'<path d="M24 30c-8 0-12-8-12-14a12 12 0 0 1 24 0c0 6-4 14-12 14z"/><path d="M22 33h4l-2-3z"/><path d="M24 33c-2 4 3 6 0 11"/><path d="M18 12c1-2 3-3 5-3"/>',
    trigo:'<path d="M24 44V8"/><path d="M24 14c-4-2-6-6-6-8 4 1 6 4 6 8zM24 14c4-2 6-6 6-8-4 1-6 4-6 8zM24 22c-4-2-6-6-6-8 4 1 6 4 6 8zM24 22c4-2 6-6 6-8-4 1-6 4-6 8zM24 30c-4-2-6-6-6-8 4 1 6 4 6 8zM24 30c4-2 6-6 6-8-4 1-6 4-6 8z"/>',
    pan:'<path d="M6 32c0-12 8-18 18-18s18 6 18 18c0 4-2 6-6 6H12c-4 0-6-2-6-6z"/><path d="M15 22l4 6M23 19l3 7M31 20l3 6"/>',
    muffin:'<path d="M13 26l3 14h16l3-14"/><path d="M10 26c-2-8 4-14 14-14s16 6 14 14z"/><path d="M20 26v14M28 26v14"/>',
    huella:'<ellipse cx="24" cy="31" rx="9" ry="8"/><ellipse cx="13" cy="20" rx="3.5" ry="4.5"/><ellipse cx="20" cy="13" rx="3.5" ry="4.5"/><ellipse cx="28" cy="13" rx="3.5" ry="4.5"/><ellipse cx="35" cy="20" rx="3.5" ry="4.5"/>',
    hueso:'<g transform="rotate(-30 24 24)"><path d="M14 20.5h20M14 27.5h20"/><path d="M14 20.5a4 4 0 1 0-3.5 3.5 4 4 0 1 0 3.5 3.5M34 20.5a4 4 0 1 1 3.5 3.5 4 4 0 1 1-3.5 3.5"/></g>',
    plato:'<path d="M8 26h32l-4 12H12z"/><path d="M14 26c0-4 4-6 6-4 1-3 6-3 7 0 2-2 7 0 7 4"/>',
    gancho:'<path d="M20 11a4 4 0 1 1 4 4v3L6 34h36L24 18"/>',
    vestido:'<path d="M19 6l-2 8 3 4-8 22h24l-8-22 3-4-2-8"/><path d="M19 6c2 3 8 3 10 0M20 18h8"/>',
    blusa:'<path d="M17 8l-9 6 4 7 4-2v21h16V19l4 2 4-7-9-6c-1 4-4 5-7 5s-6-1-7-5z"/>',
    bolso:'<rect x="8" y="18" width="32" height="22" rx="3"/><path d="M17 18v-4a7 7 0 0 1 14 0v4"/><path d="M8 26h32"/>',
    tacon:'<path d="M8 16c5 1 9 7 15 11s14 4 18 6c2 1 2 4 0 4H19l-6-7-2 14"/><path d="M8 16l-2 4 7 10"/>',
    etiqueta:'<path d="M6 24L22 8h18v18L24 42z"/><circle cx="33" cy="15" r="3"/>',
    tijera:'<circle cx="12" cy="34" r="5"/><circle cx="12" cy="14" r="5"/><path d="M16 31L40 12M16 17l24 19"/>',
    anillo:'<circle cx="24" cy="30" r="12"/><path d="M18 12l6-6 6 6-6 6z"/>',
    gema:'<path d="M10 18l6-8h16l6 8-14 22z"/><path d="M10 18h28M20 10l-4 8 8 22 8-22-4-8"/>',
    collar:'<path d="M8 8c0 16 8 24 16 24s16-8 16-24"/><path d="M24 32v3"/><path d="M24 35l-5 5 5 6 5-6z"/>',
    arete:'<circle cx="24" cy="8" r="3"/><path d="M24 11v6"/><path d="M24 17c-6 8-8 12-8 16a8 8 0 0 0 16 0c0-4-2-8-8-16z"/>',
    abeja:'<ellipse cx="24" cy="29" rx="10" ry="8"/><path d="M21 21.5v15M28 22v14"/><path d="M20 22c-6-10-14-6-10 0s8 2 10 0zM28 22c6-10 14-6 10 0s-8 2-10 0z"/><path d="M34 29h4"/>',
    gorro:'<path d="M14 30c-6-2-8-10-2-14 2-6 10-8 12-4 2-4 10-2 12 4 6 4 4 12-2 14z"/><path d="M14 30v8h20v-8"/>'
  };
  const SETS={
    cafe:['taza','croissant','grano','cupcake','dona','tajada','batidor','espiral','brillo','puntos','taza','grano'],
    reposteria:['cupcake','pastel','tajada','batidor','rodillo','galleta','cereza','corazon','brillo','puntos','manga','gorro'],
    fiesta:['pastel','cupcake','globo','estrella','corazon','brillo','puntos','espiral','galleta','globo'],
    flores:['pastel','cupcake','flor','mariposa','rama','corazon','brillo','puntos','flor'],
    fresas:['fresa','pastel','cupcake','galleta','abeja','flor','corazon','puntos','fresa','rama'],
    pan:['pan','trigo','muffin','croissant','rodillo','batidor','rama','puntos','trigo'],
    donas:['dona','alfajor','tajada','cupcake','galleta','corazon','brillo','puntos','dona'],
    mascotas:['huella','hueso','plato','pastel','corazon','galleta','brillo','puntos','huella','hueso'],
    ropa:['gancho','vestido','blusa','bolso','tacon','etiqueta','tijera','brillo','puntos'],
    joyeria:['anillo','gema','collar','arete','brillo','flor','puntos','estrella','brillo'],
    fino:['pastel','flor','rama','brillo','puntos','espiral','tajada']
  };
  const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
  const rng=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const shuffle=(a,R)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const lum=h=>{const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255);return .2126*r+.7152*g+.0722*b};
  // The stroke is set per drawing so lines keep about the same thickness at every size.
  const draw=(n,x,y,s,a,w)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)} ${(s/2).toFixed(1)} ${(s/2).toFixed(1)}) scale(${(s/48).toFixed(3)})" stroke-width="${(w*48/s).toFixed(2)}">${I[n]}</g>`;
  // Wraps a drawing so it floats on its own; the movement is the page's "fl" class, started a little later each time.
  const float=(g,i)=>`<g class="fl" style="animation-delay:${(-i*0.9).toFixed(1)}s">${g}</g>`;
  // The same drawing turned to face the other way, for the left half of a mirrored layout.
  const flipped=(n,x,y,s,w)=>`<g transform="translate(${(x+s).toFixed(1)} ${y.toFixed(1)}) scale(${(-s/48).toFixed(3)} ${(s/48).toFixed(3)})" stroke-width="${(w*48/s).toFixed(2)}">${I[n]}</g>`;
  const svg=(w,h,color,alpha,body,cls)=>`<svg${cls?` class="${cls}"`:''} xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="#${color}" stroke-opacity="${alpha}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

  // A scroll for the top-left corner, drawn in a 100x100 box; the top-right corner is the same one mirrored.
  const CORNER='<path d="M4 98C4 52 18 18 50 8c16-5 32-4 46-4"/><path d="M50 8c-10 8-14 22-4 26 8 3 12-6 6-10-4-3-8 1-5 4"/><path d="M8 50c10-6 20-2 18 8-1 7-10 6-9 0 1-4 5-3 5 0"/><path d="M70 4c4-6 12-6 14-2-4 4-10 5-14 2zM4 70c-6 4-6 12-2 14 4-4 5-10 2-14z"/><circle cx="90" cy="12" r="1.6"/><circle cx="12" cy="90" r="1.6"/><circle cx="31" cy="24" r="1.3"/><path d="M24 40c1 4 2 5 6 6-4 1-5 2-6 6-1-4-2-5-6-6 4-1 5-2 6-6z"/>';
  const corner=(x,s,flip,w)=>`<g transform="translate(${x.toFixed(1)} 0) scale(${flip?-s/100:s/100} ${s/100})" stroke-width="${(w*100/s).toFixed(2)}">${CORNER}</g>`;

  // Frames the logo with two rings and a crown of a few drawings set evenly around it, mirrored left to right, and
  // draws a scroll in each top corner. Drawings that would touch the text or leave the header are left out, and
  // the two corners only appear when both fit. Drawings next to each other on the crown are never the same.
  function header(o){
    const H=o.el;H.querySelectorAll('.orn').forEach(n=>n.remove());
    const names=SETS[o.set];if(!names||!o.logo||o.logo.hidden)return;
    const box=H.getBoundingClientRect(),W=Math.round(box.width),Ht=Math.round(box.height);
    const pad=10,block=[];
    // The header slides in when the page opens, so each box is moved back by the slide still left to go.
    const shift=el=>{const m=getComputedStyle(el).transform;if(!m||m==='none')return 0;const v=m.match(/-?[\d.]+/g).map(Number);return v.length===6?v[5]:v[13]||0};
    (o.texts||[]).forEach(el=>{if(!el||el.hidden||!el.textContent.trim())return;const dy=shift(el),rg=document.createRange();rg.selectNodeContents(el);
      [...rg.getClientRects()].forEach(r=>{if(r.width&&r.height)block.push({x:r.left-box.left-pad,y:r.top-dy-box.top-pad,w:r.width+2*pad,h:r.height+2*pad})})});
    (o.keepClear||[]).forEach(r=>block.push(r));
    const L=o.logo.getBoundingClientRect(),R=L.width/2,cx=L.left-box.left+R,cy=L.top-shift(o.logo)-box.top+R;
    const wide=W>=900,s=wide?40:30,orbit=R+(wide?52:40),cs=wide?150:56;
    const list=shuffle(names.filter((n,i)=>names.indexOf(n)===i&&n!=='puntos'),rng(hash(o.seed))),n=list.length;
    const hits=(x,y,w,h)=>block.some(r=>x<r.x+r.w&&x+w>r.x&&y<r.y+r.h&&y+h>r.y);
    const fits=(x,y)=>x>=4&&y>=4&&x+s<=W-4&&y+s<=Ht-4&&!hits(x,y,s,s);
    let body=`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R+8).toFixed(1)}" stroke-width="1.6"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R+17).toFixed(1)}" stroke-width="2.6" stroke-dasharray="0 8"/>`;
    // Seven places on the upper part of a circle: one on top and three pairs, every 38 degrees.
    for(let k=0;k<4;k++){
      const a=(-90+k*38)*Math.PI/180,dx=Math.cos(a)*orbit,dy=Math.sin(a)*orbit;
      const xr=cx+dx-s/2,xl=cx-dx-s/2,y=cy+dy-s/2,name=list[k%n];
      const okR=fits(xr,y),okL=fits(xl,y);
      if(k===0){if(okR)body+=float(draw(name,xr,y,s,0,1.6),0);continue}
      if(o.mirror?okR&&okL:okR)body+=float(draw(name,xr,y,s,0,1.6),k);
      if(o.mirror?okR&&okL:okL)body+=float(flipped(name,xl,y,s,1.6),k+4);
    }
    // The corners stay out when the logo's frame would reach them, as with a logo aligned to the left on a phone.
    const reach=orbit+s/2+6;
    if(cx-reach>cs&&cx+reach<W-cs||cy-reach>cs)body+=corner(0,cs,false,1.4)+corner(W,cs,true,1.4);
    H.insertAdjacentHTML('afterbegin',svg(W,Ht,o.color,o.alpha,body,'orn'));
  }

  return {SETS,header,lum,
    // Shows every drawing of a set, for checking how they look.
    sheet(set,color){const names=set?SETS[set]:Object.keys(I);return names.map(n=>`<figure>${svg(72,72,color||'333333',1,draw(n,6,6,60,0,1.6))}<figcaption>${n}</figcaption></figure>`).join('')}};
})();
