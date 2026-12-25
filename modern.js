if(!window.fonicaMobileClean){
if(!window.haspStudio47){

window.addEventListener('load',()=>{const $=x=>document.getElementById(x),lib=$('library255'),filter=$('libWork255'),choice=$('demoChoice');if(!lib||!filter)return;
const shell=document.createElement('div');shell.id='spShell';shell.innerHTML='<aside id="spLeft"><h3>내 라이브러리</h3><div id="spAlbums"></div></aside><main id="spCenter"><div id="spHero"><small>ALBUM COLLECTION</small><h1 id="spTitle">전체 작품</h1></div></main><aside id="spRight"><h3>재생목록</h3><small>현재 재생곡</small><p id="spCurrent"></p><h3>다음 곡 후보</h3><div id="spNext"></div></aside>';
document.body.insertBefore(shell,document.body.firstChild);const center=$('spCenter');center.append(lib);lib.open=true;
const studio=document.createElement('details');studio.id='spStudio';studio.open=true;studio.innerHTML='<summary>Fonica Studio / 음원 모듈 · FMDSP</summary>';center.insertBefore(studio,lib);
for(const id of ['pitchRack28','auxRack25','drumRack14','windRack25','workspace']){const e=$(id);if(e)studio.append(e)}
function albums(){const a=$('spAlbums');a.replaceChildren();Array.from(filter.options).forEach((o,i)=>{const btn=document.createElement('button'),cover=document.createElement('span'),label=document.createElement('span');cover.className='spCover';cover.style.background='linear-gradient(135deg,hsl('+((i*47+245)%360)+' 45% 42%),#161616)';cover.textContent=o.textContent.match(/TH\s*[\d.]+/)?.[0]||'ALL';label.textContent=o.textContent;btn.append(cover,label);btn.onclick=()=>{filter.value=o.value;filter.dispatchEvent(new Event('change',{bubbles:true}));refresh()};a.append(btn)})}
function refresh(){$('spTitle').textContent=filter.selectedOptions[0]?.textContent||'전체 작품';$('spCurrent').textContent=$('nowPlaying26Title')?.textContent||'재생 대기';const opts=Array.from(choice?.options||[]);$('spNext').replaceChildren(...opts.slice((choice?.selectedIndex??-1)+1,(choice?.selectedIndex??-1)+9).map(o=>{const p=document.createElement('p');p.textContent=o.textContent;return p}))}
albums();refresh();new MutationObserver(albums).observe(filter,{childList:true});filter.addEventListener('change',refresh);choice?.addEventListener('change',refresh);if($('nowPlaying26Title'))new MutationObserver(refresh).observe($('nowPlaying26Title'),{childList:true,subtree:true,characterData:true});
});

}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const shell=document.getElementById('spShell'),center=document.getElementById('spCenter'),lamp=document.getElementById('transportLamp'),editor=document.getElementById('midiEdit137'),studio=document.getElementById('spStudio');if(!shell||!center)return;const top=document.createElement('div');top.id='spTop';if(lamp)top.append(lamp);const label=document.createElement('span');label.textContent='Fonica';top.append(label);shell.before(top);if(editor){center.insertBefore(editor,studio||document.getElementById('library255'));editor.open=true}});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),top=$('spTop'),hero=$('spHero'),right=$('spRight'),filter=$('libWork255');if(!top||!hero||!right)return;const search=$('libSearch255');if(search)top.append(search);const cover=document.createElement('div');cover.id='spHeroCover';hero.prepend(cover);function sync(){const o=filter?.selectedOptions[0];cover.textContent=o?.textContent.match(/TH\s*[\d.]+/)?.[0]||'HASP';cover.style.background='linear-gradient(135deg,hsl('+(((filter?.selectedIndex||0)*47+245)%360)+' 45% 42%),#161616)';document.querySelectorAll('#spAlbums button').forEach(b=>b.title=b.textContent)}sync();filter?.addEventListener('change',sync);for(const id of ['workspace','midiEdit137']){const e=$(id);if(e)right.prepend(e)} });
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),right=$('spRight'),studio=$('spStudio'),center=$('spCenter');if(!right||!studio||!center)return;right.prepend(studio);studio.open=true;for(const id of ['pitchRack28','auxRack25','drumRack14','windRack25','workspace','midiEdit137']){const e=$(id);if(e)studio.append(e)}const title=document.createElement('h3');title.textContent='Fonica · SOUND STUDIO';right.prepend(title);const play=document.createElement('button');play.textContent='▶';play.style.cssText='background:#1ed760;color:black;border:0;border-radius:50%;width:54px;height:54px;font-size:23px;margin:16px 24px';play.onclick=()=>$('play')?.click();center.insertBefore(play,$('library255'));});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),filter=$('libWork255');if(!$('spShell'))return;document.body.classList.add('spReady');const colors={'04':'#8541a0','05':'#ad536d','06':'#a52d38','07':'#a6b6d4','075':'#805b99','08':'#393c89','09':'#b56a91','10':'#758c3d','105':'#bd8744','11':'#753d51','12':'#427e99','13':'#587e79','14':'#a4434e','15':'#596db0','16':'#ba8552','17':'#785c91','18':'#51978d','19':'#a67a45','20':'#526eab'};function color(t){return colors[t.match(/TH\s*(\d+)/i)?.[1]]||'#555'}function paint(){document.querySelectorAll('#spAlbums button').forEach(b=>{const c=b.querySelector('.spCover');if(c)c.style.setProperty('--albumColor',color(b.textContent))});$('spHeroCover')?.style.setProperty('--albumColor',color(filter?.selectedOptions[0]?.textContent||''))}paint();filter?.addEventListener('change',paint);if($('spAlbums'))new MutationObserver(paint).observe($('spAlbums'),{childList:true});const b=document.createElement('button');b.id='spTools';b.textContent='전체 설정';b.onclick=()=>document.body.classList.toggle('spOriginal');document.body.classList.add('spOriginal')});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const c=document.getElementById('spCenter'),w=document.getElementById('work21'),l=document.getElementById('library255');if(c&&w&&l)c.insertBefore(w,l.nextSibling)});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),filter=$('libWork255'),cover=$('spHeroCover'),shell=$('spShell');function sync(){if(cover&&shell)shell.style.setProperty('--spAlbum',cover.style.getPropertyValue('--albumColor')||'#555')}sync();filter?.addEventListener('change',sync);if(cover)new MutationObserver(sync).observe(cover,{attributes:true,attributeFilter:['style']});for(const id of ['engine','voice24']){const e=$(id);if(e&&Array.from(e.options).some(o=>o.value==='hybrid')){e.value='hybrid';e.dispatchEvent(new Event('change',{bubbles:true}))}}});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const t=document.getElementById('transportControls');if(!t)return;const extra=document.createElement('div');extra.id='spPlayerExtras';extra.hidden=true;t.append(extra);const keep=new Set(['nowPlaying26','prev21','play','pauseResume','stop','next21','shuffle29','seek','cd21','spPlayerExtras']);for(const e of Array.from(t.children)){if(!keep.has(e.id)&&!e.querySelector('#vol128'))extra.append(e)}const b=document.createElement('button');b.id='spPlayerSettings';b.textContent='⚙';b.title='재생 설정';b.onclick=()=>extra.hidden=!extra.hidden;t.append(b)});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),t=$('transportControls'),now=$('nowPlaying26'),extra=$('spPlayerExtras');if(!t||!now||!extra)return;const make=(id,parent)=>{const e=document.createElement('div');e.id=id;parent.append(e);return e};const cover=make('spMiniCover',now);now.prepend(cover);const mid=make('spPlayerMid',t),buttons=make('spPlayerButtons',mid),progress=make('spPlayerProgress',mid),right=make('spPlayerRight',t);const move=(id,parent)=>{const e=$(id);if(e)parent.append(e);return e};const sh=move('shuffle29',buttons);if(sh)sh.textContent='⇄';const prev=move('prev21',buttons);if(prev)prev.textContent='⏮';const main=document.createElement('button');main.id='spMainPlay';buttons.append(main);const next=move('next21',buttons);if(next)next.textContent='⏭';const stop=move('stop',buttons);if(stop)stop.textContent='■';for(const id of ['play','pauseResume','cd21'])move(id,extra);const a=document.createElement('span'),b=document.createElement('span');progress.append(a);move('seek',progress);progress.append(b);const vol=$('vol128');if(vol)right.append(vol.closest('label')||vol);move('spPlayerSettings',right);function sync(){const state=$('nowPlaying26Label')?.textContent||'';main.textContent=/NOW PLAYING|PLAYING/i.test(state)?'Ⅱ':'▶';main.title=state;const times=($('positionRead')?.textContent||'00:00 / 00:00').split('/');a.textContent=times[0].trim();b.textContent=(times[1]||'00:00').trim();const code=$('work21code')?.textContent||'HASP';cover.textContent=code;cover.style.background=$('spHeroCover')?.style.getPropertyValue('--albumColor')||'#333';if(sh&&sh.textContent!=='⇄')sh.textContent='⇄'}main.onclick=()=>{const state=$('nowPlaying26Label')?.textContent||'';(/PLAYING|PAUSE/i.test(state)?$('pauseResume'):$('play'))?.click()};for(const id of ['nowPlaying26Label','positionRead','work21code','shuffle29']){const e=$(id);if(e)new MutationObserver(sync).observe(e,{childList:true,subtree:true,characterData:true,attributes:true})}sync()});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const rack=document.getElementById('drumRack14'),face=rack?.querySelector('.rhythmFace1414');if(!face)return;face.querySelectorAll('.rhythmDial1414').forEach(e=>e.remove());const steps=face.querySelector('.rhythmSteps1414');for(const n of ['BASS','SNARE','TOMS','RIM','HI HAT','CYMBAL']){const e=document.createElement('span');e.className='d909Voice';const b=document.createElement('b');b.textContent=n;const k=document.createElement('span');k.className='d909Knob';e.append(b,k);face.insertBefore(e,steps)} });
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),code=$('work21code'),name=$('work21name'),shell=$('spShell'),cover=$('spHeroCover');if(!code||!shell||!cover)return;function sync(){const raw=code.textContent.trim();const match=raw.match(/TH\s*([\d.]+)/i);if(!match)return;const key=match[1].replace(/\./g,'');const buttons=[...document.querySelectorAll('#spAlbums button')];const btn=buttons.find(b=>{const m=b.textContent.match(/TH\s*([\d.]+)/i);return m&&m[1].replace(/\./g,'')===key});const color=btn?.querySelector('.spCover')?.style.getPropertyValue('--albumColor')||'#555';shell.style.setProperty('--spAlbum',color);cover.style.setProperty('--albumColor',color);cover.textContent='TH '+match[1];const title=$('spTitle');if(title)title.textContent=btn?.querySelector('span:not(.spCover)')?.textContent||name?.textContent||raw;const mini=$('spMiniCover');if(mini){mini.style.background=color;mini.textContent='TH '+match[1]}}for(const e of [code,name,$('nowPlaying26Title')])if(e)new MutationObserver(sync).observe(e,{childList:true,subtree:true,characterData:true});sync()});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const c=document.getElementById('spCenter'),w=document.getElementById('work21');if(!c||!w)return;const p=document.createElement('section');p.id='spFmdspPanel';w.after(p);for(const id of ['fmdsp15Title','specBlock','mixBlock','field13']){const e=document.getElementById(id);if(e)p.append(e)}const stack=document.createElement('div');stack.id='spArchiveStack';stack.style.cssText='grid-column:2;min-width:0;display:grid;gap:12px;align-self:start';w.before(stack);stack.append(w,p);p.style.gridColumn='auto';w.style.gridColumn='auto';const style=document.createElement('style');style.textContent='#spArchiveStack #work21{width:100%!important;max-width:none!important;margin:0!important;box-sizing:border-box}#spArchiveStack #spFmdspPanel{min-width:0;background:#080808;padding:12px;border-radius:8px;overflow:hidden}@media(max-width:1050px){#spArchiveStack{grid-column:1!important}}';document.head.append(style)});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>window.scrollTo(0,0));
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const b=document.getElementById('spMainPlay');if(!b)return;const sync=()=>{b.dataset.playing=String(b.textContent.includes('Ⅱ'))};new MutationObserver(sync).observe(b,{childList:true,characterData:true,subtree:true});sync()});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),top=$('spTop'),center=$('spCenter'),right=$('spRight'),hero=$('spHero'),lib=$('library255'),filter=$('libWork255');if(!top||!center||!right||!hero||!lib||!filter)return;
const brand=document.createElement('div');brand.className='haspBrand31';const lamp=$('transportLamp');if(lamp)brand.append(lamp);const name=Array.from(top.children).find(e=>e.tagName==='SPAN');if(name)brand.append(name);top.prepend(brand);const version=document.createElement('span');version.className='haspVersion31';version.textContent='BETA 1.3';top.append(version);
const meta=document.createElement('div');meta.className='haspAlbumMeta31';hero.append(meta);
const actions=document.createElement('div');actions.className='haspActions31';const play=center.querySelector(':scope > button');if(play){play.setAttribute('aria-label','선택곡 재생');actions.append(play)}const shuffle=document.createElement('button');shuffle.type='button';shuffle.textContent='⇄';shuffle.title='셔플';shuffle.onclick=()=>$('shuffle29')?.click();const fav=document.createElement('button');fav.type='button';fav.textContent='☆';fav.title='즐겨찾기 필터';fav.onclick=()=>$('favFilter284')?.click();actions.append(shuffle,fav);center.insertBefore(actions,lib);
const header=document.createElement('div');header.className='haspListHead31';for(const t of ['#','제목','☆']){const e=document.createElement('span');e.textContent=t;header.append(e)}$('libRows255')?.before(header);
const work=$('work21'),fmdsp=$('spFmdspPanel'),studio=$('spStudio');if(work)right.prepend(work);if(fmdsp){if(studio)studio.before(fmdsp);else right.append(fmdsp)}
const cover=$('spHeroCover'),rightCover=document.createElement('div');rightCover.style.cssText='aspect-ratio:1;max-height:220px;display:grid;place-items:center;border-radius:6px;margin:0 0 14px;background:linear-gradient(135deg,var(--spAlbum,#444),#151515);color:#fff;font:700 28px Galmuri11,monospace';if(work)work.prepend(rightCover);
function update(){const opts=Array.from(filter.options);const idx=filter.selectedIndex;const count=$('libCount255')?.textContent?.split('/')[0]?.trim()||'';meta.textContent='TOUHOU PROJECT · '+(count?count+' TRACKS':'MUSIC LIBRARY');Array.from($('spAlbums')?.children||[]).forEach((b,i)=>b.classList.toggle('haspSelected31',i===idx));const text=$('work21code')?.textContent||cover?.textContent||'HASP';if(rightCover.textContent!==text)rightCover.textContent=text;shuffle.setAttribute('aria-pressed',$('shuffle29')?.getAttribute('aria-pressed')||'false');fav.setAttribute('aria-pressed',$('favFilter284')?.getAttribute('aria-pressed')||'false')}
filter.addEventListener('change',update);for(const id of ['libCount255','work21code','shuffle29','favFilter284']){const e=$(id);if(e)new MutationObserver(update).observe(e,{childList:true,characterData:true,subtree:true,attributes:id==='shuffle29'||id==='favFilter284',attributeFilter:id==='shuffle29'||id==='favFilter284'?['aria-pressed']:undefined})}update();
});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),right=$('spRight'),studio=$('spStudio'),fmdsp=$('spFmdspPanel');if(!right||!studio)return;right.prepend(studio);studio.open=true;const work=$('work21');if(work)work.querySelector(':scope > div[style*="aspect-ratio:1"]')?.classList.add('haspRightCover32');for(const id of ['pitchRack28','auxRack25','workspace','midiEdit137']){const e=$(id);if(e)studio.append(e)}if(fmdsp){const workspace=$('workspace');if(workspace)workspace.after(fmdsp);else studio.append(fmdsp);for(const id of ['fmdsp15Title','specBlock','mixBlock','field13']){const e=$(id);if(e)fmdsp.append(e)}}});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const lib=document.getElementById('library255'),choice=document.getElementById('demoChoice');if(!lib||!choice)return;const row=document.createElement('div');row.id='haspPristine36';const file=document.createElement('input');file.type='file';file.accept='.mid,.midi';file.hidden=true;const btn=document.createElement('button'),reset=document.createElement('button'),status=document.createElement('span');btn.textContent='시원의 비트 MIDI 교체';reset.textContent='원본 복원';btn.onclick=()=>file.click();reset.onclick=()=>{window.haspPristineReset36();status.textContent='원본 복원됨'};file.onchange=async()=>{try{if(!file.files[0])return;const n=await window.haspPristineImport36(file.files[0]);status.textContent='등록 완료 · '+n+' notes · 다음 재생부터 적용'}catch(e){status.textContent=e.message}finally{file.value=''}};row.append(btn,reset,status,file);lib.before(row);const sync=()=>{row.hidden=choice.value!=='lib_pristine'};choice.addEventListener('change',sync);sync()});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),f=$('libWork255'),hero=$('spHeroCover'),shell=$('spShell'),title=$('spTitle'),meta=document.querySelector('.haspAlbumMeta31'),albums=$('spAlbums');if(!f||!hero||!shell)return;function paint(){const on=f.value==='99';hero.classList.toggle('haspOriginalCover40',on);const opt=Array.from(f.options).findIndex(o=>o.value==='99');const tile=albums?.children[opt]?.querySelector('.spCover');if(tile){tile.classList.add('haspOriginalCover40');if(tile.textContent!=='HASP')tile.textContent='HASP'}if(on){if(hero.textContent!=='CHROMATIC\nHORIZONS')hero.textContent='CHROMATIC\nHORIZONS';if(title&&title.textContent!=='Chromatic Horizons')title.textContent='Chromatic Horizons';shell.style.setProperty('--spAlbum','#874557');if(meta)meta.textContent='HASP ORIGINALS · 2026 · 4 TRACKS';}const mini=$('spMiniCover'),choice=$('demoChoice');if(mini)mini.classList.toggle('haspOriginalCover40',!!choice?.value?.startsWith('lib_hasp_'))}f.addEventListener('change',paint);$('demoChoice')?.addEventListener('change',paint);$('libCount255')&&new MutationObserver(paint).observe($('libCount255'),{childList:true,characterData:true,subtree:true});paint()});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const hero=document.getElementById('spHero');if(!hero)return;const box=document.createElement('div');box.className='haspHeroInfo41';for(const label of ['HYBRID SOUND','FM + PCM','REAL-TIME MIDI']){const e=document.createElement('span');e.textContent=label;box.append(e)}hero.append(box)});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),studio=$('spStudio'),pitch=$('pitchRack28'),aux=$('auxRack25'),wind=$('windRack25'),drum=$('drumRack14');if(!studio)return;const summary=studio.querySelector(':scope > summary');if(pitch&&summary)summary.after(pitch);if(aux&&pitch)pitch.after(aux);if(aux&&wind&&drum&&aux.contains(wind)&&aux.contains(drum))aux.insertBefore(wind,drum);});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const $=id=>document.getElementById(id),f=$('libWork255'),hero=$('spHeroCover'),shell=$('spShell'),title=$('spTitle'),albums=$('spAlbums'),lib=$('library255');if(!f||!hero||!shell||!lib)return;const credit=document.createElement('div');credit.id='haspDemoCredit43';credit.innerHTML='Music: <a href="https://github.com/fredrik-johansson/midi" target="_blank" rel="noopener">Fredrik Johansson</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a> · Original MIDI files, unmodified';lib.before(credit);function paint(){const on=f.value==='98';hero.classList.toggle('demoCover43',on);credit.hidden=!on;const idx=Array.from(f.options).findIndex(o=>o.value==='98'),tile=albums?.children[idx]?.querySelector('.spCover');if(tile){tile.classList.add('demoCover43');if(tile.textContent!=='DEMO')tile.textContent='DEMO'}if(on){if(hero.textContent!=='SOUND\nDEMOS')hero.textContent='SOUND\nDEMOS';if(title)title.textContent='Sound Demonstrations';shell.style.setProperty('--spAlbum','#34465b');const meta=document.querySelector('.haspAlbumMeta31');if(meta)meta.textContent='FREDRIK JOHANSSON · 4 TRACKS';}}f.addEventListener('change',paint);$('libCount255')&&new MutationObserver(paint).observe($('libCount255'),{childList:true,characterData:true,subtree:true});paint()});
}
}
;
if(!window.fonicaMobileClean){
if(!window.haspStudio47){
window.addEventListener('load',()=>{const actions=document.querySelector('#spCenter>.haspActions31');if(!actions)return;const sys=document.createElement('div');sys.className='haspSystem44';const lamp=document.createElement('i');const label=document.createElement('span');label.textContent='Fonica AUDIO SYSTEM';const sep=document.createElement('span');sep.textContent=' / ';const mode=document.createElement('span');const select=document.getElementById('engine');function sync(){mode.textContent=(select?.selectedOptions[0]?.textContent||'HYBRID').trim().toUpperCase().slice(0,32)}select?.addEventListener('change',sync);sync();sys.append(lamp,label,sep,mode);actions.append(sys)});
}
}