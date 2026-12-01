// Shared by catalogo.html and admin.html: the example businesses, the link options and the saved edits.
const Demo=(()=>{
  const q=new URLSearchParams(location.search);
  const MODES={
    reposteria:{label:'Repostería',name:'Dulce Antojo',tag:'Repostería casera por encargo',info:'Entregas en el centro. Lunes a sábado, de 8 a 6. Pago por SINPE Móvil.',color:'d81b60',
      extra:{label:'¿Para cuándo lo necesita?',ph:'Ej.: sábado en la tarde',msg:'Para cuándo'},ship:['Paso a recoger','Envío a domicilio'],
      items:[
        {id:1,f:'chocolate',c:'Tortas y postres',n:'Torta de chocolate',d:'Porción con sirope.',p:2500},
        {id:2,f:'tresleches',c:'Tortas y postres',n:'Tres leches',d:'Porción individual.',p:2000},
        {id:3,f:'flan',c:'Tortas y postres',n:'Flan de caramelo',d:'Entero, 8 porciones.',p:7500},
        {id:4,f:'vainilla',c:'Cupcakes',n:'Cupcakes de vainilla',d:'Caja de 6, decorados a su gusto.',p:6000},
        {id:5,f:'fresa',c:'Cupcakes',n:'Cupcakes de fresa',d:'Caja de 6, con relleno de fresa.',p:6500},
        {id:6,f:'galletas',c:'Galletas',n:'Galletas con chispas',d:'Bolsa de 12 galletas grandes.',p:3500},
        {id:7,f:'cocadas',c:'Galletas',n:'Cocadas',d:'Bolsa de 10 unidades.',p:3000}]},
    ropa:{label:'Ropa',name:'Lunita Boutique',tag:'Ropa y accesorios',info:'Envíos a todo el país. Pago por SINPE Móvil.',color:'5b3fa0',
      extra:{label:'Talla o detalle',ph:'Ej.: talla M',msg:'Talla o detalle'},ship:['Envío por Correos de Costa Rica','Entrega personal'],
      items:[
        {id:1,f:'ropa-camiseta',c:'Ropa',n:'Camiseta blanca',d:'Algodón. Tallas S a XL.',p:6500},
        {id:2,f:'ropa-camisas',c:'Ropa',n:'Camisas',d:'Varios colores. Tallas S a XL.',p:9500},
        {id:3,f:'ropa-vestido',c:'Ropa',n:'Vestido blanco',d:'Tallas S, M y L.',p:14000},
        {id:4,f:'ropa-bolso',c:'Accesorios',n:'Bolso de cuero',d:'Hecho a mano, con correa.',p:28000},
        {id:5,f:'ropa-tenis',c:'Accesorios',n:'Tenis blancos',d:'Tallas 36 a 42.',p:22000}]},
    joyeria:{label:'Joyería',name:'Aura Joyería',tag:'Joyería hecha a mano',info:'Envíos a todo el país. Pago por SINPE Móvil.',color:'0f5c5c',
      extra:null,ship:['Envío por Correos de Costa Rica','Entrega personal'],
      items:[
        {id:1,f:'joya-aretes',c:'Aretes y anillos',n:'Aretes de plata',d:'Par, con gancho.',p:6000},
        {id:2,f:'joya-anillo',c:'Aretes y anillos',n:'Anillo en espiral',d:'De plata. Ajustable.',p:7000},
        {id:3,f:'joya-anillo2',c:'Aretes y anillos',n:'Anillo de plata y cobre',d:'Hecho a mano.',p:8500},
        {id:4,f:'joya-collar',c:'Collares',n:'Collar de jade',d:'Con dije en forma de gota.',p:9500}]}
  };
  const mode=Object.prototype.hasOwnProperty.call(MODES,q.get('t'))?q.get('t'):'reposteria';
  // Link options: ?n=Business+Name, ?c=6 hex digits for the brand color, ?t=reposteria|ropa|joyeria,
  // or ?b=slug to load a real business from negocios/<slug>.json (see negocios/LEEME.md).
  const hex=v=>/^[0-9a-f]{6}$/.test(String(v||'').toLowerCase())?String(v).toLowerCase():'';
  const S={mode,M:MODES[mode],B:'',LOGO:'',
    NAME:(q.get('n')||'').replace(/\s+/g,' ').trim().slice(0,40),
    C:hex(q.get('c'))||MODES[mode].color,
    KEY:'demo-catalogo-v4-'+mode};
  const slugB=/^[a-z0-9-]{1,40}$/.test(q.get('b')||'')?q.get('b'):'';
  const str=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
  const file=v=>/^[a-z0-9_-]{1,40}\.(jpg|jpeg|png|webp)$/i.test(v||'')?v:'';
  const ready=!slugB?Promise.resolve():fetch('negocios/'+slugB+'.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>{
    const base=MODES[Object.prototype.hasOwnProperty.call(MODES,d.muestra)?d.muestra:Object.prototype.hasOwnProperty.call(MODES,d.tipo)?d.tipo:'ropa'];
    // "muestra" uses one of the sample product sets under the business's own name and look.
    const sample=Object.prototype.hasOwnProperty.call(MODES,d.muestra)?MODES[d.muestra]:null;
    const pick=Array.isArray(d.ids)?d.ids.filter(n=>Number.isInteger(n)).slice(0,20):null;
    const own=(Array.isArray(d.productos)?d.productos:[]).slice(0,40).map((p,i)=>({id:i+1,c:str(p.categoria,30)||'Productos',n:str(p.nombre,60),d:str(p.detalle,80),p:Math.max(0,Math.round(+p.precio)||0),off:p.agotado===true,u:file(p.foto)?'negocios/'+slugB+'/'+file(p.foto):''})).filter(p=>p.n);
    const all=sample?JSON.parse(JSON.stringify(sample.items)):own;
    const items=sample&&pick?pick.map(n=>all.find(p=>p.id===n)).filter(Boolean):all;
    if(!items.length)return;
    S.B=slugB;S.NAME=str(d.nombre,40)||slugB;S.C=hex(d.color)||base.color;S.KEY='demo-catalogo-v4-b-'+slugB;
    S.LOGO=file(d.logo)?'negocios/'+slugB+'/'+file(d.logo):'';
    S.SAMPLE=!!sample;S.TALL=base===MODES.ropa&&!sample;
    const e=d.estilo||{};
    S.STYLE={font:['serif','script','sans'].includes(e.titulos)?e.titulos:'sans',round:e.forma==='redonda',light:e.encabezado==='claro',left:e.alineado==='izquierda',frame:e.tarjetas==='marco',bg:hex(e.fondo)||'ffffff',orn:/^[a-z]{2,15}$/.test(e.adornos||'')?e.adornos:'',corner:/^[a-z]{2,15}$/.test(e.esquinas||'')?e.esquinas:'',line:hex(e.trazo)};
    S.M={label:base.label,name:S.NAME,tag:str(d.lema,120),info:str(d.info,140),color:S.C,extra:base.extra,ship:base.ship,items};
  }).catch(()=>{});
  // The page hides itself while a business loads (see the "wait" script in its head). This runs before the page's own
  // setup in the same tick, so the first thing painted is already the business; a bad slug falls back to the example.
  ready.then(()=>document.documentElement.classList.remove('wait'));
  const fresh=()=>JSON.parse(JSON.stringify(S.M.items));
  const valid=a=>Array.isArray(a)&&a.every(i=>i&&typeof i.id==='number'&&typeof i.n==='string'&&typeof i.c==='string'&&typeof i.p==='number');
  return {
    MODES,ready,
    get mode(){return S.mode},get M(){return S.M},get NAME(){return S.NAME},get B(){return S.B},get LOGO(){return S.LOGO},get TALL(){return !!S.TALL},get SAMPLE(){return !!S.SAMPLE},get STYLE(){return S.STYLE||null},
    load(){try{const a=JSON.parse(localStorage.getItem(S.KEY));if(valid(a))return a}catch(e){}return fresh()},
    save(items){try{localStorage.setItem(S.KEY,JSON.stringify(items));return true}catch(e){return false}},
    reset(){try{localStorage.removeItem(S.KEY)}catch(e){}return fresh()},
    // Keeps the business, name and color from the current link when moving between pages or example types.
    link(page,t){const p=new URLSearchParams();if(S.B){p.set('b',S.B);return page+'?'+p}const tt=t||S.mode;if(tt!=='reposteria')p.set('t',tt);if(S.NAME)p.set('n',S.NAME);if(hex(q.get('c'))&&S.C!==MODES[S.mode].color)p.set('c',S.C);const s=p.toString();return page+(s?'?'+s:'')},
    paint(){const [r,g,b]=[0,2,4].map(i=>parseInt(S.C.slice(i,i+2),16));const st=document.documentElement.style;st.setProperty('--a','#'+S.C);st.setProperty('--on',(r*299+g*587+b*114)/1000>150?'#0c0c0c':'#fff')},
    photo(i){return i.img||i.u||(i.f?'img/productos/'+i.f+'.jpg':'')},
    // A price of 0 means the business quotes it case by case.
    price:n=>n>0?'₡'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.'):'Precio a consultar',
    money:n=>'₡'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.'),
    esc:s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
    slug:c=>c.toLowerCase().normalize('NFD').replace(/[^a-z]+/g,'-'),
    wa(text){return 'https://wa.me/50688728562?text='+encodeURIComponent((S.NAME?'Hola, soy de '+S.NAME+'. ':'Hola. ')+text)}
  };
})();
