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
        {id:1,f:'ropa-camiseta',c:'Ropa',n:'Camiseta básica',d:'Algodón. Tallas S a XL.',p:6500},
        {id:2,f:'ropa-vestido',c:'Ropa',n:'Vestido de verano',d:'Tallas S, M y L.',p:14000},
        {id:3,f:'ropa-jeans',c:'Ropa',n:'Jeans',d:'Corte recto. Tallas 28 a 36.',p:16500},
        {id:4,f:'ropa-sueter',c:'Ropa',n:'Suéter tejido',d:'Talla única.',p:12000},
        {id:5,f:'ropa-tenis',c:'Accesorios',n:'Tenis',d:'Tallas 36 a 42.',p:22000},
        {id:6,f:'ropa-bolso',c:'Accesorios',n:'Bolso',d:'Con correa ajustable.',p:18000}]},
    joyeria:{label:'Joyería',name:'Aura Joyería',tag:'Joyería hecha a mano',info:'Envíos a todo el país. Pago por SINPE Móvil.',color:'0f5c5c',
      extra:null,ship:['Envío por Correos de Costa Rica','Entrega personal'],
      items:[
        {id:1,f:'joya-aretes',c:'Aretes y anillos',n:'Aretes de plata',d:'Par. Plata 925.',p:6000},
        {id:2,f:'joya-anillo',c:'Aretes y anillos',n:'Anillo de plata',d:'Ajustable.',p:7000},
        {id:3,f:'joya-collar',c:'Collares y pulseras',n:'Collar con dije',d:'Cadena de 45 cm.',p:9500},
        {id:4,f:'joya-pulsera',c:'Collares y pulseras',n:'Pulsera de cuentas',d:'Elástica, talla única.',p:4500},
        {id:5,f:'joya-dije',c:'Collares y pulseras',n:'Dije dorado',d:'Se vende sin cadena.',p:5500}]}
  };
  const mode=Object.prototype.hasOwnProperty.call(MODES,q.get('t'))?q.get('t'):'reposteria';
  const M=MODES[mode];
  // Link options: ?n=Business+Name, ?c=6 hex digits for the brand color, ?t=reposteria|ropa|joyeria
  const NAME=(q.get('n')||'').replace(/\s+/g,' ').trim().slice(0,40);
  const C=/^[0-9a-f]{6}$/.test((q.get('c')||'').toLowerCase())?q.get('c').toLowerCase():M.color;
  const KEY='demo-catalogo-v1-'+mode;
  const fresh=()=>JSON.parse(JSON.stringify(M.items));
  const valid=a=>Array.isArray(a)&&a.every(i=>i&&typeof i.id==='number'&&typeof i.n==='string'&&typeof i.c==='string'&&typeof i.p==='number');
  return {
    MODES,mode,M,NAME,
    load(){try{const a=JSON.parse(localStorage.getItem(KEY));if(valid(a))return a}catch(e){}return fresh()},
    save(items){try{localStorage.setItem(KEY,JSON.stringify(items));return true}catch(e){return false}},
    reset(){try{localStorage.removeItem(KEY)}catch(e){}return fresh()},
    // Keeps the name and color from the current link when moving between pages or example types.
    link(page,t){const p=new URLSearchParams();const tt=t||mode;if(tt!=='reposteria')p.set('t',tt);if(NAME)p.set('n',NAME);if(q.get('c')&&C!==M.color)p.set('c',C);const s=p.toString();return page+(s?'?'+s:'')},
    paint(){const [r,g,b]=[0,2,4].map(i=>parseInt(C.slice(i,i+2),16));const st=document.documentElement.style;st.setProperty('--a','#'+C);st.setProperty('--on',(r*299+g*587+b*114)/1000>150?'#0c0c0c':'#fff')},
    photo(i){return i.img||(i.f?'img/productos/'+i.f+'.jpg':'')},
    money:n=>'₡'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.'),
    esc:s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
    slug:c=>c.toLowerCase().normalize('NFD').replace(/[^a-z]+/g,'-'),
    wa(text){return 'https://wa.me/50688728562?text='+encodeURIComponent((NAME?'Hola, soy de '+NAME+'. ':'Hola. ')+text)}
  };
})();
