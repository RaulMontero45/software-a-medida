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

  // Corner filigree: "Corner Ornament By RebeccaRead" (public domain, CC0), from freesvg.org/openclipart. Drawn
  // filled, in a 1698x1702 box with its point at the top right; the top-left corner is the same one mirrored.
  const CORNER='<path d="M1387.239,50.771c40.898,18.018,93.555,31.135,141.15,31.174c-3.749,0.066-7.489,0.295-11.218,0.579 c19.206-0.624,46.542,2.991,98.174-10.313c-1.298,1.671-239.472,239.863-239.7,240.015c16.196-54.12,37.638-119.294,20.2-224.738 C1393.747,75.081,1390.541,62.903,1387.239,50.771z"/><path d="M100.349,85.907c69.065-59.678,191.911-39.808,214.227,51.617c30.778,114.628-103.509,173.424-157.001,111.958 c-39.66-46.246,5.002-104.89,15.907-27.002c0.702,8.18-0.376,28.874,17.477,42.864c3.006,2.539,39.431,10.782,77.212-18.752 c35.652-27.411,40.392-83.916,13.036-121.854C235.379,61.611,86.352,88.707,109.53,224.572 c15.559,90.156,132.113,119.098,230.55,116.886c13.435-1.47,30.182,0.384,96.203-13.895 c74.377-19.554,104.635-33.913,171.241-63.033c-4.136-7.117-8.239-16.032-8.24-16.034c-58.22,26.926-121.97,55.799-184.598,40.369 c-94.443-21.598-93.978-150.163-12.65-160.669c37.267-5.877,73.192,18.802,79.336,59.665c2.759,43.797-33.923,60.993-51.165,51.246 c2.352-1.163,5.07-0.879,7.565-1.519c17.94-4.124,31.49-30.285,16.735-53.339c-16.486-27.079-49.366-25.397-63.343-9.211 c-15.54,21-7.776,65.615,39.409,74.911c23.843,4.442,43.284,2.269,48.041,1.174c54.338-8.634,112.903-32.932,114.543-34.298 c0.302-4.118-1.258-19.81,6.285-40.969c31.051-78.291,126.787-79.123,160.887-31.25c0.985,1.536-0.422,0.321,60.376-24.579 c75.268-30.717,199.159-75.29,282-64.532c81.222,5.219,141.583,39.278,151.346,48.538c-11.641-5.013-65.813-48.861-182.449-45.323 c-11.391,1.747-93.808-1.293-263.969,80.952c-2.253,1.013-36.443,17.558-38.642,19.616c3.47,6.869,4.989,14.545,5.858,22.135 c9.417-3.215,183.641-96.723,287.664-103.534c80.178-8.572,177.524,22.758,230.164,86.083 c39.46,44.567,50.058,87.422,56.972,143.329c1.706,24.303-0.955,38.85-0.894,44.632c86.463-8.076,151.805,20.133,205.483,75.292 c154.745,176.758-5.038,418.498-37.016,499.01c11.618,0.917,17.629,4.206,22.593,5.792c22.693-40.748,59.027-123.883,75.14-177.073 c30.283-95.29,24.833-135.308,23.802-174.345c-9.255-87.749-42.9-129.316-46.359-137.253 c20.511,23.166,50.339,104.625,50.063,147.353c16.025,140.296-88.102,336.934-88.953,349.387 c70.228,61.386,22.771,171.093-71.238,167.659c-1-0.151-57.745,124.584-26.728,182.128c17.656,31.951,55.995,33.763,71.837,16.755 c3.691-3.626,18.59-28.514-4.029-52.933c-27.759-26.704-58.466-8.262-62.383,10.212c-0.716,2.586-0.391,5.284-0.691,7.931 c-15.74-22.339,19.703-61.254,56.947-50.921c56.012,16.025,65.032,73.904,42.467,107.929 c-37.091,52.911-143.651,38.696-153.449-62.901c-8.988-63.883,43.304-161.844,43.824-164.708 c-12.804-3.606-14.646-9.504-16.786-5.492c-91.087,185.012-74.592,293.879-75.429,320.601c0.107-1.89,0.198-3.77,0.411-5.634 c0.094,7.48,7.691,114.47,71.004,161.665c30.719,23.047,73.072,26.074,105.007,17.715 c97.571-27.082,104.151-193.316-26.764-187.138c-60.273,8.226-83.744,67.019-75.556,104.52c0.97,4.28,12.231,16.415,30.417,19.158 c6.49,1.198,20.245,0.619,34.237,4.938c23.916,7.446,22.16,25.146-1.245,28.135c-88.162,7.176-99.957-144.407,4.389-172.826 c77.149-20.977,146.561,36.772,146.225,108.188c0.16,9.615,5.03,50.512-26.261,97.011 c-69.853,98.234-286.912,89.876-309.947-145.88c-21.612-170.009,95.724-364.979,99.475-374.321 c-0.726-1.91-2.332-3.323-3.429-5.004c-19.088-26.859-18.761-58.503-19.27-62.56c-9.428-94.971,137.522-208.176,181.067-339.591 c15.827-52.37,11.696-73.851,12.381-94.283c-0.31,3.216-0.462,6.442-0.61,9.673c1.4-35.404-10.798-83.595-40.283-124.46 c-28.978-38.334-53.126-48.779-56.002-51.597c87.472,37.958,141.081,156.04,95.228,283.133 c-54.411,151.533-206.846,246.288-156.736,360.492c0.432,0.036,0.889,0.086,1.361,0.152c3.716-7.405,64.115-111.244,64.212-111.521 c-10.015,3.864-15.668,10.335-17.675,11.558c0.498-3.412,8.19-11.845,20.261-17.329c2.126-0.795,77.24-125.193,107.36-229.742 c50.45-174.404-41.42-342.434-226.75-343.148c-7.468,0.107-14.977-0.178-22.369,1.062c-2.283,7.553-5.673,48.025-38.637,89.223 c-22.346,29.303-64.982,57.629-118.476,65.492c-28.46,144.267,144.506,207.708,213.795,117.226 c52.1-72.002-7.865-178.205-38.007-128.012c-7.966,14.248-1.583,27.102-18.051,42.483c-28.967,27.167-75.625-13.029-38.459-60.747 c24.652-27.663,68.773-23.443,96.025,3.5c25.9,27.671,36.953,84.391,15.328,129.282c-47.073,103.319-236.727,71.766-237.917-64.496 c-1.271-20.59,0.976-35.876,1.118-38.372c-6.855,0.145-7.813,1.841-38.413,0.975c-67.916-6.25-108.272-47.167-120.366-101.98 c-21.023-92.939,52.308-162.825,132.076-145.666c79.831,14.315,84.395,77.209,72.025,103.168 c-11.529,26.716-48.746,40.198-69.703,25.072c-17.604-12.982-15.307-32.23-7.158-42.625c11.906-16.604,31.72-16.333,37.565-18.188 c26.949-7.384,34.628-46.271-34.511-59.705c-111.44-17.123-156.737,96.734-108.808,175.981 c24.108,39.7,68.295,58.516,98.393,57.922c3.221,0.193,6.437-0.168,9.663-0.046c-1.829,0.188-3.821-0.295-5.497,0.569 c7.128-0.02,14.271,0.269,21.399-0.173c-1.9-0.422-3.851-0.315-5.766-0.401c6.706,0.122,13.479,0.305,20.098-1.041 c1.128-4.857,1.626-9.841,2.896-14.667c16.254-72.647,69.956-128.101,152.687-140.642c2.322-3.105,3.371-37.032-1.138-67.91 c-11.177-72.361-54.626-122.963-79.763-140.601c-44.13-35.807-107.48-56.388-148.852-56.301 C988.997,72.62,771.964,205.724,770.215,209.712c-3.475,8.083-12.935,19.1-19.722,21.439c2.886-3.107,10.375-8.81,14.159-19.407 c-1.035,0.247-111.177,64.157-111.78,64.562c114.294,71.123,253.831-170.868,454.318-172.521 c75.248-0.806,147.861,34.767,185.151,102.65c0.706,1.346,1.687,2.682,1.585,4.293c-7.041-8.812-36.148-56.728-103.123-79.666 C953.599,43.056,785.11,408.821,630.345,290.181c-1.954-2.005-0.276,0.206-58.796,28.989 c-185.4,90.004-401.841,105.526-490.17-16.334c-39.625-53.109-45.732-145.658,8.159-206.438 C92.866,92.628,96.387,89.011,100.349,85.907 M640.811,150.809c-15.272,14.642-24.066,35.588-24.66,56.657 c6.676-1.634,131.097-56.199,132.924-57.566C719.658,120.81,668.236,124.654,640.811,150.809 M724.791,182.354 c-34.669,18.655-69.155,37.677-104.118,55.783c2.063,5.583,4.765,10.918,8.012,15.907c7.376-2.407,109.18-54.109,138.493-68.682 c-0.98-7.565-3.754-14.809-7.473-21.434C747.973,169.892,736.41,176.176,724.791,182.354 M1246.826,403.18 c-27.302,24.854-47.808,61.013-54.93,104.057c83.2-14.08,137.932-72.377,148.694-147.378 C1306.018,364.701,1272.568,379.414,1246.826,403.18 M1513.553,933.674c-0.544,1-70.481,137.073-67.392,139.697 c4.588,2.82,9.409,5.411,14.601,6.93c8.012-16.448,73.529-137.876,74.002-138.615 C1530.567,937.818,1518.618,934.823,1513.553,933.674 M1490.91,1084.918c26.117,1.548,73.556-20.484,77.507-71.746 c2.911-24.143-5.21-47.194-19.804-61.229C1547.122,954.623,1506.481,1046.966,1490.91,1084.918z"/><path d="M1364.859,61.927c38.771,66.08,23.494,175.936,1.473,245.923c-0.188,0.076-0.559,0.229-0.742,0.31 c1.375-39.131-13.783-111.929-45.922-135.084C1348.676,134.521,1362.506,68.075,1364.859,61.927z"/><path d="M1626.243,85.201c0,7.632-22.368,63.847-1.077,158.631c8.215,38.995,21.449,66.286,22.303,69.378 c-134.903-30.959-202.281-5.202-260.84,11.782C1390.054,321.588,1620.786,91.046,1626.243,85.201z"/><path d="M1636.678,336.062c-34.568,8.479-81.711,23.438-110.24,44.454c-0.599,0.559-1.392,0.173-1.732-0.432 c-31.739-42.25-129.899-44.802-132.457-45.851C1453.587,311.52,1583.342,297.632,1636.678,336.062z"/>';
  const CB=1698;
  const corner=(x,y,s,flip)=>`<g transform="translate(${(flip?x+s:x).toFixed(1)} ${y.toFixed(1)}) scale(${((flip?-1:1)*s/CB).toFixed(4)} ${(s/CB).toFixed(4)})">${CORNER}</g>`;

  // Hand-drawn corners, in a 100x100 box for the top-left corner (the top-right one is the same, mirrored). Most
  // follow a stem that runs up the left edge, rounds the corner and runs along the top, with small things set along
  // it; the stem is symmetric across the diagonal, so whatever is placed at a point is also placed at its mirror.
  const STEM=(()=>{
    const p=[];
    for(let y=96;y>28;y--)p.push([8,y]);
    for(let i=0;i<=20;i++){const t=i/20,u=1-t;p.push([u*u*8+2*u*t*8+t*t*28,u*u*28+2*u*t*8+t*t*8])}
    for(let x=29;x<=96;x++)p.push([x,8]);
    const len=[0];for(let i=1;i<p.length;i++)len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
    return {p,len,total:len[len.length-1]};
  })();
  // The point at a fraction of the stem, with the direction toward the nearer tip and the side facing into the page.
  const along=f=>{
    const want=f*STEM.total;let i=STEM.len.findIndex(l=>l>=want);if(i<1)i=1;
    const [x0,y0]=STEM.p[i-1],[x1,y1]=STEM.p[i],a=Math.atan2(y1-y0,x1-x0)*180/Math.PI;
    return {x:x1,y:y1,tip:f<.5?a+180:a,inward:a+90};
  };
  const put=(x,y,a,g)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})">${g}</g>`;
  const both=(f,make)=>make(along(f))+make(along(1-f));
  const STEM_PATH='<path d="M8 96V28Q8 8 28 8H96"/>';
  const EL={
    leaf:L=>`<path d="M0 0Q${L/2} ${-L*.38} ${L} 0Q${L/2} ${L*.38} 0 0Z"/><path d="M1 0H${(L*.72).toFixed(1)}"/>`,
    berries:()=>'<path d="M0 0H4M4 0l3.5-3M4 0l3.5 3"/><circle cx="9" cy="-3.6" r="2"/><circle cx="9" cy="3.6" r="2"/><circle cx="11.6" cy="0" r="2"/>',
    curl:k=>`<path d="M0 0c${3*k} 0 ${6*k} ${-2*k} ${6*k} ${-5*k}s${-3*k} ${-4.5*k} ${-5.5*k} ${-1.5*k}c${-1*k} ${2*k} ${1*k} ${3.2*k} ${2.4*k} ${1.6*k}"/>`,
    flower:r=>[0,72,144,216,288].map(d=>`<circle cx="${(Math.cos(d*Math.PI/180)*r*1.25).toFixed(2)}" cy="${(Math.sin(d*Math.PI/180)*r*1.25).toFixed(2)}" r="${(r*.72).toFixed(2)}"/>`).join('')+`<circle r="${(r*.42).toFixed(2)}"/>`,
    dot:r=>`<circle r="${r}"/>`,
    diamond:r=>`<path d="M0 ${-r}L${r*.62} 0L0 ${r}L${-r*.62} 0Z"/>`,
    icon:(n,s,sw)=>`<g transform="translate(${-s/2} ${-s/2}) scale(${(s/48).toFixed(3)})" stroke-width="${(sw*48/s).toFixed(2)}">${I[n]}</g>`
  };
  const DOODLE={
    filigrana:null,
    // A laurel: pairs of leaves leaning toward the tips, a little flower in the bend.
    hojas:sw=>STEM_PATH+[.07,.15,.23,.31,.39].map((f,i)=>both(f,q=>{const L=7+i*1.3;return put(q.x,q.y,q.tip+38,EL.leaf(L))+put(q.x,q.y,q.tip-38,EL.leaf(L))})).join('')
      +put(19,19,45,EL.flower(2.6))+both(0,q=>put(q.x,q.y,q.tip,EL.leaf(8))),
    // A sprig: single leaves and berry clusters taking turns, berries in the bend.
    bayas:sw=>STEM_PATH+[.1,.2,.3,.4].map((f,i)=>both(f,q=>i%2?put(q.x,q.y,q.inward-30,EL.berries()):put(q.x,q.y,q.tip+(i%4?-45:45),EL.leaf(10)))).join('')
      +put(16,16,45,EL.berries())+put(16,16,-10,EL.leaf(9))+put(16,16,100,EL.leaf(9))+both(0,q=>put(q.x,q.y,0,EL.dot(1.6))),
    // Curls on alternating sides with dots between, and a double scroll in the bend.
    rulos:sw=>STEM_PATH+[.12,.28,.42].map((f,i)=>both(f,q=>put(q.x,q.y,q.tip+(i%2?-80:80),EL.curl(i===2?1.5:1.2)))).join('')
      +[.2,.35].map(f=>both(f,q=>put(q.x,q.y,0,EL.dot(1.3)))).join('')
      +put(20,20,-45,EL.curl(2.2))+put(20,20,135,EL.curl(2.2))+both(0,q=>put(q.x,q.y,q.tip,EL.curl(1.1))),
    // Small flowers with leaves between them, a larger flower in the bend.
    flores:sw=>STEM_PATH+[.12,.34].map(f=>both(f,q=>put(q.x,q.y,0,EL.flower(2.3)))).join('')
      +[.23,.43].map((f,i)=>both(f,q=>put(q.x,q.y,q.tip+(i?-40:40),EL.leaf(9)))).join('')
      +put(19,19,0,EL.flower(3.6))+both(0,q=>put(q.x,q.y,q.tip,EL.leaf(8))),
    // A dotted trail of paw prints, a heart in the bend.
    huellas:sw=>'<path d="M8 96V28Q8 8 28 8H96" stroke-dasharray="0 5"/>'+[.1,.23,.36].map(f=>both(f,q=>{const r=q.inward*Math.PI/180;return put(q.x+Math.cos(r)*8,q.y+Math.sin(r)*8,q.tip+90,EL.icon('huella',11,sw))})).join('')
      +put(20,20,0,EL.icon('corazon',14,sw)),
    // Art deco: two straight rules meeting square, a fan in the corner, diamonds and dots near the ends.
    deco:sw=>'<path d="M6 96V6H96M13 96V13H96"/>'+[0,15,30,45,60,75,90].map(d=>{const a=d*Math.PI/180;return `<path d="M13 13L${(13+Math.cos(a)*20).toFixed(1)} ${(13+Math.sin(a)*20).toFixed(1)}"/>`}).join('')
      +'<path d="M35 13A22 22 0 0 1 13 35"/>'+put(6,62,0,EL.diamond(3.2))+put(62,6,0,EL.diamond(3.2))+put(13,80,0,EL.dot(1.4))+put(80,13,0,EL.dot(1.4)),
    // Fine dots with small diamonds, a sparkle in the bend.
    punteado:sw=>'<path d="M8 96V28Q8 8 28 8H96" stroke-dasharray="0 4.5"/>'+[.18,.34].map(f=>both(f,q=>put(q.x,q.y,0,EL.diamond(2.6)))).join('')
      +put(19,19,0,EL.icon('brillo',15,sw))+both(0,q=>put(q.x,q.y,0,EL.dot(1.8)))
  };
  // Draws a corner at (x,y) of size s; the right corner is the left one mirrored.
  const doodle=(style,x,y,s,flip)=>{const sw=1.5*100/s;return `<g transform="translate(${(flip?x+s:x).toFixed(1)} ${y.toFixed(1)}) scale(${((flip?-1:1)*s/100).toFixed(4)} ${(s/100).toFixed(4)})" stroke-width="${sw.toFixed(2)}">${DOODLE[style](sw)}</g>`};

  // Frames the logo with two rings and a crown of a few drawings set evenly around it, mirrored left to right, and
  // sets the filigree in both top corners. Drawings that would touch the text or leave the header are left out,
  // and the corners only appear when neither touches the logo's crown. On wide screens the sides of the header
  // also carry diagonal lines of drawings that drift slowly and fade out before reaching the corners, the text or
  // the edges, so no drawing is ever seen cut. Drawings next to each other are never the same.
  function header(o){
    const H=o.el;H.querySelectorAll('.orn').forEach(n=>{n.getAnimations&&n.getAnimations({subtree:true}).forEach(a=>a.cancel());n.remove()});
    const names=SETS[o.set];if(!names||!o.logo||o.logo.hidden)return;
    const box=H.getBoundingClientRect(),W=Math.round(box.width),Ht=Math.round(box.height);
    const pad=10,block=[];
    // The header slides in when the page opens, so each box is moved back by the slide still left to go.
    const shift=el=>{const m=getComputedStyle(el).transform;if(!m||m==='none')return 0;const v=m.match(/-?[\d.]+/g).map(Number);return v.length===6?v[5]:v[13]||0};
    (o.texts||[]).forEach(el=>{if(!el||el.hidden||!el.textContent.trim())return;const dy=shift(el),rg=document.createRange();rg.selectNodeContents(el);
      [...rg.getClientRects()].forEach(r=>{if(r.width&&r.height)block.push({x:r.left-box.left-pad,y:r.top-dy-box.top-pad,w:r.width+2*pad,h:r.height+2*pad})})});
    const text=block.slice();
    (o.keepClear||[]).forEach(r=>block.push(r));
    const L=o.logo.getBoundingClientRect(),R=L.width/2,cx=L.left-box.left+R,cy=L.top-shift(o.logo)-box.top+R;
    const wide=W>=900,s=wide?40:30,orbit=R+(wide?52:40);
    const list=shuffle(names.filter((n,i)=>names.indexOf(n)===i&&n!=='puntos'),rng(hash(o.seed))),n=list.length;
    const hits=(x,y,w,h)=>block.some(r=>x<r.x+r.w&&x+w>r.x&&y<r.y+r.h&&y+h>r.y);
    const fits=(x,y)=>x>=4&&y>=4&&x+s<=W-4&&y+s<=Ht-4&&!hits(x,y,s,s);
    const crown=[{x:cx-R-20,y:cy-R-20,w:2*R+40,h:2*R+40}];
    let body=`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R+8).toFixed(1)}" stroke-width="1.6"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R+17).toFixed(1)}" stroke-width="2.6" stroke-dasharray="0 8"/>`;
    // Seven places on the upper part of a circle: one on top and three pairs, every 38 degrees.
    for(let k=0;k<4;k++){
      const a=(-90+k*38)*Math.PI/180,dx=Math.cos(a)*orbit,dy=Math.sin(a)*orbit;
      const xr=cx+dx-s/2,xl=cx-dx-s/2,y=cy+dy-s/2,name=list[k%n];
      const okR=fits(xr,y),okL=fits(xl,y);
      if(k===0){if(okR){body+=float(draw(name,xr,y,s,0,1.6),0);crown.push({x:xr,y,w:s,h:s})}continue}
      if(o.mirror?okR&&okL:okR){body+=float(draw(name,xr,y,s,0,1.6),k);crown.push({x:xr,y,w:s,h:s})}
      if(o.mirror?okR&&okL:okL){body+=float(flipped(name,xl,y,s,1.6),k+4);crown.push({x:xl,y,w:s,h:s})}
    }
    // The filigree sits a little inside the header so none of it is cut by the edge.
    const cs=wide?176:54,inset=wide?16:6;
    const near=r=>crown.concat(text).some(c=>r.x<c.x+c.w+8&&r.x+r.w+8>c.x&&r.y<c.y+c.h+8&&r.y+r.h+8>c.y);
    const cl={x:inset,y:inset,w:cs,h:cs},cr={x:W-inset-cs,y:inset,w:cs,h:cs},corners=!near(cl)&&!near(cr);
    let fill='';
    if(corners){
      const style=DOODLE[o.corner]?o.corner:'filigrana';
      if(style==='filigrana')fill=corner(cr.x,inset,cs,false)+corner(cl.x,inset,cs,true);
      else body+=doodle(style,cl.x,inset,cs,false)+doodle(style,cr.x,inset,cs,true);
    }
    let drift='';
    if(wide){
      // The sides are what is left beside the widest of the text, the logo and its crown, the same on both sides.
      const used=crown.concat(text);
      const half=Math.max(...used.map(r=>Math.max(W/2-r.x,r.x+r.w-W/2)))+24;
      const side=Math.floor(W/2-half);
      if(side>=150)drift=sideDrift(list,side,Ht,corners?cs+inset:0,W,o.seed);
    }
    H.insertAdjacentHTML('afterbegin',svg(W,Ht,o.color,o.alpha,body+drift+`<g fill="#${o.color}" fill-opacity="${o.alpha}" stroke="none">${fill}</g>`,'orn'));
    // The drift moves by one whole round of the drawings, so the loop has no seam; it stays still when the
    // visitor's system asks for less motion.
    if(drift&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      H.querySelectorAll('.orn .drift').forEach(g=>{const d=+g.dataset.d;g.animate([{transform:'translate(0,0)'},{transform:`translate(${d}px,${d}px)`}],{duration:d/9*1000,iterations:Infinity})});
    }
  }

  // Diagonal lines of drawings for one side, drawn for the left and mirrored for the right. Lines run down to the
  // right; along a line the drawings step by `d`, and the lines are `g` apart. The drawing at line i, step k is
  // number 2i+k of the list, so touching drawings always differ, and moving by a whole round (n steps) looks the same.
  let sideId=0;
  function sideDrift(list,Wr,Hr,hole,W,seed){
    const n=list.length,s=34,d=112,g=150,round=n*d,id='orn'+(++sideId);
    let icons='';
    const kMin=Math.floor((-round-s)/d)-1,kMax=Math.ceil(Hr/d)+1;
    for(let k=kMin;k<=kMax;k++){
      const y=k*d;
      for(let i=Math.floor((-round-s-k*d)/g)-1;i<=Math.ceil((Wr-k*d)/g)+1;i++){
        const x=i*g+k*d;
        // Keep only drawings that pass through the side at some point of the round.
        if(x+round<-s||x>Wr||y+round<-s||y>Hr)continue;
        if(Math.max(-s-x,-s-y)>Math.min(Wr-x,Hr-y))continue;
        const name=list[((2*i+k)%n+n)%n];
        icons+=draw(name,x,y,s,0,1.4);
      }
    }
    // Fades: toward the text (right end of the left side), at the top and bottom, and around the corner filigree.
    const defs=`<defs><linearGradient id="${id}h" x1="0" x2="${Wr}" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset="${((Wr-140)/Wr).toFixed(3)}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`+
      `<linearGradient id="${id}v" x1="0" x2="0" y1="0" y2="${Hr}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${(50/Hr).toFixed(3)}" stop-color="#fff"/><stop offset="${((Hr-110)/Hr).toFixed(3)}" stop-color="#fff"/><stop offset="${((Hr-50)/Hr).toFixed(3)}" stop-color="#fff" stop-opacity="0"/></linearGradient>`+
      `<radialGradient id="${id}c" cx="0" cy="0" r="${(hole*1.5).toFixed(0)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000"/><stop offset=".7" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`+
      `<mask id="${id}mh" maskUnits="userSpaceOnUse" x="0" y="0" width="${Wr}" height="${Hr}"><rect width="${Wr}" height="${Hr}" fill="url(#${id}h)"/></mask>`+
      `<mask id="${id}mv" maskUnits="userSpaceOnUse" x="0" y="0" width="${Wr}" height="${Hr}"><rect width="${Wr}" height="${Hr}" fill="url(#${id}v)"/>${hole?`<rect width="${(hole*1.5).toFixed(0)}" height="${(hole*1.5).toFixed(0)}" fill="url(#${id}c)"/>`:''}</mask></defs>`;
    const one=`<g mask="url(#${id}mh)"><g mask="url(#${id}mv)"><g class="drift" data-d="${round}">${icons}</g></g></g>`;
    return defs+`<g stroke-opacity=".55">${one}</g><g stroke-opacity=".55" transform="translate(${W} 0) scale(-1 1)">${one}</g>`;
  }

  return {SETS,header,lum,CORNERS:Object.keys(DOODLE),
    // Shows every corner style, for checking how they look.
    corners(color){return Object.keys(DOODLE).map(k=>`<figure>${svg(160,160,color||'333333',1,k==='filigrana'?`<g fill="#${color||'333333'}" stroke="none">${corner(8,8,144,true)}</g>`:doodle(k,8,8,144,false))}<figcaption>${k}</figcaption></figure>`).join('')},
    // Shows every drawing of a set, for checking how they look.
    sheet(set,color){const names=set?SETS[set]:Object.keys(I);return names.map(n=>`<figure>${svg(72,72,color||'333333',1,draw(n,6,6,60,0,1.6))}<figcaption>${n}</figcaption></figure>`).join('')}};
})();
