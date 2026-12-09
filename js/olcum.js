/* ELK MASTER — Ölçüm rehberleri: "probu nereye koy, ekranda ne görmelisin".
   Veri: olcum/veri.js → ELK_OLCUM[id] = {grup, baslik, ne, alet, guvenlik[], adimlar[{b, m, s:{...sahne}}], tablo[[okuma,anlam]], hata[], ders[]}
   Sahne (s): {alet:'mm'|'megger'|'pens', kademe, ekran, cihaz, k:kırmızı uç, s:siyah uç, o:{cihaz seçenekleri}, alt:alt yazı, ton:'ok'|'kotu'|'uyari'|'bilgi'}
   Şemalar tek kalıptan çizilir (olcSahne) — elle SVG yazılmaz. */

const OLC_R = {ink:'#1c232d', soft:'#4b5563', L:'#b45309', N:'#0369a1', PE:'#15803d', bad:'#b91c1c', panel:'#f1f5f9', line:'#cbd5e1'};
const OLC_TON = {ok:['#f0fdf4','#15803d'], kotu:['#fef2f2','#b91c1c'], uyari:['#fff7ea','#b45309'], bilgi:['#eff6ff','#0369a1']};
function oT(x,y,t,o){ o=o||{}; return `<text x="${x}" y="${y}" fill="${o.c||OLC_R.ink}" font-size="${o.fs||11}"${o.b?' font-weight="700"':''} text-anchor="${o.a||'middle'}">${t}</text>`; }
function oUc(x,y,et,o){ o=o||{}; const ly=o.alt?y+24:y-14;
  return `<circle cx="${x}" cy="${y}" r="9" fill="#ffffff" stroke="${OLC_R.ink}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="3" fill="${OLC_R.soft}"/>`+(et?oT(o.lx||x, o.ly||ly, et, {fs:o.fs||11, b:1, c:o.c}):''); }

/* ---------- cihazlar: {svg, u:{uçAdı:[x,y]}} ---------- */
const OLC_CIHAZ = {
  /* motor klemens kutusu: üst W2 U2 V2, alt U1 V1 W1 */
  klemens(o){ const X=[262,330,398], u={W2:[X[0],104],U2:[X[1],104],V2:[X[2],104],U1:[X[0],176],V1:[X[1],176],W1:[X[2],176],'gövde':[226,222]};
    let s=`<rect x="200" y="56" width="240" height="186" rx="10" fill="${OLC_R.panel}" stroke="${OLC_R.ink}" stroke-width="1.5"/>`+oT(320,74,'Motor klemens kutusu',{fs:11,c:OLC_R.soft});
    if(o.sargi) s+=[['U1','U2','#b45309'],['V1','V2','#0369a1'],['W1','W2','#7c3aed']].map(a=>`<line x1="${u[a[0]][0]}" y1="${u[a[0]][1]}" x2="${u[a[1]][0]}" y2="${u[a[1]][1]}" stroke="${a[2]}" stroke-width="2.5" stroke-dasharray="6 4"/>`).join('');
    if(o.kopru==='yildiz') s+=`<rect x="${X[0]-4}" y="98" width="${X[2]-X[0]+8}" height="12" rx="4" fill="${OLC_R.PE}"/>`;
    if(o.kopru==='ucgen') s+=X.map(x=>`<rect x="${x-6}" y="104" width="12" height="72" rx="4" fill="${OLC_R.PE}"/>`).join('');
    s+=oUc(u.W2[0],104,'W2')+oUc(u.U2[0],104,'U2')+oUc(u.V2[0],104,'V2')+oUc(u.U1[0],176,'U1',{alt:1})+oUc(u.V1[0],176,'V1',{alt:1})+oUc(u.W1[0],176,'W1',{alt:1});
    s+=`<circle cx="226" cy="222" r="8" fill="#ffffff" stroke="${OLC_R.PE}" stroke-width="2"/>`+oT(244,226,'gövde / PE vidası',{a:'start',fs:10.5,c:OLC_R.PE,b:1});
    if(o.kopru==='yok') s+=oT(432,226,'köprüler sökülü',{a:'end',fs:10.5,c:OLC_R.soft});
    return {svg:s,u}; },
  /* kontaktör */
  kontaktor(o){ const X=[214,258,302,346,390,428], top=['A1','1','3','5','13','21'], bot=['A2','2','4','6','14','22'], u={};
    let s=`<rect x="196" y="74" width="248" height="150" rx="8" fill="${OLC_R.panel}" stroke="${OLC_R.ink}" stroke-width="1.5"/>`;
    s+=`<rect x="232" y="128" width="140" height="40" rx="6" fill="${o.bas?'#fef2f2':'#ffffff'}" stroke="${o.bas?OLC_R.bad:OLC_R.line}" stroke-width="${o.bas?2:1}"/>`+oT(302,145,'KONTAKTÖR',{fs:10.5,b:1})+oT(302,160,o.bas?'pime elle basılı':'boşta (bobin enerjisiz)',{fs:10,c:o.bas?OLC_R.bad:OLC_R.soft});
    top.forEach((t,i)=>{ u[t]=[X[i],100]; s+=oUc(X[i],100,t,{ly:66}); });
    bot.forEach((t,i)=>{ u[t]=[X[i],198]; s+=oUc(X[i],198,t,{ly:238}); });
    s+=oT(214,250,'bobin',{fs:10,c:OLC_R.soft})+oT(302,250,'güç kontakları',{fs:10,c:OLC_R.soft})+oT(390,250,'NO',{fs:10,c:OLC_R.PE,b:1})+oT(428,250,'NC',{fs:10,c:OLC_R.bad,b:1});
    return {svg:s,u}; },
  /* termik röle */
  termik(o){ const X=[226,272,318], u={};
    let s=`<rect x="200" y="74" width="244" height="150" rx="8" fill="${OLC_R.panel}" stroke="${OLC_R.ink}" stroke-width="1.5"/>`+oT(272,152,'TERMİK RÖLE',{fs:10.5,b:1});
    ['1','3','5'].forEach((t,i)=>{ u[t]=[X[i],100]; s+=oUc(X[i],100,t,{ly:66}); });
    ['2','4','6'].forEach((t,i)=>{ u[t]=[X[i],198]; s+=oUc(X[i],198,t,{ly:238}); });
    u['95']=[376,100]; u['96']=[376,198]; u['97']=[422,100]; u['98']=[422,198];
    s+=oUc(376,100,'95',{ly:66})+oUc(376,198,'96',{ly:238})+oUc(422,100,'97',{ly:66})+oUc(422,198,'98',{ly:238});
    s+=oT(376,250,'NC',{fs:10,c:OLC_R.bad,b:1})+oT(422,250,'NO',{fs:10,c:OLC_R.PE,b:1})+oT(272,250,'güç yolu',{fs:10,c:OLC_R.soft});
    s+=`<rect x="384" y="138" width="30" height="20" rx="4" fill="${o.atik?OLC_R.bad:'#ffffff'}" stroke="${OLC_R.ink}"/>`+oT(399,172,o.atik?'TEST basılı':'normal',{fs:10,c:o.atik?OLC_R.bad:OLC_R.soft});
    return {svg:s,u}; },
  /* otomat / sigorta */
  otomat(o){ const u={'giriş':[320,92],'çıkış':[320,212]}; const ac=o.kol==='O';
    let s=`<rect x="270" y="70" width="100" height="164" rx="8" fill="${OLC_R.panel}" stroke="${OLC_R.ink}" stroke-width="1.5"/>`;
    s+=`<rect x="300" y="126" width="40" height="52" rx="4" fill="#ffffff" stroke="${OLC_R.ink}"/><rect x="308" y="${ac?154:132}" width="24" height="18" rx="3" fill="${ac?OLC_R.bad:OLC_R.PE}"/>`+oT(388,156,ac?'kol O · OFF':'kol I · ON',{a:'start',fs:11,b:1,c:ac?OLC_R.bad:OLC_R.PE});
    s+=oUc(320,92,'')+oT(388,96,'giriş (üst)',{a:'start',fs:11,b:1})+oUc(320,212,'')+oT(388,216,'çıkış (alt)',{a:'start',fs:11,b:1});
    if(o.n){ u['N']=[226,152]; s+=`<rect x="206" y="92" width="40" height="120" rx="5" fill="#eff6ff" stroke="${OLC_R.N}"/>`+oUc(226,152,'')+oT(226,84,'N barası',{fs:10.5,c:OLC_R.N,b:1}); }
    return {svg:s,u}; },
  /* topraklı priz */
  priz(o){ const u={L:[288,150],N:[352,150],PE:[320,96]};
    let s=`<rect x="232" y="62" width="176" height="176" rx="14" fill="${OLC_R.panel}" stroke="${OLC_R.ink}" stroke-width="1.5"/><circle cx="320" cy="150" r="66" fill="#ffffff" stroke="${OLC_R.ink}" stroke-width="1.5"/>`;
    s+=`<circle cx="288" cy="150" r="9" fill="${OLC_R.ink}"/><circle cx="352" cy="150" r="9" fill="${OLC_R.ink}"/><rect x="312" y="88" width="16" height="16" rx="3" fill="${OLC_R.PE}"/><rect x="312" y="196" width="16" height="16" rx="3" fill="${OLC_R.PE}"/>`;
    s+=oT(288,180,'faz (L)',{fs:10.5,b:1,c:OLC_R.L})+oT(352,180,'nötr (N)',{fs:10.5,b:1,c:OLC_R.N})+oT(320,124,'toprak (PE)',{fs:10.5,b:1,c:OLC_R.PE});
    return {svg:s,u}; },
  /* pano baraları */
  bara(o){ const ad=['L1','L2','L3','N','PE'], rk=[OLC_R.L,OLC_R.L,OLC_R.L,OLC_R.N,OLC_R.PE], u={}; let s=oT(330,64,'Pano girişi / baralar',{fs:11,c:OLC_R.soft});
    ad.forEach((a,i)=>{ const y=88+i*36; u[a]=[300+i*24,y]; const yok=o.yok===a;
      s+=`<rect x="232" y="${y-7}" width="208" height="14" rx="3" fill="${yok?'#e5e7eb':rk[i]}" ${yok?`stroke="${OLC_R.bad}" stroke-dasharray="5 3"`:''}/>`+oT(216,y+4,a,{b:1,fs:12,c:yok?OLC_R.bad:rk[i]})+`<circle cx="${300+i*24}" cy="${y}" r="4" fill="#ffffff"/>`; });
    if(o.yok) s+=oT(336,250,o.yok+' fazı gelmiyor',{fs:10.5,c:OLC_R.bad,b:1});
    return {svg:s,u}; },
  /* motor / kompanzasyon kondansatörü */
  kondansator(o){ const u={'1':[292,92],'2':[348,92]};
    let s=`<rect x="262" y="104" width="116" height="134" rx="14" fill="${OLC_R.panel}" stroke="${OLC_R.ink}" stroke-width="1.5"/>`+oT(320,160,'KONDANSATÖR',{fs:10.5,b:1})+oT(320,180,o.etiket||'40 µF ±%5',{fs:13,b:1,c:OLC_R.L})+oT(320,198,'450 V~',{fs:10.5,c:OLC_R.soft});
    s+=`<rect x="286" y="92" width="12" height="14" fill="${OLC_R.soft}"/><rect x="342" y="92" width="12" height="14" fill="${OLC_R.soft}"/>`+oUc(292,92,'')+oUc(348,92,'');
    if(o.bosalt) s+=`<path d="M292 80 C292 52, 348 52, 348 80" fill="none" stroke="${OLC_R.bad}" stroke-width="3"/><rect x="304" y="50" width="32" height="14" rx="3" fill="#ffffff" stroke="${OLC_R.bad}" stroke-width="1.5"/>`+oT(350,62,'dirençle boşalt',{a:'start',fs:10.5,c:OLC_R.bad,b:1});
    if(o.sis) s+=`<path d="M262 150 Q250 170 262 192" fill="none" stroke="${OLC_R.bad}" stroke-width="3"/><path d="M378 150 Q390 170 378 192" fill="none" stroke="${OLC_R.bad}" stroke-width="3"/>`;
    return {svg:s,u}; },
  /* start (NO) ve stop (NC) butonu */
  buton(o){ const u={'13':[250,104],'14':[250,208],'11':[390,104],'12':[390,208]};
    let s=`<rect x="206" y="72" width="100" height="166" rx="8" fill="${OLC_R.panel}" stroke="${OLC_R.ink}" stroke-width="1.5"/><rect x="336" y="72" width="100" height="166" rx="8" fill="${OLC_R.panel}" stroke="${OLC_R.ink}" stroke-width="1.5"/>`;
    s+=`<circle cx="276" cy="156" r="16" fill="${OLC_R.PE}"/><circle cx="416" cy="156" r="16" fill="${OLC_R.bad}"/>`+oT(256,64,'START · NO',{fs:11,b:1,c:OLC_R.PE})+oT(386,64,'STOP · NC',{fs:11,b:1,c:OLC_R.bad});
    s+=oUc(250,104,'13',{lx:226,ly:108})+oUc(250,208,'14',{lx:226,ly:212})+oUc(390,104,'11',{lx:366,ly:108})+oUc(390,208,'12',{lx:366,ly:212});
    if(o.bas==='start') s+=oT(276,190,'basılı',{fs:10.5,c:OLC_R.bad,b:1});
    if(o.bas==='stop') s+=oT(416,190,'basılı',{fs:10.5,c:OLC_R.bad,b:1});
    return {svg:s,u}; },
  /* üç damarlı kablo: yakın uç solda, uzak uç sağda */
  kablo(o){ const ad=['L','N','PE'], rk=[OLC_R.L,OLC_R.N,OLC_R.PE], u={}; let s=oT(232,70,'yakın uç',{fs:10.5,c:OLC_R.soft})+oT(420,70,'uzak uç',{fs:10.5,c:OLC_R.soft});
    s+=`<rect x="262" y="92" width="128" height="128" rx="20" fill="${OLC_R.panel}" stroke="${OLC_R.line}"/>`+oT(326,136,'kablo',{fs:10.5,c:OLC_R.soft});
    ad.forEach((a,i)=>{ const y=108+i*48; u[a]=[232,y]; u[a+'u']=[420,y];
      const kop=o.kopuk===a; s+=`<line x1="232" y1="${y}" x2="${kop?316:420}" y2="${y}" stroke="${rk[i]}" stroke-width="4"/>`+(kop?`<line x1="336" y1="${y}" x2="420" y2="${y}" stroke="${rk[i]}" stroke-width="4"/>`+oT(326,y-8,'kopuk',{fs:10,c:OLC_R.bad,b:1}):'');
      s+=oUc(232,y,a,{lx:206,ly:y+4,c:rk[i]})+`<circle cx="420" cy="${y}" r="5" fill="${rk[i]}"/>`; });
    if(o.uzak) { const a=o.uzak.split('-'); const y1=u[a[0]+'u'][1], y2=u[a[1]+'u'][1]; s+=`<path d="M420 ${y1} C446 ${y1}, 446 ${y2}, 420 ${y2}" fill="none" stroke="${OLC_R.ink}" stroke-width="3"/>`+oT(326,246,'uzak uçta '+o.uzak+' köprülü',{fs:10.5,b:1}); }
    if(o.ezik) { const a=o.ezik.split('-'); const y1=u[a[0]][1], y2=u[a[1]][1]; s+=`<line x1="350" y1="${y1}" x2="350" y2="${y2}" stroke="${OLC_R.bad}" stroke-width="4"/>`+oT(326,246,'ezik yer: '+o.ezik+' birbirine değiyor',{fs:10.5,c:OLC_R.bad,b:1}); }
    return {svg:s,u}; },
  /* pens için üç faz iletkeni */
  hat(o){ const X=[256,320,384], ad=['L1','L2','L3'], u={}; let s='';
    if(o.tum) s+=`<rect x="246" y="84" width="148" height="132" rx="30" fill="${OLC_R.panel}" stroke="${OLC_R.soft}" stroke-width="2"/>`+oT(320,258,'çok damarlı kablonun tamamı',{fs:10.5,c:OLC_R.bad,b:1});
    ad.forEach((a,i)=>{ u[a]=[X[i],150]; s+=`<line x1="${X[i]}" y1="70" x2="${X[i]}" y2="234" stroke="${OLC_R.L}" stroke-width="7"/>`+oT(X[i],62,a,{b:1,c:OLC_R.L}); });
    if(o.deger && !o.tum) o.deger.forEach((d,i)=>{ s+=oT(X[i],254,d,{fs:11.5,b:1}); });
    u.tum=[320,150];
    return {svg:s,u}; }
};

/* ---------- sahne ---------- */
function olcSahne(c){
  const H=312, o=c.o||{}, dev=(OLC_CIHAZ[c.cihaz]||OLC_CIHAZ.klemens)(o), ton=OLC_TON[c.ton||'bilgi'];
  const pens=c.alet==='pens', meg=c.alet==='megger';
  let s=`<svg viewBox="0 0 460 ${H}"><rect width="460" height="${H}" fill="#ffffff"/>`;
  /* ölçü aleti gövdesi */
  const gv=meg?'#fef3c7':pens?'#fee2e2':'#dbeafe', gk=meg?'#b45309':pens?'#b91c1c':'#0369a1';
  s+=`<rect x="12" y="56" width="150" height="186" rx="12" fill="${gv}" stroke="${gk}" stroke-width="2"/>`;
  s+=oT(87,74,meg?'YALITIM ÖLÇER (megger)':pens?'PENS AMPERMETRE':'MULTİMETRE',{fs:10,b:1,c:gk});
  s+=`<rect x="24" y="82" width="126" height="50" rx="6" fill="#ecfccb" stroke="${OLC_R.ink}" stroke-width="1.5"/>`+oT(87,115,c.ekran||'—',{fs:(c.ekran||'').length>8?17:22,b:1});
  s+=`<circle cx="87" cy="174" r="26" fill="#ffffff" stroke="${OLC_R.ink}" stroke-width="1.5"/><line x1="87" y1="174" x2="87" y2="152" stroke="${gk}" stroke-width="4" stroke-linecap="round"/>`;
  s+=oT(87,222,'kademe: '+(c.kademe||''),{fs:11,b:1});
  /* cihaz yazıları prob kablolarının üstünde kalsın: önce gövde, sonra kablolar, en son yazılar */
  const devYazi=[]; s+=dev.svg.replace(/<text[^>]*>[\s\S]*?<\/text>/g, m=>{ devYazi.push(m.replace('<text ','<text paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round" ')); return ''; });
  if(pens){ const p=dev.u[c.k||'L1']||[320,150], r=c.k==='tum'?80:22;
    s+=`<path d="M162 150 C190 150, ${p[0]-r-30} ${p[1]}, ${p[0]-r} ${p[1]}" fill="none" stroke="${gk}" stroke-width="5"/><circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke="${gk}" stroke-width="6"/>`+(c.k==='tum'?'':oT(p[0],p[1]+r+16,'çene tek iletkende',{fs:10,c:gk,b:1}));
  } else {
    const lead=(ad,renk,jy,et)=>{ const p=dev.u[ad]; if(!p) return ''; const dy=p[1]>jy?-26:26;
      return `<circle cx="162" cy="${jy}" r="6" fill="${renk}"/><path d="M162 ${jy} C196 ${jy}, ${p[0]-46} ${p[1]+dy+ (renk===OLC_R.ink?10:-10)}, ${p[0]-5} ${p[1]+3}" fill="none" stroke="${renk}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${renk}" stroke="#ffffff" stroke-width="1.5"/>`; };
    s+=lead(c.s,OLC_R.ink,210,'COM')+lead(c.k,OLC_R.bad,188,'VΩ');
    s+=oT(150,180,meg?'+':'VΩ',{fs:9.5,a:'end',c:OLC_R.bad,b:1})+oT(150,218,meg?'–':'COM',{fs:9.5,a:'end',b:1});
  }
  s+=devYazi.join('');
  /* başlık + alt yazı */
  if(c.ust) s+=oT(230,24,c.ust,{fs:14,b:1});
  if(c.ust2) s+=oT(230,42,c.ust2,{fs:11,c:OLC_R.soft});
  s+=`<rect x="12" y="${H-46}" width="436" height="36" rx="8" fill="${ton[0]}" stroke="${ton[1]}" stroke-width="1.5"/>`+oT(230,H-23,c.alt||'',{fs:12.5,b:1,c:ton[1]});
  return s+'</svg>';
}

/* ---------- sayfalar ---------- */
const OLC_GRUP = ['Motor','Kumanda elemanları','Pano ve priz','Kablo ve kondansatör'];
function olcNos(){ return Object.keys(ELK_OLCUM).map(Number).sort((a,b)=>a-b); }
function olcBitti(n){ return !!(DB.olcum && DB.olcum[n]); }
function renderOlcumler(){
  let h=`<div class="panel"><h2 class="h2">Ölçüm rehberleri</h2><p class="muted">Ölçü aleti elinde: probu nereye koyacaksın, ekranda ne görmelisin, gördüğün ne demek. Her rehber 5–10 dakika. Adımların hepsi resimli; yazdırıp panonun yanına da asabilirsin.</p>
    <div class="saha" style="margin-top:10px"><b>Değişmez kural:</b> Ω (direnç), süreklilik ve megger ölçümleri <b>yalnız enerjisiz</b> devrede yapılır. Önce kes, kilitle, gerilim yokluğunu ölç (Ders 12).</div></div>`;
  OLC_GRUP.forEach(g=>{ const ns=olcNos().filter(n=>ELK_OLCUM[n].grup===g); if(!ns.length) return;
    h+=`<div class="panel"><h3 class="h3">${g}</h3><ol class="modlist">${ns.map(n=>`<li onclick="go('olcum',${n})"><span class="mno">Ö${n}</span><span class="mt">${esc(ELK_OLCUM[n].baslik)}<br><span class="muted small">${esc(ELK_OLCUM[n].alet)}</span></span>${olcBitti(n)?'<span class="ok">okudum</span>':'<span class="muted">'+ELK_OLCUM[n].adimlar.length+' adım</span>'}</li>`).join('')}</ol></div>`; });
  app().innerHTML=h;
}
function openOlcum(n){
  const d=ELK_OLCUM[n]; if(!d) return go('olcumler');
  const nos=olcNos(), i=nos.indexOf(n), pv=nos[i-1], nx=nos[i+1];
  let h=`<div class="crumb"><a onclick="go('olcumler')">Ölçüm rehberleri</a> › ${esc(d.grup)}</div>
  <article class="panel ders"><div class="modhead"><div class="mno big">Ö${n}</div><div><h2 class="h2">${esc(d.baslik)}</h2><div class="muted small">${esc(d.alet)} · ${d.adimlar.length} adım · ≈${d.sure||8} dk</div></div></div>
  <div class="dersbody olcbody">
    <div class="hedef"><div class="kutu-h">Ne zaman yaparsın</div>${d.ne}</div>
    <div class="olc-guv"><div class="kutu-h">Önce güvenlik</div><ul>${d.guvenlik.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
  d.adimlar.forEach((a,k)=>{ h+=`<section class="parca olc-adim"><h3 class="sechead"><span class="secno">${k+1}</span>${a.b}</h3>
      <div class="figwrap" data-kid="a${k}"><div class="fighead">Adım ${k+1} — ${esc(a.b)}</div><figure class="fig">${olcSahne(a.s)}</figure></div>
      <div class="ptext">${a.m}</div></section>`; });
  h+=`<section class="parca"><h3 class="sechead"><span class="secno">=</span>Okuduğun değer ne demek</h3>
      <div class="tblwrap"><table class="tbl"><tr><th>Ekranda</th><th>Anlamı</th><th>Ne yaparsın</th></tr>${d.tablo.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table></div></section>
    <section class="usta"><div class="usta-h">Sık yapılan hatalar</div>${d.hata.map(x=>`<p class="usta-deme">${x}</p>`).join('')}</section>
    ${d.usta?`<section class="usta"><div class="usta-h">Usta gibi söyle</div><p class="usta-soz">${d.usta}</p></section>`:''}
    <p class="muted small derin">İlgili dersler: ${(d.ders||[]).filter(x=>ELK_DERS[x]).map(x=>`<a class="lnk" onclick="go('ders',${x})">D${x} ${esc(ELK_DERS[x].baslik)}</a>`).join(' · ')}</p>
  </div>
  <div class="row">${olcBitti(n)?'':`<button class="btn" onclick="olcBitir(${n})">Okudum</button>`}<button class="btn ghost" onclick="window.print()">Yazdır</button></div>
  <div class="modnav">${pv?`<button class="btn ghost sm" onclick="go('olcum',${pv})">← Ö${pv}</button>`:'<span></span>'}${nx?`<button class="btn sm" onclick="go('olcum',${nx})">Ö${nx} ${esc(ELK_OLCUM[nx].baslik)} →</button>`:''}</div></article>`;
  app().innerHTML=h;
  if(typeof kalemBagla==='function') kalemBagla('o'+n, '.olcbody');
}
function olcBitir(n){ DB.olcum=DB.olcum||{}; DB.olcum[n]=todayStr(); persist(); toast('İşaretlendi'); const nos=olcNos(), nx=nos[nos.indexOf(n)+1]; if(nx) go('olcum',nx); else go('olcumler'); }
