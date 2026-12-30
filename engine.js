
window.fonicaEngineReady1417=(async function(){
const drumPCM23=PC98_DATA["drumPCM23"];
let ref23=false, trim23=1, eq23=Array.from({length:21},()=>[0,0]);
const clamp23=(x,a,b)=>Math.max(a,Math.min(b,x));
function enabled23(id){return !!document.getElementById(id)?.checked&&!ref23;}
function analyze23(notes){
 const stats=Array.from({length:21},()=>({dur:0,pitch:0,energy:0,program:new Map()}));
 let total=1; const bins=new Map();
 for(const n of notes){const q=stats[n.ch];if(!q)continue;const d=clamp23(n.d||.03,.03,isDrum(n.ch)?.25:3),v=n.v||0;q.dur+=d;q.pitch+=n.n*d;q.energy+=v*v*d;q.program.set(n.program,(q.program.get(n.program)||0)+d);total=Math.max(total,n.time+d);let k=Math.floor(n.time);bins.set(k,(bins.get(k)||0)+v*v*d*(isDrum(n.ch)?.65:1));}
 const lead=notes.balance184?.lead??-1;
 const eq=stats.map((q,i)=>{if(!q.dur)return [0,0];let p=[...q.program].sort((a,b)=>b[1]-a[1])[0]?.[0],pitch=q.pitch/q.dur,density=q.dur/total;
 if(isDrum(i))return [[.7,-.5],[-.7,.3],[-1,-1.8],[-1,-1.6],[.5,-.4],[-.7,-.4]][i-10];
 if(p>=32&&p<=39)return [pitch<44?-.6:.6,-.6];
 if(p>=40&&p<=55)return [-Math.min(1.8,.6+density*.35),i===lead?.2:-.5];
 if(p===56||p===110)return [0,0];
 return [pitch<53?-.5:-Math.min(1.5,.35+density*.25),pitch>78?-.8:i===lead?.8:.1];});
 const active=[...bins.values()].sort((a,b)=>a-b);const energy=active[Math.floor(active.length*.65)]||.035;const db=clamp23(10*Math.log10(.035/energy),-4,3);
 return {eq,db};
}
let processorRoom2026=1;
function autoProcessorRoom2026(notes){
 processorRoom2026=1;
 if(notes&&$('depAuto2026')?.checked&&!notes.balance184?.reference){
 let duration=0,count=0,end=1;
 for(const n of notes){if(isDrum(n.ch))continue;duration+=Math.min(3,Math.max(0,n.d||0));count++;end=Math.max(end,n.time+n.d);}
 if(count)processorRoom2026=Math.max(.65,Math.min(1.15,1.15-.055*duration/end));
 }
 if(roomGain&&ac)roomGain.gain.setTargetAtTime(+$('room').value/100*processorRoom2026,ac.currentTime,.04);
 const status=$('depAutoStatus2026');if(status)status.textContent=notes&&$('depAuto2026')?.checked?'AUTO EQ / ROOM ×'+processorRoom2026.toFixed(2):'MANUAL ROOM';
}
function refresh23(notes){autoProcessorRoom2026(notes);ref23=!!notes?.balance184?.reference;const x=notes?(notes.analysis23??=analyze23(notes)):null;eq23=x&&enabled23('eq23')?x.eq:Array.from({length:21},()=>[0,0]);trim23=x&&enabled23('norm23')?10**(x.db/20):1;for(let i=0;i<21;i++)updateMix18(i);mix();if(ac)updateDrumBrightness();const el=$('status23');if(el)el.textContent=ref23?'HISTORY / ORIGINAL SOUND':`EQ ${enabled23('eq23')?'AUTO':'OFF'} / LEVEL ${(20*Math.log10(trim23)).toFixed(1)} dB (estimated)`;}
const kitPCM32=PC98_DATA["kitPCM32"];
const autoDrumCache82=new WeakMap();
 const originalDrumProfiles83=Object.freeze({"lib_fall":["pcm16","Gator Kit / POWER approximation"],"lib_native":["pcm16","Gator Kit / POWER approximation"],"lib_gods":["pcm16","Gator Kit / POWER approximation"],"lib_th10_2":["pcm16","GS multi-part STANDARD / POWER PCM approximation"],"lib_th10_3":["pcm16","Gator Kit / POWER approximation"],"lib_th10_4":["pcm16","Gator Kit / POWER approximation"],"lib_th10_5":["pcm16","Gator Kit / POWER approximation"],"lib_th10_7":["pcm16","Gator Kit / POWER approximation"],"lib_th10_9":["pcm16","Gator Kit / POWER approximation"],"lib_th10_11":["pcm16","Gator Kit / POWER approximation"],"lib_th10_12":["pcm16","Gator Kit / POWER approximation"],"lib_th10_13":["pcm16","Gator Kit / POWER approximation"],"lib_th10_14":["pcm16","Gator Kit / POWER approximation"],"lib_th11_14":["pcm16","Gator Kit / POWER approximation"],"lib_th11_15":["pcm16","Gator Kit / POWER approximation"],"lib_phantom":["pcm16","Gator Kit / POWER approximation"],"lib_ancient":["pcm16","Gator Kit / POWER approximation"],"lib_hiroari":["pcm16","Gator Kit / POWER approximation"],"lib_border":["pcm16","Gator Kit / POWER approximation"],"lib_alien":["pcm8","Small Ambience Kit / ROOM approximation"],"lib_th13_7":["808pcm","GA3 Hip-Hop / 808 approximation"],"lib_th13_9":["808pcm","GA3 Hip-Hop / 808 approximation"],"lib_th13_11":["808pcm","GA3 Hip-Hop / 808 approximation"],"lib_th13_8":["909","GA3 Mini Works + Trance / 909-style approximation"],"lib_th15_11":["pcm24","GA4 Dam hard / ELECTRONIC approximation"],"lib_th15_12":["pcm24","GA4 Dam hard / ELECTRONIC approximation"],"lib_th15_13":["pcm24","GA4 Dam hard / ELECTRONIC approximation"],"lib_th15_14":["pcm24","Elek Drums Drum & Bass / ELECTRONIC approximation"],"lib_th15_15":["pcm24","GASE4 Dubstep / ELECTRONIC approximation"],"lib_th16_15":["pcm16","Acoustic power kit / natural drum rolls"],"lib_megalovania":["pcm16","Rock-style / POWER approximation (not exact original kit)"]});
 
// Original Fonica PCM voicings, inspired by the documented drum families.
// No commercial preset data or samples are included. The EQ, transient and room
// envelope are baked into existing PCM once per song, not into per-hit nodes.
const touhouKits06=Object.freeze({
 sd:{kit:0,label:'SD-90 Standard style',shape:[1.03,1.02,1.12,1.12,.10,.025,1.02],gain:[1.0,1.03,.95,.96,1.0,.97],length:[.43,.38,1.45,.50,.42,.34]},
 gator:{kit:16,label:'LM-4 Gator style',shape:[1.28,1.18,.91,1.42,.33,.085,1.22],gain:[1.09,1.08,.95,.91,1.06,.95],length:[.39,.34,1.48,.44,.48,.35]},
 loop:{kit:16,label:'LM-4 Loop style',shape:[1.14,1.31,.76,1.22,.56,.11,1.5],gain:[1.03,1.03,.91,.90,1.01,.94],length:[.35,.32,1.18,.34,.36,.29]},
 room:{kit:8,label:'Room / Small Ambience style',shape:[1.03,1.03,1.0,1.05,.10,.19,.78],gain:[1.01,.99,.94,.93,1.02,.98],length:[.51,.44,1.55,.54,.55,.40]},
 ga3:{kit:24,label:'Groove Agent 3 House / Trance style',shape:[1.24,.90,1.12,1.38,.27,.045,1.30],gain:[1.08,1.03,.93,.94,1.01,.95],length:[.46,.29,1.20,.38,.38,.29]},
 ga3hip:{kit:25,label:'Groove Agent 3 Hip-Hop / 808 style',shape:[1.43,.93,.79,1.13,.23,.025,.87],gain:[1.07,1.01,.92,.91,1.0,.95],length:[.58,.33,1.28,.42,.44,.31]},
 ga4:{kit:24,label:'Groove Agent 4 electronic style',shape:[1.20,1.17,1.08,1.56,.42,.065,1.35],gain:[1.08,1.06,.94,.91,1.04,.96],length:[.38,.32,1.28,.37,.39,.32]},
 ga4power:{kit:16,label:'Groove Agent 4 power style',shape:[1.20,1.13,1.04,1.32,.26,.075,1.17],gain:[1.05,1.04,.94,.92,1.03,.96],length:[.43,.34,1.38,.42,.45,.34]},
 rock:{kit:16,label:'Acoustic rock style',shape:[1.17,1.06,1.03,1.18,.13,.17,.79],gain:[1.04,1.02,.97,.94,1.05,.98],length:[.46,.42,1.70,.55,.57,.40]}
});
function touhouKit06(notes){
 const key=notes?.originalDrumKey83;if(!key||notes.preserveKit32||notes.balance184?.reference)return null;
 const raw=canonicalWorkKey14336(key),work=Number(trackWork14336(key)?.[0]),id=({th10_2:'sd',alien:'room',th13_7:'ga3hip',th13_9:'ga3hip',th13_11:'ga3hip',th13_8:'ga3',th16_15:'rock',pristine:'rock',th17_3:'ga4power'})[raw]||
  (work===6?'sd':work===9?'loop':[7,8,10,11,12].includes(work)?'gator':[13,14].includes(work)?'ga3':work>=15&&work<=19?'ga4':null);
 return id?touhouKits06[id]:null;
}
function touhouBaseKit06(notes,profile,ex){
 if(notes?.originalDrumKey83==='lib_th10_2'&&ex?.gsRhythm&&[0,8,16,24,25].includes(ex.drumKit))return ex.drumKit;
 return profile.kit;
}
function touhouEnabled06(notes){return $('drumEngine14')?.value==='auto'&&!$('sfEnable16')?.checked&&!notes?.preserveKit32&&!notes?.balance184?.reference?touhouKit06(notes):null;}
let touhouReady06=null;
function touhouCacheKey06(n,kit){return kit+':'+n;}
function bakeTouhouPCM06(item,ch,n,p){
 const sr=item[0],raw=atob(item[3]),max=ch===12?1.65:ch===13?(n===46?.65:.24):ch===10?.68:.65,len=Math.min(raw.length>>1,Math.ceil(sr*max));
 if(!len)return null;
 const src=new Float32Array(len);let pk=.001;
 for(let i=0;i<len;i++){src[i]=((raw.charCodeAt(i*2)|(raw.charCodeAt(i*2+1)<<8))<<16>>16)/32768;pk=Math.max(pk,Math.abs(src[i]));}
 const [bass,mid,high,attack,drive,room,tail]=p.shape,bright=ch===12||ch===13,kick=ch===10,snare=ch===11;
 const loGain=kick?bass:1+(bass-1)*.55,midGain=snare?mid:1+(mid-1)*.65,hiGain=bright?Math.min(1.15,high):high;
 const b=ac.createBuffer(1,len,sr),out=b.getChannelData(0),a1=1-Math.exp(-2*Math.PI*180/sr),a2=1-Math.exp(-2*Math.PI*1900/sr),ta=Math.exp(-1/(.019*sr)),td=Math.exp(-Math.max(0,tail-1)*4.5/sr),lag1=Math.max(1,Math.round(sr*.017)),lag2=Math.max(1,Math.round(sr*.031)),lag3=Math.max(1,Math.round(sr*.047));
 let low=0,middle=0,trans=1,decay=1,peak=.001,sum=0;
 for(let i=0;i<len;i++){const x=src[i]/pk;low+=a1*(x-low);middle+=a2*(x-middle);let y=low*loGain+(middle-low)*midGain+(x-middle)*hiGain;y*=1+(attack-1)*trans;trans*=ta;y=y/(1+drive*Math.abs(y));if(room){const refl=(i>=lag1?src[i-lag1]*.60:0)+(i>=lag2?src[i-lag2]*.32:0)-(i>=lag3?src[i-lag3]*.15:0);y+=room*refl/pk;}y*=decay*Math.min(1,(len-i)/(sr*.012));decay*=td;out[i]=y;peak=Math.max(peak,Math.abs(y));sum+=y*y;}
 const rms=Math.sqrt(sum/len),scale=Math.min(.72/peak,.29/Math.max(.001,rms));for(let i=0;i<len;i++)out[i]*=scale;return b;
}
async function prepareTouhou06(notes,profile,epoch){
 const previous=touhouReady06,ctx=ac,ready={notes,profile,ctx,buffers:new Map(),bytes:0};touhouReady06=ready;
 const jobs=new Map();for(const n of notes){if(!isDrum(n.ch))continue;const kit=touhouBaseKit06(notes,profile,n.expressionData),k=touhouCacheKey06(n.n,kit);if(!jobs.has(k))jobs.set(k,{n:n.n,ch:n.ch,kit});}
 // One bounded per-song cache, no duplicated graphs, no on-demand DSP in the audio loop.
 const limit=(window.fonicaMobileClean?4:8)*1048576;let last=performance.now();
 for(const [key,j] of jobs){if(epoch!==playEpoch84||ac!==ctx||touhouReady06!==ready)return false;
  const item=drumItem32(j.n,j.kit);if(!item)continue;const prior=previous?.ctx===ctx&&previous.profile===profile&&previous.buffers.get(key);const b=prior||bakeTouhouPCM06(item,j.ch,j.n,profile);if(b&&ready.bytes+b.length*4<=limit){ready.buffers.set(key,b);ready.bytes+=b.length*4;}
  if(performance.now()-last>=5){await new Promise(r=>setTimeout(r,0));last=performance.now();}
 }
 return epoch===playEpoch84&&ac===ctx&&touhouReady06===ready;
}
function preparedTouhou06(n,kit){const ready=touhouReady06;if(!ready||ready.ctx!==ac||ready.notes!==session?.notes||auditioning||reference26()||$('drumEngine14')?.value!=='auto'||$('sfEnable16')?.checked)return null;return ready.buffers.get(touhouCacheKey06(n,kit))||null;}

function originalDrumProfile83(notes){const p=touhouKit06(notes);if(p)return ['pcm'+p.kit,p.label+' / Fonica PCM approximation'];return originalDrumProfiles83[notes?.originalDrumKey83]||null;}
 function autoDrum82(notes){if(!notes?.length)return 'original';if(autoDrumCache82.has(notes))return autoDrumCache82.get(notes);const profile=originalDrumProfile83(notes);if(profile&&notes.some(n=>isDrum(n.ch))){const choice=profile[0]==='808pcm'&&!window.haspRecorded808?'pcm25':profile[0];autoDrumCache82.set(notes,choice);return choice;}let drums=0,end=1,rock=0,electronic=0,acoustic=0,claps=0,explicit=new Map();for(const n of notes){end=Math.max(end,n.time+(n.d||0));if(isDrum(n.ch)){drums++;if(n.n===39)claps++;const k=n.expressionData?.drumKit;if([8,16,24,25].includes(k))explicit.set(k,(explicit.get(k)||0)+1);continue;}const p=n.program,d=Math.min(2,n.d||.1);if(p>=29&&p<=31)rock+=d;else if((p>=38&&p<=39)||(p>=80&&p<=103))electronic+=d;else if((p>=0&&p<=7)||(p>=40&&p<=55))acoustic+=d;}let k='pcm0';const declared=[...explicit].sort((a,b)=>b[1]-a[1])[0];if(!drums)k='original';else if(declared&&declared[1]>=drums*.4)k=declared[0]===25&&window.haspRecorded808?'808pcm':'pcm'+declared[0];else if(rock>Math.max(4,electronic*.65))k='pcm16';else if(electronic>Math.max(4,acoustic*.75))k=claps/drums>.025&&window.haspRecorded808?'808pcm':drums/end>5?'909':'pcm24';else if(acoustic>Math.max(4,electronic*1.3)&&drums/end<4)k='pcm8';else if(drums/end>7)k='pcm16';autoDrumCache82.set(notes,k);return k;}
 function effectiveDrum82(){const v=$('drumEngine14')?.value;return v==='auto'?autoDrum82(session?.notes):v;}
 function manualKit81(){if(reference26()||$('sfEnable16')?.checked)return null;const v=effectiveDrum82();return /^pcm(?:0|8|16|24|25)$/.test(v||'')?Number(v.slice(3)):null;}
function kitNumber32(ex=bank16){if(session?.notes?.preserveKit32)return 0;if(session?.notes?.originalDrumKey83==='lib_th10_2'&&$('drumEngine14')?.value==='auto'&&ex?.gsRhythm&&[0,8,16,24,25].includes(ex.drumKit)&&!reference26()&&!$('sfEnable16')?.checked)return ex.drumKit;return manualKit81()??ex?.drumKit??0;}
function drumItem32(n,kit){return kitPCM32[kit+':'+n]||drumPCM23[n];}
function drumKey32(n,kit){return kitPCM32[kit+':'+n]?'kit32:'+kit+':'+n:'drum23:'+n;}
function warmDrum20(n,kit=0){const prepared=preparedTouhou06(n,kit);if(prepared)return prepared;const item=drumItem32(n,kit);if(!item)return null;let key=drumKey32(n,kit),b=cachedPCM98(key);if(!b){const raw=atob(item[3]);b=ac.createBuffer(1,raw.length/2,item[0]);const x=b.getChannelData(0);let peak=.001;for(let i=0;i<x.length;i++){x[i]=((raw.charCodeAt(2*i)|(raw.charCodeAt(2*i+1)<<8))<<16>>16)/32768;peak=Math.max(peak,Math.abs(x[i]));}for(let i=0;i<x.length;i++)x[i]*=.72/peak;cachePCM(key,b);}return b;}
// Jelly Stone AUTO: gain, maximum decay in seconds, stereo position.
const jellyDrum05={35:[1,.31,0],36:[.98,.28,0],38:[1.06,.24,-.08],42:[.84,.10,.21],43:[1,.36,-.28],44:[.8,.09,.18],46:[.78,.30,.24],49:[.88,1.1,-.32],55:[.64,.32,.32]};
function touhouDrumShape05(ch,n,kit){const key=session?.notes?.originalDrumKey83||'';if(auditioning||$('drumEngine14')?.value!=='auto'||reference26()||$('sfEnable16')?.checked||['lib_th17_3','lib_th16_15'].includes(key))return null;const p=touhouReady06?.notes===session?.notes?touhouReady06?.profile:touhouEnabled06(session?.notes);if(p){const length=ch===13&&n!==46?(p===touhouKits06.loop ? .10 : .13):p.length[ch-10];return [p.gain[ch-10],length];}const code=trackWork14336(key)?.[0];if(!/^lib_th\d{2}_/.test(key)&&!(Number(code)>=6&&Number(code)<=19))return null;const shapes={0:[[1.04,.98,.92,.90,1.01,1],[.42,.32,1.25,n===46?.42:.13,.43,.32]],8:[[1.02,1.02,.94,.92,1.04,1],[.48,.43,1.5,n===46?.55:.16,.55,.39]],16:[[1.08,1.04,.93,.90,1.07,1],[.39,.34,1.45,n===46?.44:.13,.48,.35]],24:[[1.04,1.03,.92,.90,1.03,1],[.34,.28,1.2,n===46?.38:.12,.36,.30]],25:[[1.02,1.01,.94,.92,1.02,1],[.53,.30,1.3,n===46?.45:.14,.44,.32]]};const shape=shapes[kit];return shape?[shape[0][ch-10],shape[1][ch-10]]:null;}
function drumVoice23(ch,n,v,t){const jd=!auditioning&&session?.notes?.originalDrumKey83==='lib_th17_3'&&$('drumEngine14').value==='auto'&&!reference26()&&!$('sfEnable16').checked?jellyDrum05[n]:null;const matara=$('demoChoice').value==='lib_th16_15',pure=session?.notes?.originalDrumKey83==='lib_th15_13',kit=kitNumber32(),style=touhouDrumShape05(ch,n,kit),item=drumItem32(n,kit);if(!item)return false;let b=warmDrum20(n,kit);const o=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();o.buffer=b;o.playbackRate.value=2**((n-item[1]+item[2]/100)/12);const len=Math.min(b.duration/o.playbackRate.value,jd?.[1]??style?.[1]??Infinity,(matara?[.27,.19,2.2,n===46?.45:.10,.26,.20]:pure?[.39,.32,2.2,n===46?.62:.16,.48,.38]:[.65,.6,2.2,n===46?.8:.23,.75,.65])[ch-10]);const end=t+len;const ghost=studioOn143('jazzDrum143')&&(n===38||n===40)&&(bank16.rawV??v)<.045;const peak=Math.max(.0001,v*(jd?.[0]??style?.[0]??1)*[2.2,2.0,.85,1.0,1.8,1.25][ch-10]*(ghost?.88:1));if(studioOn143('jazzDrum143')&&n===37)o.playbackRate.value*=1.015;if(studioOn143('attack1433')&&!ghost&&[10,11,14].includes(ch)&&len>.045){g.gain.setValueAtTime(peak*1.08,t);g.gain.linearRampToValueAtTime(peak*.91,t+.018);g.gain.setValueAtTime(peak*.91,Math.max(t+.018,end-.025));}else{g.gain.setValueAtTime(peak,t);g.gain.setValueAtTime(peak,Math.max(t,end-.025));}g.gain.linearRampToValueAtTime(0,end);p.pan.value=jd?.[2]??[0,-.12,.42,.28,-.32,-.2][ch-10];o.connect(g).connect(p).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);[o,g,p].forEach(x=>x.disconnect())};chokeHat(ch,o,g,t,end);o.start(t);o.stop(end);jazzRim143(ch,n,v,t,kit);if(kit&&!kitPCM32[kit+':'+n])withFallback1221('Kit '+kit+' note '+n+' unavailable; standard PCM',()=>track(ch,n,t,end,v,undefined,"PCM"));else track(ch,n,t,end,v,undefined,"PCM");return true;}

const status=document.getElementById('status');if(status)status.textContent='PACKED PCM / LOADING...';
// Independent fixed-Huffman DEFLATE streams; decode only on PCM cache miss.
const lazy18={count:0,bytes:0};
function inflate18(encoded,size){const src=atob(encoded),out=new Uint8Array(size);let pos=0,bits=0,hold=0,w=0;function read(n){while(bits<n){if(pos>=src.length)throw Error('Truncated PCM');hold|=src.charCodeAt(pos++)<<bits;bits+=8}let v=hold&((1<<n)-1);hold>>>=n;bits-=n;return v}function sym(){let code=0;for(let n=1;n<=9;n++){code=(code<<1)|read(1);if(n===7&&code<=23)return 256+code;if(n===8){if(code>=48&&code<=191)return code-48;if(code>=192&&code<=199)return 280+code-192}if(n===9&&code>=400&&code<=511)return 144+code-400}throw Error('Bad PCM Huffman code')}const lb=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],le=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],db=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];let last;do{last=read(1);let type=read(2);if(type===0){hold=0;bits=0;let n=read(16),check=read(16);if((n^65535)!==check||w+n>size)throw Error('Bad stored PCM');while(n--)out[w++]=read(8)}else if(type===1){for(;;){let x=sym();if(x<256){if(w>=size)throw Error('PCM overflow');out[w++]=x;continue}if(x===256)break;let k=x-257;if(k<0||k>=lb.length)throw Error('Bad PCM length');let n=lb[k]+read(le[k]),di=0;for(let i=0;i<5;i++)di=(di<<1)|read(1);if(di>=30)throw Error('Bad PCM distance');let dist=db[di]+read(di<4?0:(di>>1)-1);if(dist>w||w+n>size)throw Error('Bad PCM copy');while(n--){out[w]=out[w-dist];w++}}}else throw Error('Unsupported PCM block')}while(!last);if(w!==size)throw Error('PCM size mismatch');return out}

const pcmLUT=Float32Array.from({length:256},(_,i)=>{const z=i/127.5-1;return Math.sign(z)*Math.expm1(Math.abs(z)*Math.log(256))/255});
function pcmBuffer(key,item){let b=cachedPCM98(key);if(b)return b;const bytes=inflate18(item[2],item[3]);lazy18.count++;lazy18.bytes+=bytes.length;b=ac.createBuffer(1,bytes.length,22050);const x=b.getChannelData(0);for(let i=0;i<bytes.length;i++)x[i]=pcmLUT[bytes[i]];cachePCM(key,b);return b;}
const packedSampleBank=PC98_DATA["packedSampleBank"];
const packedExtendedBank=PC98_DATA["packedExtendedBank"];
const packedBanks={sampleBank:packedSampleBank,extendedBank:packedExtendedBank};

const MOON_B64=PC98_DATA["MOON_B64"];

const DEMO_MIDI_B64=PC98_DATA["DEMO_MIDI_B64"];
const PRINCESS_B64=PC98_DATA["PRINCESS_B64"];
const SUIMUSOU_B64=PC98_DATA["SUIMUSOU_B64"];
function b64ToBytes(b64){const bin=atob(b64),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return a}



const isDrum=ch=>ch>=10&&ch<16;const names=[...Array.from({length:6},(_,i)=>'FM#'+i),...Array.from({length:3},(_,i)=>'SSG/FM#'+i),'ADPCM/FM','RHY-BD','RHY-SD','RHY-TOP','RHY-HH','RHY-TOM','RHY-RIM','MIDI#12','MIDI#13','MIDI#14','MIDI#15','MIDI#16'];const rows=names.map((n,i)=>{let d=document.createElement('div');d.className='channel';d.innerHTML=`<div class="info"><span>${String(i).padStart(2,'0')} <span class="engine23">PC-98</span> ${n}</span><div class="meter"><i></i><b></b></div><span class="pan">L · R</span><div class="meter"><i></i><b></b></div><span class="note">---</span></div><div class="instrumentName idle" aria-label="Current instrument">—</div><div class="signal"><canvas class="keys" width="600" height="30"></canvas><canvas class="scope" width="128" height="32"></canvas></div>`;channels.append(d);return d});let ac,master,roomInput,an,split,anR,source,audio,url,timer,step=0,mode='',voices=[],state=Array.from({length:21},()=>({n:0,t:0,v:0}));const $=id=>document.getElementById(id);let fade94Node=null,fade94Key='',fade94On=false;try{fade94On=localStorage.getItem('fonica.fade94')==='1'}catch(e){}
function fade94Reset(){fade94Key='';if(fade94Node&&ac){const g=fade94Node.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(1,t)}}
let fade94Incoming=false,fade94AutoDispatch=false;
function fade94Sync(){if(!fade94Node||!ac)return;const enabled=fade94On&&mode==='music'&&Number.isFinite(total)&&total>0&&started<ac.currentTime+10;const incoming=enabled&&fade94Incoming&&!looping;let out=false;if(enabled&&queue21&&$('autoNext21')?.checked&&!looping){const list=$('demoChoice')?.options;if(list){let idx=0;while(idx<list.length&&list[idx].value!==queue21)idx++;out=idx<list.length&&!!nextPlayable1419(list,idx,1);}}const key=enabled?started+':'+total+':'+incoming+':'+out:'off';if(key===fade94Key)return;fade94Key=key;const g=fade94Node.gain,t=ac.currentTime;g.cancelScheduledValues(t);if(!enabled){g.setTargetAtTime(1,t,.025);return}const elapsed=t-started,fi=Math.min(2.4,total/3),fo=Math.min(5,total/3),end=started+total,fadeStart=end-fo;let level=incoming?Math.max(0,Math.min(1,elapsed/fi)):1;if(out)level=Math.min(level,Math.max(0,Math.min(1,(end-t)/fo)));g.setValueAtTime(level,t);if(incoming&&t<started+fi){if(t<started)g.setValueAtTime(0,started);g.linearRampToValueAtTime(1,started+fi)}if(out&&t<end){if(t<fadeStart)g.setValueAtTime(1,fadeStart);g.linearRampToValueAtTime(0,end)}}
window.fonicaFade94={get enabled(){return fade94On},toggle(){fade94On=!fade94On;try{localStorage.setItem('fonica.fade94',fade94On?'1':'0')}catch(e){}fade94Key='';fade94Sync();return fade94On}};
const drumEQ=[];const drumBase=[850,2600,3000,2750,1250,1500];const drumLift=[1.04,1.04,1.04,1.04,1.04,1.04];const drumCeiling=[1050,2900,3350,3100,1600,1800];function updateDrumBrightness(){let v=+$('drumBright').value;$('drumBrightRead').textContent=v+'%';drumEQ.forEach((pair,i)=>pair.forEach(f=>f.frequency.setTargetAtTime(enabled23('pcm23')?Math.min(14500,[5500,8500,10500,9500,6500,8000][i]*v/100):Math.min(drumCeiling[i],drumBase[i]*Math.pow(drumLift[i],(v-100)/10)),ac.currentTime,.035)));}
// Leave the audio graph intact when the page changes visibility.
function connectMeterTap(source,destination){source.connect(destination)}
let away58=document.hidden||!document.hasFocus(),hidden58=document.hidden,reserve58=2.1;
let visibilityGrace58=0,lastReturnPump58=-Infinity;
// Limit future nodes without discarding notes or changing the song clock.
// Under sustained load the minimum audio lead takes priority over the budget.
function queueBudget58(){
 const cap=Math.max(32,Math.min(384,Number($('cap17').value)||192));
 return window.fonicaMobileClean?72:Math.min(128,Math.max(64,Math.floor(cap*.60)));
}
function minLead58(){
 if(document.hidden)return haspBgEnabled87?1.65:2.1;
 return window.fonicaMobileClean?1.25:.9;
}
function horizon58(normal,limit){
 if(!document.hidden||!$('haspBg58')?.checked)return normal;
 // Extend the queue in small batches instead of adding a whole bar on blur.
 reserve58=Math.min(limit,reserve58+.10);
 return Math.max(normal,reserve58);
}
// Ask for a modest output buffer on desktop without changing sample rate.
function playbackContext58(recovering=false){
 const Ctx=window.AudioContext||window.webkitAudioContext;
 if(!window.fonicaMobileClean){
  try{return new Ctx({latencyHint:recovering?0.075:0.050})}catch{}
 }
 return new Ctx({latencyHint:'playback'});
}
function init(replacement){if(!ac||replacement?.createGain){ac=replacement?.createGain?replacement:playbackContext58();if(!ac.createStereoPanner){ac.createStereoPanner=()=>{const g=ac.createGain();g.pan=ac.createGain().gain;g.pan.value=0;return g;};}master=ac.createGain();master.gain.value=vol.value/100;if(!window.fonicaMobileClean){an=ac.createAnalyser();anR=ac.createAnalyser();an.fftSize=4096;anR.fftSize=4096;for(const analyser of [an,anR]){analyser.smoothingTimeConstant=.18;analyser.minDecibels=-85;analyser.maxDecibels=-25;}split=ac.createChannelSplitter(2);}let comp=ac.createDynamicsCompressor();comp.threshold.value=-10;comp.knee.value=6;comp.ratio.value=10;comp.attack.value=.003;comp.release.value=.16;let eq=ac.createBiquadFilter();eq.type="lowshelf";eq.frequency.value=150;eq.gain.value=2;let makeup=ac.createGain();makeup.gain.value=1.4;master.connect(eq).connect(comp);drumSum=ac.createGain();drumCompressor=ac.createDynamicsCompressor();drumCompressor.threshold.value=-16;drumCompressor.knee.value=8;drumCompressor.ratio.value=3;drumCompressor.attack.value=.018;drumCompressor.release.value=.13;drumDry=ac.createGain();drumWet=ac.createGain();drumSum.connect(drumDry).connect(master);drumSum.connect(drumCompressor).connect(drumWet).connect(master);updateDrumComp();roomInput=ac.createGain();roomInput.gain.value=vol.value/100;if(!window.pc98Lite128)setupRoom(roomInput,comp);else{roomGain=ac.createGain();roomGain.gain.value=0;}comp.connect(makeup);setupMaster18(makeup,split);if(split){split.connect(an,0);split.connect(anR,1)}}if(ac.state!=='running'&&!paused)ac.resume().catch(()=>{});if(!buses.length)for(let i=0;i<21;i++){let g=ac.createGain(),route=window.fonicaMobileClean?g:setupMixer18(i,g);let sp=null,l=null,r=null;if(!window.fonicaMobileClean){sp=ac.createChannelSplitter(2);l=ac.createAnalyser();r=ac.createAnalyser();l.fftSize=r.fftSize=256;sp.connect(l,0);sp.connect(r,1);}if(isDrum(i)){let f=ac.createBiquadFilter(),f2=ac.createBiquadFilter();f.type=f2.type="lowpass";f.frequency.value=f2.frequency.value=drumBase[i-10];drumEQ.push([f,f2]);f.Q.value=f2.Q.value=.707;route.connect(f).connect(f2);f2.connect(drumSum);if(sp)connectMeterTap(f2,sp)}else{route.connect(master);route.connect(roomInput);if(sp)connectMeterTap(route,sp)}buses.push(g);meters.push(sp?[l,r]:null);if(!isDrum(i)&&!window.pc98Lite128)setupFx16(i,route)}mix();updateDrumBrightness()}vol.oninput=()=>{if(master){master.gain.value=vol.value/100;roomInput.gain.value=vol.value/100}};const auxAudio84=new Set();let playEpoch84=0;
function retireAux84(end,nodes){auxAudio84.add({end,nodes});}
function sweepAux84(force=false){const now=ac?.currentTime??0;for(const item of auxAudio84){if(force||now>=item.end){for(const node of item.nodes)try{node.disconnect()}catch{}auxAudio84.delete(item);}}}
setInterval(()=>{if(auxAudio84.size)sweepAux84();},250);
function stopAll(keepSuspended=false){window.fonicaCycle14=0;jellyFinal05?.clear();clearVoyage14319();clearPureTone14324();lockedPCM14315.clear();recordedPlan14315=null;adaptive1436=0;adaptiveClean1436=0;adaptiveLast1436=0;fade94Reset();++playEpoch84;cancelRecorded138();++mobileToken282;reserve58=2.1;clearInterval(timer);timer=null;haspBgPump58=null;haspBgSync58();session=null;clearModule27();paused=false;legatoHistory.fill(null);resetStrings1420();rr143.fill(0);if(keepSuspended!==true&&ac&&ac.state==='suspended')ac.resume().catch(()=>{});if($('pauseResume'))$('pauseResume').textContent='Ⅱ PAUSE';lastHat=null;if(audio){audio.onended=null;audio.pause();audio.removeAttribute("src");audio.load();audio=null}if(url){URL.revokeObjectURL(url);url=null}if(source){source.disconnect();source=null}retireVoices138();sweepAux84(true);live.forEach(a=>a.length=0);currentNotes46.forEach(a=>a.length=0);mode='';updateBass1435(null);guitarStatus1434();scheduleCache70();autoGain184.fill(1);refresh23(null);mix();state.forEach(s=>s.v=0);$('status').textContent='정지됨';if($('driverSub'))$('driverSub').textContent='WEB AUDIO / YM2608 OPNA APPROX.';refreshDiagnostics138();window.fonicaFlushUI138?.();}$('stop').onclick=()=>{stopAll();if(ac&&ac.state==='running')ac.suspend().catch(()=>{});};const drumSamples=new Map();function sampleDrum(n,ch){
 const key=ch+':'+n;if(drumSamples.has(key)){const b=drumSamples.get(key);drumSamples.delete(key);drumSamples.set(key,b);return b;}
 const sr=ac.sampleRate,k=ch-10,len=[.32,.20,.42,n===46?.22:.085,.28,.10][k],buf=ac.createBuffer(1,Math.ceil(sr*len),sr),a=buf.getChannelData(0);
 let seed=(n+31415)>>>0,phase=0,lo=0,slow=0,smooth=0;
 const cutoff=[1600,2900,3300,3000,1800,2300][k],floor=[180,500,850,950,550,650][k],alpha=1-Math.exp(-2*Math.PI*cutoff/sr),beta=1-Math.exp(-2*Math.PI*floor/sr);
 for(let j=0;j<a.length;j++){const t=j/sr;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const z=seed/2147483648-1;lo+=alpha*(z-lo);slow+=beta*(z-slow);const band=lo-slow;
 const f=k===0?55+65*Math.exp(-t*65):k===4?72+Math.max(0,n-41)*7+45*Math.exp(-t*35):220;phase+=2*Math.PI*f/sr;
 let v=k===0?(.85*Math.sin(phase)+.10*Math.sin(phase*2))*Math.exp(-t*12):k===1?.65*band*Math.exp(-t*24)+(.32*Math.sin(phase)+.12*Math.sin(phase*1.47))*Math.exp(-t*42):k===2?.57*band*Math.exp(-t*10):k===3?.70*band*Math.exp(-t*(n===46?20:65)):k===4?(.76*Math.sin(phase)+.18*Math.sin(phase*1.52))*Math.exp(-t*14)+.12*lo*Math.exp(-t*65):(.38*Math.sin(phase*2.8)+.20*Math.sin(phase*4.1))*Math.exp(-t*95)+.28*lo*Math.exp(-t*85);
 smooth+=alpha*(v-smooth);const attack=Math.min(1,t/.0025),tail=Math.min(1,Math.max(0,(len-t-1/sr)/.018));a[j]=smooth*attack*tail;
 }if(drumSamples.size>=48)drumSamples.delete(drumSamples.keys().next().value);drumSamples.set(key,buf);return buf;
}let lastHat=null;function chokeHat(ch,o,g,t,end){if(ch!==13)return;if(lastHat&&lastHat.end>t){let h=lastHat;try{h.g.gain.cancelAndHoldAtTime(t);h.g.gain.linearRampToValueAtTime(0,t+.018);h.o.stop(t+.019)}catch(e){}}lastHat={o,g,end}}
function proceduralDrum(ch,n,v,t=ac.currentTime){let o=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();o.buffer=sampleDrum(n,ch);g.gain.value=v*(.88+.22*Math.min(1,v/.14))*([3.5,2.85,1.55,1.65,3.1,2.8][ch-10]);p.pan.value=[0,-.12,.48,.32,-.35,-.2][ch-10];o.connect(g).connect(p).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect();p.disconnect()};chokeHat(ch,o,g,t,t+o.buffer.duration);o.start(t);track(ch,n,t,t+o.buffer.duration,v,undefined,"SYNTH")}const bassShapes46=new WeakMap();
function nativeParts11(notes){
 for(let i=notes.length-1;i>=0;i--){
  const q=notes[i];
  if(q.ch===4&&q.program===32)q.program=34;
  if(q.ch!==15)continue;
  if(q.n===53)notes[i]={...q,ch:12};
  else if(q.n===37||q.n===83||q.n===84)notes.splice(i,1);
 }
 notes.nativeBass11=true;
}
const nativeWaves11=new WeakMap();
function nativeWave11(ctx){
 let wave=nativeWaves11.get(ctx);
 if(!wave){
  // Native Faith: RMS-matched 70% FM (1:1, index 2.4), 30% pick attack
  // spectrum from packedExtendedBank 34:36, combined into one cached wave.
  const partials=Float32Array.of(0,-0.214652,0.672507,0.421874,0.299090,0.147350,0.081760,0.039806,0.017869,0.009445,0.011324,0.021588,0.030817);
  wave=ctx.createPeriodicWave(new Float32Array(partials.length),partials);
  nativeWaves11.set(ctx,wave);
 }
 return wave;
}
function bassWave46(count,bright){
 let waves=bassShapes46.get(ac);
 if(!waves){waves=[];bassShapes46.set(ac,waves);}
 const key=count+(bright?8:0);
 if(!waves[key]){
  const re=new Float32Array(count+1),im=new Float32Array(count+1);
  for(let h=1;h<=count;h++)im[h]=h===1?1:(bright?.55:.36)/Math.pow(h-1,1.35);
  waves[key]=ac.createPeriodicWave(re,im);
 }
 return waves[key];
}
function bassVoice(ch,n,d,v,t,program,mpan,clear=false){const f=440*2**((n-69)/12),o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter(),pan=ac.createStereoPanner(),end=t+Math.max(.03,d)+(clear?.043:.085);const count=Math.max(1,Math.min(8,Math.floor(ac.sampleRate*.4/f)));o.setPeriodicWave(clear?nativeWave11(ac):bassWave46(count,program>=38));o.frequency.value=f;capturePitch(o);lp.type='lowpass';lp.Q.value=.45;lp.frequency.setValueAtTime(clear?Math.max(620,f*8):Math.min(1400,Math.max(300,f*6)),t);lp.frequency.exponentialRampToValueAtTime(clear?Math.max(360,f*5):Math.min(800,Math.max(160,f*3.5)),t+Math.min(.12,d));pan.pan.value=mpan===undefined?0:mpan;const peak=Math.max(.0002,v*1.5),a=Math.min(.008,d*.2);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.linearRampToValueAtTime(peak*.73,t+Math.max(a+.001,d*.65));g.gain.setValueAtTime(peak*.73,t+d);g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(lp).connect(g).connect(pan).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);[o,lp,g,pan].forEach(x=>x.disconnect())};o.start(t);o.stop(end);track(ch,n,t,t+d,v,program,"SYNTH")}
function desireSpectrum2816(n,kind=0){const key='desire2816:'+kind+':'+n;let b=cachedPCM98(key);if(!b){const sr=22050,len=1.5,f=440*2**((n-69)/12);b=ac.createBuffer(1,Math.round(sr*len),sr);const x=b.getChannelData(0),dry=new Float32Array(x.length);let phase=0,phase2=0;for(let i=0;i<x.length;i++){const t=i/sr;const u=Math.min(1,t/(kind===0?.075:.23));const bend=kind===0?5*Math.exp(-t/.035):-5*(1-u);const vib=kind===2?.07*Math.sin(2*Math.PI*5*t)*Math.min(1,Math.max(0,t-.23)/.12):0;const hz=f*2**((bend+vib)/12);phase+=2*Math.PI*hz/sr;phase2+=2*Math.PI*hz*1.33/sr;const env=Math.min(1,t/.004)*Math.exp(-t*(kind===0?7:3.8));const y=.72*Math.sin(phase+.38*Math.exp(-t/.16)*Math.sin(phase*2))+.24*Math.sin(phase2)+.08*Math.sin(phase*2)*Math.exp(-t/.12);dry[i]=y*env;}for(let i=0;i<x.length;i++){let y=dry[i];for(const [ms,g] of [[110,.13],[220,.07]]){const k=Math.round(sr*ms/1000);if(i>=k)y+=dry[i-k]*g;}x[i]=y*Math.min(1,(x.length-i)/(sr*.035));}cachePCM(key,b);}return {b,rate:1,ls:0,le:0};}
function desireOrient2815(n,kind=0){const key='desire2815:'+kind+':'+n;let b=cachedPCM98(key);if(!b){const sr=22050,len=1.5,f=440*2**((n-69)/12);b=ac.createBuffer(1,Math.round(sr*len),sr);const x=b.getChannelData(0),dry=new Float32Array(x.length);let phase=0,seed=12345,low=0;for(let i=0;i<x.length;i++){const t=i/sr;const bend=kind===0?7*Math.exp(-t/.045):-12*Math.exp(-t/.035);const vib=kind===2?.15*Math.sin(2*Math.PI*5.5*t)*Math.min(1,Math.max(0,t-.09)/.08):0;phase+=2*Math.PI*f*2**((bend+vib)/12)/sr;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const z=seed/2147483648-1;low+=.15*(z-low);let y;if(kind===0){y=(Math.sin(phase+1.3*Math.exp(-t/.09)*Math.sin(phase*2.07))*.75+Math.sin(phase*2.03)*.25)*Math.exp(-t*8);}else{let reed=0;for(let h=1;h<=8&&h*f<sr*.42;h++)reed+=Math.sin(phase*h+(h%2)*.2)*Math.exp(-h/5)/Math.pow(h,.85);y=(.60*reed+.40*Math.sin(phase))*Math.min(1,t/.018)*Math.exp(-t*4.5);}dry[i]=Math.tanh((y+.035*(z-low)*Math.exp(-t*40))*1.2)*Math.min(1,t/.002);}for(let i=0;i<x.length;i++){let y=dry[i];for(const [ms,g] of [[95,.18],[190,.10],[320,.06]]){const k=Math.round(sr*ms/1000);if(i>=k)y+=dry[i-k]*g;}x[i]=y*Math.min(1,(x.length-i)/(sr*.035));}cachePCM(key,b);}return {b,rate:1,ls:0,le:0};}
function desirePluck2811(n,kind=0){const z=window.desireLab||{mode:'H',bend:18,glide:180,res:80,bright:55,echo:15};if(z.mode==='S')return desireSpectrum2816(n,kind);if(z.mode==='A')return desireOrient2815(n,kind);if(z.mode==='G'||z.mode==='H'){const oriental=z.mode==='H';const key='boing2819:'+JSON.stringify(z)+':'+n+':'+kind;let b=cachedPCM98(key);if(!b){const sr=22050,f=440*2**((n-69)/12),tau=Math.max(.012,z.glide/3000);b=ac.createBuffer(1,sr*2,sr);const x=b.getChannelData(0);let ph=0,mp=0,lo=0,band=0;const delay=Math.round(sr*.14);for(let i=0;i<x.length;i++){const t=i/sr;const bend=(oriental&&kind!==0?-1:1)*z.bend*Math.exp(-t/tau)+2.4*Math.sin(2*Math.PI*13*t)*Math.exp(-t/.12)+(oriental?.22*Math.sin(2*Math.PI*5.7*t)*(1-Math.exp(-t/.09))*Math.exp(-t/.55):0);const hz=Math.min(3500,f*2**(bend/12));ph+=2*Math.PI*hz/sr;mp+=2*Math.PI*hz*2.01/sr;const core=Math.sin(ph+(1+z.bright/25)*Math.exp(-t/.13)*Math.sin(mp));const y=oriental?.82*core+.12*Math.sin(ph*3.01)*Math.exp(-t*7)+.06*Math.sin(ph*5.03)*Math.exp(-t*13):core;const cutoff=Math.min(4200,Math.max(150,hz*1.5+(oriental&&kind!==0?650+1950*(1-Math.exp(-t/.055)):2600*Math.exp(-t/.055))));const k=2*Math.sin(Math.PI*cutoff/sr),q=1.1-z.res*.008;lo+=k*band;band+=k*(y-lo-q*band);const env=Math.min(1,t/.0015)*Math.exp(-t*4.8);x[i]=Math.tanh((.38*y+.62*band)*env*.55+(i>=delay?x[i-delay]*z.echo/100:0))*Math.min(1,(x.length-i)/(sr*.04));}cachePCM(key,b);}return {b,rate:1,ls:0,le:0};}const key='lab2817:'+JSON.stringify(z)+':'+n+':'+kind;let b=cachedPCM98(key);if(!b){const sr=22050,f=440*2**((n-69)/12);b=ac.createBuffer(1,sr*2,sr);const x=b.getChannelData(0);let ph=0,mp=0,lo=0,band=0;const delay=Math.round(sr*.17);for(let i=0;i<x.length;i++){const t=i/sr,u=Math.min(1,t/(z.glide/1000)),bend=(kind===0?z.bend*Math.exp(-t/.035):-z.bend*(1-u)**2),hz=Math.min(3500,f*2**(bend/12));ph+=2*Math.PI*hz/sr;mp+=2*Math.PI*hz*2.01/sr;const env=Math.min(1,t/.003)*Math.exp(-t*(kind===0?6:3.6));const cutoff=Math.min(4200,Math.max(120,hz*(1.4+z.bright/35)+1800*Math.exp(-t/.08)));const k=2*Math.sin(Math.PI*cutoff/sr),q=1.5-z.res*.012;let y=0;switch(z.mode){case 'B':y=Math.sin(ph)+.3*Math.sin(ph*3)*Math.exp(-t*9);break;case 'C':y=Math.sin(ph+(1+z.bright/20)*Math.exp(-t*5)*Math.sin(mp));break;case 'D':y=2*(ph/(2*Math.PI)%1)-1;break;case 'E':y=Math.sin(ph)+.45*Math.sin(ph*2.01)*Math.exp(-t*8)+.25*Math.sin(ph*4.1)*Math.exp(-t*13);break;case 'F':y=(Math.sin(ph)+.45*Math.sin(ph*2)+.25*Math.sin(ph*3))* (.6+.4*Math.sin(2*Math.PI*8*t));break;}lo+=k*band;band+=k*(y-lo-q*band);let dry=(z.mode==='D'||z.mode==='F'?band: .65*y+.35*band)*env*.48;x[i]=Math.tanh(dry+(i>=delay?x[i-delay]*z.echo/100:0))*Math.min(1,(x.length-i)/(sr*.04));}cachePCM(key,b);}return {b,rate:1,ls:0,le:0};}
function desireKind2815(t){return t<3?0:t<5.3?1:2;}
function desireVoice2811(ch,n,d,v,t,mpan){const x=desirePluck2811(n,desireKind2815(t-started)),o=ac.createBufferSource(),g=ac.createGain(),pan=ac.createStereoPanner(),end=t+Math.min(2.4,Math.max(1.15,d+.45));o.buffer=x.b;capturePitch(o);pan.pan.value=Math.max(-1,Math.min(1,mpan??0));g.gain.setValueAtTime(v*1.5,t);g.gain.setValueAtTime(v*1.5,Math.max(t,end-.08));g.gain.linearRampToValueAtTime(0,end);o.connect(g).connect(pan).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect();pan.disconnect();};o.start(t);o.stop(end);track(ch,n,t,end,v,107,"SYNTH");}
// Dedicated synthetic taiko: cached membrane sample, no additional oscillators per hit.
let taikoCache35=null;
// SCC Taiko Drums v1.0 by S. Christian Collins; samples by Subaqueous and Freesound contributors.
// Floe conversion, CC BY-SA 4.0: https://github.com/floe-audio/Taiko-Drums
// Original sample credits: https://github.com/floe-audio/Taiko-Drums/blob/main/original-scc-readme.txt
let taikoPCM59=null,taikoPending59=null,taikoRR59=[0,0];
const taikoFiles59=['Taiko Drum Hit 1-15.flac','Taiko Drum Hit 1-16.flac','Taiko Drum Hit 1-27.flac','Taiko Drum Hit 1-28.flac','Taiko Drum Hit 2-6.flac'];
async function loadTaiko59(){
 const ctx=ac;if(!ctx)return false;if(taikoPCM59?.ctx===ctx)return true;if(taikoPending59?.ctx===ctx)return taikoPending59.promise;
 const promise=Promise.all(taikoFiles59.map(async name=>{const res=await fetch('https://raw.githubusercontent.com/floe-audio/Taiko-Drums/main/library/Samples/'+encodeURIComponent(name),{signal:AbortSignal.timeout(12000)});if(!res.ok)throw Error('Taiko PCM HTTP '+res.status);return ctx.decodeAudioData(await res.arrayBuffer());})).then(buffers=>{if(ac!==ctx)return false;taikoPCM59={ctx,buffers};return true;}).catch(e=>{console.warn('Taiko PCM unavailable',e);return false;}).finally(()=>{if(taikoPending59?.ctx===ctx)taikoPending59=null;});
 taikoPending59={ctx,promise};return promise;
}
function pickTaiko59(v){if(taikoPCM59?.ctx!==ac)return null;const hard=v>=.12?1:0;const indexes=hard?[2,3,4]:[0,1];return taikoPCM59.buffers[indexes[taikoRR59[hard]++%indexes.length]];}

function fallbackTaiko1438(){const ctx=ac;if(!taikoCache35||taikoCache35.ctx!==ctx){const rate=22050,len=Math.round(rate*1.42),buf=ctx.createBuffer(1,len,rate),a=buf.getChannelData(0);let phase=0,seed=7351,lp=0;for(let i=0;i<len;i++){const x=i/rate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const noise=seed/4294967296*2-1;lp+=.085*(noise-lp);phase+=2*Math.PI*(64+28*Math.exp(-x*48))/rate;const env=Math.min(1,x/.002)*Math.min(1,(len-1-i)/(rate*.025));a[i]=env*(.68*Math.sin(phase)*Math.exp(-x*4.1)+.19*Math.sin(phase*1.59)*Math.exp(-x*7.8)+.035*Math.sin(phase*2.14)*Math.exp(-x*24)+.16*lp*Math.exp(-x*75)+.075*Math.sin(2*Math.PI*106*x)*Math.exp(-x*3.8)*Math.min(1,x/.018));}taikoCache35={ctx,buf};}
 return taikoCache35.buf;}
function taikoVoice35(ch,n,d,v,t,mpan){const ctx=ac,recorded=pickTaiko59(v);const o=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner();o.buffer=recorded||fallbackTaiko1438();o.playbackRate.value=recorded?Math.max(.82,Math.min(1.12,2**((n-48)/36))):Math.max(.65,Math.min(1.35,2**((n-48)/12)));p.pan.value=Math.max(-1,Math.min(1,mpan??0));g.gain.value=Math.min(.65,Math.max(.001,v*2.1));o.connect(g).connect(p).connect(buses[ch]);const end=t+o.buffer.duration/o.playbackRate.value;registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect();p.disconnect();};o.start(t);track(ch,n,t,end,v,116,recorded?'PCM':'SYNTH');
}
// SC-88Pro source-bank timbre approximations, not original ROM samples.
const zunBank85={"14:8":[8300,2.5,2600,1],"81:8":[6700,2,1900,0.92],"16:16":[5900,3,1500,0.94],"56:24":[7900,2.8,2100,1],"49:10":[4800,1.5,1700,0.94],"16:29":[7800,3,2700,0.9],"30:17":[4600,2.8,1600,0.92],"80:18":[6400,2,2200,0.92],"48:10":[5200,1.8,2200,0.95],"61:8":[7700,2.6,2100,0.95],"73:1":[7200,1.8,2900,0.98],"1:8":[9200,2.2,3200,0.96],"48:2":[6500,1.5,2400,0.96],"40:1":[7000,2,2700,0.98],"56:2":[6800,1.8,1900,1],"61:1":[6900,2,1800,0.96]};
let voyageGraph14319=null;
function clearVoyage14319(){if(voyageGraph14319){for(const n of voyageGraph14319.nodes)try{n.disconnect()}catch{}voyageGraph14319=null;}}
function voyageRoute14319(ch,p,t){if(pitchTargets||bank16.privateRoute1432||auditioning||isDrum(ch)||!session?.notes||!['lib_voyage','lib_voyage1970','lib_voyage70'].includes(session.notes.originalDrumKey83||$('demoChoice').value)||$('engine').value==='fm')return null;
if(!(p>=0&&p<=7||p>=88&&p<=103))return null;
if(!voyageGraph14319){const first=session.notes.find(n=>!isDrum(n.ch)&&n.program===56)?.time??Infinity;voyageGraph14319={first,nodes:[],routes:new Map()};}
const graph=voyageGraph14319,key=ch+':'+(p<=7?'piano':'pad');let r=graph.routes.get(key);if(!r){const input=ac.createGain(),eq=ac.createBiquadFilter(),send=ac.createGain();eq.type='highshelf';eq.frequency.value=3400;eq.gain.value=p<=7?3.0:.5;input.connect(eq).connect(buses[ch]);eq.connect(send);graph.nodes.push(input,eq,send);for(const [seconds,panValue,gainValue] of [[.115,-.65,.48],[.183,.65,.38],[.31,-.4,.19],[.43,.4,.12]]){const delay=ac.createDelay(.5),lp=ac.createBiquadFilter(),pan=ac.createStereoPanner(),g=ac.createGain();delay.delayTime.value=seconds;lp.type='lowpass';lp.frequency.value=4400;pan.pan.value=panValue;g.gain.value=gainValue;send.connect(delay).connect(lp).connect(pan).connect(g).connect(buses[ch]);graph.nodes.push(delay,lp,pan,g);}r={input,send};graph.routes.set(key,r);}
const intro=t-started<graph.first;r.send.gain.setTargetAtTime(intro?(p<=7?.19:.24):.065,t,.07);return r.input;}

// Pure Furies: compact, band-limited synthetic approximations, not commercial preset samples.

// Pure Furies / TR-Bottom Feeder and Rickenbacker Amped inspired voicing.
// Reuse internal PCM attacks and loop points; no proprietary sample data.
const pureToneRoutes14324=new Map();
function clearPureTone14324(){for(const r of pureToneRoutes14324.values())for(const node of r.nodes)try{node.disconnect()}catch{}pureToneRoutes14324.clear();}
function pureToneRoute14324(ch,p){if(!pureActive14323()||pitchTargets||bank16.privateRoute1432||isDrum(ch)||ch<6&&patchEdited[ch])return null;
const bass=p>=32&&p<=39,guitar=p>=26&&p<=31;if(!bass&&!guitar)return null;
const bus=buses[ch],key=ch+':'+p;let q=pureToneRoutes14324.get(key);if(q&&q.bus===bus)return q.input;if(q){for(const node of q.nodes)try{node.disconnect()}catch{}}
const input=ac.createGain(),hp=ac.createBiquadFilter(),mid=ac.createBiquadFilter(),lp=ac.createBiquadFilter(),out=ac.createGain();
hp.type='highpass';hp.frequency.value=bass?30:85;hp.Q.value=.65;mid.type='peaking';mid.frequency.value=bass?210:1550;mid.Q.value=bass?.85:1.1;mid.gain.value=bass?1.25:1.7;lp.type='lowpass';lp.frequency.value=bass?3000:5300;lp.Q.value=.58;out.gain.value=bass?.94:.93;
input.connect(hp).connect(mid).connect(lp).connect(out).connect(bus);q={input,bus,nodes:[input,hp,mid,lp,out]};pureToneRoutes14324.set(key,q);return input;}
function pureKind14323(p){return p===100?'follow':[80,81,82,83,84,85,86,87].includes(p)?'saw':[14,98].includes(p)?'bell':null;}
function pureActive14323(){return session?.notes?.originalDrumKey83==='lib_th15_13'&&$('engine').value!=='fm'&&!auditioning&&!$('sfEnable16').checked;}
function pureWave14323(n,kind){const root=Math.max(24,Math.min(108,Math.round(n/6)*6)),f=440*2**((root-69)/12),sr=22050,key='pure14323:'+kind+':'+root;let b=cachedPCM98(key);
if(!b){const cycles=kind==='bell'?32:128,len=Math.max(128,Math.round(sr*cycles/f));b=ac.createBuffer(1,len,sr);const a=b.getChannelData(0),actual=sr*cycles/len,limit=Math.min(20,Math.floor(sr*.42/actual));for(let j=0;j<len;j++){const q=2*Math.PI*cycles*j/len;let y=0;if(kind==='bell'){for(const [ratio,g] of [[1,.55],[2,.23],[2.71875,.19],[4.1875,.10],[5.5,.055]])if(actual*ratio<sr*.42)y+=g*Math.sin(q*ratio);}else{for(let h=1;h<=limit;h++){if(kind==='saw'){const detune=1/cycles;y+=((h%2?1:-1)/h)*(.56*Math.sin(h*q)+.19*Math.sin(h*q*(1-detune))+.19*Math.sin(h*q*(1+detune)))*Math.exp(-h*.035);}else{const weight=(h%2?1:.42)*Math.exp(-Math.pow((h*actual-1700)/1300,2)*.65)/Math.pow(h,.8);y+=weight*Math.sin(h*q);}}}a[j]=Math.tanh(y*(kind==='bell'?.95:1.1))*.85;}cachePCM(key,b);}
return {b,rate:440*2**((n-69)/12)*b.duration/(kind==='bell'?32:128),ls:0,le:b.duration};}
function pureVoice14323(ch,n,d,v,t,p,mpan){const kind=pureKind14323(p);if(!kind||!pureActive14323()||(ch<6&&patchEdited[ch]))return false;const x=pureWave14323(n,kind),o=ac.createBufferSource(),g=ac.createGain(),lp=ac.createBiquadFilter(),pan=ac.createStereoPanner(),dur=Math.max(.03,d),a=Math.min(dur*.25,kind==='bell'?.004:kind==='saw'?.009:.016),r=kind==='bell'?.16:.085,end=t+dur+r,peak=Math.max(.0001,v*(kind==='bell'?1.05:1.25));o.buffer=x.b;o.playbackRate.value=x.rate;o.loop=true;o.loopEnd=x.le;capturePitch(o);lp.type='lowpass';lp.Q.value=kind==='follow'?.9:.4;const cut=Math.min(ac.sampleRate*.42,kind==='bell'?10000:kind==='saw'?6600:5100);lp.frequency.setValueAtTime(cut,t);if(kind==='follow')lp.frequency.exponentialRampToValueAtTime(Math.min(cut,2200),t+Math.min(.16,dur));g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*(kind==='bell'?.26:.82)),t+dur);g.gain.exponentialRampToValueAtTime(.0001,end);pan.pan.value=mpan??0;o.connect(lp).connect(g).connect(pan).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);for(const node of [o,lp,g,pan])node.disconnect()};o.start(t);o.stop(end);track(ch,n,t,t+dur,v,p,"SYNTH");return true;}

// Hifuu layered brass: original procedural stereo synth, not a commercial preset or sample.
function hifuuBrassActive14349(ch,p){
 return p===61&&!isDrum(ch)&&!auditioning&&session?.notes?.originalDrumKey83==='lib_hifuu_darkness'&&overrides[ch]==null&&!(ch<6&&patchEdited[ch])&&$('engine').value!=='fm'&&!$('sfEnable16').checked;
}
function hifuuBrassWave14349(n){
 const root=Math.max(24,Math.min(108,Math.round(n/6)*6)),sr=22050,cycles=192,f=440*2**((root-69)/12),key='hifuuBrass14349:'+root;
 let b=cachedPCM98(key);
 if(!b){
  const len=Math.max(128,Math.round(sr*cycles/f)),size=1024,lim=Math.max(1,Math.min(22,Math.floor(sr*.35/(f*2**(.25))))),core=new Float32Array(size),side=new Float32Array(size);
  for(let j=0;j<size;j++){const q=2*Math.PI*j/size;let a=0,z=0;for(let h=1;h<=lim;h++){
   const roll=Math.exp(-h*.044),saw=(h%2?1:-1)/Math.pow(h,.89),pulse=Math.sin(Math.PI*h*.43)/(h*Math.sin(Math.PI*.43)),body=.65+.35*Math.exp(-Math.pow((h*f-1250)/1200,2));
   a+=(.68*saw+.32*pulse)*roll*body*Math.sin(q*h);z+=(.82*saw+.18*pulse)*roll*Math.sin(q*h+.15*h);
  }core[j]=a;side[j]=z;}
  const read=(a,x)=>{const y=x-Math.floor(x),v=y*size,i=v|0,k=v-i;return a[i]+(a[(i+1)%size]-a[i])*k;};
  b=ac.createBuffer(2,len,sr);const l=b.getChannelData(0),r=b.getChannelData(1);let peak=0;
  for(let j=0;j<len;j++){const pos=j/len,c=read(core,pos*cycles),lo=read(side,pos*(cycles-1)+.17),hi=read(side,pos*(cycles+1)+.39);
   l[j]=Math.tanh((.58*c+.31*lo+.11*hi)*1.25);r[j]=Math.tanh((.58*c+.11*lo+.31*hi)*1.25);peak=Math.max(peak,Math.abs(l[j]),Math.abs(r[j]));
  }const norm=.86/Math.max(.01,peak);for(let j=0;j<len;j++){l[j]*=norm;r[j]*=norm;}cachePCM(key,b);
 }
 return {b,rate:440*2**((n-69)/12)*b.duration/cycles,ls:0,le:b.duration,hifuuBrass:true};
}
function hifuuBrassVoice14349(ch,n,d,v,t,mpan){
 const x=hifuuBrassWave14349(n),o=ac.createBufferSource(),g=ac.createGain(),lp=ac.createBiquadFilter(),pan=ac.createStereoPanner(),dur=Math.max(.03,d),attack=Math.min(.014,dur*.3),tail=.11,end=t+dur+tail,peak=Math.max(.0001,v*1.52),vel=Math.min(1,Math.max(0,(bank16.rawV??v)/.16)),cut=Math.min(ac.sampleRate*.38,2400+vel*2300+Math.max(0,n-60)*24);
 o.buffer=x.b;o.playbackRate.value=x.rate;o.loop=true;o.loopEnd=x.le;capturePitch(o);lp.type='lowpass';lp.Q.value=.72;
 lp.frequency.setValueAtTime(Math.max(400,cut*.53),t);lp.frequency.exponentialRampToValueAtTime(cut,t+attack);lp.frequency.exponentialRampToValueAtTime(Math.max(400,cut*.63),t+Math.min(dur,attack+.09));
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+attack);g.gain.linearRampToValueAtTime(peak*.84,t+Math.min(dur,attack+.065));g.gain.setValueAtTime(peak*.84,t+dur);g.gain.exponentialRampToValueAtTime(.0001,end);
 pan.pan.value=Math.max(-1,Math.min(1,mpan??0));o.connect(lp).connect(g).connect(pan).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);for(const node of [o,g,lp,pan])node.disconnect();};o.start(t);o.stop(end);
 withFallback1221('HIFUU LAYER BRASS / dedicated synth',()=>track(ch,n,t,t+dur,v,61,"SYNTH"));return true;
}


// Imperishable Night: dedicated, original procedural stereo layers for selected SC-88Pro bank variants.
// Preserve MIDI program numbers, note timing and manual overrides; never affect unrelated songs.
function inLayer14352(ch,p,ex=bank16){
 const k=session?.notes?.originalDrumKey83;
 if(isDrum(ch)||auditioning||overrides[ch]!=null||(ch<6&&patchEdited[ch])||$('engine').value==='fm'||$('sfEnable16').checked||Number(ex?.bankL)!==3)return null;
 const m=Number(ex?.bankM);
 if(p===5&&m===8&&['lib_th08_01','lib_th08_03','lib_th08_04'].includes(k))return 'ep8';
 if(p===5&&m===16&&k==='lib_th08_01')return 'ep16';
 if(p===80&&m===1&&k==='lib_th08_20')return 'square1';
 return null;
}
function inLayerWave14352(n,kind){
 const ep=kind!=='square1',root=Math.max(24,Math.min(108,Math.round(n/6)*6)),sr=22050,cycles=192,f=440*2**((root-69)/12),key='inLayer14352:'+kind+':'+root;
 let b=cachedPCM98(key);
 if(!b){
  const len=Math.max(128,Math.round(sr*cycles/f)),size=1024,lim=Math.max(1,Math.min(24,Math.floor(sr*.33/(f*2**(.25))))),main=new Float32Array(size),layer=new Float32Array(size);
  const epH=kind==='ep8'?[1,.23,.31,.075,.11,.047,.065,.014,.034,.009,.018]:[1,.32,.15,.071,.055,.035,.025,.016,.011];
  for(let j=0;j<size;j++){const q=2*Math.PI*j/size;let a=0,z=0;for(let h=1;h<=lim;h++){
   if(ep){a+=(epH[h-1]||0)*Math.sin(q*h);const tine=(h===1?.68:h===2?.30:h===3?.46:h===4?.13:h===5?.23:h===7?.11:h===9?.05:0);z+=tine*Math.sin(q*h+.12*h);}
   else {a+=(h%2?1/Math.pow(h,.92):0)*Math.exp(-h*.04)*Math.sin(q*h);z+=Math.sin(Math.PI*h*.34)/(h*Math.sin(Math.PI*.34))*Math.exp(-h*.055)*Math.sin(q*h+.12*h);}
  }main[j]=a;layer[j]=z;}
  const rd=(a,x)=>{const y=x-Math.floor(x),v=y*size,i=v|0,k=v-i;return a[i]+(a[(i+1)%size]-a[i])*k;};
  b=ac.createBuffer(2,len,sr);const l=b.getChannelData(0),r=b.getChannelData(1);let peak=.001;
  const mix=kind==='ep8'?.28:kind==='ep16'?.19:.39;
  for(let j=0;j<len;j++){const pos=j/len,c=rd(main,pos*cycles),lo=rd(layer,pos*(cycles-1)+.13),hi=rd(layer,pos*(cycles+1)+.31);l[j]=Math.tanh((1-mix)*c+mix*(.73*lo+.27*hi));r[j]=Math.tanh((1-mix)*c+mix*(.27*lo+.73*hi));peak=Math.max(peak,Math.abs(l[j]),Math.abs(r[j]));}
  const norm=.82/peak;for(let j=0;j<len;j++){l[j]*=norm;r[j]*=norm;}cachePCM(key,b);
 }
 return {b,rate:440*2**((n-69)/12)*b.duration/cycles,ls:0,le:b.duration};
}
function inLayerShape14352(kind,d,n,v){
 const ep=kind!=='square1',dur=Math.max(.03,d),vel=Math.max(0,Math.min(1,v/.16));
 return {d:dur,a:Math.min(ep?.005:.012,dur*.3),r:ep?.13:.10,dec:ep?Math.min(dur*.80,.24):Math.min(dur*.80,.10),sus:ep?(kind==='ep8'?.43:.51):.83,amp:ep?1.10:1.16,cut:Math.min(ac.sampleRate*.38,(ep?1900:3000)+(ep?3300:2600)*vel+Math.max(0,n-60)*22)};
}
function inLayerVoice14352(ch,n,d,v,t,p,mpan,kind){
 const x=inLayerWave14352(n,kind),s=inLayerShape14352(kind,d,n,bank16.rawV??v),o=ac.createBufferSource(),g=ac.createGain(),lp=ac.createBiquadFilter(),pan=ac.createStereoPanner(),peak=Math.max(.0001,v*s.amp),end=t+s.d+s.r,decEnd=t+Math.min(s.d,s.a+s.dec);
 o.buffer=x.b;o.playbackRate.value=x.rate;o.loop=true;o.loopEnd=x.le;capturePitch(o);lp.type='lowpass';lp.Q.value=.5;
 lp.frequency.setValueAtTime(s.cut,t);lp.frequency.exponentialRampToValueAtTime(Math.max(400,s.cut*(kind==='square1'?.82:.54)),decEnd);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+s.a);g.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*s.sus),decEnd);g.gain.setValueAtTime(Math.max(.0001,peak*s.sus),t+s.d);g.gain.exponentialRampToValueAtTime(.0001,end);
 pan.pan.value=Math.max(-1,Math.min(1,mpan??0));o.connect(lp).connect(g).connect(pan).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);for(const node of [o,g,lp,pan])node.disconnect();};o.start(t);o.stop(end);
 withFallback1221('IN LAYER '+kind+' / dedicated synth',()=>track(ch,n,t,t+s.d,v,p,"SYNTH"));return true;
}

// Original subtractive lead approximations for Jelly Stone, inspired by documented
// fan reconstruction research. No original preset, recording or MIDI data is copied.
// The written modulation wheel/pitch bend is handled by expressiveVoice/capturePitch.
// Browser-native approximation, not the Steinberg preset binary. The community's
// reported Pitch 0.21 is interpreted as a 0.21-semitone maximum vibrato depth.
const jellySpookyProfile143=Object.freeze({name:'Spooky Lead',pitchDepthSemitones:.21,lfoRateHz:5.4,osc1:'sawtooth',osc2:'triangle',osc1Level:.64,osc2Level:.36,osc1Cents:-2.5,osc2Cents:3.5,filterQ:1.32,filterTracking:9.6,filterSettle:.70,presenceHz:1580,presenceDb:1.8});
// Jelly Stone CH03: Jelly Stone Final additive voice and shared stereo impulse.
var jellyFinal05=(()=>{
let SR=48000;
const defaults={vib:5,rate:4.5,attack:4,release:60,cutoff:5000};
function dry(events,p,offset=0){
 // Uploaded Spooky Lead Synth: four sine partials, immediate global vibrato,
 // User revision: partials .7/.01/.1/.84 and 5-cent vibrato.
 // 7.5 kHz -> 5 kHz low-pass (Q .7), 4 ms attack and 60 ms linear release.
 const length=Math.ceil(SR*(Math.max(...events.map(x=>x[0]+x[2]))+.15)),channels=[new Float32Array(length),new Float32Array(length)];
 const tau=2*Math.PI,attack=p.attack/1000,rel=p.release/1000;
 for(const [time,n,d,vel] of events){
  const f=440*2**((n-69)/12),start=Math.round((time+.05)*SR),count=Math.ceil((d+rel)*SR);
  const amps=[.7,.01,.1,.84].map((v,k)=>f*(k+1)<SR*.46?v:0);
  const envelope=t=>t<attack?t/attack:Math.pow(5/6,Math.min(1,(t-attack)/.3));
  let phase=0,x1=0,x2=0,y1=0,y2=0;
  for(let j=0;j<count;j++){
   const t=j/SR,hz=Math.min(SR*.46,p.cutoff*Math.pow(1.5,1-Math.min(1,t/.1)));
   const w=tau*hz/SR,c=Math.cos(w),alpha=Math.sin(w)/(2*.7),a0=1+alpha,b0=(1-c)/2/a0,b1=(1-c)/a0,b2=b0,a1=-2*c/a0,a2=(1-alpha)/a0;
   const sn=Math.sin(phase),cs=Math.cos(phase),s2=2*sn*cs;
   const x=amps[0]*sn+amps[1]*s2+amps[2]*(2*cs*s2-sn)+amps[3]*2*s2*(2*cs*cs-1);
   const y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;
   const env=t<=d?envelope(t):envelope(d)*Math.max(0,1-(t-d)/rel);
   const value=y*.51*vel*env,i=start+j;channels[0][i]+=value;channels[1][i]+=value;
   const cents=p.vib*Math.sin(tau*p.rate*(time+offset+t));
   phase+=tau*f*Math.pow(2,cents/1200)/SR;
  }
 }
 return channels;
 }
// Exact per-note stereo cache, isolated to Jelly Stone; no quantization or pitch approximation.
let cacheRate=0,cacheBytes05=0,cancelPrepare05=null;
const cache05=new Map(),limit05=64*1048576;
function cancel(){cancelPrepare05?.();}
function clear(){cancel()}
function release(){clear();cache05.clear();cacheBytes05=0;cacheRate=0;}
function selectRate(){const rate=ac.sampleRate;if(cacheRate!==rate){cache05.clear();cacheBytes05=0;cacheRate=rate;}SR=rate;return rate;}
function phaseOf(time){return Math.max(0,(time??11.034432)-11.034432);}
function jobOf(n,d,time){const dur=Math.max(.03,d),phaseTime=phaseOf(time);return {n,dur,phaseTime,key:[SR,n,dur,phaseTime].join(':')};}
function putPCM(job,a,ctx=ac){const trim=Math.round(.05*SR),len=a[0].length-trim,bytes=len*8;const b=ctx.createBuffer(2,len,SR);for(let k=0;k<2;k++)b.copyToChannel(a[k].subarray(trim),k);if(!cache05.has(job.key)&&cacheBytes05+bytes<=limit05){cache05.set(job.key,b);cacheBytes05+=bytes;}return b;}
function jobsFor(notes){selectRate();const jobs=new Map();for(const x of notes)if(x.ch===3&&x.program===87){const time=x.expressionData?.time;const j=jobOf(x.n,x.d,time);jobs.set(j.key,j);if(time===undefined&&window.pc98Mobile282){const mobile=jobOf(x.n,x.d,x.time);jobs.set(mobile.key,mobile);}}return jobs;}
function needs(notes){const jobs=jobsFor(notes);return jobs.size>0&&([...jobs.keys()].some(k=>!cache05.has(k)));}
function sample(n,d,time){
 selectRate();const j=jobOf(n,d,time),b=cache05.get(j.key);if(b)return b;
 // Rare exact fallback: seek into a sustained note or an overdue shortened note.
 return putPCM(j,dry([[0,n,j.dur,1]],defaults,j.phaseTime));
}
async function prepare(notes,onProgress){
 cancel();const ctx=ac,jobs=jobsFor(notes);if(!jobs.size)return true;
 for(const [k,b] of cache05)if(!jobs.has(k)){cache05.delete(k);cacheBytes05-=b.length*8;}
 const selected=[];let planned=cacheBytes05;
 for(const j of jobs.values()){if(cache05.has(j.key))continue;const bytes=(Math.ceil(SR*(j.dur+.15))-Math.round(.05*SR))*8;if(planned+bytes>limit05)continue;planned+=bytes;selected.push(j);}
 let cancelled=false,worker=null,url=null,resolveWorker=null,done=0;
 const alive=()=>!cancelled&&ac===ctx,progress=()=>onProgress?.(done,selected.length);
 const cancelThis=()=>{cancelled=true;worker?.terminate();resolveWorker?.(false);};cancelPrepare05=cancelThis;
 const cleanWorker=()=>{if(worker){worker.terminate();worker=null;}if(url){URL.revokeObjectURL(url);url=null;}resolveWorker=null;};
 try{
  // Generate on a background worker where supported; transfer Float32 data without changing it.
  if(typeof Worker==='function'&&typeof Blob==='function'){
   try{
    const source='const SR='+SR+',defaults='+JSON.stringify(defaults)+';\n'+dry.toString()+'\nself.onmessage=e=>{try{for(const j of e.data.jobs){const a=dry([[0,j.n,j.dur,1]],defaults,j.phaseTime);self.postMessage({key:j.key,a},a.map(x=>x.buffer));}self.postMessage({done:true});}catch(error){self.postMessage({error:String(error.message||error)});}};';
    url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));worker=new Worker(url);
    const byKey=new Map(selected.map(j=>[j.key,j]));
    const ok=await new Promise(resolve=>{resolveWorker=resolve;worker.onerror=()=>resolve(false);worker.onmessage=e=>{if(!alive()){resolve(false);return;}try{const data=e.data;if(data.error){resolve(false);return;}if(data.a){const j=byKey.get(data.key);if(j&&!cache05.has(j.key)){putPCM(j,data.a,ctx);done++;if(done%12===0||done===selected.length)progress();}}if(data.done)resolve(true);}catch(e){resolve(false);}};worker.postMessage({jobs:selected});});
    cleanWorker();if(ok&&alive())return true;if(!alive())return false;
   }catch(e){cleanWorker();if(!alive())return false;}
  }
  // Fallback for browsers that block blob workers: prepare in short yielding batches.
  let last=performance.now();for(const j of selected){if(!alive())return false;if(!cache05.has(j.key)){putPCM(j,dry([[0,j.n,j.dur,1]],defaults,j.phaseTime),ctx);done++;if(done%12===0||done===selected.length)progress();}if(performance.now()-last>=8){await new Promise(r=>setTimeout(r,0));last=performance.now();}}
  return alive();
 }finally{cleanWorker();if(cancelPrepare05===cancelThis)cancelPrepare05=null;}
}
function play(ch,n,d,v,t,pan){
 const dur=Math.max(.03,d),b=sample(n,dur,bank16?.time);
 const o=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();
 o.buffer=b;capturePitch(o);g.gain.value=v*1.45;p.pan.value=Math.max(-1,Math.min(1,pan??0));
 o.connect(g).connect(p).connect(buses[ch]);registerVoices14360(o);
 o.onended=()=>{forget21(o);o.disconnect();g.disconnect();p.disconnect()};
 o.start(t);track(ch,n,t,t+dur,v,87,'SYNTH');return true;
}
return {play,clear,sample,prepare,needs,release};
})();
function jellyFinalActive05(ch,p){return !auditioning&&ch===3&&p===87&&session?.notes?.originalDrumKey83==='lib_th17_3'&&overrides[ch]==null&&!!ac&&!!buses[ch];}
function jellyLeadActive143(ch,p){return jellyFinalActive05(ch,p)||jellyStonePart143(ch,p)&&(p===87||p===81)&&!reference26()&&$('engine').value==='hybrid'&&!!ac&&!!buses[ch];}
function jellyLeadVoice143(ch,n,d,v,t,p,mpan){
 if(!jellyLeadActive143(ch,p))return false;
 if(jellyFinalActive05(ch,p))return jellyFinal05.play(ch,n,d,v,t,mpan);
 const dark=p===87,profile=dark?jellySpookyProfile143:null,dur=Math.max(.03,d),release=dark?.115:.085,end=t+dur+release;
 const hz=440*2**((n-69)/12),vel=Math.max(0,Math.min(1,(bank16.rawV??v)/.16)),peak=Math.max(.0002,v*(dark?.87:.90));
 const osc1=ac.createOscillator(),osc2=ac.createOscillator(),mix1=ac.createGain(),mix2=ac.createGain(),lp=ac.createBiquadFilter(),eq=ac.createBiquadFilter(),env=ac.createGain(),pan=ac.createStereoPanner();
 osc1.type=profile?.osc1??'sawtooth';osc2.type=profile?.osc2??'sawtooth';osc1.frequency.value=hz;osc2.frequency.value=hz;
 osc1.detune.value=profile?.osc1Cents??-7;osc2.detune.value=profile?.osc2Cents??7;capturePitch(osc1);capturePitch(osc2);
 mix1.gain.value=profile?.osc1Level??.54;mix2.gain.value=profile?.osc2Level??.46;
 lp.type='lowpass';lp.Q.value=profile?.filterQ??.72;
 const norm=ac.sampleRate*.42,open=Math.min(norm,Math.max(850,Math.min(dark?5800:7800,hz*(profile?.filterTracking??12))*(.78+.36*vel))),settle=Math.max(350,open*(profile?.filterSettle??.82)),sweep=Math.min(dur*.7,dark?.095:.065);
 lp.frequency.setValueAtTime(open,t);lp.frequency.exponentialRampToValueAtTime(settle,t+sweep);
 eq.type='peaking';eq.frequency.value=profile?.presenceHz??2350;eq.Q.value=.85;eq.gain.value=profile?.presenceDb??.6;
 const attack=Math.min(dur*.3,dark?.012:.006),decay=Math.min(dur,attack+(dark?.09:.055)),sustain=peak*(dark?.82:.87);
 env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime(peak,t+attack);env.gain.linearRampToValueAtTime(sustain,t+decay);env.gain.setValueAtTime(sustain,t+dur);env.gain.exponentialRampToValueAtTime(.0001,end);
 pan.pan.value=Math.max(-1,Math.min(1,mpan??0));
 osc1.connect(mix1).connect(lp);osc2.connect(mix2).connect(lp);lp.connect(eq).connect(env).connect(pan).connect(buses[ch]);
 const cleanup=[osc1,osc2,mix1,mix2,lp,eq,env,pan];let left=2;
 for(const o of [osc1,osc2]){registerVoices14360(o);o.onended=()=>{forget21(o);if(--left===0)for(const node of cleanup)node.disconnect()};o.start(t);o.stop(end)}
 track(ch,n,t,t+dur,v,p,"SYNTH");return true;
}
function baseTone(ch,n,d,v,t=ac.currentTime,program,mpan){
 if(ch===4&&program===34&&session?.notes?.nativeBass11&&!auditioning&&!patchEdited[ch]&&overrides[ch]==null&&$('engine').value!=='fm'&&!$('sfEnable16').checked)return bassVoice(ch,n,d,v,t,program,mpan,true);
 if(jellyLeadVoice143(ch,n,d,v,t,program,mpan))return;
 if(!auditioning&&ch===3&&program===9&&session?.notes?.originalDrumKey83==='lib_th08_16'&&overrides[ch]==null&&!patchEdited[ch]&&$('engine').value==='hybrid'&&!$('sfEnable16').checked){if(sampleVoice(ch,n,d,v,t,9,mpan))return;}
 if(!auditioning&&!isDrum(ch)&&$('demoChoice').value==='lib_th08_16'&&$('engine').value!=='fm'&&program>=0&&program<=3){if(sampleVoice(ch,n,d,v,t,0,mpan))return;}
 const inKind14352=inLayer14352(ch,program);if(inKind14352)return inLayerVoice14352(ch,n,d,v,t,program,mpan,inKind14352);
 if(hifuuBrassActive14349(ch,program))return hifuuBrassVoice14349(ch,n,d,v,t,mpan);
 const pureRoute14324=bank16.pureRouted14324?null:pureToneRoute14324(ch,program);if(pureRoute14324){const old=buses[ch];buses[ch]=pureRoute14324;bank16.pureRouted14324=true;try{return baseTone(ch,n,d,v,t,program,mpan)}finally{buses[ch]=old;delete bank16.pureRouted14324;}}
 if(pureVoice14323(ch,n,d,v,t,program,mpan))return;
 const voyageBus14319=bank16.voyageRouted14319?null:voyageRoute14319(ch,program,t);if(voyageBus14319&&!bank16.voyageRouted14319){const original=buses[ch];buses[ch]=voyageBus14319;bank16.voyageRouted14319=true;try{return baseTone(ch,n,d,v,t,program,mpan)}finally{buses[ch]=original;delete bank16.voyageRouted14319;}}
 if(mataraUserVoice14317(ch,n,d,v,t,program,mpan))return;
 if(!isDrum(ch)&&!auditioning&&$('engine').value!=='fm'&&!$('sfEnable16').checked&&Number(bank16.bankL)===3){const q=zunBank85[program+':'+Number(bank16.bankM||0)];if(q){const bus=buses[ch],f=ac.createBiquadFilter(),eq=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=Math.min(ac.sampleRate*.43,q[0]);f.Q.value=.55;eq.type='peaking';eq.frequency.value=q[2];eq.Q.value=.85;eq.gain.value=q[1];g.gain.value=q[3];f.connect(eq).connect(g).connect(bus);buses[ch]=f;try{return withFallback1221('SC-88Pro bank approximation / internal PCM',()=>program===56&&realTrumpetSample(ch,n,d,v,t,mpan,{attack:.012,release:.14,bright:1.08,eq:q[1],eqHz:q[2],vib:20,gain:1})?undefined:baseTone242(ch,n,d,v,t,program,mpan));}finally{buses[ch]=bus;retireAux84(Math.max(ac.currentTime+1,t+d+1),[f,eq,g]);}}}

 if(program===116&&!isDrum(ch)&&$('engine').value!=='fm')return taikoVoice35(ch,n,d,v,t,mpan);
 if(program===107&&[6,7].includes(ch)&&!auditioning&&$('demoChoice').value==='lib_th13_8'&&!$('sfEnable16').checked)return desireVoice2811(ch,n,d,v,t,mpan);
 if(program===81&&ch===5&&!auditioning&&session?.notes?.mataraAuth289&&!$('sfEnable16').checked&&$('engine').value!=='fm')return mataraVoice289(ch,n,d,v,t,mpan);
 if(program===93&&!isDrum(ch)&&!auditioning&&session?.notes?.yokaiTimbre287&&!$('sfEnable16').checked&&$('engine').value!=='fm')return yokaiVoice287(ch,n,d,v,t,mpan);

 if(program===30&&!isDrum(ch)&&!auditioning&&session?.notes?.pristineMix242){
  const bus=buses[ch], mid=ac.createBiquadFilter(), high=ac.createBiquadFilter(), gain=ac.createGain();
  mid.type='peaking';mid.frequency.value=3000;mid.Q.value=0.9;mid.gain.value=-2.5;
  high.type='highshelf';high.frequency.value=5000;high.gain.value=-1.5;gain.gain.value=.75;
  mid.connect(high).connect(gain).connect(bus);buses[ch]=mid;
  const ctx=ac;
  try{return baseTone242(ch,n,d,v,t,program,Math.max(-1,Math.min(1,(mpan??0)-.15)));}
  finally{buses[ch]=bus;const tail=Math.max(1,(ads17.get(program)?.r||0)+.5);retireAux84(t+d+tail,[mid,high,gain]);}
 }
 return baseTone242(ch,n,d,v,t,program,mpan);
}

/* v1.33 dedicated procedural fallback voices; not recorded hardware samples. */
const profiles33={21:[1,.62,.45,.31,.23,.17,.12,.09],23:[1,.82,.48,.42,.21,.19],29:[1,.55,.48,.24,.19,.12],36:[1,.75,.4,.32,.18],37:[1,.42,.65,.21,.3],47:[1,.12,.32,.08,.15],50:[1,.55,.33,.24,.16,.12],51:[1,.23,.47,.12,.21],55:[1,.8,.6,.4,.25],60:[1,.32,.12,.06],62:[1,.7,.48,.34,.25,.18],63:[1,.35,.68,.18,.32,.12],68:[1,.65,.48,.2,.18],70:[1,.42,.25,.11,.08],71:[1,.05,.55,.03,.24,.02,.12],106:[1,.6,.4,.22,.13],107:[1,.8,.45,.3,.15],20:[1,.75,.55,.22,.12,.08],22:[1,.4,.62,.18,.24,.08],52:[1,.32,.58,.24,.1,.06],53:[1,.45,.22,.31,.12],54:[1,.6,.3,.16,.1],69:[1,.72,.38,.2,.11],72:[1,.08,.04,.015],73:[1,.14,.035,.018],74:[1,.21,.06,.02],75:[1,.12,.08,.035],79:[1,.09,.045,.02],104:[1,.58,.35,.2,.13],105:[1,.82,.49,.28,.17],108:[1,.5,.24,.14,.07]};
const expansionWaves80=new Map();
function expansion33(ch,n,d,v,t,p,pan){
 if(!$('expand33')?.checked||!profiles33[p]||isDrum(ch)||$('engine').value==='fm'||$('sfEnable16').checked||window.pc98Lite128||reference26()||['lib_history','lib_th08_9','lib_th16_15','lib_th13_8','lib_yokai2'].includes($('demoChoice').value)||session?.notes?.mataraClean272||session?.notes?.mataraBrass291||session?.notes?.mataraReed271||ch<6&&patchEdited[ch])return false;
 const f=440*2**((n-69)/12),a=profiles33[p];
 const o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter(),st=ac.createStereoPanner(),pluck=[29,36,37,47,55,104,105,106,107,108].includes(p),slow=[50,51,52,53,54,60].includes(p),dur=Math.max(.03,d),attack=Math.min(dur*.3,slow?.065:pluck?.004:.018),release=slow?.23:.09,end=t+dur+release,peak=Math.max(.0002,v*.9),sus=pluck?.32:.83;
 const waveKey=p+':'+Math.min(a.length,Math.ceil(ac.sampleRate*.43/f)-1);let wave=expansionWaves80.get(waveKey);if(!wave){const re=new Float32Array(a.length+1),im=new Float32Array(a.length+1);for(let i=0;i<a.length;i++)if(f*(i+1)<ac.sampleRate*.43)im[i+1]=a[i];wave=ac.createPeriodicWave(re,im);if(expansionWaves80.size>=192)expansionWaves80.delete(expansionWaves80.keys().next().value);expansionWaves80.set(waveKey,wave);}o.setPeriodicWave(wave);o.frequency.value=f;capturePitch(o);lp.type='lowpass';lp.Q.value=.35;lp.frequency.value=Math.min(ac.sampleRate*.43,Math.max(350,f*(p===71?7:12)));st.pan.value=Math.max(-1,Math.min(1,pan??0));
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+attack);g.gain.linearRampToValueAtTime(peak*sus,t+Math.max(attack,dur*.65));g.gain.setValueAtTime(peak*sus,t+dur);g.gain.exponentialRampToValueAtTime(.0001,end);
 o.connect(lp).connect(g).connect(st).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);[o,lp,g,st].forEach(x=>x.disconnect())};o.start(t);o.stop(end);withFallback1221('Dedicated synthetic approximation / no recorded PCM',()=>track(ch,n,t,t+dur,v,p,"SYNTH"));return true;
}
function baseTone242(ch,n,d,v,t=ac.currentTime,program,mpan){
let eng=$('engine').value;if(isDrum(ch)){if(eng!=='fm'&&$('sfEnable16').checked&&!session?.notes?.balance184?.reference&&sfVoice16(ch,n,d,v,t,bank16.drumKit||0,mpan))return;return drumTone(ch,n,v,t);}
if(eng!=='fm'&&$('sfEnable16').checked&&!session?.notes?.balance184?.reference&&sfVoice16(ch,n,d,v,t,program,mpan))return;
if(eng!=='fm'&&recordedVoice143(ch,n,d,v,t,program,mpan))return;
if(eng!=='fm'&&electricKeys143(ch,n,d,v,t,program,mpan))return;
// Preserve overdrive/distortion PCM on ASAYAKE, even on FM-numbered channels.
if(eng!=='fm'&&(program===29||program===30)&&/^(?:lib_)?fusion_95_asayake$/i.test($('demoChoice').value)){if(sampleVoice(ch,n,d,v,t,program,mpan))return;}

if(program>=32&&program<=39){const preserveHistory=program===37&&session?.notes?.balance184?.reference===true&&!auditioning; if(preserveHistory)return bassVoice(ch,n,d,v,t,program,mpan);if(studioOn143('bassTypes1433')&&[35,37,38,39].includes(program)&&bassModel1433(ch,n,d,v,t,program,mpan))return;if(eng!=='fm'&&sampleVoice(ch,n,d,v,t,program,mpan))return;return withFallback1221(eng!=='fm'?'Dedicated bass PCM unavailable; synthesized bass':'',()=>{if(studioOn143('bassTypes1433')&&bassModel1433(ch,n,d,v,t,program,mpan))return;if(!expansion33(ch,n,d,v,t,program,mpan))bassVoice(ch,n,d,v,t,program,mpan)});}
let romanticTp=program===56&&$('tpMode')&&$('tpMode').value==='romantic';
if(romanticTp){
  if(realTrumpetSample(ch,n,d,v,t,mpan))return;
  return withFallback1221('Trumpet sample unavailable; synthesized brass',()=>brassTone(ch,n,d,v,t,56,mpan));
}
if(eng!=='fm'&&(isDrum(ch)||program!==undefined&&!(ch<6&&patchEdited[ch]))){
  if(sampleVoice(ch,n,d,v*(eng==='hybrid'&&!isDrum(ch)?.85:1),t,program,mpan)){
    if(auditioning&&eng==='hybrid'&&!isDrum(ch)&&!extendedPrograms.has(program)&&!(session?.notes?.mataraReed271&&[0,1,14,21,32,33,34,35,98,100].includes(program)&&['auth','brass','style'].includes($('mataraMode272').value))&&!pressure21()&&!bank16.stringArt1420?.ghost&&!bank16.stringArt1420?.muted){const profile=window.haspLayer70?.[String($('demoChoice').value)]||{};const weight=profile[program]??($('voice24').value==='hybrid'&&!session?.notes?.balance184?.reference? .32:.18);if(weight>0&&[38,39,80,81,82,83,84,85,86,87].includes(program)){fmTone(ch,n,d,v*Math.min(weight,.12),t,program,mpan);live[ch].pop()}}
    return
  }
}
if(ch<6||program!==undefined&&!isDrum(ch))return withFallback1221(eng!=='fm'&&Number.isInteger(program)&&!(ch<6&&patchEdited[ch])?'Matching PCM unavailable; FM synthesis':'',()=>{if(!expansion33(ch,n,d,v,t,program,mpan))fmTone(ch,n,d,v,t,program,mpan)});
if(isDrum(ch))return drumTone(ch,n,v,t);
let f=440*2**((n-69)/12),g=ac.createGain(),p=ac.createStereoPanner(),filter=ac.createBiquadFilter(),o=ac.createOscillator(),tail=d+.09;let peak=Math.max(.0002,v*.57);
p.pan.value=(ch%3-1)*.55;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+.006);g.gain.setValueAtTime(peak*.8,t+Math.max(.007,d));g.gain.exponentialRampToValueAtTime(.0001,t+tail);o.type='triangle';o.frequency.value=f;capturePitch(o);filter.type='lowpass';filter.frequency.value=Math.min(6500,f*4);filter.Q.value=.3;o.connect(filter).connect(g).connect(p).connect(buses[ch]);o.start(t);o.stop(t+tail);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();filter.disconnect();g.disconnect();p.disconnect()};track(ch,n,t,t+d,v,program,"SYNTH")}
function tick(){let chords=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],c=chords[Math.floor(step/16)%4],s=step%16;let melody=[72,76,79,76,74,72,69,72,76,79,81,79,76,74,72,67];tone(0,melody[s]+(c[0]-57),.17,.11);if(s%2===0)tone(1,c[(s/2)%3]+12,.23,.07);if(s%4===0){tone(2,c[0]-12,.35,.15);tone(3,c[1],.4,.06);tone(4,c[2],.4,.06);tone(10,36,.13,.15)}if(s%4===2)tone(11,48,.09,.07);tone(7,c[s%3]+24,.065,.017);tone(13,90,.035,.013);if(s%8===0)tone(5,c[0]+12,.5,.04);step++}$('play').textContent='▶ 데모 재생';$('play').onclick=()=>{try{init();stopAll();let choice=$('demoChoice').value;if(choice.startsWith('lib_')){const epoch=playEpoch84;playLibrary(choice.slice(4)).catch(e=>{if(epoch!==playEpoch84||$('demoChoice').value!==choice)return;console.error(e);const skipped=skipFailedNavigation14338(choice);if(e.fonicaSourceFailed)libraryRefresh();if(skipped)return;missingBeep99(choice,true);$('status').textContent='MIDI ERROR: '+e.message;});return;}let songs={moon:[MOON_B64,'月まで届け、不死の煙','ZUN','Touhou 8 / Extra Boss Theme'],princess:[PRINCESS_B64,'竹取飛翔 ～ Lunatic Princess','ZUN','Touhou 8 / Stage 6 Boss Theme'],tea:[DEMO_MIDI_B64,'上海紅茶館 ～ Chinese Tea','ZUN','Touhou 6 / Stage 3 Theme'],suimusou:[SUIMUSOU_B64,'萃夢想 ～ 東方萃夢想','U2 / ZUN','Touhou Suimusou title image']};if(choice==="bach"||choice==="beethoven"){const title=choice==="bach"?"Prelude in C major, BWV 846 (excerpt)":"Ode to Joy (theme)";setNowPlaying({file:"BUILT-IN / "+choice.toUpperCase(),title,composer:choice==="bach"?"J. S. Bach":"L. van Beethoven",arranger:"Public-domain theme / OPNA Studio",memo:"Newly encoded demo excerpt"});playLibraryNotes(keyNotes182(classicDemo(choice),choice),"재생 중 / "+title);return;}if(navigator.onLine&&fonicaZun84[choice]){const epoch=playEpoch84;const [data,title,composer,memo]=songs[choice];(async()=>{let x;try{x=await loadSong85(fonicaZun84[choice]);}catch{ x={data:choice==='tea'&&$('keyMode182').value==='game'?teaReference185:data,file:'DEMO / '+choice.toUpperCase(),credit:'Existing local fallback'};}if(epoch!==playEpoch84)return;let notes=midi(b64ToBytes(x.data));setNowPlaying({file:x.file,title:displayTitle14384(choice,title),composer,arranger:x.credit,memo});playLibraryNotes(keyNotes182(notes,choice),'재생 중 / '+displayTitle14384(choice,title));})().catch(e=>{if(epoch===playEpoch84)$('status').textContent='MIDI ERROR: '+e.message;});return;}let [data,title,composer,memo]=songs[choice];setNowPlaying({file:'DEMO / '+choice.toUpperCase(),title:displayTitle14384(choice,title),composer,arranger:'OPNA Studio Demo Render',memo});if(choice==='tea'&&$('keyMode182').value==='game')data=teaReference185;let notes=midi(b64ToBytes(data));notes=keyNotes182(notes,choice);playLibraryNotes(notes,'재생 중 / '+title);}catch(e){$('status').textContent=e.message}};file.onchange=()=>{if(!file.files[0])return;init();stopAll();if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(file.files[0]);audio=new Audio(url);source=ac.createMediaElementSource(audio);source.connect(master);mode='file';$('status').textContent=file.files[0].name;setNowPlaying({file:file.files[0].name,title:file.files[0].name,composer:'External audio file',arranger:'Media element playback',memo:'오디오 파일 직접 재생 모드'});audio.play().catch(e=>$('status').textContent=e.message);audio.onended=stopAll};
const live=Array.from({length:21},()=>[]),meters=[],peakHold=Array.from({length:21},()=>[{p:0,t:0},{p:0,t:0}]);
const nowMeta={file:'READY',title:'PC-98 Studio Romantic Tp Edition',composer:'ChatGPT / User Project',arranger:'OPNA Studio Web Audio',memo:'v1.13 · MIDI LIBRARY / MIDI EXPRESSION / RHYTHM COMP'};
function setNowPlaying(meta={}){Object.assign(nowMeta,meta);if($('songFile'))$('songFile').textContent=nowMeta.file||'READY';if($('songTitle'))$('songTitle').textContent=nowMeta.title||'—';if($('songComposer'))$('songComposer').textContent=nowMeta.composer||'—';if($('songArranger'))$('songArranger').textContent=nowMeta.arranger||'—';if($('songMemo'))$('songMemo').textContent=nowMeta.memo||'—';}
setNowPlaying({});let rich=true,looping=false,started=0,total=0,eventIndex=0;const GM_NAMES=["Acoustic Grand Piano", "Bright Acoustic Piano", "Electric Grand Piano", "Honky-tonk Piano", "Electric Piano 1", "Electric Piano 2", "Harpsichord", "Clavinet", "Celesta", "Glockenspiel", "Music Box", "Vibraphone", "Marimba", "Xylophone", "Tubular Bells", "Dulcimer", "Drawbar Organ", "Percussive Organ", "Rock Organ", "Church Organ", "Reed Organ", "Accordion", "Harmonica", "Tango Accordion", "Acoustic Guitar (nylon)", "Acoustic Guitar (steel)", "Electric Guitar (jazz)", "Electric Guitar (clean)", "Electric Guitar (muted)", "Overdriven Guitar", "Distortion Guitar", "Guitar Harmonics", "Acoustic Bass", "Electric Bass (finger)", "Electric Bass (pick)", "Fretless Bass", "Slap Bass 1", "Slap Bass 2", "Synth Bass 1", "Synth Bass 2", "Violin", "Viola", "Cello", "Contrabass", "Tremolo Strings", "Pizzicato Strings", "Orchestral Harp", "Timpani", "String Ensemble 1", "String Ensemble 2", "Synth Strings 1", "Synth Strings 2", "Choir Aahs", "Voice Oohs", "Synth Voice", "Orchestra Hit", "Trumpet", "Trombone", "Tuba", "Muted Trumpet", "French Horn", "Brass Section", "Synth Brass 1", "Synth Brass 2", "Soprano Sax", "Alto Sax", "Tenor Sax", "Baritone Sax", "Oboe", "English Horn", "Bassoon", "Clarinet", "Piccolo", "Flute", "Recorder", "Pan Flute", "Blown Bottle", "Shakuhachi", "Whistle", "Ocarina", "Square Lead", "Sawtooth Lead", "Calliope Lead", "Chiff Lead", "Charang Lead", "Voice Lead", "Fifths Lead", "Bass + Lead", "New Age Pad", "Warm Pad", "Polysynth Pad", "Choir Pad", "Bowed Pad", "Metallic Pad", "Halo Pad", "Sweep Pad", "Rain FX", "Soundtrack FX", "Crystal FX", "Atmosphere FX", "Brightness FX", "Goblins FX", "Echoes FX", "Sci-fi FX", "Sitar", "Banjo", "Shamisen", "Koto", "Kalimba", "Bag Pipe", "Fiddle", "Shanai", "Tinkle Bell", "Agogo", "Steel Drums", "Woodblock", "Taiko Drum", "Melodic Tom", "Synth Drum", "Reverse Cymbal", "Guitar Fret Noise", "Breath Noise", "Seashore", "Bird Tweet", "Telephone Ring", "Helicopter", "Applause", "Gunshot"];const DRUM_NAMES=["Kick / Bass Drum","Snare","Cymbal / Ride","Hi-hat","Tom","Rim / Percussion"];function instrumentName(ch,program){if(isDrum(ch))return DRUM_NAMES[ch-10];if(jellyFinalActive05(ch,program))return 'Spooky Lead';if(Number.isInteger(program)&&program>=0&&program<128)return GM_NAMES[program];return ch<6?"FM Patch":ch<9?"SSG / Synth":"ADPCM / Synth"}const toneAudit14325=new Map();let fallback1221='';function withFallback1221(reason,fn){const old=fallback1221;fallback1221=reason;try{return fn()}finally{fallback1221=old}}let panCapture70=null;let monitorSweepAt=-Infinity;
function prunePlaybackMonitor(now){
 if(now>=monitorSweepAt&&now-monitorSweepAt<.25)return;
 monitorSweepAt=now;
 for(const lane of live){
  let write=0;
  for(const note of lane)if((note.visualUntil??note.end)>now)lane[write++]=note;
  lane.length=write;
 }
}
function track(ch,n,start,end,v,program,routeFonica='UNKNOWN'){if(window.fonicaMobileClean)return;
 if(ac)prunePlaybackMonitor(ac.currentTime);if(fallback1221&&mode==='music'){const key=ch+':'+(program??-1)+':'+fallback1221;const row=toneAudit14325.get(key);if(row)row.count++;else if(toneAudit14325.size<256)toneAudit14325.set(key,{ch,program,reason:fallback1221,count:1});}live[ch].push({n,start,end,visualUntil:end+0.13,v,program,routeFonica,pan:panCapture70?.pan??0,expression:panCapture70?.expression??null,fallback:fallback1221||(recordedPlan14315?.get(ch+':'+program)===false?'Recorded PCM unavailable at start / fixed internal voice':'')})}function audible(i){return !mute[i]&&(!solo.some(Boolean)||solo[i])}function rms(a){if(!a)return 0;const cached=meterRead75.get(a);if(cached?.epoch===rmsEpoch75)return cached.value;let x=rmsScratch.get(a);if(!x||x.length!==a.fftSize){x=new Float32Array(a.fftSize);rmsScratch.set(a,x)}a.getFloatTimeDomainData(x);let sum=0;for(let i=0;i<x.length;i++)sum+=x[i]*x[i];const value=Math.min(1,Math.sqrt(sum/x.length)*5);if(cached){cached.epoch=rmsEpoch75;cached.value=value}else meterRead75.set(a,{epoch:rmsEpoch75,value});return value}const keyBlack28=new Set([1,3,6,8,10]);
const keyWhite28=Array.from({length:128},(_,k)=>k).filter(k=>!keyBlack28.has(k%12));
// v1.25.30: exact MIDI key geometry, integer pixel boundaries and responsive backing store.
const pianoCache14345=new Map(),pianoPaint2026=new WeakMap();
function rgb14362(k,f){return document.body.classList.contains('fonicaGold14359')?(document.body.style.getPropertyValue('--custom-'+k)||f):f}
function keyboard(c,notes,size){
 const w=Math.max(150,Math.round((size?.w??c.clientWidth)||600)),h=Math.max(12,Math.round((size?.h??c.clientHeight)||17));
 if(c.width!==w||c.height!==h){c.width=w;c.height=h;pianoPaint2026.delete(c);}
 const x=c.getContext('2d');if(!x)return;const n=keyWhite28.length,studio=!!window.haspStudio47,activeColor=rgb14362('note',document.body.classList.contains('fonicaHoot91')?'#a8d85b':studio?'#b6ff45':'#ffb000'),key=w+':'+h+':'+studio+':'+rgb14362('keys','#bfc0c6')+':'+rgb14362('bg','#0a0909');
 const prior=pianoPaint2026.get(c);
 if(prior?.key===key&&prior.color===activeColor&&prior.notes.size===notes.size){
  let unchanged=true;for(const k of notes)if(!prior.notes.has(k)){unchanged=false;break}
  if(unchanged)return;
 }
 let p=pianoCache14345.get(key);if(p){pianoCache14345.delete(key);pianoCache14345.set(key,p);}
 const shape=(g,q,color)=>{g.fillStyle=color;if(q.w<=0||q.h<=0)return;if(typeof g.roundRect==='function'){g.beginPath();g.roundRect(q.x,1,q.w,q.h,[0,0,q.rad,q.rad]);g.fill()}else g.fillRect(q.x,1,q.w,q.h)};
 if(!p){const bg=document.createElement('canvas'),overlay=document.createElement('canvas');bg.width=overlay.width=w;bg.height=overlay.height=h;const g=bg.getContext('2d'),o=overlay.getContext('2d'),keys=[],black=[];g.fillStyle=rgb14362('bg','#0a0909');g.fillRect(0,0,w,h);let white=0;const edge=i=>Math.round(i*w/n);for(let k=0;k<128;k++){if(keyBlack28.has(k%12)){black.push([white,k]);continue}const l=edge(white),r=edge(white+1),kw=Math.max(1,r-l-(white<n-1?1:0)),kh=h-2,q={x:l,w:kw,h:kh,rad:Math.min(studio?3.5:1.5,kw/2,kh/2),black:false};keys[k]=q;shape(g,q,rgb14362('keys','#bfc0c6'));white++}for(const [i,k] of black){const center=edge(i),bw=Math.max(1,Math.floor(w/n*.62)),l=Math.max(0,center-Math.floor(bw/2)),r=Math.min(w,center+Math.ceil(bw/2)),kh=Math.round((h-2)*.60),q={x:l,w:r-l,h:kh,rad:0,black:true};keys[k]=q;shape(g,q,'#121010');shape(o,q,'#121010')}p={bg,overlay,keys};if(pianoCache14345.size>=4){const oldest=pianoCache14345.keys().next().value,old=pianoCache14345.get(oldest);pianoCache14345.delete(oldest);old.bg.width=old.bg.height=old.overlay.width=old.overlay.height=1;}pianoCache14345.set(key,p)}
 const previous=pianoPaint2026.get(c),same=previous?.key===key&&previous.color===activeColor;let left=0,right=w;
 if(same){left=w;right=0;const dirty=k=>{const q=p.keys[k];if(q){left=Math.min(left,q.x);right=Math.max(right,q.x+q.w)}};for(const k of previous.notes)if(!notes.has(k))dirty(k);for(const k of notes)if(!previous.notes.has(k))dirty(k);if(right<=left)return;left=Math.max(0,left-1);right=Math.min(w,right+1);}
 x.save();x.beginPath();x.rect(left,0,right-left,h);x.clip();x.drawImage(p.bg,0,0);let whites=false;for(const k of notes){const q=p.keys[k];if(q&&!q.black&&q.x<right&&q.x+q.w>left){shape(x,q,activeColor);whites=true}}if(whites)x.drawImage(p.overlay,0,0);for(const k of notes){const q=p.keys[k];if(q?.black&&q.x<right&&q.x+q.w>left)shape(x,q,activeColor)}x.restore();pianoPaint2026.set(c,{key,color:activeColor,notes:new Set(notes)});
}
// Paint static piano keys immediately, independent of playback and viewport gating.
if(!window.fonicaMobileClean)for(const row of rows){const c=row.querySelector('canvas.keys');if(c){c.style.setProperty('display','block','important');c.style.setProperty('visibility','visible','important');c.style.setProperty('opacity','1','important');c.style.setProperty('min-height','16px','important');try{keyboard(c,new Set())}catch(e){console.warn('Piano init',e)}}}
window.addEventListener('load',()=>{if(window.fonicaMobileClean)return;for(const row of rows){delete row.dataset.keySig;const c=row.querySelector('canvas.keys');if(c)try{keyboard(c,new Set())}catch(e){console.warn('Piano redraw',e)}}},{once:true});
const strips=names.map((n,i)=>{let el=document.createElement('div');el.className='strip';el.innerHTML='<span>'+String(i).padStart(2,'0')+'</span><div class="bar"><b></b></div><span>'+(i>=6&&i<=8?'SSG'+(i-6):i===9?'ADPCM':i>=16?'MIDI'+(i-4):n.replace('RHY-',''))+'</span>';el.title=n;document.getElementById('mixboard').append(el);return el.querySelector('b')});const waveL=new Float32Array(256),waveR=new Float32Array(256);function scope(c,i){let x=c.getContext('2d'),w=c.width,h=c.height;x.fillStyle='#080911';x.fillRect(0,0,w,h);x.strokeStyle='#2b304b';x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke();if(!meters[i])return;meters[i][0].getFloatTimeDomainData(waveL);meters[i][1].getFloatTimeDomainData(waveR);x.strokeStyle='#a2b1ff';x.beginPath();for(let j=0;j<256;j++){let y=h/2-Math.max(-1,Math.min(1,(waveL[j]+waveR[j])*1.5))*h*.46; if(j===0)x.moveTo(0,y);else x.lineTo(j*w/255,y)}x.stroke();}const smoothMeters28=Array.from({length:21},()=>[0,0]),spectrum28=[new Float32Array(21),new Float32Array(21)];const specBands29=40,specMaxHz86=12000,specState29=[new Float32Array(specBands29),new Float32Array(specBands29)],specPeak29=[new Float32Array(specBands29),new Float32Array(specBands29)];const specHold2718=[new Float64Array(specBands29),new Float64Array(specBands29)];let specBounds29=null,specRate29=0,specLast29=0,specCtx29=null,specBackground14341=null,specBackgroundKey14341='';
// One segmented strip per palette and canvas size, cropped to the live height.
let litStrip46;
// Classic FMDSP pair. Backplates are drawn once. Both displays share the existing audio UI clock.
let panel17=null;
function mountPanel17(){
 if(!window.haspStudio47||window.fonicaMobileClean||panel17)return;
 const mix=$('mixBlock'),spec=$('spec'),canvas=document.createElement('canvas');
 if(!mix||!spec)return;
 canvas.id='rms17';canvas.setAttribute('aria-label','21 channel RMS, peak hold, pan, program and MIDI key');
 spec.setAttribute('aria-label','Stereo spectrum analyzer, left and right channels separated, 20 Hz to 12 kHz each');
 mix.append(canvas);
 const blue='#8584ec',paper='#d3d3c6',lit='#829eff',off='#3b3963',peak='#4942ff';
 const left=108,width=750,rows=32,base=202;
 function text(g,s,x,y,col=blue,size=17,center=false){
  g.fillStyle=col;g.textAlign=center?'center':'left';g.font='bold '+size+'px monospace';g.fillText(s,x,y);
 }
 function segment(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function make(el,fft,count){
  const h=fft?229:286;el.width=864;el.height=h;
  const ctx=el.getContext('2d'),bg=document.createElement('canvas');bg.width=864;bg.height=h;
  const g=bg.getContext('2d'),fftGap=fft?28:0,pitch=(width-fftGap)/count,top=base-rows*5;
  segment(g,0,0,864,h,'#000');
  if(fft){segment(g,0,1,864,2,'#4940ce');text(g,'SPECTRUM ANALYZER',676,26);text(g,'dB',66,26);text(g,'L / LEFT',left+6,26,paper,16);text(g,'R / RIGHT',left+width/2+fftGap/2+6,26,paper,16);segment(g,left+(width-fftGap)/2,42,fftGap,160,'#000');segment(g,left+(width-fftGap)/2+fftGap/2-1,42,2,160,blue)}
  else{
   text(g,'LV',68,25);
   for(const [i,s] of [[0,'FM1'],[3,'FM4'],[6,'SSG'],[9,'ADP'],[10,'RHY'],[16,'MIDI']])text(g,s,left+Math.round(i*pitch),25,blue,i===9?15:17);
  }
  text(g,fft?'MAX 63':'MAX 15',42.5,54,blue,17,true);text(g,'SENS',42.5,201,blue,17,true);text(g,'0',83,201);
  for(let j=0;j<10;j++)segment(g,24,61+j*13,37,8,j===4?peak:'#494675');
  segment(g,103,top,2,160,blue);
  for(let j=0;j<rows;j++)segment(g,j%4?99:96,top+j*5,j%4?4:7,2,blue);
  if(!fft)for(let j of [4,8,12])text(g,String(j).padStart(2,' '),72,base-j*10+4);
  const cols=Array.from({length:count},(_,i)=>{
   const offset=fft&&i>=count/2?fftGap:0,x=left+offset+Math.round(i*pitch),w=left+offset+Math.round((i+1)*pitch)-x-(fft?2:4);
   for(let j=0;j<rows;j++)segment(g,x,top+5*j,w,3,off);
   return [x,w,x+w/2];
  });
  if(fft){
   text(g,'TUNE',41,220,paper,16);
   for(let side=0;side<2;side++){const start=left+side*((width-fftGap)/2+fftGap),end=start+(width-fftGap)/2;for(let x=start;x<end;x+=5)segment(g,x,213,2,2,paper)}
   for(const side of [0,1])for(const [hz,label] of [[250,'250'],[1000,'1K'],[4000,'4K']]){
    const x=Math.round(left+side*((width-fftGap)/2+fftGap)+((width-fftGap)/2)*Math.log(hz/20)/Math.log(600));
    segment(g,x-19,204,38,21,'#000');text(g,label,x,220,paper,16,true);
   }
  }else{
   ['ON/OFF','PANPOT','PROGRAM','KEYCODE'].forEach((s,i)=>text(g,s,94-s.length*10,219+i*20,paper,16));
   for(const [,,x] of cols){g.strokeStyle=paper;g.lineWidth=2;g.beginPath();g.arc(x,223,15,0,Math.PI*2);g.stroke()}
  }
  const strip=document.createElement('canvas');strip.width=36;strip.height=160;
  const ink=strip.getContext('2d');for(let j=0;j<32;j++)segment(ink,0,j*5,36,3,lit);
  ctx.drawImage(bg,0,0);
  return {ctx,cols,reset(){ctx.drawImage(bg,0,0)},bar(i,v,p){
   const [x,w]=cols[i],height=Math.min(160,Math.round(v*32)*5);
   if(height>0)ctx.drawImage(strip,0,160-height,w,height,x,base-height,w,height);
   if(p>.01)segment(ctx,x,base-Math.min(32,Math.max(1,Math.ceil(p*32)))*5,w,3,peak);
  }};
 }
 const top=make(spec,true,70),bottom=make(canvas,false,21);
 let last=0,cold=false,quiet=false;
 const vals=new Float32Array(70),peaks=new Float32Array(70),hold=new Float64Array(70);
 const hz=Array.from({length:36},(_,i)=>20*Math.pow(600,i/35));let lastBin=0;const bandBins=new Int32Array(36);
 panel17={
  hasTail(){return !cold&&(vals.some(v=>v>.01)||peaks.some(v=>v>.01));},
  spectrum(a,b,t){
   const running=an&&(mode&&!paused||auditioning)&&ac?.state==='running';
   if(!running&&cold)return;
   const dt=Math.min(.5,(t-last)/1000);last=t;top.reset();cold=!running;
   const bin=(ac?.sampleRate||44100)/(an?.fftSize||4096);
   if(bin!==lastBin){lastBin=bin;for(let i=0;i<36;i++)bandBins[i]=Math.floor(hz[i]/bin);}
   const attack=1-Math.exp(-dt/.018),decay=1-Math.exp(-dt/.145);
   for(let i=0;i<70;i++){
    const band=i%35,arr=i<35?a:b,l=bandBins[band],r=Math.min(arr.length,Math.max(l+1,bandBins[band+1]));
    let raw=0;if(running)for(let k=l;k<r;k++)raw=Math.max(raw,arr[k]);
    raw/=255;vals[i]+=(raw-vals[i])*(raw>vals[i]?attack:decay);
    if(vals[i]>=peaks[i]&&vals[i]>.01){peaks[i]=vals[i];hold[i]=t+400}
    else if(t>=hold[i])peaks[i]=Math.max(vals[i],peaks[i]-dt*.62);
    if(peaks[i]>.01||vals[i]>.01)cold=false;
    top.bar(i,vals[i],peaks[i]);
   }
  },
  levels(){
   const running=!!(mode&&!paused||auditioning),now=ac?.currentTime||0;
   if(!running&&quiet)return;
   bottom.reset();quiet=!running;
   for(let i=0;i<21;i++){
    const g=bottom.ctx,x=bottom.cols[i][2],v=meterLevel71[i],p=meterPeak71[i];
    bottom.bar(i,v,p);if(v>.01||p>.01)quiet=false;
    let n=null;
    if(running&&audible(i)){const lane=live[i];for(let j=lane.length-1;j>=0;j--){const e=lane[j];if(e.start<=now&&now<e.end){n=e;break;}}}
    const pan=Math.min(1,Math.max(-1,window.haspPan70?.[i]??n?.pan??0)),angle=pan*1.45;
    if(n){g.fillStyle=rgb14362('keys','#bfc0c6');g.beginPath();g.arc(x,223,12,angle-Math.PI,angle);g.closePath();g.fill()}
    const program=isDrum(i)?['BD','SD','TOP','HH','TOM','RIM'][i-10]:String(n?.program??0).padStart(3,'0');
    text(g,program,x,259,paper,16,true);text(g,n?String(n.n).padStart(3,'0'):'---',x,279,paper,16,true);
   }
  }
 };
 panel17.levels();$('rightPane').classList.add('meter17');
}

function drawSpectrum29(a,b,t){
 if(panel17)return panel17.spectrum(a,b,t);

 const hoot95=document.body.classList.contains('fonicaHoot91'),vfd21=document.body.classList.contains('vfd21');const ctx=specCtx29||(specCtx29=spec.getContext('2d'));if(!ctx)return;
 const w=spec.width,h=spec.height,rate=ac?.sampleRate||44100,step=rate/4096;
 if(rate!==specRate29||!specBounds29){specRate29=rate;specBounds29=Array.from({length:specBands29+1},(_,i)=>Math.max(1,Math.min(2048,Math.round(20*Math.pow(Math.min(specMaxHz86,rate/2)/20,i/specBands29)/step))));}
 const dt=Math.min(.6,Math.max(.01,(t-(specLast29||t-200))/1000));specLast29=t;
 const left=14,gap=24,panel=(w-2*left-gap)/2,top=25,base=h-25,plot=base-top,cell=panel/specBands29,bw=Math.max(1,Math.floor(cell-1));
 const studio=!!window.haspStudio47,key=[w,h,hoot95,vfd21,studio,...['spectrum','unlit','bg','main','accent'].map(k=>rgb14362(k,''))].join(':');
 if(!specBackground14341||specBackgroundKey14341!==key){const bg=specBackground14341||document.createElement('canvas');bg.width=w;bg.height=h;const g=bg.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,w,h);g.font='bold 11px monospace';g.textBaseline='middle';g.fillStyle=hoot95?'#202039':vfd21?'#143b40':'#28335f';for(let k=0;k<=4;k++)g.fillRect(left,Math.round(top+plot*k/4),w-left*2,1);g.fillStyle=hoot95?'#343454':vfd21?'#24676c':'#42549d';g.fillRect(Math.floor(w/2),top,1,plot);
 for(let j=0;j<2;j++){const x0=left+j*(panel+gap);g.fillStyle=rgb14362('main',hoot95?'#aaaac2':vfd21?'#9eeef0':'#91a5f4');g.textAlign='left';g.fillText(j?'R / RIGHT':'L / LEFT',x0,12);g.fillStyle=hoot95?'#b7b7e8':rgb14362('accent',vfd21?'#6badb0':'#8798d2');for(const [freq,label] of [[20,'20'],[50,'50'],[100,'100'],[250,'250'],[500,'500'],[1000,'1k'],[2000,'2k'],[4000,'4k'],[8000,'8k'],[12000,'12k']]){const px=x0+panel*Math.log(freq/20)/Math.log(specMaxHz86/20);g.textAlign=freq===20?'left':freq===specMaxHz86?'right':'center';const tw=g.measureText(label).width;const start=freq===20?px:freq===specMaxHz86?px-tw:px-tw/2;const end=start+tw;const nextEnd=x0+panel-g.measureText('12k').width; if(freq===specMaxHz86||end+5<=nextEnd)g.fillText(label,px,h-9);g.fillRect(Math.round(px),base+1,1,4);}g.fillStyle=rgb14362('unlit',hoot95?'#202039':vfd21?'#102a2e':'#19213e');for(let i=0;i<specBands29;i++)for(let y=base-2;y>=top;y-=3)g.fillRect(Math.round(x0+i*cell),y,bw,2);}
 specBackground14341=bg;specBackgroundKey14341=key;
 litStrip46=document.createElement('canvas');
 litStrip46.width=bw;litStrip46.height=plot;
 const strip=litStrip46.getContext('2d');
 strip.fillStyle=rgb14362('spectrum',studio?(hoot95?'#7777ad':'#8296ed'):(vfd21?'#49d6d8':'#819edb'));
 for(let y=plot-2;y>=0;y-=3){
  if(!studio&&y<plot*.18)strip.fillStyle=vfd21?'#d0ffff':'#ffbe55';
  strip.fillRect(0,y,bw,2);
 }
 }
 ctx.drawImage(specBackground14341,0,0);
 ctx.fillStyle=rgb14362('accent',studio?(hoot95?'#9999cc':'#8296ed'):(vfd21?'#e0ffff':'#ffe3a4'));
 const attack=1-Math.exp(-dt/.018),decay=1-Math.exp(-dt/.145);
 const running=an&&(mode&&!paused||auditioning)&&ac?.state==='running';
 for(let j=0;j<2;j++){const x0=left+j*(panel+gap),arr=j?b:a;
 for(let i=0;i<specBands29;i++){const lo=specBounds29[i],hi=Math.min(arr.length,Math.max(lo+1,specBounds29[i+1]));const raw=running?bandMax(arr,lo,hi)/255:0;let v=specState29[j][i];v+=(raw-v)*(raw>v?attack:decay);if(v<.003)v=0;specState29[j][i]=v;let pk=specPeak29[j][i];if(v>=pk&&v>.015){pk=v;specHold2718[j][i]=t+400;}else if(t>=specHold2718[j][i]){pk=Math.max(v,pk-dt*.62);}specPeak29[j][i]=pk;const x=Math.round(x0+i*cell),bh=Math.round(v*plot),py=Math.round(base-pk*plot);const height=3*Math.floor((bh+1)/3)-1;
 if(height>0)ctx.drawImage(litStrip46,0,plot-height,bw,height,x,base-height,bw,height);
 if(pk>.015){ctx.fillRect(x,Math.max(top,Math.min(base-2,py)),bw,1);}}
 }
}
const rackDotGlyph33={" ":[],"!":[[1,0],[1,1],[1,2],[1,3],[1,4],[1,7]],"\"":[[1,0],[2,0],[1,1],[2,1],[1,2],[2,2]],"#":[[2,0],[4,0],[2,1],[3,1],[2,2],[3,2],[1,3],[2,3],[3,3],[4,3],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,6],[3,6],[1,7],[2,7]],"$":[[2,0],[3,0],[4,0],[1,1],[3,1],[5,1],[1,2],[3,2],[5,2],[1,3],[2,3],[3,3],[3,4],[4,4],[3,5],[5,5],[1,6],[3,6],[5,6],[2,7],[3,7],[4,7],[3,8]],"%":[[1,0],[2,0],[3,0],[1,1],[3,1],[5,1],[1,2],[3,2],[5,2],[1,3],[2,3],[3,3],[4,3],[4,4],[5,4],[3,5],[5,5],[2,6],[5,6],[2,7],[5,7]],"&":[[2,0],[3,0],[4,0],[1,1],[1,2],[5,2],[2,3],[3,3],[4,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[2,7],[3,7],[4,7],[5,7]],"'":[[1,0],[1,1],[1,2]],"(":[[2,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[2,7],[2,8]],")":[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6]],"*":[[3,3],[1,4],[3,4],[5,4],[2,5],[3,5],[4,5],[2,6],[4,6]],"+":[[3,2],[3,3],[1,4],[2,4],[3,4],[4,4],[5,4],[3,5],[3,6]],",":[[0,7]],"-":[[0,4],[1,4]],".":[[1,7]],"/":[[1,0],[1,1],[0,2],[0,3],[0,4]],"0":[[2,0],[3,0],[4,0],[1,1],[2,1],[4,1],[5,1],[1,2],[5,2],[1,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[2,6],[4,6],[5,6],[2,7],[3,7],[4,7]],"1":[[2,0],[3,0],[1,1],[3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[3,7]],"2":[[2,0],[3,0],[1,1],[4,1],[4,2],[4,3],[3,4],[2,5],[1,6],[0,7],[1,7],[2,7],[3,7],[4,7]],"3":[[1,0],[2,0],[3,0],[0,1],[4,1],[4,2],[2,3],[3,3],[4,4],[0,5],[4,5],[0,6],[4,6],[1,7],[2,7],[3,7]],"4":[[4,0],[3,1],[4,1],[2,2],[4,2],[2,3],[4,3],[1,4],[4,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[4,6],[4,7]],"5":[[1,0],[2,0],[3,0],[4,0],[0,1],[0,2],[0,3],[2,3],[3,3],[0,4],[1,4],[4,4],[4,5],[0,6],[4,6],[1,7],[2,7],[3,7]],"6":[[2,0],[3,0],[4,0],[2,1],[5,1],[1,2],[5,2],[1,3],[2,3],[3,3],[4,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[2,7],[3,7],[4,7]],"7":[[0,0],[1,0],[2,0],[3,0],[4,0],[4,1],[3,2],[3,3],[2,4],[2,5],[1,6],[1,7]],"8":[[2,0],[3,0],[4,0],[1,1],[5,1],[1,2],[5,2],[2,3],[3,3],[4,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[2,7],[3,7],[4,7]],"9":[[2,0],[3,0],[4,0],[1,1],[5,1],[1,2],[5,2],[1,3],[5,3],[2,4],[3,4],[4,4],[5,4],[1,5],[5,5],[1,6],[4,6],[2,7],[3,7],[4,7]],":":[[1,2],[1,7]],";":[[1,2],[1,7],[0,8]],"<":[[3,3],[4,3],[1,4],[2,4],[1,5],[2,6],[3,6],[4,7]],"=":[[1,3],[2,3],[3,3],[4,3],[1,5],[2,5],[3,5],[4,5]],">":[[1,3],[2,3],[3,4],[4,4],[4,5],[2,6],[3,6],[1,7]],"?":[[2,0],[3,0],[1,1],[4,1],[1,2],[4,2],[4,3],[3,4],[3,5],[3,7]],"@":[[4,0],[5,0],[2,1],[3,1],[2,2],[4,2],[5,2],[1,3],[3,3],[1,4],[3,4],[1,5],[3,5],[5,5],[1,6],[3,6],[4,6],[2,7],[3,8],[4,8],[5,8]],"A":[[3,0],[2,1],[3,1],[2,2],[4,2],[1,3],[4,3],[1,4],[2,4],[3,4],[4,4],[1,5],[5,5],[1,6],[5,6],[0,7],[5,7]],"B":[[1,0],[2,0],[3,0],[4,0],[1,1],[5,1],[1,2],[5,2],[1,3],[4,3],[1,4],[2,4],[3,4],[4,4],[5,4],[1,5],[5,5],[1,6],[5,6],[1,7],[2,7],[3,7],[4,7]],"C":[[3,0],[4,0],[5,0],[2,1],[1,2],[1,3],[1,4],[1,5],[2,6],[2,7],[3,7],[4,7],[5,7]],"D":[[1,0],[2,0],[3,0],[4,0],[1,1],[5,1],[1,2],[1,3],[1,4],[1,5],[1,6],[5,6],[1,7],[2,7],[3,7],[4,7]],"E":[[1,0],[2,0],[3,0],[4,0],[5,0],[1,1],[1,2],[1,3],[1,4],[2,4],[3,4],[4,4],[1,5],[1,6],[1,7],[2,7],[3,7],[4,7],[5,7]],"F":[[1,0],[2,0],[3,0],[4,0],[5,0],[1,1],[1,2],[1,3],[1,4],[2,4],[3,4],[4,4],[1,5],[1,6],[1,7]],"G":[[3,0],[4,0],[5,0],[2,1],[5,1],[1,2],[1,3],[1,4],[4,4],[5,4],[1,5],[2,6],[5,6],[2,7],[3,7],[4,7]],"H":[[1,0],[1,1],[1,2],[1,3],[1,4],[2,4],[3,4],[4,4],[5,4],[1,5],[1,6],[1,7]],"I":[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7]],"J":[[4,0],[4,1],[4,2],[4,3],[4,4],[1,5],[4,5],[1,6],[4,6],[2,7],[3,7]],"K":[[1,0],[5,0],[1,1],[4,1],[1,2],[3,2],[1,3],[3,3],[1,4],[2,4],[3,4],[1,5],[3,5],[1,6],[4,6],[1,7],[5,7]],"L":[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[2,7],[3,7],[4,7],[5,7]],"M":[[1,0],[2,0],[1,1],[2,1],[1,2],[2,2],[1,3],[3,3],[5,3],[1,4],[3,4],[5,4],[1,5],[3,5],[5,5],[1,6],[3,6],[4,6],[1,7],[4,7]],"N":[[1,0],[2,0],[5,0],[1,1],[2,1],[5,1],[1,2],[2,2],[5,2],[1,3],[3,3],[5,3],[1,4],[3,4],[5,4],[1,5],[3,5],[5,5],[1,6],[4,6],[5,6],[1,7],[4,7],[5,7]],"O":[[3,0],[4,0],[5,0],[2,1],[1,2],[1,3],[1,4],[1,5],[2,6],[3,7],[4,7],[5,7]],"P":[[1,0],[2,0],[3,0],[4,0],[1,1],[5,1],[1,2],[5,2],[1,3],[5,3],[1,4],[2,4],[3,4],[4,4],[1,5],[1,6],[1,7]],"Q":[[3,0],[4,0],[5,0],[2,1],[1,2],[1,3],[1,4],[1,5],[2,6],[3,7],[4,7],[5,7]],"R":[[1,0],[2,0],[3,0],[4,0],[1,1],[5,1],[1,2],[5,2],[1,3],[5,3],[1,4],[2,4],[3,4],[4,4],[1,5],[4,5],[5,5],[1,6],[5,6],[1,7],[5,7]],"S":[[2,0],[3,0],[4,0],[1,1],[5,1],[1,2],[2,3],[3,4],[4,4],[5,4],[5,5],[1,6],[5,6],[2,7],[3,7],[4,7]],"T":[[1,0],[2,0],[3,0],[4,0],[5,0],[3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[3,7]],"U":[[1,0],[5,0],[1,1],[5,1],[1,2],[5,2],[1,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[2,7],[3,7],[4,7]],"V":[[0,0],[5,0],[1,1],[5,1],[1,2],[5,2],[1,3],[4,3],[2,4],[4,4],[2,5],[4,5],[2,6],[3,6],[3,7]],"W":[[0,0],[4,0],[5,0],[1,1],[4,1],[5,1],[1,2],[4,2],[5,2],[1,3],[3,3],[5,3],[1,4],[3,4],[5,4],[1,5],[3,5],[2,6],[3,6],[2,7]],"X":[[1,0],[5,0],[1,1],[4,1],[2,2],[4,2],[2,3],[3,3],[2,4],[3,4],[2,5],[4,5],[1,6],[4,6],[1,7],[5,7]],"Y":[[1,0],[5,0],[1,1],[5,1],[2,2],[4,2],[2,3],[4,3],[3,4],[3,5],[3,6],[3,7]],"Z":[[1,0],[2,0],[3,0],[4,0],[5,0],[5,1],[4,2],[3,3],[3,4],[2,5],[1,6],[1,7],[2,7],[3,7],[4,7],[5,7]],"[":[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],[2,8]],"\\":[[0,3],[0,4],[0,5],[0,6],[1,7],[1,8]],"]":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8]],"^":[[2,2],[3,2],[1,3],[3,3],[1,4],[3,4],[1,5],[4,5]],"_":[[0,8],[1,8],[2,8],[3,8],[4,8]],"`":[[1,1]],"a":[[2,2],[3,2],[4,2],[1,3],[4,3],[3,4],[4,4],[1,5],[2,5],[4,5],[1,6],[4,6],[1,7],[2,7],[3,7],[4,7]],"b":[[1,0],[1,1],[1,2],[2,2],[3,2],[4,2],[1,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[1,7],[2,7],[3,7],[4,7]],"c":[[2,2],[3,2],[4,2],[1,3],[5,3],[1,4],[1,5],[1,6],[5,6],[2,7],[3,7],[4,7]],"d":[[5,0],[5,1],[2,2],[3,2],[4,2],[5,2],[1,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[2,7],[3,7],[4,7],[5,7]],"e":[[2,2],[3,2],[4,2],[1,3],[5,3],[1,4],[2,4],[3,4],[4,4],[5,4],[1,5],[1,6],[5,6],[2,7],[3,7],[4,7]],"f":[[1,0],[1,1],[0,2],[1,2],[2,2],[1,3],[1,4],[1,5],[1,6],[1,7]],"g":[[2,2],[3,2],[4,2],[5,2],[1,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[2,7],[3,7],[4,7],[5,7],[1,8],[5,8]],"h":[[1,0],[1,1],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[1,7],[5,7]],"i":[[1,0],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7]],"j":[[1,0],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8]],"k":[[1,0],[1,1],[1,2],[4,2],[1,3],[3,3],[1,4],[2,4],[1,5],[3,5],[1,6],[3,6],[1,7],[4,7]],"l":[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[2,7]],"m":[[1,2],[2,2],[3,2],[5,2],[1,3],[4,3],[1,4],[4,4],[1,5],[4,5],[1,6],[4,6],[1,7],[4,7]],"n":[[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[1,7],[5,7]],"o":[[2,2],[3,2],[4,2],[1,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[2,7],[3,7],[4,7]],"p":[[1,2],[2,2],[3,2],[4,2],[1,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[1,7],[2,7],[3,7],[4,7],[1,8]],"q":[[2,2],[3,2],[4,2],[5,2],[1,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[5,6],[2,7],[3,7],[4,7],[5,7],[5,8]],"r":[[1,2],[2,2],[3,2],[1,3],[1,4],[1,5],[1,6],[1,7]],"s":[[1,2],[2,2],[3,2],[1,3],[4,3],[1,4],[2,4],[3,5],[4,5],[1,6],[4,6],[1,7],[2,7],[3,7],[4,7]],"t":[[1,0],[1,1],[0,2],[1,2],[2,2],[1,3],[1,4],[1,5],[1,6],[1,7],[2,7]],"u":[[1,2],[5,2],[1,3],[5,3],[1,4],[5,4],[1,5],[5,5],[1,6],[4,6],[5,6],[2,7],[3,7],[4,7],[5,7]],"v":[[0,2],[4,2],[0,3],[4,3],[1,4],[3,4],[1,5],[3,5],[1,6],[3,6],[2,7]],"w":[[0,2],[3,2],[4,2],[0,3],[3,3],[4,3],[1,4],[3,4],[4,4],[1,5],[2,5],[4,5],[1,6],[2,6],[5,6],[2,7],[5,7]],"x":[[2,2],[0,3],[2,3],[1,4],[0,5],[1,5],[0,6],[2,6],[2,7]],"y":[[0,2],[4,2],[0,3],[4,3],[1,4],[3,4],[1,5],[3,5],[1,6],[3,6],[2,7],[2,8]],"z":[[1,2],[2,2],[3,2],[4,2],[4,3],[3,4],[2,5],[1,6],[1,7],[2,7],[3,7],[4,7]],"{":[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],[2,8]],"|":[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8]],"}":[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[0,8],[1,8]],"~":[[1,4],[2,4],[4,4],[1,5],[3,5],[4,5]]};function rackDotPath33(s,scale){let d='';for(let i=0;i<s.length;i++){for(const [x,y] of rackDotGlyph33[s[i]]||[]){d+=`M${((i*6+x)*scale).toFixed(2)} ${(y*scale).toFixed(2)}h${(scale*.82).toFixed(2)}v${(scale*.82).toFixed(2)}h-${(scale*.82).toFixed(2)}z`;}}return d;}function rackDotUpdate33(panel){for(const [e,cl,scale] of [[panel.title,'lcdTitle32Dots',.75],[panel.key,'lcdKey32Dots',.85]]){const p=panel.g.querySelector('.'+cl);if(p)p.setAttribute('d',rackDotPath33(e.textContent,scale));}}
const rackLevels137=new Array(16);let rackLCD32Cache=null;function refreshRackLCD32(){if(!rackLCD32Cache){rackLCD32Cache=Array.from(document.querySelectorAll('#pitchRack28 .lcd32')).map(g=>({g,skin:g.dataset.skin,title:g.querySelector('.lcdTitle32'),key:g.querySelector('.lcdKey32'),cells:Array.from(g.querySelectorAll('[data-col]'),c=>({c,col:Number(c.dataset.col),seg:Number(c.dataset.seg)})),lastLevels:null,lastLabel:null,lastKey:null}));}const rack=$('pitchRack28'),skin=rack.dataset.module==='reference'?'legacy':rack.dataset.module;const panel=rackLCD32Cache.find(p=>p.skin===skin);if(!panel)return;const target=$('pitchTarget28'),parts=target.value.split(':'),ch=Number(parts[0]);const label=target.value?('P'+String(ch+1).padStart(2,'0')+' '+(target.selectedOptions[0]?.textContent||'').replace(/^.*?[:·]\s*/, '').replace(/[^\x20-\x7e]/g,'').slice(0,11)):'PART -- / READY';const key='KEY '+$('pitchValue28').textContent;const levels=rackLevels137;for(let i=0;i<15;i++){const m=smoothMeters28[i<10?i:i+6];levels[i]=Math.max(0,Math.min(6,Math.round(Math.max(m[0],m[1])*6)));}let drum=-Infinity;for(let i=10;i<16;i++){const m=smoothMeters28[i];drum=Math.max(drum,m[0],m[1]);}levels[15]=Math.max(0,Math.min(6,Math.round(drum*6)));const labelChanged=label!==panel.lastLabel,keyChanged=key!==panel.lastKey;if(labelChanged)panel.title.textContent=label;if(keyChanged)panel.key.textContent=key;if(labelChanged||keyChanged){rackDotUpdate33(panel);panel.lastLabel=label;panel.lastKey=key;}const prior=panel.lastLevels;for(const {c,col,seg} of panel.cells){const lit=seg<levels[col];if(!prior||lit!==(seg<prior[col]))c.setAttribute('opacity',lit?'0.95':'0.13');}if(prior){for(let i=0;i<16;i++)prior[i]=levels[i];}else panel.lastLevels=levels.slice();}
let frame=0,lastFrameT=performance.now(),fpsVal=60;let spectrumSample1227=-Infinity,meterSample1227=-Infinity;let spectrumTick2717=0,idlePaint1421=0;let meterTime71=0;const emptyKeys79=new Set(),usedChannels79=new Uint8Array(21);let knownChannels79=false;function markChannels79(notes){usedChannels79.fill(0);knownChannels79=Array.isArray(notes);if(knownChannels79)for(const n of notes)if(Number.isInteger(n.ch)&&n.ch>=0&&n.ch<21)usedChannels79[n.ch]=1;}function skipChannel79(i){return knownChannels79&&mode==='music'&&!usedChannels79[i]&&!live[i].length;}const meterRead75=new WeakMap(),meterPaint75=new WeakMap();let rmsEpoch75=0;function paint75(el,prop,value){let state=meterPaint75.get(el);if(!state){state=Object.create(null);meterPaint75.set(el,state)}if(state[prop]===value)return;state[prop]=value;if(prop.startsWith('--'))el.style.setProperty(prop,value);else el.style[prop]=value}const meterLevel71=new Float32Array(21),meterPeak71=new Float32Array(21),meterHold71=new Float64Array(21);function studioMeters71(t){if(document.hidden||window.pc98Mini128)return;const dt=Math.min(.25,Math.max(.016,(t-(meterTime71||t-33))/1000));meterTime71=t;
 const attack=1-Math.exp(-dt/.016),decay=1-Math.exp(-dt/.145);
 const stereoAttack=attack,now=t/1000;
 const running=(mode&&!paused||auditioning||!mode&&voices.length>0)&&ac?.state==='running';
 for(let i=0;i<21;i++){const rowVisible=!mobileRowObserver||mobileVisibleRows.has(rows[i]),mixVisible=!pcMonitorObserver||pcMixVisible;if(!rowVisible&&!mixVisible)continue;const m=running&&!skipChannel79(i)?meters[i]:null;
 const left=m?rms(m[0]):0,right=m?rms(m[1]):0;
 const raw=Math.hypot(left,right)/Math.SQRT2/5;
 const bars=rowElements1418(rows[i]).meters;
 for(let j=0;j<bars.length;j++){
  const level=j?right:left,prev=smoothMeters28[i][j],ph=peakHold[i][j];
  const next=prev+(level-prev)*(level>prev?stereoAttack:decay);
  smoothMeters28[i][j]=next;
  if(rowVisible)paint75(bars[j],'transform','scaleX('+next.toFixed(3)+')');
  if(level>=ph.p){ph.p=level;ph.t=now}
  else if(now-ph.t>.45)ph.p=Math.max(level,ph.p-dt*.65);
  const peak=bars[j].nextElementSibling;
  if(peak&&rowVisible){
   const width=meterWidths46.get(peak.parentElement);
   const fraction=Math.max(next,ph.p);
   if(width!==undefined)paint75(peak,'transform','translateX('+(width*fraction-1).toFixed(2)+'px)');
   else if(typeof ResizeObserver==='undefined')paint75(peak,'left','calc('+(fraction*100)+'% - 1px)');
  }
 }
 const target=Math.max(0,Math.min(1,(20*Math.log10(Math.max(1e-8,raw))+60)/60));const prev=meterLevel71[i];const next=prev+(target-prev)*(target>prev?attack:decay);meterLevel71[i]=next<.002?0:next;if(target>0&&target>=meterPeak71[i]){meterPeak71[i]=target;meterHold71[i]=t+350}else if(t>meterHold71[i])meterPeak71[i]=Math.max(next,meterPeak71[i]-dt*.72);if(mixVisible&&!panel17){const bar=strips[i],scale='scaleY('+meterLevel71[i].toFixed(4)+')';if(bar.style.getPropertyValue('transform')!==scale)bar.style.setProperty('transform',scale,'important');if(!bar.style.getPropertyValue('transform-origin'))bar.style.setProperty('transform-origin','center bottom','important');paint75(bar.parentElement,'--haspPeak70',(meterPeak71[i]*100).toFixed(2)+'%');}}}let visualGeometry14341At=-Infinity,visualGeometry14341=[];const visualRows1418=new WeakMap();function rowElements1418(r){let e=visualRows1418.get(r);if(!e){e={label:r.querySelector('.instrumentName'),info:r.querySelector('.info'),keys:r.querySelector('.keys'),scope:r.querySelector('.scope'),meters:r.querySelectorAll('.meter i'),note:r.querySelector('.note')};visualRows1418.set(r,e)}return e;}
let meterCost14361=0,visualSlowUntil14361=0;
function visualHeadroom14361(){
 if(mode!=='music'||paused||!ac||!session?.notes||!haspBgPump58)return Infinity;
 const next=session.notes[eventIndex];return next?started+next.time-ac.currentTime:Infinity;
}
function visualHardBusy14361(now=performance.now(),headroom=visualHeadroom14361()){
 return mode==='music'&&!paused&&ac?.state==='running'&&(headroom<.06||headroom<.14&&now<(window.pc98AudioPriority14342||0));
}
// Low/min modes remain explicit; fast meters are independent of the slower text/piano pass.
function visualCadence14361(requested,low,away,headroom,expensive){
 if(low||requested<10){const rate=Math.max(1,Math.min(8,requested));return {meter:rate,spectrum:rate,detail:rate,tick:Math.max(42,1000/rate)};}
 if(away)return {meter:12,spectrum:10,detail:5,tick:83};
 if(headroom<.28)return {meter:Math.min(18,requested),spectrum:Math.min(15,requested),detail:Math.min(8,requested),tick:50};
 if(expensive)return {meter:Math.min(24,requested),spectrum:Math.min(20,requested),detail:Math.min(10,requested),tick:1000/30};
 return {meter:Math.min(30,requested),spectrum:Math.min(24,requested),detail:Math.min(12,requested),tick:1000/30};
}
function visibleMeterTail14361(){for(let i=0;i<21;i++){if(!pcMixVisible&&mobileRowObserver&&!mobileVisibleRows.has(rows[i]))continue;if(meterLevel71[i]>.003||meterPeak71[i]>.003||smoothMeters28[i].some(v=>v>.003)||peakHold[i].some(p=>p.p>.003))return true;}return false;}
function visibleSpectrumTail14361(){return specVisible46&&pcSpecVisible&&(panel17?.hasTail?.()||specState29.some(a=>a.some(v=>v>.003))||specPeak29.some(a=>a.some(v=>v>.015)));}
function visualProfile14361(now){
 const requested=Math.max(1,Number($('displayRate').value)||10),low=!!(window.pc98Lite128||['ultra','balanced','render'].includes(window.pc98Mobile282));
 return visualCadence14361(requested,low,document.hidden,visualHeadroom14361(),now<visualSlowUntil14361);
}
let visualFrame14341=0;function queueVisual14341(){if(window.fonicaMobileClean)return;if(document.hidden||visualFrame14341)return;const active=!!((mode||voices.length)&&!paused||auditioning),tail=!active&&(visibleMeterTail14361()||visibleSpectrumTail14361()),delay=document.documentElement.classList.contains('fonicaBlackScreenActive')?350:active||tail?visualProfile14361(performance.now()).tick:350,due=performance.now()+delay;const callback=()=>{visualFrame14341=0;const now=performance.now();if(active&&!away58&&!document.documentElement.classList.contains('fonicaBlackScreenActive')&&now-due>120&&now>=(window.pc98VisualResumeAt||0)){nextMeterTime=now;nextSpectrum46=now+50;window.pc98VisualResumeAt=now+500;if(mode==='music'&&!paused)recoverAudio101();}draw()};visualFrame14341=setTimeout(callback,delay);}document.addEventListener('visibilitychange',()=>{if(document.hidden){if(visualFrame14341){clearTimeout(visualFrame14341);}visualFrame14341=0;}else queueVisual14341();});// Independent meter and FFT clocks. Carry fractional FFT time forward
// after a late frame; audio scheduling still takes priority.
let nextMeterTime=0,meterPeriod=0;
let nextSpectrum46=0,specPeriod46=0,specVisible46=!!spec;
let mobileChannelUIAt=-Infinity,mobileChannelState='';const currentNotes46=rows.map(()=>[]),keyScratch46=rows.map(()=>new Set());const mobileVisibleRows=new WeakSet();const mobileRowObserver=!window.fonicaMobileClean&&typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)mobileVisibleRows.add(e.target);else mobileVisibleRows.delete(e.target)}},{rootMargin:'80px'}):null;if(mobileRowObserver)for(const row of rows)mobileRowObserver.observe(row);
let pcMixVisible=true,pcSpecVisible=true;const pcMonitorObserver=!window.fonicaMobileClean&&typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const entry of entries){if(entry.target===spec)pcSpecVisible=entry.isIntersecting;else pcMixVisible=entry.isIntersecting}},{rootMargin:'80px'}):null;if(pcMonitorObserver){if(spec)pcMonitorObserver.observe(spec);if($('mixBlock'))pcMonitorObserver.observe($('mixBlock'));}
const meterWidths46=new WeakMap();
if(!window.fonicaMobileClean&&typeof ResizeObserver!=='undefined'){
 const sizes=new ResizeObserver(entries=>{
  for(const e of entries)meterWidths46.set(e.target,e.contentRect.width);
 });
 for(const row of rows)for(const meter of row.querySelectorAll('.meter'))sizes.observe(meter);
}
if(!window.fonicaMobileClean&&spec&&typeof ResizeObserver!=='undefined'){
 const observer=new ResizeObserver(([entry])=>{
  specVisible46=entry.contentRect.width>0&&entry.contentRect.height>0;
 });
 observer.observe(spec);
}

function draw(){if(window.fonicaMobileClean)return;queueVisual14341();if(document.hidden||document.documentElement.classList.contains('fonicaBlackScreenActive'))return;let nowT=performance.now();if(navigator.scheduling?.isInputPending?.())return;const audioUrgent14343=visualHardBusy14361(nowT);
 const active46=!!((mode||voices.length)&&!paused||auditioning);
 const tail46=!active46&&visibleSpectrumTail14361();
 const meterTail14361=!active46&&visibleMeterTail14361();
 const mobileVisual=window.fonicaMobileClean||window.pc98Lite128||['ultra','balanced','render'].includes(window.pc98Mobile282);
 const profile14361=visualProfile14361(nowT),displayFps46=profile14361.detail;
 const specPeriod=active46||tail46?1000/profile14361.spectrum:350;
 if(specPeriod!==specPeriod46){specPeriod46=specPeriod;nextSpectrum46=nowT;}
 if(!window.pc98Mini128&&!audioUrgent14343&&nowT-lastFrameT>=1000/Math.min(12,displayFps46)-2){
  if(nowT-visualGeometry14341At>=350){visualGeometry14341=rows.map(r=>{if(mobileRowObserver&&!mobileVisibleRows.has(r))return null;const k=rowElements1418(r).keys;const v=r.getBoundingClientRect();return {top:v.top,bottom:v.bottom,w:k.clientWidth,h:k.clientHeight}});visualGeometry14341At=nowT;}
 }
 if(!window.fonicaMobileClean&&!window.pc98Mini128&&!audioUrgent14343){
  // Preserve fractional timing across display ticks. Never catch up in bursts.
  const measureStart14361=performance.now();let measured14361=false;const period=active46||meterTail14361?1000/profile14361.meter:350;
  const reducedMotion14361=profile14361.meter<10;
  if(document.documentElement.classList.contains('audioBusy')!==reducedMotion14361)document.documentElement.classList.toggle('audioBusy',reducedMotion14361);
  if(period!==meterPeriod){
   meterPeriod=period;nextMeterTime=nowT;
   for(const el of [$('mixboard'),$('channels')])el?.style.setProperty('--meter-tween',Math.min(45,Math.round(period*.65))+'ms');
  }
  if(nowT>=nextMeterTime-2){
   nextMeterTime+=period;
   if(nextMeterTime<=nowT)nextMeterTime=nowT+period;
   if(pcMixVisible||!mobileRowObserver||rows.some(r=>mobileVisibleRows.has(r))){rmsEpoch75++;meterSample1227=nowT;studioMeters71(nowT);if(pcMixVisible)panel17?.levels();measured14361=true;}
  }
  if(nowT>=resumeSpectrumAt58&&nowT>=nextSpectrum46-2){nextSpectrum46+=specPeriod;if(nextSpectrum46<=nowT)nextSpectrum46=nowT+specPeriod;
  if(specVisible46&&pcSpecVisible&&(active46||tail46||nowT-spectrumTick2717>=500)){
   spectrumTick2717=nowT;
   if(an&&anR&&active46){if(nowT-spectrumSample1227>=16){an.getByteFrequencyData(fftScratchL);anR.getByteFrequencyData(fftScratchR);spectrumSample1227=nowT;}}else{fftScratchL.fill(0);fftScratchR.fill(0);spectrumSample1227=-Infinity;}
   drawSpectrum29(fftScratchL,fftScratchR,nowT);measured14361=true;
  }}
  if(measured14361){const cost=performance.now()-measureStart14361;meterCost14361=meterCost14361*.8+cost*.2;if(cost>12||meterCost14361>7)visualSlowUntil14361=nowT+600;}
 }
 if(audioUrgent14343)return;const idle1421=!mode&&!voices.length;if(idle1421&&nowT-idlePaint1421<500)return;if(idle1421)idlePaint1421=nowT;if(document.hidden||nowT-lastFrameT<1000/(!mode&&!voices.length?4:Math.min(mobileVisual?8:12,displayFps46))-2)return;fpsVal+=(1000/Math.max(1,nowT-lastFrameT)-fpsVal)*.08;lastFrameT=nowT;let now=ac?.currentTime||0;let count=0;const uiState=mode+':'+paused,paintChannels=!window.fonicaMobileClean||!mode||paused||uiState!==mobileChannelState||nowT-mobileChannelUIAt>=1000;if(paintChannels){mobileChannelUIAt=nowT;mobileChannelState=uiState;}rows.forEach((r,i)=>{const lane=live[i],current=currentNotes46[i];
 current.length=0;
 let w=0;
 for(const note of lane)if((note.visualUntil??note.end)>now){
  lane[w++]=note;
  if(note.start<=now)current.push(note);
 }
 lane.length=w;
 if(window.pc98Mini128)return;
 const ns=audible(i)?current:[];count+=ns.length;if(!paintChannels||(mobileRowObserver&&!mobileVisibleRows.has(r)))return;const els=rowElements1418(r),label=els.label;
 if(current.length||!els.idle46){
 const first=current[0],fixed=overrides[i]!=null;
 let simple=!!first&&!first.fallback;
 if(simple)for(let j=1;j<current.length;j++){
  if(current[j].fallback||current[j].program!==first.program){simple=false;break;}
 }
 const singleName=simple?instrumentName(i,first.program):null;
 if(!simple||els.singleName!==singleName||els.singleFixed!==fixed||label.dataset.fallbackSig!==els.singleSig){
 const instruments=new Map();for(const n of current){const name=instrumentName(i,n.program);if(!instruments.has(name))instruments.set(name,new Set());if(n.fallback)instruments.get(name).add(n.fallback)}if(!instruments.size)instruments.set(isDrum(i)?DRUM_NAMES[i-10]:"—",new Set());const sig=JSON.stringify([...instruments].map(([name,why])=>[name,[...why]]));const fixedPatch=overrides[i]!=null;
 const displaySignature=sig+':'+fixedPatch;
 if(label.dataset.fallbackSig!==displaySignature){label.dataset.fallbackSig=displaySignature;label.replaceChildren();let j=0;for(const [name,why] of instruments){if(j++)label.append(' / ');const span=document.createElement('span');span.textContent=fixedPatch&&current.length?name+' (고정)':name;if(why.size){span.className='fallback1221';span.title=[...why].join('; ')}label.append(span)}label.title=[...instruments].map(([name,why])=>name+(why.size?' — '+[...why].join('; '):'')).join(' / ')}label.classList.toggle("idle",!current.length);
 els.singleName=singleName;els.singleFixed=fixed;els.singleSig=displaySignature;
 }
els.idle46=!current.length;}const last21=current[current.length-1],txt21=last21?'P'+(Number.isInteger(last21.program)?String(last21.program+1).padStart(3,'0'):'---')+' · V'+String(Math.max(0,Math.min(127,Math.round(last21.v*127)))).padStart(3,'0')+' · N'+String(current.length).padStart(2,'0'):'P--- · V--- · N00';if(r.dataset.liveInfo!==txt21){r.dataset.liveInfo=txt21;els.info.title=txt21;}const keyCanvas=els.keys;const visible38=visualGeometry14341[i];if(!window.fonicaMobileClean&&visible38&&visible38.w>0&&visible38.h>0&&visible38.bottom>0&&visible38.top<window.innerHeight){const keyNotes1422=keyScratch46[i];keyNotes1422.clear();if(ns.length)for(const note of ns)keyNotes1422.add(note.n);keyboard(keyCanvas,keyNotes1422,visible38);}if(!mobileVisual&&visible38&&!skipChannel79(i)&&document.body.classList.contains('scope27')&&visible38.bottom>64&&visible38.top<window.innerHeight-88&&i%7===frame%7)scope(els.scope,i);{const noteEl=els.note,noteText=ns.length?ns.slice(0,4).map(n=>['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'][n.n%12]+(Math.floor(n.n/12)-1)).join(' '):'---';if(noteEl.textContent!==noteText)noteEl.textContent=noteText}});if(!window.pc98Mini128&&frame%3===0&&(!window.fonicaMobileClean||($('pitchRack28')?.open&&$('pitchRack28').getClientRects().length)))refreshRackLCD32();if(frame++%Math.max(1,Math.round(Math.min(12,+$('displayRate').value||12)/3))===0){liveTextMobile($('drReduction'),'GR '+(drumCompressor?.reduction??0).toFixed(1)+' dB');if($('perfDialog27').open)$('cacheInfo').textContent='PCM CACHE '+(cacheBytes/1048576).toFixed(1)+' MB';let elapsed=mode==='file'&&audio?audio.currentTime:mode?Math.max(0,now-started):0;updateTransport(elapsed);text46($('clock'),String(Math.floor(elapsed/60)).padStart(2,'0')+':'+String(Math.floor(elapsed%60)).padStart(2,'0'));if($('hexDialog27').open){regs.textContent=['MODE '+(mode||'IDLE'),'RATE '+(ac?.sampleRate||0),'VOICES '+count,'NODES '+voices.length,'EVENT '+eventIndex,'TIME '+elapsed.toFixed(2),'RICH '+rich,'MUTE '+mute.filter(Boolean).length,'SOLO '+solo.filter(Boolean).length].join('\n');let h=n=>Math.round(n).toString(16).toUpperCase().padStart(2,'0');hex.textContent='CH NOTE VEL REMAIN(ms)\n'+live.flatMap((ns,i)=>ns.filter(n=>n.start<=now).map(n=>h(i)+' '+h(n.n)+'   '+h(n.v*127)+'  '+h((n.end-now)*1000))).slice(0,32).join('\n');} liveTextMobile($('statTime'),elapsed.toFixed(2));liveTextMobile($('statClock'),String(Math.floor(elapsed*(ac?.sampleRate||44100))%100000000).padStart(8,'0'));text46($('statCpu'),String(Math.min(999,Math.round(count*6+voices.length*3))).padStart(3,'0'));liveTextMobile($('statFps'),String(Math.round(fpsVal)).padStart(3,'0'));text46($('statVoices'),String(voices.length).padStart(3,'0'));text46($('driverName'),mode==='file'?'MEDIA FILE':mode==='sequence'?'STEP SEQ':mode==='patch'?'PATCH TEST':mode==='music'?'MIDI/VGM':'OPNA STUDIO');if($('driverSub'))text46($('driverSub'),$('engine').value.toUpperCase()+' / '+($('tpMode')?.value==='romantic'?'LEGACY TP':'CLASSIC BRASS'));const active=currentNotes46;if(window.haspStudio47){window.haspPan70=active.map((ns,i)=>{const n=ns[ns.length-1];if(!n)return null;let p=n.pan,ex=n.expression;if(ex?.lane?.length){const t=(ex.time||0)+Math.max(0,now-n.start);let lo=0,hi=ex.lane.length;while(lo<hi){const m=(lo+hi)>>1;if(ex.lane[m].time<=t)lo=m+1;else hi=m}p=ex.lane[Math.max(0,lo-1)]?.pan??p}return Math.max(-1,Math.min(1,p))});}if($('onoffLine'))text46($('onoffLine'),active.map((ns,i)=>ns.length&&audible(i)?'●':'○').join(' '));if($('programLine'))text46($('programLine'),active.map((ns,i)=>{let n=ns[0];if(!n)return '---';if(isDrum(i))return names[i].replace('RHY-','').slice(0,3).toUpperCase().padStart(3,' ');return String((n.program??0)).padStart(3,'0')}).join(' '));if($('keycodeLine'))text46($('keycodeLine'),active.map(ns=>ns[0]?String(ns[0].n).padStart(3,'0'):'---').join(' '))} }
const autoGain184=Array(21).fill(1);
function balance184(notes,k){
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const gain=Array(21).fill(1), stats=Array.from({length:21},()=>({energy:0,dur:0,pitch:0,count:0,programs:new Map()}));
 if(k==='lib_history')return {gain,lead:-1,reference:true};
 for(const n of notes){const q=stats[n.ch];if(!q)continue;const d=Math.max(.03,Math.min(2,n.d)),v=Math.max(0,n.v||0);q.energy+=v*v*d;q.dur+=d;q.pitch+=n.n*d;q.count++;q.programs.set(n.program,(q.programs.get(n.program)||0)+d);}
 const active=stats.map((q,i)=>{const p=[...q.programs].sort((a,b)=>b[1]-a[1])[0]?.[0],pitch=q.pitch/(q.dur||1),rms=Math.sqrt(q.energy/(q.dur||1));return {i,p,pitch,rms,dur:q.dur,count:q.count,energy:q.energy}}).filter(q=>q.count&&q.energy>0);
 const melodic=active.filter(q=>!isDrum(q.i)), isBass=q=>(q.p>=32&&q.p<=39)||q.pitch<53, isPad=q=>[48,49,50,51,88,89,90,91,92,93,94,95].includes(q.p);
 const candidates=melodic.filter(q=>!isBass(q));
 const lead=k==='tea'?0:(candidates.sort((a,b)=>score(b)-score(a))[0]?.i??-1);
 function score(q){return q.pitch*.045+Math.log1p(q.count)*.30+(q.p>=56&&q.p<=79?.8:0)+(q.p>=80&&q.p<=87?.45:0)-(isPad(q)?.8:0);}
 const mid=melodic.map(q=>q.rms).sort((a,b)=>a-b),ref=mid[Math.floor(mid.length/2)]||.08;
 const total=notes.reduce((m,n)=>Math.max(m,n.time+n.d),1);
 for(const q of active){let g=1;
 if(isDrum(q.i)){const target=[.97,.94,.76,.82,.91,.86][q.i-10]||.9;g=target*clamp(Math.pow(ref/Math.max(.025,q.rms),.18),.85,1.06);}
 else if(melodic.length===1){g=1;}
 else {const density=q.dur/total;const target=q.i===lead?1.07:isBass(q)?1.01:isPad(q)?.88:.94;g=target*clamp(Math.pow(ref/Math.max(.025,q.rms),.28),.82,1.10);if(q.i!==lead&&!isBass(q)&&density>1.1)g*=Math.max(.82,1-.075*(density-1.1));}
 gain[q.i]=Math.round(clamp(g,.65,1.12)*1000)/1000;}
 return {gain,lead,reference:false};
}

const haspMixCache58=new WeakMap();
function haspSmartBalance58(notes,base){
 if(!base||base.reference||base.lead<0||notes.preserveKit32)return base;
 const lead=base.lead;let cache=haspMixCache58.get(notes);if(cache&&cache.base===base)return cache.result;
 const bins=new Map(),step=.25;
 for(const n of notes){
 if(isDrum(n.ch)||!Number.isFinite(n.time)||!Number.isFinite(n.d)||n.d<=0)continue;
 const p=n.program??0;if(n.ch!==lead&&((p>=32&&p<=39)||n.n<43))continue;
 const a=Math.floor(n.time/step),b=Math.min(a+24,Math.floor((n.time+n.d-.00001)/step));
 for(let j=a;j<=b;j++){let q=bins.get(j);if(!q){q={l:0,lp:0,other:new Map()};bins.set(j,q);}const weight=Math.max(.0001,(n.v||.06)**2)*Math.min(step,Math.max(0,Math.min(n.time+n.d,(j+1)*step)-Math.max(n.time,j*step)));if(n.ch===lead){q.l+=weight;q.lp+=weight*n.n;}else{let x=q.other.get(n.ch);if(!x){x=[0,0];q.other.set(n.ch,x);}x[0]+=weight;x[1]+=weight*n.n;}}
 }
 const sum=Array(21).fill(0),hits=Array(21).fill(0);let leadBins=0;
 for(const q of bins.values()){if(q.l<1e-7)continue;leadBins++;const lp=q.lp/q.l;for(const [ch,x] of q.other){if(x[0]<1e-7)continue;const dist=Math.abs(x[1]/x[0]-lp);if(dist>18)continue;hits[ch]++;sum[ch]+=Math.min(2,x[0]/q.l)*(1-dist/24);}}
 const gain=base.gain.slice();gain[lead]=Math.min(1.24,gain[lead]*1.09);for(let i=0;i<21;i++){if(i===lead||hits[i]<4||hits[i]/Math.max(1,leadBins)<.15)continue;const mask=sum[i]/Math.max(1,leadBins);gain[i]*=Math.max(.82,1-.16*Math.min(1,mask));}
 const result={...base,gain,smart58:true};haspMixCache58.set(notes,{base,result});return result;
}

function setBalance184(notes){const original=notes.balance184||balance184(notes,$('demoChoice').value);const b=leadProtect1433(notes,$('haspMix58')?.checked?haspSmartBalance58(notes,original):original);const enabled=$('autoBalance184').checked&&!!b;const epChannels=new Set(),otherChannels=new Set();if(notes.nativeEPGain81){for(const n of notes){if(isDrum(n.ch))continue;(n.program===4||n.program===5?epChannels:otherChannels).add(n.ch);}}for(let i=0;i<21;i++)autoGain184[i]=(enabled?b.gain[i]:1)*(epChannels.has(i)&&!otherChannels.has(i)?1.5:1);if(notes.hopesGuitarMix){const parts=new Map();for(const n of notes){if(isDrum(n.ch)||![29,30].includes(n.program))continue;parts.set(n.ch,n.program===29?(n.ch===5?.28:.40):(n.ch===17?.23:.32));}for(const [ch,g] of parts)autoGain184[ch]=Math.min(1,autoGain184[ch])*g;}updateBass1435(notes);mix();$('balanceStatus184').textContent=enabled?(b.reference?'HISTORY / reference unchanged (original bass synthesis)':(b.smart58?'SMART MIX / ':'AUTO MIX / ')+(b.lead>=0?(b.leadProtected1416?'LEAD PROTECT CH ':'lead CH ')+(b.lead+1)+' / ':'')+b.gain.map((g,i)=>g===1?null:'CH'+(i+1)+':'+Math.round(g*100)+'%').filter(Boolean).join(' ')):'AUTO MIX / OFF or external source';}

const channelGain=Array(21).fill(1);const buses=[],mute=Array(21).fill(false),solo=Array(21).fill(false);function mix(){const anySolo=solo.some(Boolean);buses.forEach((g,i)=>{const target=(!mute[i]&&(!anySolo||solo[i])) ?channelGain[i]*autoGain184[i]*trim23*(isDrum(i)?+$('drumVol').value/100*(i===12?+$('topVol').value/100:i===11?+$('sdVol').value/100:i===13?+$('hhVol').value/100:1)*drumLevel26(i):1):0;if(ac&&mode==='music')g.gain.setTargetAtTime(target,ac.currentTime,.025);else {g.gain.cancelScheduledValues(ac?.currentTime||0);g.gain.value=target;}})}
rows.forEach((r,i)=>{let f=document.createElement('input');f.type='range';f.min=0;f.max=150;f.value=100;f.title=names[i]+' volume';f.style.width='54px';f.oninput=()=>{channelGain[i]=+f.value/100;mix()};r.querySelector('.info').append(f)});$('drumBright').oninput=updateDrumBrightness;$('drumBrightReset').onclick=()=>{$('drumBright').value=100;updateDrumBrightness()};$('drumVol').oninput=mix;$('topVol').oninput=mix;$('sdVol').oninput=mix;$('hhVol').oninput=mix;rows.forEach((r,i)=>{for(const [label,a] of [['M',mute],['S',solo]]){let b=document.createElement('button');b.textContent=label;b.onclick=()=>{a[i]=!a[i];b.classList.toggle('on',a[i]);mix()};r.querySelector('.info').append(b)}});
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(e=>$('status').textContent=e.message);
const patchEdited=Array(6).fill(false);const patches=Array.from({length:6},()=>({alg:0,att:12,rel:100,mul:[1,2,1,3],level:[80,35,20,12]}));for(let i=0;i<6;i++)$('patchCh').add(new Option('FM#'+i,i));let opbox=$('ops');for(let i=0;i<4;i++)opbox.insertAdjacentHTML('beforeend',`<label>OP${i+1} MUL <input id="mul${i}" type="number" min="0.5" max="15" step="0.5" value="1" style="width:60px"></label> <label>LV <input id="lv${i}" type="range" min="0" max="100"></label>　`);function showPatch(){let p=patches[+$('patchCh').value];for(let k of ['alg','att','rel'])$(k).value=p[k];for(let i=0;i<4;i++){$('mul'+i).value=p.mul[i];$('lv'+i).value=p.level[i]}}$('patchCh').onchange=showPatch;for(let k of ['alg','att','rel',...Array.from({length:4},(_,i)=>'mul'+i),...Array.from({length:4},(_,i)=>'lv'+i)])$(k).oninput=()=>{patchEdited[+$('patchCh').value]=true;let p=patches[+$('patchCh').value];p.alg=+$('alg').value;p.att=+$('att').value;p.rel=+$('rel').value;for(let i=0;i<4;i++){p.mul[i]=Math.max(.5,Math.min(15,+$('mul'+i).value));p.level[i]=+$('lv'+i).value}};[[1,2,1,2],[1,2,1,3],[1,1,2,1],[1,2,1,2],[1,3,1,2],[1,2,1,1]].forEach((m,i)=>Object.assign(patches[i],{mul:m,alg:[4,4,4,4,4,4][i],level:[[95,48,48,24],[86,34,36,19],[98,22,32,12],[76,25,62,19],[84,40,35,22],[82,24,48,15]][i],att:[8,12,5,24,10,20][i],rel:[75,85,55,110,75,90][i]}));showPatch();
// Instrument-specific four-operator patches, fixed fundamental carriers.
function preset(program,ch){let bass=program>=32&&program<=39,brass=program>=56&&program<=63,strings=program>=40&&program<=55||program===110,flute=program>=72&&program<=79,guitar=program>=24&&program<=31;let q=bass?[5,85,1,2,32,12,.78,0.40]:brass?[12,105,1,2,65,30,.83,0.88]:strings?[42,185,1,3,30,16,.88,1.25]:flute?[20,100,2,1,18,9,.86,.70]:guitar?[3,90,2,3,50,24,.36,.22]:[3,125,2,3,42,20,.43,.32];if(sound26(program)){if(program===50||program===51)q=[24,210,1,2,37,19,.90,1.1];else if(program===4||program===5)q=[3,170,1,7,program===5?65:40,21,.28,.26];} return {alg:4,att:q[0],rel:q[1],mul:[1,q[2],1,q[3]],level:[90,q[4],55,q[5]],sus:q[6],dec:q[7],bass,brass,strings};}
const brassWaves=new Map();
const romanticTpWaves=new Map();
function brassWave(program,f){const family=program===60?'horn':program===57||program===58?'low':program===59?'muted':'trumpet';const count=Math.max(1,Math.min(32,Math.floor(ac.sampleRate*.43/f)));const key=family+':'+count;if(brassWaves.has(key))return brassWaves.get(key);let real=new Float32Array(count+1),imag=new Float32Array(count+1);for(let h=1;h<=count;h++){let form=family==='horn'?(.45+.55*Math.exp(-(((h-3)/2.5)**2))):family==='muted'?(.25+1.4*Math.exp(-(((h-8)/4)**2))):family==='low'?(.6+.6*Math.exp(-(((h-4)/3)**2))):(.5+1.05*Math.exp(-(((h-5)/3.5)**2)));imag[h]=form/Math.pow(h,family==='horn'?1.3:.83)*(h%2?1:-1);real[h]=imag[h]*.16*Math.sin(h*1.7)}let w=ac.createPeriodicWave(real,imag);brassWaves.set(key,w);return w}
function romanticTpWave(f){const count=Math.max(1,Math.min(36,Math.floor(ac.sampleRate*.44/f)));const key='rtp:'+count;if(romanticTpWaves.has(key))return romanticTpWaves.get(key);let real=new Float32Array(count+1),imag=new Float32Array(count+1);for(let h=1;h<=count;h++){let body=.60*Math.exp(-(((h-3.1)/1.9)**2)),edge=.45*Math.exp(-(((h-6.6)/2.8)**2)),air=.22*Math.exp(-(((h-11.5)/4.8)**2)),base=.05;let amp=(body+edge+air+base)/Math.pow(h,.86);imag[h]=amp*(h%2?1:-.22);real[h]=amp*.24*Math.cos(h*1.11)}let w=ac.createPeriodicWave(real,imag,{disableNormalization:false});romanticTpWaves.set(key,w);return w}
function polish31(){return !!($('polish31')?.checked&&session?.notes&&!auditioning&&!reference26()&&!$('sfEnable16').checked&&!window.pc98Lite128&&$('engine').value!=='fm'&&!['lib_history','lib_th08_9','lib_th16_15','lib_th13_8','lib_yokai2'].includes($('demoChoice').value)&&!session.notes.mataraClean272&&!session.notes.mataraBrass291&&!session.notes.mataraReed271);}
function romanticTpTone(ch,n,d,v,t=ac.currentTime,program,mpan){let f=440*2**((n-69)/12),pan=ac.createStereoPanner(),out=ac.createGain(),body=ac.createBiquadFilter(),form1=ac.createBiquadFilter(),form2=ac.createBiquadFilter(),air=ac.createBiquadFilter(),lfo=ac.createOscillator(),lfoG=ac.createGain();let osc1=ac.createOscillator(),osc2=ac.createOscillator(),sub=ac.createOscillator(),g1=ac.createGain(),g2=ac.createGain(),gs=ac.createGain();let tpAir=(+$('tpAir').value||118)/100,bright=(+$('bright').value||100)/100,vel=Math.min(1,Math.max(.08,v/.12)),attack=Math.min(.028,Math.max(.006,.010+d*.10)),release=.14,end=t+Math.max(.05,d)+release,peak=Math.max(.0002,v*1.18);pan.pan.value=mpan===undefined?([-.33,.29,0,-.45,.43,0,-.22,.22,.08,.36][ch]??0):mpan;out.gain.setValueAtTime(.0001,t);out.gain.linearRampToValueAtTime(peak,t+attack);out.gain.linearRampToValueAtTime(peak*.86,t+Math.max(attack+.001,d*.7));out.gain.setValueAtTime(peak*.84,t+d);out.gain.exponentialRampToValueAtTime(.0001,end);body.type='lowpass';body.Q.value=.65;let cut=Math.min(ac.sampleRate*.44,Math.max(1800,f*(10.5+.8*vel)*bright*tpAir));body.frequency.setValueAtTime(Math.max(900,cut*.42),t);body.frequency.exponentialRampToValueAtTime(cut,t+attack);body.frequency.exponentialRampToValueAtTime(Math.max(1300,cut*.78),t+Math.max(attack+.002,d*.75));form1.type='peaking';form1.frequency.value=1450;form1.Q.value=1.05;form1.gain.value=3.2*tpAir;form2.type='peaking';form2.frequency.value=2850;form2.Q.value=.95;form2.gain.value=2.3*tpAir;air.type='highshelf';air.frequency.value=4200;air.gain.value=1.4+(tpAir-1)*5.5;osc1.setPeriodicWave(romanticTpWave(f));osc2.setPeriodicWave(romanticTpWave(f));sub.type='triangle';osc1.frequency.setValueAtTime(f,t);osc2.frequency.setValueAtTime(f,t);sub.frequency.setValueAtTime(f,t);osc1.detune.setValueAtTime(-18,t);osc1.detune.linearRampToValueAtTime(0,t+attack*.95);osc2.detune.setValueAtTime(7,t);osc2.detune.linearRampToValueAtTime(3,t+attack*.95);sub.detune.value=-4;g1.gain.value=.74;g2.gain.value=.36;gs.gain.value=.22;osc1.connect(g1).connect(body);osc2.connect(g2).connect(body);sub.connect(gs).connect(body);body.connect(form1).connect(form2).connect(air).connect(out).connect(pan).connect(buses[ch]);lfo.frequency.value=5.35;lfoG.gain.setValueAtTime(0,t);lfoG.gain.setValueAtTime(0,t+Math.min(d*.22,.085));lfoG.gain.linearRampToValueAtTime((28+10*Math.min(1,vel))*(+$('vibrato').value/100),t+Math.max(.11,Math.min(d*.8,.28)));lfo.connect(lfoG);lfoG.connect(osc1.detune);lfoG.connect(osc2.detune);let noiseLen=Math.max(.04,attack*3),buf=ac.createBuffer(1,Math.ceil(ac.sampleRate*noiseLen),ac.sampleRate),arr=buf.getChannelData(0);for(let i=0;i<arr.length;i++){let tt=i/ac.sampleRate;arr[i]=(Math.random()*2-1)*Math.exp(-tt*70)}let noise=ac.createBufferSource(),ng=ac.createGain(),nh=ac.createBiquadFilter(),nb=ac.createBiquadFilter();noise.buffer=buf;nh.type='highpass';nh.frequency.value=1800;nb.type='bandpass';nb.frequency.value=3900;nb.Q.value=.8;ng.gain.setValueAtTime(.0001,t);ng.gain.linearRampToValueAtTime(.11*vel*tpAir,t+.002);ng.gain.exponentialRampToValueAtTime(.0001,t+noiseLen);noise.connect(nh).connect(nb).connect(ng).connect(out);[osc1,osc2,sub,lfo,noise].forEach(o=>{o.start(t);o.stop(o===noise?t+noiseLen:end);registerVoices14360(o);o.onended=()=>{forget21(o)}});osc1.onended=()=>{forget21(osc1);[osc1,osc2,sub,lfo,noise].forEach(o=>{try{o.disconnect()}catch{}});[g1,g2,gs,body,form1,form2,air,out,pan,lfoG,ng,nh,nb].forEach(n=>{try{n.disconnect()}catch{}})};track(ch,n,t,t+d,v,program,"SYNTH")}
function brassTone(ch,n,d,v,t,program,mpan){let f=440*2**((n-69)/12),o=ac.createOscillator(),env=ac.createGain(),filter=ac.createBiquadFilter(),presence=ac.createBiquadFilter(),pan=ac.createStereoPanner(),lfo=ac.createOscillator(),depth=ac.createGain();let horn=program===60,low=program===57||program===58,muted=program===59,section=program>=61;d=Math.max(.03,d);let a=Math.min(d*.42,horn?.046:low?.026:.018),r=horn?.14:.085,end=t+d+r,vel=Math.min(1,v/.12),peak=Math.max(.0002,v*1.35);o.setPeriodicWave(brassWave(program,f));capturePitch(o);o.frequency.setValueAtTime(f*.997,t);o.frequency.exponentialRampToValueAtTime(f,t+Math.min(a,.025));filter.type='lowpass';filter.Q.value=.55;let bright=+$('bright').value/100,cut=Math.min(ac.sampleRate*.44,Math.max(650,f*(horn?5:low?9:13)*(0.55+.65*vel)*bright));if(sound26(program)&&(program===62||program===63))cut=Math.min(ac.sampleRate*.44,cut*1.25);filter.frequency.setValueAtTime(Math.max(350,cut*.42),t);filter.frequency.exponentialRampToValueAtTime(cut,t+a);filter.frequency.exponentialRampToValueAtTime(Math.max(350,cut*.76),t+Math.max(a+.001,d*.82));presence.type='peaking';presence.frequency.value=horn?850:low?1150:muted?2600:1900;presence.Q.value=.85;presence.gain.value=(horn?1.8:3)+(polish31()?(.8*vel-.25):0);env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime(peak,t+a);env.gain.linearRampToValueAtTime(peak*.84,t+Math.max(a+.001,d*.72));env.gain.setValueAtTime(peak*.84,t+d);env.gain.exponentialRampToValueAtTime(.0001,end);pan.pan.value=mpan===undefined?([-.33,.29,0,-.45,.43,0,-.22,.22,.08,.36][ch]??0):mpan;lfo.frequency.value=5.7;depth.gain.setValueAtTime(0,t);depth.gain.setValueAtTime(0,t+Math.min(d*.25,.075));depth.gain.linearRampToValueAtTime((horn?22:36)*Math.min(1,d/.22)*(+$('vibrato').value/100),t+Math.max(.08,Math.min(d*.8,.23)));lfo.connect(depth).connect(o.detune);o.connect(filter).connect(presence).connect(env).connect(pan).connect(buses[ch]);let nodes=[o,lfo];if(program===61&&studioOn143('brass143')&&!window.pc98Lite128&&!pressure21()){const third=ac.createOscillator(),g3=ac.createGain();third.setPeriodicWave(brassWave(57,f));third.frequency.value=f;third.detune.value=-7;capturePitch(third);g3.gain.value=.13;third.connect(g3).connect(filter);nodes.push(third);third.onended=()=>g3.disconnect();}if(section){let second=ac.createOscillator(),g=ac.createGain();second.setPeriodicWave(brassWave(56,f));second.frequency.value=f;second.detune.value=5;capturePitch(second);g.gain.value=.24;second.connect(g).connect(filter);nodes.push(second);second.onended=()=>g.disconnect()}for(let osc of nodes){osc.start(t);osc.stop(end);registerVoices14360(osc);let prev=osc.onended;osc.onended=()=>{if(prev)prev();forget21(osc);osc.disconnect();if(osc===o){env.disconnect();filter.disconnect();presence.disconnect();pan.disconnect();depth.disconnect()}}}track(ch,n,t,t+d,v,program,"SYNTH")}
function fmTone(ch,n,d,v,t=ac.currentTime,program,mpan,detuneOffset=0,uGain=1){if(program>=56&&program<=63&&(!patchEdited[ch]||ch>=6))return brassTone(ch,n,d,v,t,program,mpan);if(window.pc98Lite128||pressure21()){reduced21++;return leanFM21(ch,n,d,v,t,program,mpan,detuneOffset,uGain);}let auto=program!==undefined?preset(program,ch):null,p=auto&&(!patchEdited[ch]||ch>=6)?auto:patches[ch]||preset(0,ch),f=440*2**((n-69)/12),out=ac.createGain(),pan=ac.createStereoPanner(),os=[],gs=[],end=t+Math.max(.03,d)+p.rel/1000;let basePan=mpan===undefined?([-.33,.29,0,-.45,.43,0,-.22,.22,.08,.36][ch]??0):mpan;pan.pan.value=basePan;let filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=Math.min(15500,Math.max(2000,f*(p.bass?6:12)));filter.Q.value=.25;out.connect(filter).connect(pan).connect(buses[ch]);if(rich&&detuneOffset===0&&!$('eco').checked){let delay=ac.createDelay(.3),wet=ac.createGain(),wp=ac.createStereoPanner();delay.delayTime.value=.045+ch*.004;wet.gain.value=+$('space').value/100;wp.pan.value=-pan.pan.value;filter.connect(delay).connect(wet).connect(wp).connect(buses[ch]);retireAux84(end+.35,[delay,wet,wp])}const adv58=!!$('haspFM58')?.checked&&!patchEdited[ch];const vel58=Math.max(0,Math.min(1,v/.16));if(adv58){const cutoff=Math.min(ac.sampleRate*.42,Math.max(1600,f*(p.bass?5.5:10)*(0.72+vel58*.60)));filter.frequency.value=cutoff;}let at=Math.min(d*.35,Math.max(.001,p.att/1000)*(adv58?1.16-.30*vel58:1)),peak=Math.max(.0002,v*(p.bass?1.35:p.brass?1.12:1.05)*uGain),dec=Math.min(Math.max(at,d*.85),at+(p.dec||.16)),sus=peak*(p.sus||.76);out.gain.setValueAtTime(.0001,t);out.gain.linearRampToValueAtTime(peak,t+at);out.gain.linearRampToValueAtTime(sus,t+dec);out.gain.setValueAtTime(sus,t+d);out.gain.exponentialRampToValueAtTime(.0001,end);let routes=[[[3,2],[2,1],[1,0]],[[3,1],[2,1],[1,0]],[[3,2],[2,0],[1,0]],[[3,2],[2,1],[3,0]],[[3,2],[1,0]],[[3,0],[3,1],[3,2]],[[3,2]],[]][p.alg]||[];let carriers=4-new Set(routes.map(r=>r[0])).size;let humanize=(Math.random()-.5)*(p.bass?3:p.brass?4:9)+detuneOffset;for(let i=0;i<4;i++){let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=Math.min(ac.sampleRate*.49,f*p.mul[i]);o.detune.value=humanize;capturePitch(o);o.connect(g);os.push(o);gs.push(g)}for(let i=0;i<4;i++){let targets=routes.filter(r=>r[0]===i);const hz=f*p.mul[i],safe=Math.max(0,Math.min(1,(ac.sampleRate*.44-hz)/(ac.sampleRate*.06)));if(targets.length){let mod=Math.min(f*1.3,f*p.level[i]/75)*(+$('bright').value/100)*(0.55+Math.min(1,v/.13)*.45);if(adv58){mod*= (0.68+.53*vel58)*Math.max(.60,Math.min(1.12,Math.pow(2,(60-n)/100)));}if(studioOn143('fmDetail143')&&!patchEdited[ch])mod*=Math.max(.25,Math.min(1,(ac.sampleRate*.44-hz)/Math.max(f,ac.sampleRate*.05)))*(.85+.15*vel58);mod=Math.max(.001,mod);if(p.opEnv18)operatorEnv18(gs[i].gain,t,d,end,mod,p.opEnv18[i]);else{gs[i].gain.setValueAtTime(mod*(adv58?.70:1),t);if(adv58)gs[i].gain.linearRampToValueAtTime(mod,t+Math.min(d*.3,.012));gs[i].gain.exponentialRampToValueAtTime(Math.max(.001,mod*(adv58?(p.strings?.72:p.bass?.60:.48):.52)),t+Math.max(.012,Math.min(d,adv58?(p.strings?.36:.18):.25)));}if(safe>0){const band=ac.createGain();band.gain.value=safe;gs[i].connect(band);targets.forEach(r=>band.connect(os[r[1]].frequency));os[i].addEventListener("ended",()=>band.disconnect(),{once:true});}}else{if(p.opEnv18)operatorEnv18(gs[i].gain,t,d,end,p.level[i]/100/carriers,p.opEnv18[i]);else if(studioOn143('fmDetail143')&&!patchEdited[ch]){const a=Math.min(d*.35,Math.max(.002,p.att/1000)*(.8+i*.10)),level=Math.max(.0001,p.level[i]/100/carriers);gs[i].gain.setValueAtTime(.0001,t);gs[i].gain.linearRampToValueAtTime(level,t+a);gs[i].gain.setTargetAtTime(level*(.82+i*.04),t+a,.08+i*.025);}else gs[i].gain.value=p.level[i]/100/carriers;if(safe>0){const band=ac.createGain();band.gain.value=safe;gs[i].connect(band).connect(out);os[i].addEventListener("ended",()=>band.disconnect(),{once:true});}}let o=os[i];o.start(t);o.stop(end);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();gs[i].disconnect();}}retireAux84(end+.35,[out,filter,pan]);track(ch,n,t,t+d,v,program,"FM");if(p.strings&&program!==undefined&&detuneOffset===0&&uGain===1&&!pressure21()){let cp=Math.max(-1,Math.min(1,basePan-.18)),cp2=Math.max(-1,Math.min(1,basePan+.18));fmTone(ch,n,d,v,t,program,cp,-9,.6);fmTone(ch,n,d,v,t,program,cp2,9,.6)}}$('testPatch').onclick=()=>{init();mode='patch';started=ac.currentTime;setNowPlaying({file:'PATCH TEST',title:'FM PATCH AUDITION',composer:'User patch',arranger:'4-operator FM approx.',memo:'선택한 FM 패치 시험 재생'});tone(+$('patchCh').value,60,.7,.18)};
function drumChannel(n){return [35,36].includes(n)?10:[38,40,39].includes(n)?11:[49,51,52,55,57,59].includes(n)?12:[42,44,46].includes(n)?13:[41,43,45,47,48,50].includes(n)?14:15}function midiHeader85(a){if(a.length<14||String.fromCharCode(...a.subarray(0,4))!=='MThd')throw Error('Invalid MIDI header');const dv=new DataView(a.buffer,a.byteOffset,a.byteLength),headerLength=dv.getUint32(4),format=dv.getUint16(8),tracks=dv.getUint16(10),div=dv.getUint16(12);if(headerLength<6||8+headerLength>a.length||!tracks||(format===0&&tracks!==1))throw Error('Invalid MIDI header or track count');if(format>1||!div||(div&32768))throw Error('Unsupported MIDI format or timing');return {dv,tracks,div,pos:8+headerLength};}
function midi(a,gsRhythm=false,partTuning=false){
 const {dv,tracks:declaredTracks,div,pos:trackStart}=midiHeader85(a),str=i=>String.fromCharCode(...a.slice(i,i+4));let ev=[],moduleHints27=new Set(),pos=trackStart;function vl(end){let v=0,b,c=0;do{if(pos>=end||++c>4)throw Error('Invalid VLQ');b=a[pos++];v=(v<<7)|(b&127)}while(b&128);return v}
 let tracksRead=0;while(pos+8<=a.length&&tracksRead<declaredTracks){let tag=str(pos),end=pos+8+dv.getUint32(pos+4);pos+=8;if(end>a.length)throw Error('Truncated MIDI');if(tag!=='MTrk'){pos=end;continue}tracksRead++;let t=0,run=0;while(pos<end){t+=vl(end);if(pos>=end)throw Error('Truncated MIDI event');let b=a[pos++];if(b<128){if(!run)throw Error('Invalid running status');pos--;b=run}else if(b<240)run=b;if(b===255){if(pos>=end)throw Error('Truncated MIDI meta event');let type=a[pos++],len=vl(end);if(pos+len>end)throw Error('Truncated MIDI meta event');if(type===81&&len===3)ev.push({t,tempo:a[pos]*65536+a[pos+1]*256+a[pos+2]});pos+=len;if(type===47)break;}else if(b===240||b===247){run=0;let len=vl(end);if(pos+len>end)throw Error("Truncated SysEx");if(b===240){const h=a.subarray(pos,pos+len);if(h[0]===0x43&&(h[1]&0xf0)===0x10&&h[2]===0x4c)moduleHints27.add("xg");if(h[0]===0x41&&h[2]===0x42&&h[3]===0x12){moduleHints27.add("gs");if(gsRhythm&&h.length>=10&&h[h.length-1]===0xf7&&h.slice(4,-1).reduce((sum,v)=>sum+v,0)%128===0){if(h[4]===0x40&&h[5]===0&&h[6]===0x7f&&h[7]===0)ev.push({t,gsReset:true});else if(h[4]===0x40&&(h[5]&0xf0)===0x10&&h[6]===0x15&&h[7]<=2){const part=h[5]&15;ev.push({t,ch:part===0?9:part<=9?part-1:part,rhythm:h[7]!==0});}}}}pos+=len}else{let kind=b>>4,ch=b&15;if(kind<8||kind>14||pos+(kind===12||kind===13?1:2)>end)throw Error('Invalid or truncated MIDI channel event');let n=a[pos++],v=kind===12||kind===13?0:a[pos++];if(n>127||v>127)throw Error('Invalid MIDI channel data');if(kind===12)ev.push({t,ch,program:n});if(kind===11)ev.push({t,ch,cc:n,value:v});if(kind===14)ev.push({t,ch,bend:(v<<7)|n});if(kind===9||kind===8)ev.push({t,ch,n,v:kind===8?0:v})}}pos=end}
 if(tracksRead!==declaredTracks)throw Error('Truncated MIDI: missing track');
 ev.sort((a,b)=>a.t-b.t);let tempo=500000,last=0,sec=0,active=new Map(),held=Array.from({length:16},()=>[]),notes=[],programs=Array(16).fill(0),states=Array.from({length:16},(_,ch)=>({rhythm:ch===9,bankM:0,bankL:0,volume:100,expression:127,pan:null,bend:8192,range:2,coarse:0,mod:0,sustain:0,rpnM:127,rpnL:127})),lanes=Array.from({length:16},()=>[]);const finish=(n,time)=>{n.d=Math.max(.03,time-n.time);notes.push(n)};function record(ch){const q=states[ch];lanes[ch].push({time:sec,gain:Math.min(1.3,q.volume/100)*q.expression/127,pan:q.pan,bend:(q.bend-8192)/8192*q.range*100,mod:q.mod})}for(let ch=0;ch<16;ch++)record(ch);
 for(const e of ev){sec+=(e.t-last)*tempo/div/1e6;last=e.t;if(e.tempo){tempo=e.tempo;continue}if(e.gsReset){states.forEach((q,ch)=>q.rhythm=ch===9);continue}let ch=e.ch,q=states[ch];if(e.rhythm!==undefined){q.rhythm=e.rhythm;continue}const dr=gsRhythm?q.rhythm:ch===9;if(e.program!==undefined){programs[ch]=e.program;continue}if(e.bend!==undefined){q.bend=e.bend;record(ch);continue}if(e.cc!==undefined){let v=e.value;switch(e.cc){case 0:q.bankM=v;break;case 32:q.bankL=v;break;case 1:q.mod=v;break;case 7:q.volume=v;break;case 10:q.pan=(v-64)/64;break;case 11:q.expression=v;break;case 64:q.sustain=v;if(v<64){held[ch].forEach(n=>finish(n,sec));held[ch]=[]}break;case 101:q.rpnM=v;break;case 100:q.rpnL=v;break;case 6:if(q.rpnM===0&&q.rpnL===0)q.range=Math.min(24,v)+q.range%1;else if(partTuning&&q.rpnM===0&&q.rpnL===2)q.coarse=v-64;break;case 38:if(q.rpnM===0&&q.rpnL===0)q.range=Math.floor(q.range)+Math.min(99,v)/100;break;case 121:Object.assign(q,{expression:127,bend:8192,mod:0,sustain:0,rpnM:127,rpnL:127,range:2});held[ch].forEach(n=>finish(n,sec));held[ch]=[];break;case 120:case 123:for(const [k,list] of active)if(Math.floor(k/128)===ch){list.forEach(n=>finish(n,sec));active.delete(k)}held[ch].forEach(n=>finish(n,sec));held[ch]=[];break;default:continue}record(ch);continue}let k=ch*128+e.n;if(e.v){if(!active.has(k))active.set(k,[]);active.get(k).push({time:sec,ch:dr?drumChannel(e.n):(ch<9?ch:ch===10?9:ch===9?9:ch+5),n:partTuning&&!dr?Math.max(0,Math.min(127,e.n+q.coarse)):e.n,v:e.v/127*.16*(dr?1:Math.min(1.3,q.volume/100)*q.expression/127),rawV:e.v/127*.16,program:dr?undefined:programs[ch],pan:q.pan===null?undefined:q.pan,expressionData:dr?{drumKit:programs[ch],bankM:q.bankM,bankL:q.bankL,...(gsRhythm?{gsRhythm:true,sourceChannel:ch}:null)}:{lane:lanes[ch],time:sec,bankM:q.bankM,bankL:q.bankL}})}else if(active.has(k)){let list=active.get(k),n=list.shift();if(!isDrum(n.ch)&&q.sustain>=64)held[ch].push(n);else finish(n,sec);if(!list.length)active.delete(k)}}for(const list of active.values())for(const n of list)finish(n,Math.max(sec,n.time+.3));for(const list of held)for(const n of list)finish(n,Math.max(sec,n.time+.3));notes.moduleHints27=[...moduleHints27];return notes.sort((a,b)=>a.time-b.time)}
function chip(a,ext){let dv=new DataView(a.buffer,a.byteOffset,a.byteLength),u=i=>dv.getUint32(i,true),reg=[new Uint8Array(256),new Uint8Array(256)],active=new Map(),notes=[],t=0,clock=7987200;function off(ch){let n=active.get(ch);if(n){n.d=Math.max(.02,t-n.time);notes.push(n);active.delete(ch)}}function on(ch,n,v=.1){off(ch);active.set(ch,{time:t,ch,n:Math.max(0,Math.min(127,Math.round(n))),v})}function write(port,r,v){reg[port][r]=v;if(!port&&r===0x28){let ch=(v&3)+((v&4)?3:0);if((v&3)===3)return;if(!(v&240)){off(ch);return}let b=reg[ch>=3?1:0],i=ch%3,hi=b[0xa4+i],fnum=b[0xa0+i]+((hi&7)<<8),f=fnum*clock*Math.pow(2,((hi>>3)&7)-21)/144;if(f>0)on(ch,69+12*Math.log2(f/440));}if(!port&&(r<=5||r===7||r>=8&&r<=10)){for(let i=0;i<3;i++){let b=reg[0],period=b[i*2]+((b[i*2+1]&15)<<8),vol=b[8+i]&31,ch=6+i;if(period&&vol&&!(b[7]&(1<<i))){let n=Math.round(69+12*Math.log2(clock/64/period/440));if(active.get(ch)?.n!==n)on(ch,n,.04)}else off(ch)}}if(!port&&r===0x10){for(let i=0;i<6;i++)if(v&(1<<i)){if(v&128)off(10+i);else{on(10+i,36+i*5,.05);let n=active.get(10+i);n.d=.09;notes.push(n);active.delete(10+i)}}}}if(ext==='vgm'){if(String.fromCharCode(...a.slice(0,4))!=='Vgm ')throw Error('Invalid VGM');if(a.length<64)throw Error('Short VGM');if(u(8)>=0x151&&a.length>=0x4c)clock=(u(0x48)&0x3fffffff)||clock;let i=u(8)>=0x150&&u(0x34)?0x34+u(0x34):0x40;while(i<a.length){let c=a[i++];if(c===0x66)break;if(c===0x56||c===0x57)write(c-0x56,a[i++],a[i++]);else if(c===0x61){t+=(a[i]+256*a[i+1])/44100;i+=2}else if(c===0x62)t+=1/60;else if(c===0x63)t+=1/50;else if(c>=0x70&&c<=0x7f)t+=((c&15)+1)/44100;else if(c>=0x80&&c<=0x8f)t+=(c&15)/44100;else if(c===0x67){i+=2;let len=u(i)&0x7fffffff;i+=4+len}else if(c===0x4f||c===0x50)i++;else if(c>=0x51&&c<=0x5f||c>=0xa0&&c<=0xbf)i+=2;else if(c>=0xc0&&c<=0xdf)i+=3;else if(c===0xe0||c===0xe1)i+=4;else throw Error('Unsupported VGM command '+c.toString(16));}}else{if(String.fromCharCode(...a.slice(0,3))!=='S98')throw Error('Invalid S98');let rate=(u(4)||10)/(u(8)||1000),i=u(0x14);if(a[3]===51&&u(0x1c)>0){if(u(0x20)!==4)throw Error('S98 first device must be OPNA');clock=u(0x24)||clock}while(i<a.length){let c=a[i++];if(c===253)break;if(c===255)t+=rate;else if(c===254){let v=0,b,k=0;do{if(i>=a.length||k>28)throw Error('Invalid S98 wait');b=a[i++];v+=(b&127)*2**k;k+=7}while(b&128);t+=(v+2)*rate}else{let r=a[i++],v=a[i++];if(c<2)write(c,r,v)}}}for(let ch of active.keys())off(ch);return notes.sort((a,b)=>a.time-b.time)}
$('music').onchange=async()=>{try{init();stopAll();let f=$('music').files[0],ext=f.name.split('.').pop().toLowerCase(),a=new Uint8Array(await f.arrayBuffer());if(ext==='vgz'){a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());ext='vgm'}let notes=ext==='mid'||ext==='midi'?midi(a):chip(a,ext);playNotes(notes,f.name+' / NOTE APPROX.')}catch(e){$('status').textContent=e.message}};
$('rich').onclick=()=>{rich=!rich;$('rich').classList.toggle('on',rich)};$('loop').onclick=()=>{looping=!looping;$('loop').classList.toggle('on',looping)};
const sampleBank=packedBanks.sampleBank,decodedSamples=new Map();
const extendedBank=packedBanks.extendedBank;Object.assign(extendedBank,PC98_DATA["extendedBank_patch_4"]);const extendedPrograms=new Set([2, 8, 9, 10, 11, 12, 13, 15, 17, 18, 19, 20, 21, 22, 23, 24, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 50, 51, 52, 53, 54, 55, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127]);

// Sample-first solo trumpet: preserve the recorded transient and natural harmonic evolution.
// SD-90 Native bank mapping (PC 57 / zero-based 56, LSB 0).
// Profiles only shape the existing licensed PCM; no original SD-90 samples.
const tpProfiles33={gm:{attack:.014,release:.09,bright:.90,eq:.2,eqHz:1850,vib:10,rate:5.0,gain:1},solo:{attack:.009,release:.105,bright:1.13,eq:2.0,eqHz:2300,vib:12,rate:5.4,gain:1},romantic:{attack:.019,release:.17,bright:1.06,eq:2.3,eqHz:1850,vib:27,rate:5.15,gain:.98},enhanced:{attack:.006,release:.10,bright:1.30,eq:3.2,eqHz:2600,vib:13,rate:5.5,gain:1.02}};
function tpVariant33(){const mode=$('tpVariant33')?.value||'auto';if(mode==='legacy'||$('engine').value==='fm'||$('sfEnable16').checked||(!auditioning&&(session?.notes?.preserveKit32||['lib_history','lib_broken75alt'].includes($('demoChoice').value))))return null;if(mode!=='auto')return tpProfiles33[mode]||null;if(auditioning||Number(bank16.bankL||0)!==0)return null;return tpProfiles33[({96:'gm',97:'solo',98:'romantic',99:'enhanced'})[bank16.bankM]]||null;}
function realTrumpetSample(ch,n,d,v,t,mpan,profile=null){
 const root=Math.max(36,Math.min(108,36+Math.round((n-36)/18)*18)),key='56:'+root,item=sampleBank[key];if(!item)return false;
 let b=pcmBuffer(key,item);
 const o=ac.createBufferSource(),g=ac.createGain(),hp=ac.createBiquadFilter(),lp=ac.createBiquadFilter(),eq=ac.createBiquadFilter(),pan=ac.createStereoPanner(),lfo=ac.createOscillator(),depth=ac.createGain();
 d=Math.max(.03,d);const velocity=Math.min(1,v/.14),attack=legatoNow?Math.min(.022,d*.25):Math.min(profile?.attack??.012,d*.25),release=profile?.release??.115,end=t+d+release,peak=Math.max(.0001,v*1.65*(profile?.gain??1)),air=+$('tpAir').value/100;
 o.buffer=b;o.playbackRate.value=2**((n-root)/12);capturePitch(o);if(item[0]>0&&item[1]>item[0]){o.loop=true;o.loopStart=item[0]/22050;o.loopEnd=item[1]/22050;}
 hp.type='highpass';hp.frequency.value=85;hp.Q.value=.5;lp.type='lowpass';lp.Q.value=.5;lp.frequency.value=Math.min(ac.sampleRate*.42,(3400+3500*velocity)*(polish31()&&!profile?(.96+.14*velocity):1)*(+$('bright').value/100)*air*(profile?.bright??1));eq.type='peaking';eq.frequency.value=profile?.eqHz??1850;eq.Q.value=.8;eq.gain.value=profile?.eq??1.2;
 if(windAux24(ch,56)){const q=lp.frequency.value, rise=Math.min(.055,d*.45);lp.frequency.setValueAtTime(q*(legatoNow?.93:.82),t);lp.frequency.linearRampToValueAtTime(q,t+rise);if(d>rise+.02)lp.frequency.linearRampToValueAtTime(q*.94,t+d);}
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+attack);g.gain.linearRampToValueAtTime(peak*.88,t+Math.max(attack,d*.65));g.gain.setValueAtTime(peak*.88,t+d);g.gain.exponentialRampToValueAtTime(.0001,end);
 pan.pan.value=Math.max(-1,Math.min(1,mpan??([-.33,.29,0,-.45,.43,0,-.22,.22,.08,.36][ch]??0)??0));
 lfo.frequency.value=profile?.rate??5.15;depth.gain.setValueAtTime(0,t);depth.gain.setValueAtTime(0,t+Math.min(.16,d*.5));depth.gain.linearRampToValueAtTime((profile?.vib??18)*Math.min(1,d/.55)*(+$('vibrato').value/100),t+Math.min(.35,d));lfo.connect(depth).connect(o.detune);
 o.connect(hp).connect(lp).connect(eq).connect(g).connect(pan).connect(buses[ch]);registerVoices14360(o,lfo);o.onended=()=>{forget21(o);[o,hp,lp,eq,g,pan].forEach(x=>x.disconnect());};lfo.onended=()=>{forget21(lfo);lfo.disconnect();depth.disconnect();};o.start(t,legatoNow&&o.loop?Math.min(o.loopStart+.015,o.loopEnd-.005):0);o.stop(end);lfo.start(t);lfo.stop(end);rememberWind(ch,o,g,t,d,peak*.88);track(ch,n,t,t+d,v,56,"PCM");return true;
}
function sustainedString(p){return [40,41,42,43,44,48,49,50,51,110].includes(p)}
function era29(){const k=$('demoChoice').value;if(auditioning||!session?.notes||reference26()||$('sfEnable16').checked||['lib_th13_8','lib_th16_15','lib_yokai2'].includes(k)||!$('auth29')?.checked)return 0;const m=k.match(/^lib_th(0[6-9]|1[0-6])_/);return m?+m[1]:({lib_voile:6,lib_locked:6,lib_lunar:6,lib_septette:6,lib_owen:6,lib_necro:7,lib_border:7,lib_phantom:7,lib_eyes:8,lib_asia:8,lib_dream:8,lib_spark:8,lib_fall:10,lib_native:10,lib_gods:10,lib_alien:12,lib_pristine:14}[k]||0);}
// cutoff multiplier, shelf dB, six drum gains, drum decay multiplier
const eras29={6:[1.12,.8,[.94,1.04,.92,1.05,.95,1],.82],7:[.93,-.5,[.95,.94,.96,.92,1,1],1.12],8:[1.10,.7,[1.05,1.07,1,1.05,1,1],.94],9:[1.09,.6,[1,1.04,1,1.04,1,1],.9],10:[.99,.2,[1.10,1.02,1,.95,1.08,1],1.05],11:[.88,-.8,[1.12,1.10,.95,.90,1.10,1],.95],12:[.96,.2,[1.03,1,1.05,.95,1,1],1.12],13:[1.02,.3,[1,1,.94,.92,1,1],.94],14:[1.12,.8,[1.10,1.12,1.03,1.04,1.08,1],1],15:[1.14,1,[1.10,1.08,1,1.05,1,1],.92],16:[1.07,.5,[1.04,1.04,1.03,1,1,1],1.05]};
const workTone80={lib_fall:{0:[1.04,.35],1:[.97,-.25]},lib_native:{0:[1.06,.4],3:[.97,-.25]},lib_gods:{1:[.98,-.15],0:[1.03,.25]},lib_phantom:{1:[.96,-.25]},lib_alien:{0:[1.04,.3],3:[.96,-.3]},lib_idol:{0:[1.03,.25],3:[.97,-.25]},lib_pristine:{5:[.95,-.4]}};
const modules29={gs:[.89,-1.05],xg:[1.17,1.20],sd:[1.09,.65],xv:[.94,.05],motif:[1.08,.95],opna:[1.15,.8],legacy:[1,0]};
function color29(ch,p,filt,air){const era=era29();if(!era)return;const e=eras29[era],k=adaptive23?profile23({ch,program:p,expressionData:bank16},session.notes.moduleDetected27?.[0]):currentModule27,m=modules29[k]||modules29.legacy;let f=e[0]*m[0],db=e[1]+m[1];const song=workTone80[$('demoChoice').value],tune=song?.[family25(ch,p)];if(tune){f*=tune[0];db+=tune[1];}if(sustainedString(p)&&[7,10,12].includes(era)){f*=.94;db-=.4;}if(p>=32&&p<=39){f=1;db=0;}filt.frequency.value=Math.max(250,Math.min(ac.sampleRate*.44,filt.frequency.value*f));if(air.type==='highshelf')air.gain.value=Math.max(-6,Math.min(6,air.gain.value+db));}
function hopesBow11(p){
 return (p===48||p===40)&&!auditioning&&session?.notes?.originalDrumKey83==='lib_hopesdreams'&&$('art16').value==='original';
}
function hopesAttack11(d){return Math.min(.059,d*.36)}
function sampleVoice(ch,n,d,v,t,program,mpan){const reed271=program===21&&!isDrum(ch)&&!auditioning&&!!session?.notes?.mataraReed271;let p=isDrum(ch)?-1:reproductionPCMProgram143(ch,program),extra=extendedPrograms.has(p),root=extra&&p>=32&&p<=39?Math.max(24,Math.min(84,24+Math.round((n-24)/12)*12)):p===-1?n:Math.max(36,Math.min(108,36+Math.round((n-36)/18)*18)),key=p+':'+root,item=extra?extendedBank[key]:sampleBank[key];if(!item)return false;let b=pcmBuffer(key,item);let o=ac.createBufferSource(),g=ac.createGain(),pan=ac.createStereoPanner(),filt=ac.createBiquadFilter(),air=ac.createBiquadFilter();o.buffer=b;o.playbackRate.value=2**((n-root)/12);capturePitch(o);o.detune.value=session?.notes?.mataraClean272&&!auditioning?0:bank16.rr143!==undefined?[-1.1,.8,-.4,1.3][bank16.rr143]:(Math.random()-.5)*(reed271?2:7);capturePitch(o);if(!isDrum(ch)&&item[0]&&item[1]>item[0]){o.loop=true;o.loopStart=item[0]/22050;o.loopEnd=item[1]/22050}let drum=isDrum(ch),bowed=!drum&&sustainedString(program),guitar=program===29||program===30,bass=program>=32&&program<=39,piano=program>=0&&program<=7,vel=Math.min(1,Math.max(0,v/.14)),peak=Math.max(.0001,v*(drum?(ch===12?1.25:2.5):1.45)),a=drum?.001:bowed?(hopesBow11(program)?hopesAttack11(d):Math.min(polish31()?.032:.022,d*.16)):reed271?Math.min(.025,d*.28):legatoNow?Math.min(.022,d*.25):Math.min(.009,d*.2),r=drum?.02:bowed?($('art16').value==='staccato'?.075:.40):guitar?.15:bass?.14:piano?.19:reed271?.16:.12,end=t+(drum?Math.min(b.duration,ch===13?(n===46?.24:.075):ch===11?.23:b.duration):Math.max(.03,d)+r);const sea2026=!drum&&program===122;if(sea2026){o.playbackRate.value=Math.min(.55,o.playbackRate.value*.65);o.loop=false;a=.18;r=.65;end=t+b.duration/o.playbackRate.value;}const custom17=!drum&&ads17.get(program);if(sea2026){const len=end-t,attack=Math.min(.35,len*.2),fade=Math.min(.85,len*.35);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+attack);g.gain.setValueAtTime(peak*.8,end-fade);g.gain.linearRampToValueAtTime(.0001,end);}else if(custom17){r=custom17.r;end=t+Math.max(.03,d)+r;env17(g.gain,t,d,peak,custom17);}else{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);if(drum){g.gain.setValueAtTime(peak,Math.max(t+a,end-.035));g.gain.linearRampToValueAtTime(0,end)}else{if(reed271){const hold=t+Math.max(a+.001,d);g.gain.linearRampToValueAtTime(peak*.88,Math.min(hold,t+a+.065));g.gain.setValueAtTime(peak*.88,hold);}else g.gain.setValueAtTime(peak,t+Math.max(a+.001,d));if(bowed){g.gain.setTargetAtTime(.0001,t+Math.max(a+.001,d),.10);g.gain.setValueAtTime(.0001+(peak-.0001)*Math.exp(-(r-.04)/.10),end-.04);g.gain.linearRampToValueAtTime(.0001,end)}else g.gain.exponentialRampToValueAtTime(.0001,end)}}pan.pan.value=mpan===undefined?(drum?[0,-.12,.4,.25,-.3,-.2][ch-10]:([-.33,.29,0,-.45,.43,0,-.22,.22,.08,.36][ch]??0)):Math.max(-1,Math.min(1,mpan));let bright=+$('bright').value/100,velF=.58+Math.min(1,v/.13)*.42;filt.type='lowpass';filt.frequency.value=drum?16000:Math.min(15000,Math.max(900,(program!==undefined&&program<40?3400:6200)*velF*bright));if($('velocityColor').checked&&!drum&&program!==56&&!(program>=40&&program<=55)&&program!==110)filt.frequency.value*=.68+.45*Math.min(1,v/.14);if(extra&&p>=32&&p<=39)filt.frequency.value=Math.min(1500,Math.max(350,440*2**((n-69)/12)*9));filt.Q.value=.32;air.type='highshelf';air.frequency.value=3800;air.gain.value=drum||extra&&p>=32&&p<=39?0:3.2;if(guitar){filt.frequency.value=Math.min(6500,Math.max(2200,(2900+2300*vel)*bright));air.type='peaking';air.frequency.value=1050;air.Q.value=.85;air.gain.value=polish31()?1.1:2.0;}else if(bass){filt.frequency.value=Math.min(1900,Math.max(300,440*2**((n-69)/12)*(6+3*vel)));air.type='lowshelf';air.frequency.value=180;air.gain.value=studioOn143('bassTypes1433')?0:2.0;}else if(piano){filt.frequency.value=Math.min(10500,Math.max(1400,(2200+6500*vel)*bright));air.gain.value=1.2;}if(enabled23('vel23')&&$('velocityColor').checked&&!drum&&program!==56&&!sustainedString(program)){const rv=clamp23((bank16.rawV??v)/.16,0,1),layer=rv<.38?0:rv<.72?1:2;const family=bass?[.65,1,1.28]:piano?[.55,1,1.45]:guitar?[.62,1,1.36]:windProgram(program)?[.72,1,1.30]:[.68,1,1.35];filt.frequency.value=clamp23(filt.frequency.value*family[layer],250,16000);if(!bass&&air.type==='highshelf')air.gain.value+= [-1.6,0,1.3][layer];}if(sound26(program)&&!drum){if(program===62||program===63){filt.frequency.value=Math.min(14000,filt.frequency.value*1.22);air.gain.value+=1.4;}else if(program===50||program===51){filt.frequency.value=Math.min(12000,filt.frequency.value*1.12);air.gain.value+=.8;}else if(program===4||program===5){filt.frequency.value=Math.min(13000,filt.frequency.value*1.16);air.gain.value+=1.1;}}if(reed271){filt.frequency.value=Math.min(ac.sampleRate*.42,Math.max(1500,Math.min(3900,2100+1100*vel+(n-60)*20)));filt.Q.value=.18;air.type='highshelf';air.frequency.value=2400;air.gain.value=-3.5;}if(!drum)color29(ch,program,filt,air);if(!drum&&!auditioning&&$('demoChoice').value==='lib_th08_16'&&program>=0&&program<=3){o.detune.value=0;filt.frequency.value=Math.min(ac.sampleRate*.42,10500);filt.Q.value=.18;air.type='highshelf';air.frequency.value=3800;air.gain.value=1.5;}if(!drum&&!auditioning&&session?.notes?.originalDrumKey83==='lib_windgod'){if(program<=7&&program>=0){filt.frequency.value=Math.min(ac.sampleRate*.42,7300+vel*2000);air.type='highshelf';air.frequency.value=3500;air.gain.value=.8;}else if(program>=56&&program<=63){filt.frequency.value=Math.min(ac.sampleRate*.42,6500+vel*1300);air.gain.value=.6;}else if(program>=48&&program<=51){filt.frequency.value=Math.min(ac.sampleRate*.42,4600+vel*1000);air.gain.value=.2;}}if(!drum&&!auditioning&&session?.notes?.originalDrumKey83==='lib_th15_13'){
if([48,49,50,51,52,53,54].includes(program)){filt.frequency.value=Math.min(ac.sampleRate*.42,4900+900*vel);air.type='highshelf';air.frequency.value=4200;air.gain.value=-.6;}

if(program===100){filt.frequency.value=Math.min(ac.sampleRate*.42,6200+1800*vel);filt.Q.value=.48;air.type='highshelf';air.frequency.value=3200;air.gain.value=.8;}
else if(program>=80&&program<=87){filt.frequency.value=Math.min(ac.sampleRate*.42,4800+2100*vel);filt.Q.value=.45;air.type='peaking';air.frequency.value=1850;air.Q.value=.85;air.gain.value=1.1;}
else if(program>=56&&program<=63){filt.frequency.value=Math.min(ac.sampleRate*.42,6600+1600*vel);air.type='highshelf';air.frequency.value=4100;air.gain.value=.6;}
else if(program>=32&&program<=39){filt.frequency.value=Math.min(ac.sampleRate*.42,1900+900*vel);air.type='peaking';air.frequency.value=850;air.Q.value=.85;air.gain.value=.4;}else if(program>=26&&program<=31){filt.frequency.value=Math.min(ac.sampleRate*.42,3800+1400*vel);air.type='peaking';air.frequency.value=1750;air.Q.value=.9;air.gain.value=1.0;}
}if(!drum&&!auditioning&&session?.notes?.mataraReed271&&['auth','brass','style'].includes($('mataraMode272').value)){
if(program===0||program===1){filt.frequency.value=Math.min(ac.sampleRate*.43,program===0?8400+vel*1800:9500+vel*1800);air.type='highshelf';air.frequency.value=3500;air.gain.value=program===0?.6:1.5;}
else if(program>=32&&program<=35){filt.frequency.value=Math.min(ac.sampleRate*.4,2200+vel*1100);air.type='peaking';air.frequency.value=1150;air.Q.value=.85;air.gain.value=1.1;}
else if(program===98||program===14){filt.frequency.value=Math.min(ac.sampleRate*.43,10500);air.type='highshelf';air.frequency.value=4500;air.gain.value=.7;}
else if(program===100||program===54){filt.frequency.value=Math.min(ac.sampleRate*.4,4200+vel*900);air.gain.value=-.8;}
}if(jellyStonePart143(ch,program)){
 const limit=ac.sampleRate*.42;
 if(program===33){const fundamental=440*2**((n-69)/12);filt.frequency.value=Math.min(limit,Math.max(filt.frequency.value,Math.min(3600,Math.max(1150,fundamental*17))));air.type='peaking';air.frequency.value=1000;air.Q.value=.8;air.gain.value=.6;}
 else if(program===87||program===81){filt.frequency.value=Math.min(limit,(program===87?5400:6800)+vel*1800);filt.Q.value=.42;air.type='peaking';air.frequency.value=program===87?1700:2400;air.Q.value=.9;air.gain.value=1.25;}
 else if(program===0){filt.frequency.value=Math.min(limit,7900+vel*1800);air.type='highshelf';air.frequency.value=3900;air.gain.value=1.0;}
 else if(program===52){filt.frequency.value=Math.min(limit,4300+vel*900);air.type='highshelf';air.frequency.value=3500;air.gain.value=-.8;}
 }
 if(!drum&&[33,34,35].includes(program)&&reproductionActive143(ch,program)){
 // Retain the PCM source, but allow the note attack and upper bass harmonics through.
 const fundamental=440*2**((n-69)/12),rv=Math.max(0,Math.min(1,(bank16.rawV??v)/.16));
 filt.frequency.value=Math.min(ac.sampleRate*.42,Math.max(filt.frequency.value,Math.min(3200,Math.max(780,fundamental*(12+5*rv)))));
 air.type='peaking';air.frequency.value=1050;air.Q.value=.85;air.gain.value=.8;
 }if(!drum&&(program===36||program===37)){const sv=Math.min(1,Math.max(0,(bank16.rawV??v)/.16));const f=Math.min(ac.sampleRate*.42,4800,2000+2800*sv);filt.Q.value=.48;filt.frequency.setValueAtTime(f,t);filt.frequency.exponentialRampToValueAtTime(reproductionActive143(ch,program)?1200+1300*sv:900+900*sv,t+Math.min(.095,Math.max(.015,d*.55)));air.type='peaking';air.frequency.value=1050;air.Q.value=.85;air.gain.value=studioOn143('naturalBass1435')?.5+sv:1.5+2*sv;if(!custom17){const attack=Math.min(.003,d*.15),hold=t+Math.max(.006,d),decay=Math.min(.065,Math.max(.003,d-attack)*.65);g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak*(1.05+.13*sv),t+attack);g.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*.78),Math.min(hold,t+attack+decay));g.gain.setValueAtTime(Math.max(.0001,peak*.78),hold);g.gain.exponentialRampToValueAtTime(.0001,end);}}if(windAux24(ch,program)){const q=Math.max(350,filt.frequency.value),rise=Math.min(.065,Math.max(.004,d*.35));filt.frequency.setValueAtTime(q*(era29()?(legatoNow?.96:.60+.25*vel):(legatoNow?.90:.72)),t);filt.frequency.linearRampToValueAtTime(q,t+rise);if(d>rise+.02)filt.frequency.linearRampToValueAtTime(q*(era29()?(.82+.12*vel):.88),t+d);}
if(studioOn143('attack1433')&&!custom17&&!drum&&!bass&&[24,25,26,27,28,29,30,31].includes(program)){air.type='peaking';air.frequency.value=1700;air.Q.value=.8;air.gain.value=Math.min(2.4,Math.max(0,air.gain.value)+.7);}const art1420=bank16.stringArt1420;if(art1420&&!custom17){shapeString1420(g.gain,t,d,end,peak,art1420,bass);colorString1420(filt,t,d,art1420);}if(bank16.rr143!==undefined&&!custom17&&!drum){air.gain.value+= [-.5,.35,-.2,.55][bank16.rr143];}if(art1420){pitchString1421(o,t,d,art1420);stringNoise1421(t,d,v,ch,mpan,art1420);overtoneString1421(ch,n,d,v,t,mpan,art1420);sympathetic143(ch,n,d,v,t,mpan,art1420);}const guitarArt1414=!drum&&program>=24&&program<=31&&$('guitarArt1414')?.checked;let gv1414=null,gd1414=null;if(guitarArt1414){const muted=program===28,short=muted||(program>=26&&program<=30&&d<.13);if(short&&!custom17&&!art1420){const hold=t+Math.max(.004,d),decay=Math.min(hold,t+.035);g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+Math.min(.002,d*.2));g.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*(muted?.28:.55)),decay);g.gain.setValueAtTime(Math.max(.0001,peak*(muted?.28:.55)),hold);g.gain.exponentialRampToValueAtTime(.0001,end);const f=Math.max(500,Math.min(4500,filt.frequency.value));filt.frequency.setValueAtTime(f,t);filt.frequency.exponentialRampToValueAtTime(Math.max(450,f*.48),t+Math.min(.06,Math.max(.008,d)));}else if(program>=26&&program<=30&&d>.40&&!pitchTargets&&!window.pc98Lite128&&(!art1420||['UP','DOWN','HAMMER','PULL'].includes(art1420.style))){gv1414=ac.createOscillator();gd1414=ac.createGain();gv1414.frequency.value=5.2;gd1414.gain.setValueAtTime(0,t);gd1414.gain.setValueAtTime(0,t+.15);gd1414.gain.linearRampToValueAtTime(13,t+Math.min(.35,d*.8));gv1414.connect(gd1414).connect(o.detune);gv1414.start(t);gv1414.stop(end);registerVoices14360(gv1414);gv1414.onended=()=>{forget21(gv1414);gv1414.disconnect();gd1414.disconnect()};}}if(!drum&&!auditioning&&session?.notes?.originalDrumKey83==='lib_th14_03'&&(ch===0||ch===1)&&program===30&&overrides[ch]==null&&!patchEdited[ch]&&!reference26()&&!$('sfEnable16').checked){
 // Mermaid: reuse the existing PCM filters, without extra audio nodes.
 const cutoff=Math.min(ac.sampleRate*.42,Math.max(2200,filt.frequency.value*1.28));
 filt.frequency.cancelScheduledValues(t);filt.frequency.setValueAtTime(cutoff,t);
 filt.Q.value=.25;
 air.type='peaking';air.frequency.value=380;air.Q.value=.75;air.gain.value=2.0;
}
if(godsJazzActive14360(ch,program)){
 const hz=440*2**((n-69)/12);filt.frequency.value=Math.min(ac.sampleRate*.42,Math.max(filt.frequency.value,Math.min(3200,Math.max(1150,hz*16))));air.type='peaking';air.frequency.value=1050;air.Q.value=.85;air.gain.value=.8;
}
o.connect(filt).connect(air).connect(g).connect(pan).connect(guitar&&$('amp16').checked&&!studioOn143('cab143')&&!pitchTargets&&!(session?.notes?.mataraClean272&&!auditioning)?ampRoute16(buses[ch]):buses[ch]);let vl=null,vg=null;if(!drum&&program>=56&&program<=63){vl=ac.createOscillator();vg=ac.createGain();vl.frequency.value=era29()&&windAux24(ch,program)?(program===56?5.4:5.1):5.7;vg.gain.setValueAtTime(0,t);vg.gain.setValueAtTime(0,t+Math.min(d*.25,.075));vg.gain.linearRampToValueAtTime((era29()&&windAux24(ch,program)?(legatoNow?15:22+10*vel):(program===60?22:36))*Math.min(1,d/.22)*(+$('vibrato').value/100),t+Math.max(.08,Math.min(d*.8,.23)));vl.connect(vg).connect(o.detune);vl.start(t);vl.stop(end);registerVoices14360(vl);vl.onended=()=>{forget21(vl);vl.disconnect();vg.disconnect()}}registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();filt.disconnect();air.disconnect();g.disconnect();pan.disconnect()};if(bowed&&$('ensemble18').checked&&$('art16').value!=='staccato')ensembleVoice18(o,b,g,t,d,end,pan.pan.value,ch,v);if(!drum&&program===61)brassPCM143(b,o,ch,n,d,v,t,mpan,end);chokeHat(ch,o,g,t,end);o.start(t,legatoNow&&o.loop?Math.min(o.loopStart+.015,o.loopEnd-.005):0);o.stop(end);if(windProgram(program))rememberWind(ch,o,g,t,d,peak);track(ch,n,t,Math.min(end,o.loop?end:t+b.duration/o.playbackRate.value),v,program,"PCM");return true}


if($('rhTest'))$('rhTest').onclick=()=>{init();stopAll();setNowPlaying({file:'DRUM TEST',title:'Rhythm Section Test',composer:'Internal test',arranger:'OPNA Studio',memo:'킥 / 스네어 / 심벌 / 하이햇 / 톰 / 림 점검'});let t=ac.currentTime+.08;[36,38,49,42,46,45,37].forEach((n,i)=>drumTone(drumChannel(n),n,.12,t+i*.65));$('status').textContent='드럼 테스트 / 킥 스네어 심벌 하이햇(닫힘) 하이햇(열림) 톰 림';};if($('sdTest'))$('sdTest').onclick=()=>{init();stopAll();setNowPlaying({file:'SNARE TEST',title:'Snare Test',composer:'Internal test',arranger:'OPNA Studio',memo:'스네어의 고음 노이즈와 몸통 확인'});let t=ac.currentTime+.08;[38,40,38,40].forEach((n,i)=>drumTone(11,n,.12,t+i*.42));$('status').textContent='스네어 테스트';};if($('hhTest'))$('hhTest').onclick=()=>{init();stopAll();setNowPlaying({file:'HI-HAT TEST',title:'Hi-hat Test',composer:'Internal test',arranger:'OPNA Studio',memo:'닫힘/열림 하이햇의 거친 고음 확인'});let t=ac.currentTime+.08;[42,42,46,42,46].forEach((n,i)=>drumTone(13,n,.11,t+i*.28));$('status').textContent='하이햇 테스트';};


let session=null,paused=false,roomGain=null,roomConvolver=null,legatoNow=false,legatoHistory=Array(21).fill(null),overrides=Array(21).fill(null),auditioning=false;
function setupRoom(input,dest){const sr=ac.sampleRate,len=Math.floor(sr*(window.pc98Lite128?.35:1.25)),ir=ac.createBuffer(2,len,sr);for(let c=0;c<2;c++){const data=ir.getChannelData(c);let z=0,seed=719+c*997;for(let i=0;i<len;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;z=.72*z+.28*(seed/2147483648-1);const t=i/sr;data[i]=t<.024?0:z*Math.exp(-t*5.5)*.8;}for(const [time,gain] of [[.031,.35],[.057,.23],[.083,.14]])data[Math.floor(sr*(time+c*.008))]+=gain;}roomConvolver=ac.createConvolver();roomConvolver.buffer=ir;roomGain=ac.createGain();roomGain.gain.value=+$('room').value/100*processorRoom2026;const hp=ac.createBiquadFilter(),lp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=220;lp.type='lowpass';lp.frequency.value=5100;input.connect(hp).connect(roomConvolver).connect(lp).connect(roomGain).connect(dest);}
function windAux24(ch,p){return !isDrum(ch)&&Number.isInteger(p)&&p>=56&&p<=79&&p!==62&&p!==63&&!auditioning&&!!session?.notes&&!reference26()&&!$('sfEnable16').checked&&$('windMode24').value==='auto'&&!(ch<6&&patchEdited[ch])&&$('engine').value!=='fm';}
function windProgram(p){return Number.isInteger(p)&&p>=56&&p<=79;}
function rememberWind(ch,o,g,t,d,peak){if(!auditioning)legatoHistory[ch]={o,g,t,end:t+d,peak};}
let reduced21=0;
let adaptive1436=0,adaptiveClean1436=0,adaptiveLast1436=0;function auto1436(){return $('perf128')?.value==='auto'&&!window.pc98Lite128;}function adaptiveTick1436(gap,headroom){if(!auto1436()){adaptive1436=0;return;}const t=performance.now(),chrome=/CrOS/.test(navigator.userAgent),floor=0;adaptive1436=Math.max(floor,adaptive1436);if(gap>.10||headroom<.12||voices.length>(chrome?105:160)){adaptive1436=2;adaptiveClean1436=0;adaptiveLast1436=t;}else if(t-adaptiveLast1436>1000){adaptiveLast1436=t;if(voices.length<(chrome?65:100)&&headroom>.35){if(++adaptiveClean1436>=8){adaptive1436=Math.max(floor,adaptive1436-1);adaptiveClean1436=0;}}else adaptiveClean1436=0;}}function ecoPlaybackPressure(){return mode==='music'&&!paused&&adaptive1436>=2&&!!$('eco')?.checked;}
function pressure21(){return $('stable21').checked&&voices.length>=Math.max(32,Math.min(384,+$('cap17').value||192))-12;}
function leanFM21(ch,n,d,v,t,program,mpan,detuneOffset=0,uGain=1){
 const f=440*2**((n-69)/12),p=preset(program??0,ch),o=ac.createOscillator(),m=ac.createOscillator(),mg=ac.createGain(),g=ac.createGain(),pan=ac.createStereoPanner();
 d=Math.max(.03,d);const a=Math.min(d*.35,Math.max(.002,p.att/1000)),r=p.rel/1000,end=t+d+r,peak=Math.max(.0001,v*uGain),sus=peak*(p.sus||.76);
 o.frequency.value=f;m.frequency.value=Math.min(ac.sampleRate*.44,f*p.mul[1]);const adv58=!!$('haspFM58')?.checked,velocity58=Math.max(0,Math.min(1,v/.16)),index58=Math.min(f*.65,f*p.level[1]/100)*(adv58?.68+.48*velocity58:1);mg.gain.setValueAtTime(index58,t);if(adv58)mg.gain.exponentialRampToValueAtTime(Math.max(.001,index58*.64),t+Math.min(d,.18));m.connect(mg).connect(o.frequency);capturePitch(o);capturePitch(m);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.linearRampToValueAtTime(Math.max(.0001,sus),t+Math.min(d,a+.10));g.gain.exponentialRampToValueAtTime(.0001,end);
 pan.pan.value=mpan??0;o.connect(g).connect(pan).connect(buses[ch]);for(const x of [m,o]){registerVoices14360(x);x.start(t);x.stop(end);x.onended=()=>{forget21(x);x.disconnect();if(x===o){mg.disconnect();g.disconnect();pan.disconnect();}};}track(ch,n,t,t+d,v,program,"FM");
}
const voiceIndex14360=new WeakMap();
function retireVoices138(){
 while(voices.length){
  const voice=voices.pop();voiceIndex14360.delete(voice);
  const cleanup=voice.onended;voice.onended=null;
  try{voice.stop()}catch{}
  try{cleanup?.call(voice)}catch{}
  try{voice.disconnect()}catch{}
 }
}
function registerVoices14360(node){if(arguments.length===1){voiceIndex14360.set(node,voices.length);voices.push(node);return;}for(let i=0;i<arguments.length;i++){const n=arguments[i];voiceIndex14360.set(n,voices.length);voices.push(n);}}
function forget21(o){o.onended=null;const i=voiceIndex14360.get(o);if(i===undefined)return;voiceIndex14360.delete(o);const last=voices.pop();if(last!==o){voices[i]=last;voiceIndex14360.set(last,i);}}
// v1.42: bounded six-/four-string fingering model; sample-based articulation, not a physical string solver.
const stringState1420=Array.from({length:21},()=>({p:-1,strings:[],last:null,seq:0}));
function resetStrings1420(){for(const st of stringState1420){st.p=-1;st.strings=[];st.last=null;st.seq=0;}}
function chooseString1420(st,n,d,t,p,raw){
 const bass=p>=32,opens=bass?[28,33,38,43]:[40,45,50,55,59,64];
 if(st.p!==p){st.p=p;st.strings=opens.map(()=>null);st.last=null;st.seq=0;}
 const last=st.last;let best=null;
 for(let i=0;i<opens.length;i++){const fret=n-opens[i];if(fret<0||fret>24)continue;const old=st.strings[i],busy=old&&old.end>t+.024;
 const score=(busy?40:0)+fret*.24+(last?Math.abs(last.fret-fret)*.34+Math.abs(last.string-i)*.65:Math.abs(fret-4)*.25);
 if(!best||score<best.score)best={string:i,fret,score,old};}
 if(!best)return null;
 const gap=last?t-last.end:Infinity,step=last?n-last.n:0,same=last&&last.string===best.string,legato=same&&t-last.t>.025&&gap>=-.025&&gap<=.045&&Math.abs(step)>=1&&Math.abs(step)<=3&&raw<last.raw*.94;
 const muted=p===28||(d<.105&&raw<.44),ghost=bass&&d<.075&&raw<.28;
 const slap=p===36||p===37,accent=slap&&raw>.68,alternate=st.seq++%2;
 const a={string:best.string,fret:best.fret,n,t,end:t+d,raw,legato:!!legato,muted,ghost,accent,alternate,step,style:ghost?'GHOST':muted?'MUTE':legato?(step>0?'HAMMER':'PULL'):slap?(p===37?'POP':'SLAP'):(alternate?'UP':'DOWN')};
 st.strings[best.string]=a;st.last=a;return a;
}

// v1.42.1: articulation DSP, preserving explicit MIDI pitch control.
const stringModes1421=new Set(['HAMMER','PULL','SLIDE','BEND','VIBRATO','MUTE','DEAD','FUNK','TAP','HARMONIC','PINCH','TREMOLO','SWEEP','FEEDBACK','FRET','DOWN','UP','SLAP','POP']);
function refineString1421(a,last,p,d,raw,forced,autoSlide){
 if(!a)return a;let style=a.style;const guitar=p<=31;
 if(p===31)style='HARMONIC';
 else if(guitar&&a.muted&&d<.065&&raw<.24)style='DEAD';
 else if(guitar&&p>=26&&p<=28&&d<.11&&last&&a.t-last.t<.24&&raw>=.24)style='FUNK';
 else if(autoSlide&&guitar&&last&&last.string===a.string&&a.t-last.t>.035&&a.t-last.end>=-.035&&a.t-last.end<.025&&Math.abs(a.step)>=4&&Math.abs(a.step)<=7&&raw<last.raw*.76)style='SLIDE';
 // Guitar-only articulation inference: conservative, never override explicit MIDI technique.
 if(guitar&&!stringModes1421.has(forced)){
 const connected=last&&a.t-last.t>.025&&a.t-last.end>=-.035&&a.t-last.end<=.035&&a.string===last.string;
 if(p>=29&&p<=30&&a.muted&&d<.14&&raw>=.28)style='MUTE';
 else if(connected&&Math.abs(a.step)>=1&&Math.abs(a.step)<=3&&raw<last.raw*.88&&d>=.065)style=a.step>0?'HAMMER':'PULL';
 else if(p>=26&&p<=30&&d>=.48&&raw>=.52&&!a.muted&&!a.ghost)style='VIBRATO';
 }
 if(stringModes1421.has(forced))style=forced;
 return {...a,style,muted:['MUTE','FUNK','DEAD'].includes(style),ghost:style==='GHOST'||style==='DEAD',legato:['HAMMER','PULL','SLIDE','TAP'].includes(style),accent:a.accent||style==='SLAP'||style==='POP'};
}
let noise1421=null,noiseContext1421=null;
function stringNoise1421(t,d,v,ch,pan,a){
 if(!a||ecoPlaybackPressure()||pressure21()||window.pc98Lite128&&!['DEAD','FRET'].includes(a.style))return;
 const dead=a.style==='DEAD'||a.style==='GHOST',fret=a.style==='FRET'||a.style==='SLIDE';
 if(!dead&&!fret)return;
 if(noiseContext1421!==ac){noiseContext1421=ac;noise1421=null;}
 if(!noise1421){const sr=22050,len=2048,b=ac.createBuffer(1,len,sr),x=b.getChannelData(0);let seed=21973,prev=0;for(let i=0;i<len;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const z=seed/2147483648-1;x[i]=(z-prev)*.45;prev=z;}noise1421=b;}
 const o=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner(),end=t+Math.min(dead?.032:.065,Math.max(.012,d));
 o.buffer=noise1421;f.type='bandpass';f.frequency.value=dead?1450:2400;f.Q.value=.65;p.pan.value=Math.max(-1,Math.min(1,pan??0));g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.0002,v*(dead?.23:.065)),t+.002);g.gain.exponentialRampToValueAtTime(.0001,end);
 o.connect(f).connect(g).connect(p).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();f.disconnect();g.disconnect();p.disconnect();};o.start(t);o.stop(end);
}
function pitchString1421(o,t,d,a){
 if(!a||pitchTargets||!o.detune||d<.045)return;
 const q=o.detune,base=q.value,style=a.style;
 if(style==='SLIDE'){const cents=-Math.max(-7,Math.min(7,a.step||3))*100; q.setValueAtTime(base+cents,t);q.linearRampToValueAtTime(base,t+Math.min(.11,d*.55));}
 else if(style==='BEND'){q.setValueAtTime(base,t);q.linearRampToValueAtTime(base+100,t+d*.36);q.setValueAtTime(base+100,t+d*.65);q.linearRampToValueAtTime(base,t+d*.93);}
 else if(style==='VIBRATO'){const begin=t+d*.23,period=1/5.4;for(let at=begin+period/4,j=0;at<t+d-.008&&j<40;at+=period/2,j++){q.linearRampToValueAtTime(base+(j%2?-19:19),at);}q.linearRampToValueAtTime(base,t+d);}
}
function overtoneString1421(ch,n,d,v,t,pan,a){
 if(!a||ecoPlaybackPressure()||pressure21()||window.pc98Lite128||pitchTargets||!['HARMONIC','PINCH','FEEDBACK'].includes(a.style))return;
 const fb=a.style==='FEEDBACK',pin=a.style==='PINCH',o=ac.createOscillator(),g=ac.createGain(),p=ac.createStereoPanner(),end=t+d+.045;
 o.type='sine';o.frequency.value=Math.min(ac.sampleRate*.40,440*2**((n-69)/12)*(pin?3:2));p.pan.value=Math.max(-1,Math.min(1,pan??0));
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.0002,v*(fb?.09:pin?.14:.12)),t+Math.min(d*.65,fb?.24:.012));g.gain.exponentialRampToValueAtTime(.0001,end);
 o.connect(g).connect(p).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect();p.disconnect();};o.start(t);o.stop(end);
}

function stringArt1420(ch,n,d,t,p,v){if(!Number.isInteger(p)||p<24||p>39||isDrum(ch)||!$('stringModel1420')?.checked||$('engine').value==='fm'||session?.notes?.balance184?.reference||auditioning)return null;const st=stringState1420[ch],last=st.p===p?st.last:null,raw=Math.max(0,Math.min(1,(bank16.rawV??v)/.16)),a=chooseString1420(st,n,d,t,p,raw);return refineString1421(a,last,p,d,raw,bank16.stringTechnique1421,$('autoSlide1421')?.checked);}
function shapeString1420(param,t,d,end,peak,a,bass){
 if(!a||d<.006||end<t+d||peak<=.0001)return;
 const attack=Math.min(d*.3,a.style==='TAP'?.003:!bass&&a.style==='HAMMER'?.005:!bass&&a.style==='PULL'?.004:a.legato?.008:a.ghost?.0015:.003),hold=t+d,decay=Math.min(hold,t+Math.max(attack+.001,a.muted||a.ghost?.028:.065));
 const level=a.style==='DEAD'?.035:a.style==='FUNK'?.29:a.ghost?.12:a.muted?.37:a.legato?.83:a.accent?.79:bass?.86:.73;
 const start=peak*(a.ghost?.55:a.legato?(bass?.74:a.style==='HAMMER'?.66:a.style==='PULL'?.71:.74):a.accent?(bass&&studioOn143('naturalBass1435')?1.02:1.10):a.alternate?.94:1);
 param.cancelScheduledValues(t);param.setValueAtTime(.0001,t);param.linearRampToValueAtTime(Math.max(.0001,start),t+attack);param.exponentialRampToValueAtTime(Math.max(.0001,peak*level),decay);if(a.style==='TREMOLO'){for(let at=decay+.045,j=0;at<hold-.006&&j<40;at+=.045,j++){param.linearRampToValueAtTime(Math.max(.0001,peak*level*(j%2?1:.25)),at);}}param.setValueAtTime(Math.max(.0001,peak*level),hold);param.exponentialRampToValueAtTime(.0001,end);
}
function colorString1420(filter,t,d,a){if(!a)return;const f=Math.max(250,filter.frequency.value),attack=f*(a.ghost?.48:a.muted?.65:a.legato?.84:a.accent?1.18:a.alternate?.93:1.04);filter.frequency.setValueAtTime(Math.max(200,Math.min(ac.sampleRate*.42,attack)),t);filter.frequency.exponentialRampToValueAtTime(Math.max(180,Math.min(ac.sampleRate*.42,attack*(a.ghost?.56:a.muted?.60:.89))),t+Math.min(.075,Math.max(.006,d*.65)));}


// v1.43 studio extensions. Persistent channel graphs; no per-note compressor allocation.
const studioRoutes143=new WeakMap(),rr143=new Uint8Array(21*128),cabCurves143=new Map();
const studioControls1432=new Map();function studioOn143(id){let el=studioControls1432.get(id);if(!el){el=$(id);if(el)studioControls1432.set(id,el);}return !!el?.checked&&!reference26();}
function rrStep143(ch,n){const i=ch*128+Math.max(0,Math.min(127,n|0));return rr143[i]++%4;}
function studioRoute143(bus,ch,p){
 if(!bus||!Number.isInteger(p)||isDrum(ch))return bus;
 const bass=p>=32&&p<=39,guitar=p>=24&&p<=31;
 if(!bass&&!guitar)return bus;
 const jelly=jellyStonePart143(ch,p),natural=bass&&studioOn143('naturalBass1435'),comp=bass&&studioOn143('bassComp143'),cab=guitar&&p>=26&&p<=30&&studioOn143('cab143')&&$('amp16')?.checked,res=studioOn143('res143')&&!window.pc98Lite128;
 const settings=guitar&&p>=26&&p<=30?guitarSettings1434(p):{fx:'off',cab:'clean'},fx=settings.fx;if(!natural&&!comp&&!cab&&!res&&!jelly&&fx==='off')return bus;
 const clearBass=bass&&reproductionActive143(ch,p),type=cab?settings.cab:'none',key=[natural,comp,cab,res,type,bass,fx,clearBass,jelly].join(':');
 let map=studioRoutes143.get(bus);if(!map){map=new Map();studioRoutes143.set(bus,map)}if(map.has(key))return map.get(key);
 const input=ac.createGain();let tail=input;
 if(natural){const hp=ac.createBiquadFilter(),eq=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=25;hp.Q.value=.5;eq.type='peaking';eq.frequency.value=clearBass?220:180;eq.Q.value=.8;eq.gain.value=clearBass?-2.0:-1.3;tail.connect(hp).connect(eq);tail=eq;}if(comp){const c=ac.createDynamicsCompressor(),g=ac.createGain();c.threshold.value=natural?(clearBass?-23:-25):-23;c.knee.value=natural?18:12;c.ratio.value=natural?(clearBass?2.2:2.8):2.5;c.attack.value=natural?(clearBass?.016:.008):.018;c.release.value=natural?(clearBass?.10:.13):.115;g.gain.value=natural?1:1.06;tail.connect(c).connect(g);tail=g;}
 if(cab){const hp=ac.createBiquadFilter(),sh=ac.createWaveShaper(),mid=ac.createBiquadFilter(),lp=ac.createBiquadFilter(),out=ac.createGain();const drive=type==='stack'?2.3:type==='combo'?1.45:.72;
 hp.type='highpass';hp.frequency.value=type==='stack'?95:75;mid.type='peaking';mid.frequency.value=type==='stack'?850:1350;mid.Q.value=.85;mid.gain.value=type==='stack'?1.5:-1;lp.type='lowpass';lp.frequency.value=type==='stack'?3900:type==='combo'?4900:6100;lp.Q.value=.58;
 if(!cabCurves143.has(type))cabCurves143.set(type,Float32Array.from({length:1024},(_,i)=>Math.tanh((i/511.5-1)*drive)/drive));sh.curve=cabCurves143.get(type);sh.oversample=window.pc98Lite128?'none':'2x';out.gain.value=.78;tail.connect(hp).connect(sh).connect(mid).connect(lp).connect(out);tail=out;}
 if(jelly){const mud=ac.createBiquadFilter(),presence=ac.createBiquadFilter();mud.type='peaking';mud.frequency.value=bass?240:310;mud.Q.value=.9;mud.gain.value=bass?-2.2:-1.8;presence.type='peaking';presence.frequency.value=bass?1100:1850;presence.Q.value=.85;presence.gain.value=bass?1.5:1.1;tail.connect(mud).connect(presence);tail=presence;}
 tail.connect(bus);guitarFX1433(tail,bus,fx);
 if(res&&!natural){const band=ac.createBiquadFilter(),wet=ac.createGain();band.type='bandpass';band.frequency.value=bass?105:185;band.Q.value=3.8;wet.gain.value=bass?.045:.065;tail.connect(band).connect(wet).connect(bus);}
 map.set(key,input);return input;
}
function sympathetic143(ch,n,d,v,t,pan,a){
 if(!a||ecoPlaybackPressure()||d<.10||v<.025||a.muted||a.ghost||!studioOn143('res143')||window.pc98Lite128||pressure21()||pitchTargets)return;
 const opens=stringState1420[ch].p>=32?[28,33,38,43]:[40,45,50,55,59,64];let root=opens.find((k,i)=>i!==a.string&&((n-k)%12+12)%12===0);if(root===undefined)return;
 const o=ac.createOscillator(),g=ac.createGain(),p=ac.createStereoPanner(),end=t+Math.min(.65,d+.12);o.type='sine';o.frequency.value=440*2**((root-69)/12);p.pan.value=pan??0;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.00011,v*.022),t+.013);g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g).connect(p).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect();p.disconnect()};o.start(t);o.stop(end);
}
function electricKeys143(ch,n,d,v,t,p,mpan){
 if(!studioOn143('ep143')||!([4,5].includes(p))||window.pc98Lite128||pressure21()||ch<6&&patchEdited[ch])return false;
 const f=440*2**((n-69)/12),vel=Math.max(0,Math.min(1,(bank16.rawV??v)/.16)),dur=Math.max(.03,d),end=t+dur+.17,peak=Math.max(.0002,v*.95);
 const o=ac.createOscillator(),m=ac.createOscillator(),mg=ac.createGain(),g=ac.createGain(),pan=ac.createStereoPanner(),lp=ac.createBiquadFilter();
 o.frequency.value=f;m.frequency.value=Math.min(ac.sampleRate*.40,f*(p===4?1:2));capturePitch(o);capturePitch(m);mg.gain.setValueAtTime(Math.max(.001,f*(.12+vel*(p===4?.58:.85))),t);mg.gain.exponentialRampToValueAtTime(Math.max(.001,f*.035),t+Math.min(dur,.19));m.connect(mg).connect(o.frequency);
 lp.type='lowpass';lp.frequency.value=Math.min(ac.sampleRate*.4,1800+vel*5200);lp.Q.value=.4;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+.004);g.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*.46),t+Math.min(dur*.70,.21));g.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*.12),t+dur);g.gain.exponentialRampToValueAtTime(.0001,end);pan.pan.value=mpan??0;o.connect(lp).connect(g).connect(pan).connect(buses[ch]);for(const x of [o,m]){registerVoices14360(x);x.onended=()=>{forget21(x);x.disconnect();if(x===o){lp.disconnect();g.disconnect();pan.disconnect();mg.disconnect()}};x.start(t);x.stop(end);}track(ch,n,t,t+dur,v,p,"FM");return true;
}


// Recorded CC0 sample subsets, source paths pinned to upstream commits.
// Karoryfer Shinyguitar / Pastabass. Decode lazily, shared LRU, no startup download.
const recordedMap143=[{"kind":"guitar","root":40,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/e2_vl1_rr1_2.wav","bytes":1054316},{"kind":"guitar","root":40,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/e2_vl1_rr2_2.wav","bytes":1054316},{"kind":"guitar","root":40,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/e2_vl3_rr1_2.wav","bytes":1054316},{"kind":"guitar","root":40,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/e2_vl3_rr2_2.wav","bytes":1054316},{"kind":"guitar","root":45,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/a2_vl1_rr1_2.wav","bytes":930284},{"kind":"guitar","root":45,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/a2_vl1_rr2_2.wav","bytes":930284},{"kind":"guitar","root":45,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/a2_vl3_rr1_2.wav","bytes":930284},{"kind":"guitar","root":45,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/a2_vl3_rr2_2.wav","bytes":930284},{"kind":"guitar","root":48,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c3_vl1_rr1_2.wav","bytes":930284},{"kind":"guitar","root":48,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c3_vl1_rr2_2.wav","bytes":930284},{"kind":"guitar","root":48,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c3_vl3_rr1_2.wav","bytes":930284},{"kind":"guitar","root":48,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c3_vl3_rr2_2.wav","bytes":930284},{"kind":"guitar","root":54,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/gb3_vl1_rr1_2.wav","bytes":930284},{"kind":"guitar","root":54,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/gb3_vl1_rr2_2.wav","bytes":930284},{"kind":"guitar","root":54,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/gb3_vl3_rr1_2.wav","bytes":930284},{"kind":"guitar","root":54,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/gb3_vl3_rr2_2.wav","bytes":930284},{"kind":"guitar","root":60,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c4_vl1_rr1_2.wav","bytes":930284},{"kind":"guitar","root":60,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c4_vl1_rr2_2.wav","bytes":930284},{"kind":"guitar","root":60,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c4_vl3_rr1_2.wav","bytes":930284},{"kind":"guitar","root":60,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c4_vl3_rr2_2.wav","bytes":930284},{"kind":"guitar","root":69,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/a4_vl1_rr1_2.wav","bytes":744236},{"kind":"guitar","root":69,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/a4_vl1_rr2_2.wav","bytes":744236},{"kind":"guitar","root":69,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/a4_vl3_rr1_2.wav","bytes":744236},{"kind":"guitar","root":69,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/a4_vl3_rr2_2.wav","bytes":744236},{"kind":"guitar","root":72,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c5_vl1_rr1_2.wav","bytes":744236},{"kind":"guitar","root":72,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c5_vl1_rr2_2.wav","bytes":744236},{"kind":"guitar","root":72,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c5_vl3_rr1_2.wav","bytes":744236},{"kind":"guitar","root":72,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.shinyguitar/57243cca85277dbcc120ce17c6178032f93c80f3/Samples/electric/c5_vl3_rr2_2.wav","bytes":744236},{"kind":"bass","root":40,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/e2_vl1_rr1.wav","bytes":747798},{"kind":"bass","root":40,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/e2_vl1_rr2.wav","bytes":747798},{"kind":"bass","root":40,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/e2_vl3_rr1.wav","bytes":747798},{"kind":"bass","root":40,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/e2_vl3_rr2.wav","bytes":747798},{"kind":"mute","root":40,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/e2_vl1_rr1.wav","bytes":502984},{"kind":"mute","root":40,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/e2_vl1_rr2.wav","bytes":502984},{"kind":"mute","root":40,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/e2_vl3_rr1.wav","bytes":502984},{"kind":"mute","root":40,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/e2_vl3_rr2.wav","bytes":502984},{"kind":"bass","root":43,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/g2_vl1_rr1.wav","bytes":747798},{"kind":"bass","root":43,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/g2_vl1_rr2.wav","bytes":747798},{"kind":"bass","root":43,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/g2_vl3_rr1.wav","bytes":747798},{"kind":"bass","root":43,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/g2_vl3_rr2.wav","bytes":747798},{"kind":"mute","root":43,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/g2_vl1_rr1.wav","bytes":502984},{"kind":"mute","root":43,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/g2_vl1_rr2.wav","bytes":502984},{"kind":"mute","root":43,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/g2_vl3_rr1.wav","bytes":502984},{"kind":"mute","root":43,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/g2_vl3_rr2.wav","bytes":502984},{"kind":"bass","root":46,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/bb2_vl1_rr1.wav","bytes":747800},{"kind":"bass","root":46,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/bb2_vl1_rr2.wav","bytes":747800},{"kind":"bass","root":46,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/bb2_vl3_rr1.wav","bytes":747800},{"kind":"bass","root":46,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/bb2_vl3_rr2.wav","bytes":747800},{"kind":"mute","root":46,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/bb2_vl1_rr1.wav","bytes":502984},{"kind":"mute","root":46,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/bb2_vl1_rr2.wav","bytes":502984},{"kind":"mute","root":46,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/bb2_vl3_rr1.wav","bytes":502984},{"kind":"mute","root":46,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/bb2_vl3_rr2.wav","bytes":502984},{"kind":"bass","root":49,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/db3_vl1_rr1.wav","bytes":582426},{"kind":"bass","root":49,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/db3_vl1_rr2.wav","bytes":582426},{"kind":"bass","root":49,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/db3_vl3_rr1.wav","bytes":582426},{"kind":"bass","root":49,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/db3_vl3_rr2.wav","bytes":582426},{"kind":"mute","root":49,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/db3_vl1_rr1.wav","bytes":502984},{"kind":"mute","root":49,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/db3_vl1_rr2.wav","bytes":502984},{"kind":"mute","root":49,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/db3_vl3_rr1.wav","bytes":502984},{"kind":"mute","root":49,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/db3_vl3_rr2.wav","bytes":502984},{"kind":"bass","root":52,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/e3_vl1_rr1.wav","bytes":582424},{"kind":"bass","root":52,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/e3_vl1_rr2.wav","bytes":582424},{"kind":"bass","root":52,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/e3_vl3_rr1.wav","bytes":582424},{"kind":"bass","root":52,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/e3_vl3_rr2.wav","bytes":582424},{"kind":"mute","root":52,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/e3_vl1_rr1.wav","bytes":502984},{"kind":"mute","root":52,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/e3_vl1_rr2.wav","bytes":502984},{"kind":"mute","root":52,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/e3_vl3_rr1.wav","bytes":502984},{"kind":"mute","root":52,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/e3_vl3_rr2.wav","bytes":502984},{"kind":"bass","root":55,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/g3_vl1_rr1.wav","bytes":582426},{"kind":"bass","root":55,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/g3_vl1_rr2.wav","bytes":582426},{"kind":"bass","root":55,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/g3_vl3_rr1.wav","bytes":582426},{"kind":"bass","root":55,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/g3_vl3_rr2.wav","bytes":582426},{"kind":"mute","root":55,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/g3_vl1_rr1.wav","bytes":502984},{"kind":"mute","root":55,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/g3_vl1_rr2.wav","bytes":502984},{"kind":"mute","root":55,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/g3_vl3_rr1.wav","bytes":502984},{"kind":"mute","root":55,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/g3_vl3_rr2.wav","bytes":502984},{"kind":"bass","root":58,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/bb3_vl1_rr1.wav","bytes":582424},{"kind":"bass","root":58,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/bb3_vl1_rr2.wav","bytes":582424},{"kind":"bass","root":58,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/bb3_vl3_rr1.wav","bytes":582424},{"kind":"bass","root":58,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/fetuccine/bb3_vl3_rr2.wav","bytes":582424},{"kind":"mute","root":58,"layer":1,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/bb3_vl1_rr1.wav","bytes":420296},{"kind":"mute","root":58,"layer":1,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/bb3_vl1_rr2.wav","bytes":420296},{"kind":"mute","root":58,"layer":3,"rr":1,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/bb3_vl3_rr1.wav","bytes":420296},{"kind":"mute","root":58,"layer":3,"rr":2,"url":"https://raw.githubusercontent.com/sfzinstruments/karoryfer.pastabass/90135cd026db5d4fa0fe538240b4203f085f5244/samples/tagliatelle/bb3_vl3_rr2.wav","bytes":420296}];
const recordedPending143=new Set(),recordedFail143=new Map(),recordedLookup1432=new Map();let lockedPCM14315=new Set(),recordedPlan14315=null;const recordedJobs14315=new Map();for(const q of recordedMap143){const k=q.kind+':'+q.layer+':'+q.rr;if(!recordedLookup1432.has(k))recordedLookup1432.set(k,[]);recordedLookup1432.get(k).push(q);}
function recordedPick143(p,n,raw,rr,a){let kind=p===33?(a?.muted?'mute':'bass'):[26,27,28].includes(p)?'guitar':null;if(!kind||n<(kind==='guitar'?36:33)||n>(kind==='guitar'?79:63))return null;const layer=raw<.50?1:3,seq=rr%2+1;let best=null,dist=Infinity;for(const q of recordedLookup1432.get(kind+':'+layer+':'+seq)||[]){let diff=Math.abs(q.root-n);if(diff<dist){best=q;dist=diff}}return dist<=7?best:null;}
const recordedAbort138=new Map();
function cancelRecorded138(){for(const c of recordedAbort138.values())c.abort();}
function recordedTransient138(status){return status===408||status===429||status===500||status===502||status===503||status===504;}
async function fetchRecorded138(q,signal,epoch,deadline){
 for(let attempt=0;attempt<2;attempt++){
  if(signal.aborted||epoch!==playEpoch84||performance.now()>=deadline)throw new DOMException('Sample request cancelled','AbortError');
  try{
   const r=await fetch(q.url,{cache:attempt?'reload':'force-cache',credentials:'omit',signal});
   if(!r.ok){const e=Error('sample HTTP '+r.status);e.transient=recordedTransient138(r.status);throw e;}
   return await r.arrayBuffer();
  }catch(e){
   if(signal.aborted||epoch!==playEpoch84)throw e;
   const retry=e.transient===true||e instanceof TypeError;
   if(!retry||attempt||performance.now()+350>=deadline)throw e;
   await new Promise(resolve=>setTimeout(resolve,300));
  }
 }
}
function recordedLoad143(q,deadline=performance.now()+4500){
 const key='record143:'+q.url,failedUntil=recordedFail143.get(key);
 if(recordedJobs14315.has(key))return recordedJobs14315.get(key);
 if(failedUntil>performance.now()||decodedSamples.has(key)||recordedPending143.size>=4)return Promise.resolve();
 recordedFail143.delete(key);recordedPending143.add(key);const ctx=ac,epoch=playEpoch84,controller=new AbortController();
 recordedAbort138.set(key,controller);
 const timeout=setTimeout(()=>controller.abort(),Math.max(1,Math.min(12000,deadline-performance.now())));
 const job=fetchRecorded138(q,controller.signal,epoch,deadline).then(raw=>{
  if(controller.signal.aborted||epoch!==playEpoch84)return null;
  if(raw.byteLength!==q.bytes)throw Error('sample size mismatch');
  return ctx.decodeAudioData(raw);
 }).then(b=>{
  if(!b||controller.signal.aborted||epoch!==playEpoch84||ac!==ctx||!$('recorded143')?.checked)return;
  const sr=22050,len=Math.min(Math.floor(b.duration*sr),sr*3),mono=ctx.createBuffer(1,len,sr),dest=mono.getChannelData(0),src=b.getChannelData(0);
  for(let i=0;i<len;i++){const x=i*b.sampleRate/sr,j=Math.floor(x);dest[i]=(src[j]||0)*(1-x+j)+(src[j+1]||0)*(x-j);}
  cachePCM(key,mono);
 }).catch(e=>{
  if(ac!==ctx||epoch!==playEpoch84)return;
  const transient=controller.signal.aborted||e.transient===true||e instanceof TypeError;
  recordedFail143.set(key,transient?performance.now()+60000:Infinity);
  console.warn('Fonica optional sample (internal PCM fallback):',e.message);
 }).finally(()=>{clearTimeout(timeout);recordedAbort138.delete(key);recordedPending143.delete(key);recordedJobs14315.delete(key);});
 recordedJobs14315.set(key,job);return job;
}
async function prepareRecorded14315(notes,epoch){const groups=new Map();if(!ac||!$('recorded143')?.checked||$('engine').value==='fm'||window.pc98Lite128||['lib_history','lib_broken75alt'].includes($('demoChoice').value)||notes.balance184?.reference||notes.preserveKit32)return new Map();for(const n of notes){if(isDrum(n.ch))continue;const p=overrides[n.ch]??n.program;if(![26,27,28,33].includes(p))continue;const id=n.ch+':'+p;let g=groups.get(id);if(!g){g=new Map();groups.set(id,g)}for(const layer of [.25,.75])for(const rr of [0,1])for(const art of (p===33?[null,{muted:true}]:[null])){const q=recordedPick143(p,n.n,layer,rr,art);if(q)g.set('record143:'+q.url,q);}}const plan=new Map();let budget=Math.min(12*1048576,(+$('cache17').value||12)*1048576*.55);const deadline=performance.now()+4500;for(const [id,g] of groups){if(epoch!==playEpoch84)return new Map();const estimate=g.size*264600;if(!g.size||estimate>budget||performance.now()>=deadline){plan.set(id,false);continue;}const entries=[...g];let cursor=0,timer13;
 async function worker(){
  while(cursor<entries.length&&epoch===playEpoch84&&performance.now()<deadline){
   const [key,q]=entries[cursor++];
   while(recordedPending143.size>=4&&!recordedJobs14315.has(key)&&performance.now()<deadline&&epoch===playEpoch84){
    await Promise.race(recordedJobs14315.values());
   }
   if(epoch!==playEpoch84||performance.now()>=deadline)return;
   if(!decodedSamples.has(key))await recordedLoad143(q,deadline);
  }
 }
 try{await Promise.race([Promise.all(Array.from({length:Math.min(4,entries.length)},worker)),new Promise(resolve=>{timer13=setTimeout(resolve,Math.max(0,deadline-performance.now()))})])}finally{clearTimeout(timer13)}
 if(epoch!==playEpoch84)return new Map();const ready=entries.every(([k])=>decodedSamples.has(k));plan.set(id,ready);if(ready){for(const [k] of entries)lockedPCM14315.add(k);budget-=estimate;}}return plan;}
function godsJazzActive14360(ch,p){return !auditioning&&ch===9&&p===33&&session?.notes?.godsJazz14360&&overrides[ch]==null&&!reference26()&&!$('sfEnable16').checked;}
function recordedVoice143(ch,n,d,v,t,p,mpan){
 if(!studioOn143('recorded143')||window.pc98Lite128||ch<6&&patchEdited[ch])return false;const decision=recordedPlan14315?.get(ch+':'+p);if(decision===false)return false;if(decision!==true&&pressure21())return false;
 const a=bank16.stringArt1420,raw=Math.max(0,Math.min(1,(bank16.rawV??v)/.16)),q=recordedPick143(p,n,raw,bank16.rr143??0,a);if(!q)return false;
 let chosen=q,b=cachedPCM98('record143:'+q.url);if(!b){if(decision===undefined)recordedLoad143(q);const alt=recordedPick143(p,n,raw,(bank16.rr143??0)^1,a);if(alt){b=cachedPCM98('record143:'+alt.url);if(b)chosen=alt;}if(!b)return false;}
 const o=ac.createBufferSource(),g=ac.createGain(),pan=ac.createStereoPanner(),lp=ac.createBiquadFilter();o.buffer=b;o.playbackRate.value=2**((n-chosen.root)/12);capturePitch(o);const dur=Math.max(.03,d),end=t+dur+.12,peak=Math.max(.0001,v*1.2);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+.003);g.gain.setValueAtTime(peak*.83,t+dur);g.gain.exponentialRampToValueAtTime(.0001,end);if(a)shapeString1420(g.gain,t,dur,end,peak,a,p>=32);lp.type='lowpass';lp.frequency.value=p>=32?(jellyStonePart143(ch,p)?4200:3500):7600;lp.Q.value=.35;if(a){colorString1420(lp,t,dur,a);pitchString1421(o,t,dur,a);}if(godsJazzActive14360(ch,p)&&!a)lp.frequency.value=Math.min(ac.sampleRate*.42,4100);pan.pan.value=mpan??0;o.connect(lp).connect(g).connect(pan).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();lp.disconnect();g.disconnect();pan.disconnect()};o.start(t);o.stop(end);if(a){stringNoise1421(t,dur,v,ch,mpan,a);if(p>=24&&p<=31)overtoneString1421(ch,n,dur,v,t,mpan,a);sympathetic143(ch,n,dur,v,t,mpan,a);}track(ch,n,t,t+dur,v,p,"PCM");return true;
}


// A rim transient layered quietly on strong snare notes, not a recorded full rimshot.
function jazzRim143(ch,n,v,t,kit){if(!studioOn143('jazzDrum143')||!(n===38||n===40)||(bank16.rawV??v)<.13||window.pc98Lite128||pressure21())return;
 const item=drumItem32(37,kit);if(!item)return;const b=warmDrum20(37,kit);if(!b)return;const o=ac.createBufferSource(),g=ac.createGain(),end=t+Math.min(.065,b.duration);if(end<=t+.003)return;o.buffer=b;g.gain.setValueAtTime(Math.max(.0002,v*.32),t);g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect()};o.start(t);o.stop(end);
}
function brassPCM143(b,original,ch,n,d,v,t,mpan,end){if(!studioOn143('brass143')||window.pc98Lite128||pressure21()||pitchTargets)return;const o=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();o.buffer=b;o.playbackRate.value=original.playbackRate.value;o.detune.value=-6;if(original.loop){o.loop=true;o.loopStart=original.loopStart;o.loopEnd=original.loopEnd;}p.pan.value=Math.max(-1,Math.min(1,(mpan??0)+.12));g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.0001,v*.14),t+Math.min(.026,d*.3));g.gain.setTargetAtTime(.0001,t+d,.035);o.connect(g).connect(p).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect();p.disconnect()};o.start(t);o.stop(end);
}


// v1.43.3: lead protection and independent bass voicings.

// v1.43.5: bounded, song-aware bass balancing. MIDI energy is an estimate, not measured loudness.
const bassBalanceCache1435=new WeakMap();
function estimateBass1435(notes,gains,key,programOverrides,drumTest){
 const parts=Array.from({length:21},()=>({bassE:0,bassD:0,otherE:0,otherD:0})),out=Array(21).fill(1);
 let bassCount=0,others=0;
 for(const n of notes){if(drumTest(n.ch)||!parts[n.ch])continue;const p=programOverrides[n.ch]??n.program,d=Math.max(.03,Math.min(2,n.d||.03)),v=Math.max(0,n.v||0),g=gains[n.ch]??1,q=parts[n.ch],e=(v*g)**2*d;
 if(p>=32&&p<=39){q.bassE+=e;q.bassD+=d;}else{q.otherE+=e;q.otherD+=d;}}
 const refs=parts.filter(q=>q.otherD>.1).map(q=>Math.sqrt(q.otherE/q.otherD)).sort((a,b)=>a-b);
 const ref=refs.length?refs[Math.floor(refs.length/2)]:0,lead=/dean.?town/i.test(key);
 for(let i=0;i<21;i++){const q=parts[i];if(q.otherD>.1)others++;if(q.bassD<=.1)continue;bassCount++;if(!ref)continue;
 const rms=Math.sqrt(q.bassE/q.bassD),target=ref*(lead?1.02:.88);
 // Gentle correction: no per-note pumping; avoid making quiet bass disappear.
 out[i]=Math.max(lead?.84:.72,Math.min(1.08,Math.pow(target/Math.max(.015,rms),.42)));
 }
 return {gain:out,bassCount,others,lead};
}
function bassPlan1435(notes){
 const key=$('demoChoice').value,sig=key+'|'+overrides.join(',')+'|'+autoGain184.join(',');
 let c=bassBalanceCache1435.get(notes);if(c?.sig===sig)return c.plan;
 const plan=estimateBass1435(notes,autoGain184,key,overrides,isDrum);bassBalanceCache1435.set(notes,{sig,plan});return plan;
}
let currentBass1435={gain:Array(21).fill(1),bassCount:0,others:0,lead:false};
function updateBass1435(notes){currentBass1435=notes?bassPlan1435(notes):{gain:Array(21).fill(1),bassCount:0,others:0,lead:false};const el=$('bassStatus1435');if(el){const active=currentBass1435.gain.filter(x=>x!==1),lo=Math.min(1,...active),hi=Math.max(1,...active);el.textContent=!$('naturalBass1435')?.checked?'MANUAL BASS':!notes?'NATURAL BASS / READY':!currentBass1435.bassCount?'NO BASS PART':currentBass1435.lead?'BASS LEAD / GROOVE PRESERVED':'NATURAL BASS / correction '+Math.round(lo*100)+'–'+Math.round(hi*100)+'% (MIDI estimate)';}}
function naturalBassGain1435(ch,p,v,raw){
 if(reference26())return 1;
 const percent=Number($('bassLevel1433')?.value??80),base=bassGain1433(p,percent,$('demoChoice').value);
 if(!$('naturalBass1435')?.checked)return base;
 const plan=currentBass1435,adjust=plan.gain[ch]??1,velocity=Math.max(0,Math.min(1,(Number.isFinite(raw)?raw:v)/.16));
 const accent=1-.13*Math.max(0,(velocity-.68)/.32)*(p===36||p===37?1:.45);
 return base*adjust*accent;
}

function bassGain1433(p,percent,key){const base=Math.max(0,Math.min(1.4,percent/100));const special=/sunnyside|dean.?town/i.test(key)?1.06:1;return base*special*(p===36||p===37?.88:1);}
const bassProfiles1433={
32:{harm:[1,.25,.11,.07,.035],cut:950,dec:.23,sus:.52,att:.008,rel:.12},
33:{harm:[1,.34,.14,.07,.035],cut:1600,dec:.16,sus:.72,att:.005,rel:.09},
34:{harm:[1,.52,.33,.19,.13,.08],cut:2700,dec:.12,sus:.62,att:.0025,rel:.075},
35:{harm:[1,.42,.18,.10,.05],cut:1900,dec:.28,sus:.78,att:.016,rel:.14},
36:{harm:[1,.55,.31,.35,.18,.14],cut:3500,dec:.065,sus:.54,att:.002,rel:.07},
37:{harm:[1,.23,.55,.19,.31,.18,.13],cut:4300,dec:.045,sus:.49,att:.0018,rel:.07},
38:{harm:[1,.12,.32,.08,.14,.04],cut:1100,dec:.22,sus:.85,att:.005,rel:.12},
39:{harm:[1,.65,.42,.27,.21,.17,.14],cut:2300,dec:.15,sus:.72,att:.006,rel:.11}};
const bassWaves1433=new Map();
function bassModel1433(ch,n,d,v,t,p,mpan){
 const q=bassProfiles1433[p];if(!q)return false;const f=440*2**((n-69)/12),dur=Math.max(.03,d),end=t+dur+q.rel,peak=Math.max(.0001,v*1.22),cnt=Math.max(1,Math.min(q.harm.length,Math.floor(ac.sampleRate*.42/f))),key=p+':'+cnt;let wave=bassWaves1433.get(key);if(!wave){const re=new Float32Array(cnt+1),im=new Float32Array(cnt+1);for(let i=0;i<cnt;i++)im[i+1]=q.harm[i];wave=ac.createPeriodicWave(re,im);bassWaves1433.set(key,wave);}
 const o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter(),pan=ac.createStereoPanner(),vel=Math.min(1,Math.max(0,(bank16.rawV??v)/.16));o.setPeriodicWave(wave);o.frequency.value=f;capturePitch(o);lp.type='lowpass';lp.Q.value=.45;const cut=Math.min(ac.sampleRate*.42,Math.max(300,Math.min(q.cut,f*(p===37?30:18))*(.72+.35*vel)));lp.frequency.setValueAtTime(cut,t);lp.frequency.exponentialRampToValueAtTime(Math.max(200,cut*(p===37?.42:p===36?.52:.72)),t+Math.min(dur,q.dec));const at=Math.min(q.att,dur*.3),dec=Math.min(dur*.85,at+q.dec);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+at);g.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*q.sus),t+dec);g.gain.setValueAtTime(Math.max(.0001,peak*q.sus),t+dur);g.gain.exponentialRampToValueAtTime(.0001,end);if(bank16.stringArt1420&&(bank16.stringArt1420.muted||bank16.stringArt1420.ghost||bank16.stringArt1420.legato))shapeString1420(g.gain,t,dur,end,peak,bank16.stringArt1420,true);pan.pan.value=mpan??0;o.connect(lp).connect(g).connect(pan).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();lp.disconnect();g.disconnect();pan.disconnect()};o.start(t);o.stop(end);track(ch,n,t,t+dur,v,p,"SYNTH");return true;
}
function leadProtect1433(notes,b){if(!b||b.reference||!$('leadProtect1433')?.checked)return b;const lead=b.lead;if(lead<0)return b;const gain=b.gain.slice();let melodic=new Set();for(const n of notes)if(!isDrum(n.ch)&&!(n.program>=32&&n.program<=39))melodic.add(n.ch);if(melodic.size<2)return b;gain[lead]=Math.min(1.38,Math.max(1.14,gain[lead]*1.13));for(const ch of melodic)if(ch!==lead)gain[ch]*=.88;return {...b,gain,leadProtected1416:true};}

// v1.43.4: curated song presets and GM-aware fallback, no MIDI program changes.
const songGuitarFX1434=Object.freeze({
 fusion_95_asayake:['chorus','combo'],fusion_95_galactic_funk:['wah','clean'],
 fusion_95_fightman:['delay','stack'],fusion_95_misty_lady:['chorus-delay','clean'],
 fusion_95_looking_up:['chorus','combo'],fusion_95_mid_manhattan:['phaser','combo'],
 fusion_95_down_up_beat:['chorus','combo'],fusion_95_eyes_of_the_mind:['chorus','clean'],
 fusion_94_sunnyside_cruise:['chorus','clean'],fusion_94_truth:['delay','stack'],
 fusion_94_omens_of_love:['chorus','clean'],fusion_94_takarajima:['chorus','clean'],
 fusion_94_explorer:['delay','combo'],fusion_94_twilight_in_upper_west:['chorus-delay','clean'],
 fusion_92_dean_town:['off','clean'],fusion_92_fugue_state:['wah','clean'],fusion_92_tee_time:['chorus','clean'],
 fusion_93_big_blue:['delay','stack'],fusion_93_mute_city:['delay','stack'],
 fusion_93_dolphin_shoals:['chorus','clean'],fusion_93_super_bell_subway:['phaser','combo'],
 fusion_93_sunshine_airport:['chorus','clean'],fusion_93_cloudtop_cruise:['delay','combo'],
 fusion_93_mario_circuit:['chorus','combo'],fusion_93_electrodrome:['phaser','combo'],
 fusion_93_rainbow_road:['delay','combo'],fusion_93_snes_rainbow_road:['delay','combo'],
 th16_15:['delay','stack'],private143_palto16:['delay','stack']
});
const guitarAliases1434={private143_sunnyside:'fusion_94_sunnyside_cruise',private143_deantown:'fusion_92_dean_town',private143_fuguestate:'fusion_92_fugue_state',private143_teetime:'fusion_92_tee_time',private143_bigblue:'fusion_93_big_blue',private143_mutecity:'fusion_93_mute_city',private143_dolphin:'fusion_93_dolphin_shoals',private143_superbell:'fusion_93_super_bell_subway',private143_sunshine:'fusion_93_sunshine_airport'};
function guitarPreset1434(key,p){
 if(!Number.isInteger(p)||p<26||p>30)return {fx:'off',cab:'clean'};
 key=String(key||'').replace(/^lib_/,'');key=guitarAliases1434[key]||key;
 const preset=songGuitarFX1434[key],fallback=p===30?['delay','stack']:p===29?['chorus','combo']:p===28?['off','clean']:['chorus','clean'];
 const [fx,cab]=preset||fallback;
 return {fx:p===28?(fx==='wah'||fx==='phaser'?fx:'off'):fx,cab:p===30?'stack':p===29&&cab==='clean'?'combo':cab};
}
function guitarSettings1434(p){
 const auto=$('autoGuitarFX1434')?.checked,key=$('demoChoice').value;
 const x=auto?guitarPreset1434(key,p):{fx:$('guitarFXType1433')?.value||'chorus',cab:$('cabType143')?.value||'clean'};
 return {fx:studioOn143('guitarFX1433')&&!window.pc98Lite128?x.fx:'off',cab:x.cab};
}
function guitarStatus1434(){if(window.fonicaMobileClean)return;
 const el=$('guitarFXStatus1434');if(!el)return;
 const automatic=$('autoGuitarFX1434')?.checked,manual=$('guitarFXType1433'),cab=$('cabType143');
 if(manual)manual.disabled=!!automatic;if(cab)cab.disabled=!!automatic;
 let msg=automatic?'AUTO / awaiting MIDI':'MANUAL / '+(manual?.value||'off').toUpperCase();
 if(session?.notes){
  if(reference26())msg='REFERENCE / unchanged';
  else if(window.pc98Lite128||['ultra','balanced','render'].includes(window.pc98Mobile282))msg='LITE / extra FX may be bypassed';
  else{const used=new Set();for(const n of session.notes){if(isDrum(n.ch))continue;const p=overrides[n.ch]??n.program;if(p>=26&&p<=30)used.add(p);}
   msg=used.size?(automatic?'AUTO / ':'MANUAL / ')+[...used].sort((a,b)=>a-b).map(p=>{const x=guitarSettings1434(p);return 'GM '+(p+1)+': '+x.fx.toUpperCase()+($('amp16')?.checked&&studioOn143('cab143')?' + '+x.cab.toUpperCase():'');}).join(' · '):'NO ELECTRIC GUITAR / FX bypassed';
  }
 }
 if(el.textContent!==msg)el.textContent=msg;
}

function guitarFX1433(tail,bus,type){if(type==='off'||window.pc98Lite128)return;if(type==='chorus-delay'){guitarFX1433(tail,bus,'chorus');guitarFX1433(tail,bus,'delay');return;}const wet=ac.createGain(),delay=ac.createDelay(.35),lp=ac.createBiquadFilter(),pan=ac.createStereoPanner();lp.type='lowpass';lp.frequency.value=type==='delay'?3200:5400;wet.gain.value=type==='delay'?.13:type==='chorus'?.14:.19;pan.pan.value=.19;delay.delayTime.value=type==='delay'?.19:type==='chorus'?.019:.0045;tail.connect(delay).connect(lp).connect(wet).connect(pan).connect(bus);if(type==='delay'){const fb=ac.createGain();fb.gain.value=.19;lp.connect(fb).connect(delay);}else if(type==='phaser'||type==='wah'){const f=ac.createBiquadFilter();f.type=type==='phaser'?'allpass':'bandpass';f.frequency.value=type==='phaser'?850:1250;f.Q.value=type==='phaser'?.65:1.8;delay.disconnect(lp);delay.connect(f).connect(lp);} }

// Jelly Stone (ryoya1295): conservative playback-only voicing for the written GM parts.
function jellyStonePart143(ch,p){
 return !auditioning&&session?.notes?.originalDrumKey83==='lib_th17_3'&&overrides[ch]==null&&!(ch<6&&patchEdited[ch])&&$('engine').value!=='fm'&&!$('sfEnable16').checked&&[30,33,29,87,0,52,81][ch]===p&&ch>=0&&ch<=6;
}
function tone(ch,n,d,v,t=ac.currentTime,program,mpan,expressionData){const patch=expressionData?.privatePatch;if(patch){v*=patch.gain;const bus=buses[ch];if(bus&&ac){const f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=Math.min(ac.sampleRate*.45,patch.cutoff);f.Q.value=patch.name==='Reso Pulse'?3:0.65;f.connect(g);g.connect(bus);g.gain.setValueAtTime(patch.attack>0?.12:1,t);if(patch.attack>0)g.gain.linearRampToValueAtTime(1,t+Math.min(d*.5,patch.attack));buses[ch]=f;try{tone(ch,n,d,v,t,program,mpan,{...expressionData,privatePatch:null,neoPatchName:patch.name,privateRoute1432:true});}finally{buses[ch]=bus;retireAux84(Math.max(ac.currentTime+1,t+d+patch.release+1),[f,g]);}return;}}if(!isDrum(ch)&&!auditioning&&overrides[ch]!==null)program=overrides[ch];if(!auditioning&&!isDrum(ch)&&program>=32&&program<=39)v*=naturalBassGain1435(ch,program,v,expressionData?.rawV);if(!auditioning&&!isDrum(ch)&&session?.notes?.originalDrumKey83==='lib_th17_3'&&ch===3&&program===87&&overrides[ch]==null)v*=1.40;if(jellyStonePart143(ch,program)&&$('autoBalance184')?.checked)v*=[.92,1,.94,1,1.06,.88,1.12][ch];bank16=expressionData||{};const art1420=stringArt1420(ch,n,d,t,program,v);if(art1420)bank16={...bank16,stringArt1420:art1420};if(!isDrum(ch)&&program>=24&&program<=39&&studioOn143('rr143'))bank16={...bank16,rr143:rrStep143(ch,n)};panCapture70={pan:Number.isFinite(mpan)?mpan:0,expression:expressionData};const prev=legatoHistory[ch];legatoNow=!!($('legato').checked&&windProgram(program)&&prev&&prev.program===program&&t-prev.end>=-.045&&t-prev.end<=.065&&t>prev.t+.025);if(legatoNow){try{prev.g.gain.cancelAndHoldAtTime(t);prev.g.gain.linearRampToValueAtTime(.0001,t+.022);prev.o.stop(t+.025)}catch{}}if(!windProgram(program))legatoHistory[ch]=null;if(!isDrum(ch)&&sustainedString(program)&&$('art16').value==='pizz'){program=45;d=Math.min(d,.22);}if(!isDrum(ch)&&sustainedString(program)&&$('art16').value==='staccato')d=Math.min(d*.52,.19);if(!isDrum(ch)&&sustainedString(program)&&$('art16').value==='legato')d+=.085;if(!isDrum(ch)&&sustainedString(program)&&$('art16').value!=='staccato')d+=Math.min(.065,Math.max(.015,d*.18));if(!isDrum(ch)&&hopesBow11(program))d+=Math.min(.045,d*.25);const originalBus143=buses[ch];if(originalBus143&&!isDrum(ch)&&!expressionData?.privateRoute1432)buses[ch]=studioRoute143(originalBus143,ch,program);try{if(expressionData&&!isDrum(ch)&&$('midiExpression').checked&&needsExpression(expressionData,d))expressiveVoice(ch,n,d,v,t,program,mpan,expressionData);else baseTone(ch,n,d,v,t,program,mpan);if(legatoHistory[ch]&&legatoHistory[ch]!==prev)legatoHistory[ch].program=program;}finally{buses[ch]=originalBus143;legatoNow=false;bank16={};panCapture70=null;}}
function drumTone(ch,n,v,t=ac.currentTime){if(studioOn143('jazzDrum143')&&(n===38||n===40)){const raw=bank16.rawV??v;if(raw<.045)v*=.82;}if(recorded808Selected81()&&playRecorded80881(ch,n,v,t))return;if(manualKit81()!==null&&drumVoice23(ch,n,v,t))return;if(polish31())v*=[1.035,1.015,.96,.96,1.02,1][ch-10]??1;const e=eras29[era29()];if(e)v*=e[2][ch-10]||1;if(use90914()&&play90914(ch,n,v,t))return;if(enabled23('pcm23')){if(drumVoice23(ch,n,v,t))return;return withFallback1221('PCM drum unavailable; procedural rhythm',()=>proceduralDrum(ch,n,v,t));}if([10,14,15].includes(ch)||($('kit').value!=='sample' && [11,12,13].includes(ch)))return proceduralDrum(ch,n,v,t);let key='-1:'+n,item=sampleBank[key];if(!item)return withFallback1221('Drum sample unavailable; procedural rhythm',()=>proceduralDrum(ch,n,v,t));let b=pcmBuffer(key,item);const o=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner(),f=ac.createBiquadFilter();o.buffer=b;o.playbackRate.value=.98+Math.random()*.04;let duration=Math.min(b.duration/o.playbackRate.value,[.43,.33,.85,n===46?.36:.13,.43,.18][ch-10]),end=t+duration,peak=Math.max(.0001,v*(.88+.22*Math.min(1,v/.14))*[3.0,2.6,1.65,1.8,2.5,1.9][ch-10]);f.type='lowpass';f.Q.value=.45;f.frequency.value=[3000,2400,2800,2500,2700,2400][ch-10]*(.78+.22*Math.min(1,v/.12));p.pan.value=[0,-.12,.45,.28,-.32,-.2][ch-10];g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+Math.min(.004,duration*.2));g.gain.setValueAtTime(peak,Math.max(t+Math.min(.004,duration*.2),end-.035));g.gain.linearRampToValueAtTime(.0001,end);o.connect(f).connect(g).connect(p).connect(buses[ch]);chokeHat(ch,o,g,t,end);registerVoices14360(o);o.onended=()=>{forget21(o);[o,g,p,f].forEach(x=>x.disconnect())};o.start(t);o.stop(end);track(ch,n,t,end,v,undefined,"PCM");}
function warmNote20(n){if(isDrum(n.ch)){if(recorded808Selected81()&&recorded808Buffer81(n.n))return;if(manualKit81()!==null||enabled23('pcm23')){const kit=kitNumber32(n.expressionData),key=drumKey32(n.n,kit);if(!decodedSamples.has(key))warmDrum20(n.n,kit);}else {const k='-1:'+n.n;if(sampleBank[k]&&!decodedSamples.has(k))pcmBuffer(k,sampleBank[k]);}return;}const program=overrides[n.ch]??n.program;if(hifuuBrassActive14349(n.ch,program)){hifuuBrassWave14349(n.n);return;}const inKind=inLayer14352(n.ch,program,n.expressionData);if(inKind){inLayerWave14352(n.n,inKind);return;}if($('sfEnable16').checked&&isSlapPack142()&&(program===36||program===37)&&$('engine').value!=='fm')return;const p=reproductionPCMProgram143(n.ch,program),extra=extendedPrograms.has(p),root=extra&&p>=32&&p<=39?Math.max(24,Math.min(84,24+Math.round((n.n-24)/12)*12)):Math.max(36,Math.min(108,36+Math.round((n.n-36)/18)*18)),key=p+':'+root,item=extra?extendedBank[key]:sampleBank[key];if(item&&!decodedSamples.has(key))pcmBuffer(key,item);}
let late20=0,maxLate20=0;

let mobileToken282=0;
function mobilePriority282(n){if(jellyFinalActive05(n.ch,overrides[n.ch]??n.program))return 130;if(n.mataraLead288)return 92+Math.min(12,(n.v||0)*60);if(n.yokaiMelody286)return 95+Math.min(12,(n.v||0)*60);const p=n.program??0;return (isDrum(n.ch)?([10,11].includes(n.ch)?90:48):p>=56&&p<=65?100:p>=32&&p<=39?88:p>=80&&p<=87?83:p>=40&&p<=55?42:65)+Math.min(12,(n.v||0)*60);}
function mataraWave289(n,brass=false){const root=Math.max(24,Math.min(108,Math.round(n/12)*12)),key=(brass?'mataraBrass14318:':'mataraReed14318:')+root;let b=cachedPCM98(key);if(!b){const sr=22050,f=440*2**((root-69)/12),cycles=16,len=Math.max(64,Math.round(sr*cycles/f));b=ac.createBuffer(1,len,sr);const x=b.getChannelData(0),actual=sr*cycles/len;for(let j=0;j<len;j++){const q=2*Math.PI*cycles*j/len;let y=0;for(let h=1;h<=16&&h*actual<sr*.43;h++){const saw=(h%2?1:-1)/h,reed=(h%2?1:.32)/Math.pow(h,.82);if(brass){const synth=Math.pow(h,-.85)*(h%2?1:.85),ensemble=Math.pow(h,-1.35),tp=Math.exp(-Math.pow((h-4)/3,2))*.42+(h===1?.65:0);y+=(.60*synth+.25*ensemble+.15*tp)*(1+.15*Math.min(1,Math.max(0,(h-2)/5)))*Math.sin(h*q);}else{const formant=.52+.48*Math.exp(-Math.pow((h*actual-1450)/1150,2));y+=(.28*saw+.62*reed)*formant*Math.sin(h*q);}}if(!brass&&actual*5<sr*.43)y+=.045*Math.sin(5*q);x[j]=.72*Math.tanh(y*1.15);}cachePCM(key,b);}return {b,rate:440*2**((n-69)/12)*b.duration/16,ls:0,le:b.duration};}
function mataraVoice289(ch,n,d,v,t,mpan){const brass=!!session?.notes?.mataraBrass291,x=mataraWave289(n,brass),o=ac.createBufferSource(),g=ac.createGain(),pan=ac.createStereoPanner(),end=t+d+.075,peak=Math.max(.0001,v*1.45);o.buffer=x.b;o.playbackRate.value=x.rate;o.loop=true;o.loopEnd=x.le;capturePitch(o);pan.pan.value=Math.max(-1,Math.min(1,mpan??0));g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+Math.min(.012,d/2));g.gain.setValueAtTime(peak,t+d);g.gain.linearRampToValueAtTime(0,end);o.connect(g).connect(pan).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect();pan.disconnect();};o.start(t);o.stop(end);track(ch,n,t,t+d,v,81,"SYNTH");}
function yokaiMetal287(n){const root=Math.max(24,Math.min(108,Math.round(n/12)*12)),key='yokai287:'+root;let b=cachedPCM98(key);if(!b){const sr=22050,f=440*2**((root-69)/12),cycles=32,len=Math.max(64,Math.round(sr*cycles/f));b=ac.createBuffer(1,len,sr);const x=b.getChannelData(0),actual=sr*cycles/len;for(let j=0;j<len;j++){const q=2*Math.PI*cycles*j/len;let y=.60*Math.sin(q);for(const [h,a] of [[2,.20],[3,.13],[5,.09],[7,.065],[9,.04]])if(h*actual<sr*.43)y+=a*Math.sin(h*q);if(actual*2.718<sr*.43)y+=.12*Math.sin(q*87/32);if(actual*4.1875<sr*.43)y+=.07*Math.sin(q*134/32);x[j]=y*.78;}cachePCM(key,b);}return {b,rate:440*2**((n-69)/12)*b.duration/32,ls:0,le:b.duration};}
function yokaiVoice287(ch,n,d,v,t,mpan){const x=yokaiMetal287(n),o=ac.createBufferSource(),g=ac.createGain(),pan=ac.createStereoPanner(),a=Math.min(.012,d/2),end=t+d+.085,peak=Math.max(.0001,v*1.45);o.buffer=x.b;o.playbackRate.value=x.rate;o.loop=true;o.loopEnd=x.le;capturePitch(o);pan.pan.value=Math.max(-1,Math.min(1,mpan??0));g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setValueAtTime(peak,t+d);g.gain.linearRampToValueAtTime(0,end);o.connect(g).connect(pan).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect();pan.disconnect();};o.start(t);o.stop(end);track(ch,n,t,t+d,v,93,"SYNTH");}
function mobileSample282(n){const ch=n.ch,p=overrides[ch]??n.program??0,dr=isDrum(ch);let routeFonica='PCM',b,rate=1,ls=0,le=0,d=Math.max(.03,n.d),amp=Math.max(.0001,n.v||.04),a=.008,r=.035;
 if(hifuuBrassActive14349(ch,p)){const x=hifuuBrassWave14349(n.n);return {...x,routeFonica:'SYNTH',d,a:.014,r:.11,amp:amp*1.52,p};}
 const inKind=inLayer14352(ch,p,n.expressionData);if(inKind){const x=inLayerWave14352(n.n,inKind),s=inLayerShape14352(inKind,d,n.n,n.rawV??amp);return {...x,routeFonica:'SYNTH',d:s.d,a:s.a,r:s.r,amp:amp*s.amp,p,sus:s.sus,dec:s.dec};}
 const pureKind=!dr&&pureActive14323()&&!(ch<6&&patchEdited[ch])?pureKind14323(p):null;if(pureKind){const x=pureWave14323(n.n,pureKind);return {...x,routeFonica:'SYNTH',d,a:pureKind==='bell'?.004:.012,r:pureKind==='bell'?.16:.085,amp:amp*(pureKind==='bell'?1.05:1.25),p};}
 const user=mataraSample14317(ch,n.n,p);if(user){const dur=Math.min(user.b.duration/user.rate,dr?[.27,.19,2.2,n.n===46?.45:.10,.26,.20][ch-10]:d+.12);return {routeFonica:'PCM',b:user.b,rate:user.rate,ls:0,le:0,d:Math.max(.002,dur-.015),a:.001,r:.015,amp:amp*(dr?([2.2,2,.85,1,1.8,1.25][ch-10]||1):1.2),p};}
 if(!dr&&p===116){const recorded=pickTaiko59(amp);b=recorded||fallbackTaiko1438();rate=recorded?Math.max(.82,Math.min(1.12,2**((n.n-48)/36))):Math.max(.65,Math.min(1.35,2**((n.n-48)/12)));return {routeFonica:recorded?'PCM':'SYNTH',b,rate,ls:0,le:0,d:Math.max(.01,b.duration/rate-.015),a:.001,r:.015,amp:Math.min(.65,amp*2.1),p};}
 if(!dr&&p===107&&n.desireIntro2811){const x=desirePluck2811(n.n,desireKind2815(n.time));return {...x,d:Math.min(2.3,Math.max(1.15,d+.45)),a:.002,r:.08,amp:amp*1.5,p};}
 if(!dr&&p===81&&n.mataraAuth289){const x=mataraWave289(n.n,!!n.mataraBrass291);return {...x,routeFonica:'SYNTH',d,a:.012,r:.075,amp:amp*1.45,p};}
 if(!dr&&p===93&&n.yokaiMelody286){const x=yokaiMetal287(n.n);return {...x,routeFonica:'SYNTH',d,a:.012,r:.085,amp:amp*1.45*1.77827941,p};}
 if(dr){const kit=kitNumber32(n.expressionData),item=drumItem32(n.n,kit);b=recorded808Selected81()?recorded808Buffer81(n.n):null;if(!b&&manualKit81()===null)b=use90914()?buffer90914(n.n):null;if(!b&&item){b=warmDrum20(n.n,kit);rate=2**((n.n-item[1]+item[2]/100)/12);}if(!b){b=sampleDrum(n.n,ch);routeFonica='SYNTH';}const style=touhouDrumShape05(ch,n.n,kit);d=Math.min(b.duration/rate,style?.[1]??[.45,.35,.8,n.n===46?.35:.12,.4,.25][ch-10]);amp*=(style?.[0]??1)*[2.2,2,.85,1,1.8,1.25][ch-10];a=.002;r=.015;
 }else{const extra=extendedPrograms.has(p),root=extra&&p>=32&&p<=39?Math.max(24,Math.min(84,24+Math.round((n.n-24)/12)*12)):Math.max(36,Math.min(108,36+Math.round((n.n-36)/18)*18));const key=p+':'+root,item=extra?extendedBank[key]:sampleBank[key];if(item){b=pcmBuffer(key,item);rate=2**((n.n-root)/12);if(item[0]&&item[1]>item[0]){ls=item[0]/22050;le=item[1]/22050;}}else{routeFonica='SYNTH';const key='mobile282:'+p; b=cachedPCM98(key);if(!b){b=ac.createBuffer(1,256,22050);const x=b.getChannelData(0);for(let j=0;j<x.length;j++)x[j]=.6*Math.sin(j*2*Math.PI/256)+.15*Math.sin(j*4*Math.PI/256);cachePCM(key,b);}ls=0;le=b.duration;rate=440*2**((n.n-69)/12)*b.duration;}amp*=1.45;if(sustainedString(p)){a=.016;r=.07;} }
 if(!dr&&p>=32&&p<=39)amp*=naturalBassGain1435(ch,p,n.v,n.rawV);if(n.yokaiMelody286)amp*=1.77827941;return {b,rate,ls,le,d,a,r,amp,p,routeFonica};}
function mobileSetup282(notes,label,offset,startPaused=false){setBalance184(notes);refresh23(notes);session={notes,label};applyModule27(notes);guitarStatus1434();total=notes.reduce((m,n)=>Math.max(m,n.time+n.d),0);mode='music';paused=startPaused;started=ac.currentTime+.25-offset;eventIndex=0;late20=0;maxLate20=0;dropped16=0;reduced21=0;$('pauseResume').textContent=paused?'▶ RESUME':'Ⅱ PAUSE';$('status').textContent=label;}
function mobileFinish282(notes,label){const ended=queue21;stopAll();if(looping&&!window.fonicaMobileClean){window.haspLoop70=(window.haspLoop70||0)+1;playNotes(notes,label)}else advance21(ended);}
const mobileOrder13=new WeakMap();
function ultra282(notes,label,offset,startPaused=false){mobileSetup282(notes,label,offset,startPaused);const token=++mobileToken282;let i=notes.findIndex(n=>n.time>=offset);if(i<0)i=notes.length;const active=[];let cap=12,lateCount=0,lastAdjust=performance.now();const plus=window.pc98Mobile282==='balanced'||window.pc98Mobile282==='render';let cleanWindows=0;const maxCap=plus?24:16;const warmEnd=performance.now()+12;for(let k=i;k<notes.length&&notes[k].time<offset+1&&performance.now()<warmEnd;k++){const n=notes[k];if(jellyFinalActive05(n.ch,overrides[n.ch]??n.program))continue;try{mobileSample282(n)}catch(e){}}started=ac.currentTime+(window.fonicaMobileClean?.32:.65)-offset;let origin=started,lastPump83=ac.currentTime;
 function add(n,t){if(!audible(n.ch))return;let kept=0;for(let j=0;j<active.length;j++)if(active[j].end>t)active[kept++]=active[j];active.length=kept;const priority=mobilePriority282(n);if(active.length>=cap){let victim=active.reduce((a,b)=>a.priority<=b.priority?a:b);if(victim.priority>=priority){dropped16++;return;}try{victim.g.gain.cancelScheduledValues(t);victim.g.gain.setTargetAtTime(.0001,t,.003);victim.o.stop(t+.012);}catch(e){}active.splice(active.indexOf(victim),1);dropped16++;}const spooky=jellyFinalActive05(n.ch,overrides[n.ch]??n.program),bus=buses[n.ch];const jd=isDrum(n.ch)&&session?.notes?.originalDrumKey83==='lib_th17_3'&&$('drumEngine14').value==='auto'&&!reference26()&&!$('sfEnable16').checked?jellyDrum05[n.n]:null;const x=spooky?{b:jellyFinal05.sample(n.n,n.d,n.expressionData?.time??n.time),rate:1,ls:0,le:0,d:Math.max(.03,n.d),r:.060,amp:n.v*1.4*1.45,p:87,routeFonica:'SYNTH'}:mobileSample282(n),o=ac.createBufferSource(),g=ac.createGain();if(jd){x.amp*=jd[0];x.d=Math.min(x.d,jd[1]);x.r=Math.min(x.r,x.d*.2);}o.buffer=x.b;o.playbackRate.value=x.rate;if(x.le>x.ls){o.loop=true;o.loopStart=x.ls;o.loopEnd=x.le;}let end=t+x.d+x.r;if(spooky){end=t+x.b.duration;g.gain.value=x.amp;}else{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(x.amp,t+Math.min(x.a,x.d/2));if(x.sus!==undefined){g.gain.linearRampToValueAtTime(x.amp*x.sus,t+Math.min(x.d,x.a+x.dec));g.gain.setValueAtTime(x.amp*x.sus,t+x.d);}else g.gain.setValueAtTime(x.amp,t+x.d);g.gain.linearRampToValueAtTime(0,end);}const pan=(spooky||jd)&&ac.createStereoPanner?ac.createStereoPanner():null;o.connect(g);if(pan){pan.pan.value=Math.max(-1,Math.min(1,jd?.[2]??n.pan??0));g.connect(pan).connect(bus);}else g.connect(bus);registerVoices14360(o);o.onended=()=>{forget21(o);try{o.disconnect();g.disconnect();pan?.disconnect()}catch(e){}};o.start(t);o.stop(end);active.push({o,g,end,priority});track(n.ch,n.n,t,t+x.d,n.v,x.p,x.routeFonica);}
 // Mobile AUTO/ULTRA: retain the existing PCM voice/envelope path, but never replay a late queue in a burst.
 if(window.fonicaMobileClean){
  // The MIDI parser already orders events by time. Reuse the priority order on seek and repeat.
  let ordered=mobileOrder13.get(notes);
  if(!ordered){
   ordered=notes.slice().sort((a,b)=>a.time-b.time||mobilePriority282(b)-mobilePriority282(a));
   mobileOrder13.set(notes,ordered);
  }
  let lastTick=-1,nextRecovery=0;
  const stablePump=()=>{
   if(token!==mobileToken282||paused||mode!=='music'||haspBgPump58!==stablePump)return;
   if(ac.state!=='running'){if((!document.hidden||$('haspBg58')?.checked)&&performance.now()>=nextRecovery){nextRecovery=performance.now()+2000;recoverAudio101();}return;}
   const now=ac.currentTime;if(lastTick===now)return;const gap=lastTick<0?0:now-lastTick;lastTick=now;
   if(i<ordered.length&&origin+ordered[i].time<now+.018){origin+=now+.18-(origin+ordered[i].time);started=origin;lateCount++;late20++;window.pc98AudioPriority14342=performance.now()+180;}
   fade94Sync();
   const headroom=i<ordered.length?origin+ordered[i].time-now:3,urgent=headroom<.6;
   if(urgent)window.pc98AudioPriority14342=performance.now()+100;
   const deadline=performance.now()+(urgent?13:6),until=now+horizon58(gap>.15?2.35:2.1,3.5);
   try{
    const budget=queueBudget58(),safeUntil=now+minLead58();
    while(i<ordered.length&&origin+ordered[i].time<=until){
     if(voices.length>=budget&&origin+ordered[i].time>safeUntil)break;
     const n=ordered[i],at=origin+n.time;
     if(at<ac.currentTime+.008){window.pc98AudioPriority14342=performance.now()+180;break;}
     i++;eventIndex=i;
     try{add(n,at);}catch(e){diag181.errors++;diag181.last=String(e.message||e);}
     if(performance.now()>deadline)break;
    }
    if(performance.now()-lastAdjust>1500){
     if(lateCount>1){cap=Math.max(8,cap-4);cleanWindows=0;}else if(!lateCount){cleanWindows++;if(cap<maxCap&&(!plus||cleanWindows>=3)){cap=Math.min(maxCap,cap+2);cleanWindows=0;}}else cleanWindows=0;
     lateCount=0;lastAdjust=performance.now();const msg=label+(plus?' / ULTRA PLUS ':' / ULTRA ')+cap+' VOICES';if($('status').textContent!==msg)$('status').textContent=msg;
    }
    if(i===ordered.length&&ac.currentTime-origin>total+(notes.originalDrumKey83==='lib_th17_3'?1.2:.4))mobileFinish282(notes,label);
   }catch(e){stopAll();$('status').textContent='ULTRA ERROR: '+e.message;}
  };
  haspBgPump58=stablePump;timer=setInterval(()=>foregroundTick58(stablePump),25);haspBgInit58();haspBgSync58();stablePump();return;
 }
 const pending=[];
 const mobilePump83=()=>{if(token!==mobileToken282||paused||ac.state!=='running')return;const now=ac.currentTime,gap83=now-lastPump83;lastPump83=now;fade94Sync();const t=now-origin;const headroom=pending.length?origin+pending[0].time-now:i<notes.length?origin+notes[i].time-now:2;if(headroom<.3)window.pc98AudioPriority14342=performance.now()+55;try{while(i<notes.length&&notes[i].time<=t+(document.hidden?3.0:1.5)){const n=notes[i++];if(origin+n.time<now-.04){if(origin+n.time+n.d<=now+.025||(isDrum(n.ch)&&origin+n.time<now-.09)){dropped16++;continue;}}pending.push(n);}pending.sort((a,b)=>a.time-b.time||mobilePriority282(b)-mobilePriority282(a));const deadline=performance.now()+(document.hidden?20:12);let consumed=0;for(const n of pending){if(consumed&&performance.now()>deadline)break;consumed++;const late=Math.max(0,ac.currentTime-origin-n.time);if(late>.04){lateCount++;late20++;}if(late>.045){dropped16++;continue;}try{add(late>0?{...n,d:Math.max(.03,n.d-late)}:n,Math.max(ac.currentTime+.005,origin+n.time))}catch(e){diag181.errors++;diag181.last=String(e.message||e);}}if(consumed)pending.splice(0,consumed);eventIndex=i-pending.length;if(performance.now()-lastAdjust>1500){if(lateCount>1){cap=Math.max(8,cap-4);cleanWindows=0;}else if(!lateCount){cleanWindows++;if(cap<maxCap&&(!plus||cleanWindows>=3)){cap=Math.min(maxCap,cap+2);cleanWindows=0;}}else cleanWindows=0;lateCount=0;lastAdjust=performance.now();$('status').textContent=label+(plus?' / ULTRA PLUS ':' / ULTRA ')+cap+' VOICES';}if(i===notes.length&&!pending.length&&t>total+(notes.originalDrumKey83==='lib_th17_3'?1.2:.4))mobileFinish282(notes,label);}catch(e){stopAll();$('status').textContent='ULTRA ERROR: '+e.message;}};haspBgPump58=mobilePump83;mobilePump83();window.fonicaCycle14=35;timer=setInterval(mobilePump83,35);haspBgInit58();haspBgSync58();}
async function prerender282(notes,label,offset,startPaused=false){mobileSetup282(notes,label,offset,startPaused);const token=++mobileToken282,sr=22050;started=ac.currentTime+1e6;try{const length=Math.ceil((total+.4)*sr);if(length>sr*720)throw Error('Track exceeds 12-minute mobile render limit');const buffer=ac.createBuffer(1,length,sr),out=buffer.getChannelData(0);let last=performance.now();for(let i=0;i<notes.length;i++){if(token!==mobileToken282)return;const n=notes[i];if(audible(n.ch)){const x=mobileSample282(n),src=x.b.getChannelData(0),rate=x.rate*x.b.sampleRate/sr,ls=x.ls*x.b.sampleRate,le=x.le*x.b.sampleRate,begin=Math.max(0,Math.round(n.time*sr)),count=Math.min(length-begin,Math.ceil((x.d+x.r)*sr)),gain=x.amp*(buses[n.ch]?.gain.value??1),attack=Math.max(1,Math.round(x.a*sr)),hold=Math.round(x.d*sr),release=Math.max(1,Math.round(x.r*sr));let pos=0;for(let j=0;j<count;j++,pos+=rate){if(le>ls&&pos>=le)pos=ls+(pos-le)%(le-ls);const k=Math.floor(pos);if(k>=src.length)break;const f=pos-k,z=src[k]+((src[k+1]??src[k])-src[k])*f,env=j<attack?j/attack:j<hold?(x.sus===undefined?1:1-(1-x.sus)*Math.min(1,(j-attack)/Math.max(1,Math.min(hold-attack,x.dec*sr)))):Math.max(0,1-(j-hold)/release)*(x.sus??1);out[begin+j]+=z*env*gain;}}if(performance.now()-last>24){$('status').textContent='PRE-RENDER / '+Math.floor(90*i/notes.length)+'%';await new Promise(r=>setTimeout(r,0));last=performance.now();}}
 let peak=0;for(let j=0;j<length;j++){peak=Math.max(peak,Math.abs(out[j]));if(j%262144===0){await new Promise(r=>setTimeout(r,0));if(token!==mobileToken282)return;}}const gain=Math.min(1,.75/Math.max(.001,peak));for(let j=0;j<length;j++){out[j]*=gain;if(j%262144===0){await new Promise(r=>setTimeout(r,0));if(token!==mobileToken282)return;}}if(token!==mobileToken282)return;const o=ac.createBufferSource();o.buffer=buffer;o.connect(master);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();};const at=ac.currentTime+.12;started=at-offset;fade94Sync();o.start(at,Math.min(offset,buffer.duration-.01));$('status').textContent=label+' / PRE-RENDER READY';let i=notes.findIndex(n=>n.time>=offset);if(i<0)i=notes.length;timer=setInterval(()=>{if(token!==mobileToken282||paused||ac.state!=='running')return;const t=ac.currentTime-started;while(i<notes.length&&notes[i].time<=t+.08){const n=notes[i++];if(n.time+n.d>t)track(n.ch,n.n,started+n.time,started+n.time+n.d,n.v,n.program,"RENDER");}eventIndex=i;if(t>total+.4)mobileFinish282(notes,label);},80);
 }catch(e){if(token===mobileToken282){stopAll();$('status').textContent='PRE-RENDER ERROR: '+e.message;}}}


let haspBgNode58=null,haspBgLoading58=false,haspBgPump58=null,haspBgEnabled87=null;let fonicaRecover83At=0;
let handoff58=false,handoffAt58=0,lastRegularTick58=-Infinity;
function needsBackupTick58(){
 return window.fonicaMobileClean||document.hidden||performance.now()-lastRegularTick58>=32;
}
function foregroundTick58(pump){
 lastRegularTick58=performance.now();
 if(handoff58&&!away58&&ac?.state==='running'&&performance.now()>=handoffAt58){
  pump();handoff58=false;haspBgSync58();return;
 }
 pump();
}
function haspBgSync58(){
 const enabled=!!((away58||handoff58)&&haspBgPump58&&!paused&&mode==='music'&&$('haspBg58')?.checked);if(haspBgNode58&&enabled!==haspBgEnabled87){haspBgEnabled87=enabled;haspBgNode58.port.postMessage({enabled});}
}
async function haspBgInit58(){
 if(haspBgNode58||haspBgLoading58||!ac?.audioWorklet||!window.AudioWorkletNode)return;
 haspBgLoading58=true;let u;
 try{
 const ctx=ac;u=URL.createObjectURL(new Blob(["class HaspClock58 extends AudioWorkletProcessor {constructor(){super();this.enabled=false;this.pending=false;this.next=0;this.port.onmessage=e=>{if(e.data.ack){this.pending=false;return;}this.enabled=!!e.data.enabled;if(!this.enabled)this.pending=false;};}process(i,o){if(this.enabled&&!this.pending&&currentFrame>=this.next){this.next=currentFrame+Math.round(sampleRate*.045);this.pending=true;this.port.postMessage(1);}return true;}} registerProcessor('hasp-clock-58',HaspClock58);"],{type:'text/javascript'}));
 await ctx.audioWorklet.addModule(u);if(ctx!==ac)return;
 const node=new AudioWorkletNode(ctx,'hasp-clock-58',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[1]});node.port.onmessage=()=>{try{if((away58||handoff58)&&!paused&&mode==='music'&&$('haspBg58')?.checked&&needsBackupTick58())haspBgPump58?.();}finally{node.port.postMessage({ack:true});}};node.connect(ctx.destination);haspBgNode58=node;haspBgEnabled87=null;haspBgSync58();
 }catch(e){console.warn('HASP background clock fallback',e);}finally{if(u)URL.revokeObjectURL(u);haspBgLoading58=false;}
}
let recoverAudio101Pending=false,mobileRecoveryAt=0;
function recoverAudio101(){if(!ac||paused||mode!=='music'||!haspBgPump58)return;if(ac.state==='running'){haspBgPump58();return}if(ac.state==='closed'||recoverAudio101Pending||resumePending83)return;if(window.fonicaMobileClean&&performance.now()<mobileRecoveryAt)return;if(window.fonicaMobileClean)mobileRecoveryAt=performance.now()+1500;recoverAudio101Pending=true;const ctx=ac,pump=haspBgPump58;let resume;try{resume=ctx.resume()}catch{recoverAudio101Pending=false;return}Promise.race([resume,new Promise((_,reject)=>setTimeout(()=>reject(Error('resume timeout')),2000))]).then(()=>{if(ac===ctx&&!paused&&mode==='music'&&haspBgPump58===pump){fade94Key='';fade94Sync();haspBgSync58();pump()}}).catch(()=>{}).finally(()=>{recoverAudio101Pending=false});}
function switchWindow58(away){
 const hidden=document.hidden,changed=hidden!==hidden58;
 if(away===away58&&!changed)return;
 away58=away;hidden58=hidden;reserve58=2.1;if(hidden)lastReturnPump58=-Infinity;
 const now=performance.now();
 // Keep background scheduling through the actual foreground handoff.
 handoff58=!away&&!window.fonicaMobileClean&&!!haspBgEnabled87;
 handoffAt58=now+300;
 visibilityGrace58=now+3000;
 haspBgSync58();
 if(!hidden)window.pc98VisualResumeAt=now+650; // defer speculative PCM warming only
 if(away&&!paused&&mode==='music'&&$('haspBg58')?.checked){
  if(!window.fonicaMobileClean&&!hidden&&ac?.state==='running'){
   window.pc98AudioPriority14342=Math.max(window.pc98AudioPriority14342||0,now+300);
   if(needsBackupTick58())recoverAudio101();
  }else recoverAudio101(); // visibilitychange must prime even after blur
 }
}
window.addEventListener('blur',()=>switchWindow58(true));
let resumeSpectrumAt58=0;
function resumeDisplay58(){
 if(document.hidden||window.fonicaMobileClean)return;
 clearTimeout(visualFrame14341);visualFrame14341=0;
 const now=performance.now();
 const ready=mode!=='music'||paused||ac?.state==='running'&&visualHeadroom14361()>=.35;
 visualGeometry14341At=-Infinity;resumeSpectrumAt58=now+(ready?0:120);nextSpectrum46=resumeSpectrumAt58;nextMeterTime=now;meterTime71=now-33;specLast29=now-33;spectrumSample1227=-Infinity;
 lastFrameT=now-100;window.fonicaFlushUI138?.();visualFrame14341=setTimeout(()=>{visualFrame14341=0;draw()},ready?0:25);
}
window.addEventListener('fonica-black-screen-change',()=>{if(document.hidden||window.fonicaMobileClean)return;clearTimeout(visualFrame14341);visualFrame14341=0;if(document.documentElement.classList.contains('fonicaBlackScreenActive')){queueVisual14341();return;}const now=performance.now();visualGeometry14341At=-Infinity;nextMeterTime=now;nextSpectrum46=now+80;resumeSpectrumAt58=now+80;lastFrameT=now-110;window.pc98VisualResumeAt=now+500;visualFrame14341=setTimeout(()=>{visualFrame14341=0;draw()},0);});
let resume14=0,lastResume14=-Infinity;
function return14(){
 if(document.hidden)return;
 switchWindow58(!document.hasFocus());
 const now=performance.now();
 if(mode==='music'&&!paused&&haspBgPump58&&now-lastReturnPump58>=80){
  lastReturnPump58=now;recoverAudio101();
 }
 if(resume14||now-lastResume14<250)return;
 resume14=setTimeout(()=>{
  resume14=0;if(document.hidden)return;
  lastResume14=performance.now();
  resumeDisplay58();
 },0);
}
window.addEventListener('focus',return14);
window.addEventListener('pageshow',return14);
document.addEventListener('resume',return14);
document.addEventListener('visibilitychange',()=>document.hidden?switchWindow58(true):return14());
window.addEventListener('pointerdown',()=>{if(away58)return14()},{capture:true,passive:true});
$('haspBg58')?.addEventListener('change',haspBgSync58);

document.addEventListener('pointerdown',()=>{if(!document.hidden&&ac&&ac.state!=='running')recoverAudio101()},{passive:true});


let taikoPlayToken1438=0;function playNotes(notes,label,offset=0,taikoPrepared=false,pcmPrepared=false,spookyPrepared=false,drumsPrepared=false,startPaused=false){const jelly=notes.originalDrumKey83==='lib_th17_3'&&overrides[3]==null;if(!jelly)jellyFinal05.release();if(!pcmPrepared&&!taikoPrepared&&offset===0)toneAudit14325.clear();if(!pcmPrepared&&ac&&$('recorded143')?.checked&&!window.pc98Lite128&&$('engine').value!=='fm'&&notes.some(n=>!isDrum(n.ch)&&[26,27,28,33].includes(overrides[n.ch]??n.program))){const epoch=playEpoch84,token=++taikoPlayToken1438;lockedPCM14315.clear();$('status').textContent='PCM · 악기 준비 중';
 const taiko=!taikoPrepared&&taikoPCM59?.ctx!==ac&&notes.some(n=>!isDrum(n.ch)&&(overrides[n.ch]??n.program)===116);
 Promise.all([prepareRecorded14315(notes,epoch),taiko?loadTaiko59():null]).then(([plan])=>{if(epoch!==playEpoch84||token!==taikoPlayToken1438)return;recordedPlan14315=plan;playNotes(notes,label,offset,taikoPrepared||taiko,true,false,false,startPaused)}).catch(e=>{if(epoch===playEpoch84&&token===taikoPlayToken1438){recordedPlan14315=new Map();playNotes(notes,label,offset,taikoPrepared,true,false,false,startPaused)}});return;}if(!taikoPrepared&&$('engine').value!=='fm'&&taikoPCM59?.ctx!==ac&&notes.some(n=>!isDrum(n.ch)&&(overrides[n.ch]??n.program)===116)){const epoch=playEpoch84,token=++taikoPlayToken1438;$('status').textContent='PCM · 태고 준비 중';loadTaiko59().then(ok=>{if(epoch!==playEpoch84||token!==taikoPlayToken1438)return;playNotes(notes,label,offset,true,pcmPrepared,false,false,startPaused)});return;}if(jelly&&!spookyPrepared&&ac&&jellyFinal05.needs(notes)){const epoch=playEpoch84,token=++taikoPlayToken1438;$('status').textContent='SPOOKY LEAD / PREPARING PCM';const finish=()=>{if(epoch!==playEpoch84||token!==taikoPlayToken1438)return;playNotes(notes,label,offset,taikoPrepared,pcmPrepared,true,false,startPaused);};jellyFinal05.prepare(notes,(done,count)=>{if(epoch===playEpoch84&&token===taikoPlayToken1438)$('status').textContent='SPOOKY LEAD / PCM '+done+' / '+count;}).then(ok=>{if(ok)finish();}).catch(e=>{console.warn('Spooky lead PCM preparation:',e);finish();});return;}clearTimeout(idleCache70);const drumProfile=touhouEnabled06(notes);if(!drumProfile){touhouReady06=null;}else if(!drumsPrepared&&ac&&notes.some(n=>isDrum(n.ch))&&!(touhouReady06?.notes===notes&&touhouReady06.ctx===ac&&touhouReady06.profile===drumProfile)){const epoch=playEpoch84,token=++taikoPlayToken1438;$('status').textContent='PCM · 드럼 준비 중';const finish=()=>{if(epoch===playEpoch84&&token===taikoPlayToken1438)playNotes(notes,label,offset,taikoPrepared,pcmPrepared,spookyPrepared,true,startPaused);};prepareTouhou06(notes,drumProfile,epoch).then(ok=>{if(ok)finish();}).catch(e=>{console.warn('Touhou PCM preparation:',e);if(epoch===playEpoch84){touhouReady06=null;finish();}});return;}++taikoPlayToken1438;markChannels79(notes);clearTimeout(idleCache70);if(queue21){showWork21(queue21);if(!window.fonicaMobileClean)field13(queue21,notes)}if(window.pc98Mobile282==='ultra'||window.pc98Mobile282==='balanced')return ultra282(notes,label,offset,startPaused);if(window.pc98Mobile282==='render'){if(notes.originalDrumKey83==='lib_th17_3'&&overrides[3]==null&&notes.some(n=>n.ch===3&&n.program===87))return ultra282(notes,label,offset,startPaused);return prerender282(notes,label,offset,startPaused);}if(!notes.length)throw Error('No supported notes found');setBalance184(notes);refresh23(notes);session={notes,label};applyModule27(notes);guitarStatus1434();total=notes.reduce((m,n)=>Math.max(m,n.time+n.d),0);offset=Math.max(0,Math.min(total,offset));let i=notes.findIndex(n=>n.time>=offset);if(i<0)i=notes.length;let warmIndex=i;late20=0;maxLate20=0;reduced21=0;dropped16=0;const warmStart=performance.now();while(warmIndex<notes.length&&notes[warmIndex].time<offset+3&&performance.now()-warmStart<12){warmNote20(notes[warmIndex++]);}const quickJellyStart=notes.originalDrumKey83==='lib_th17_3'&&offset===0;
const startDelay=window.fonicaMobileClean?.75:window.pc98Lite128?.85:quickJellyStart?.30:.34;
let start=ac.currentTime+startDelay-offset;started=start;eventIndex=i;mode='music';paused=startPaused;$('status').textContent=label;$('pauseResume').textContent=paused?'▶ RESUME':'Ⅱ PAUSE';if(offset>0)for(const n of notes){if(n.time>=offset)break;if(!isDrum(n.ch)&&n.time+n.d>offset)tone(n.ch,n.n,Math.max(.03,n.time+n.d-offset),n.v*(n.yokaiMelody286?1.77827941:1),start+offset,n.program,n.pan,n.expressionData?{...n.expressionData,time:offset,originalTime:n.time,rawV:n.rawV*(n.yokaiMelody286?1.77827941:1)}:null);}adaptive1436=0;adaptiveClean1436=0;adaptiveLast1436=performance.now();let lastPump83=-1,nextResumeAt=0,catchingUp=false;const pump58=()=>{if(paused||mode!=='music'||haspBgPump58!==pump58)return;if(ac.state!=='running'){
 // A suspended context also stops the worklet clock. Let the timer recover it
 // only for active playback, respecting the background preference and pause.
 if(!document.hidden)recoverAudio101();
 else if($('haspBg58')?.checked&&performance.now()>=nextResumeAt){
  nextResumeAt=performance.now()+2000;
  recoverAudio101();
 }
 return;
}const now83=ac.currentTime;if(now83===lastPump83&&i<notes.length)return;const gap83=lastPump83<0?0:now83-lastPump83;lastPump83=now83;adaptiveTick1436(gap83,i<notes.length?start+notes[i].time-now83:2);const minimumHeadroom=window.fonicaMobileClean?.018:-.035;
const firstPendingTime=i<notes.length?start+notes[i].time:Infinity;
 if(!window.fonicaMobileClean&&now83-firstPendingTime>.25)catchingUp=true;
 if(firstPendingTime>=now83)catchingUp=false;
 if(!catchingUp&&firstPendingTime<now83+minimumHeadroom){
 // Re-anchor once per pump. Leave already scheduled voices alone.
 const recoveryLead=window.fonicaMobileClean?.12:.035;
 start=now83+recoveryLead-notes[i].time;
 started=start;
 fonicaRecover83At=performance.now();
 window.pc98AudioPriority14342=fonicaRecover83At+150;
}fade94Sync();let t=ac.currentTime-start;try{const headroom14342=i<notes.length?start+notes[i].time-ac.currentTime:3;const pcForeground=!window.fonicaMobileClean&&!window.pc98Lite128&&!document.hidden;const urgent14342=headroom14342<(pcForeground?.65:.75);if(urgent14342)window.pc98AudioPriority14342=performance.now()+70;const pumpStart=performance.now(),deadline=pumpStart+(window.fonicaMobileClean?(urgent14342?14:8):catchingUp?12:urgent14342?15:6),lookahead=horizon58(gap83>.10?2.5:2.1,3.8);const budget=queueBudget58(),safeUntil=t+minLead58();
let processed=0;
while(i<notes.length&&notes[i].time<=t+lookahead){
 if(voices.length>=budget&&notes[i].time>safeUntil)break;
if(window.fonicaMobileClean&&start+notes[i].time<ac.currentTime+.008){window.pc98AudioPriority14342=performance.now()+150;break;}if(!catchingUp&&!window.fonicaMobileClean&&processed&&start+notes[i].time<ac.currentTime-.035)break;const n=notes[i++];processed++;eventIndex=i;const lateness=ac.currentTime-(start+n.time);if(lateness>.015){late20++;maxLate20=Math.max(maxLate20,lateness);}try{
 const missed=catchingUp?Math.max(0,lateness):0;
 if(missed>0&&(missed>=n.d-.02||(isDrum(n.ch)&&missed>.08))){dropped16++;}
 else{
  const boost=n.yokaiMelody286?1.77827941:1;
  const ex=n.expressionData;
  const expression=ex?{...ex,rawV:n.rawV*boost}:null;
  if(missed>0&&expression?.lane){expression.originalTime=ex.time;expression.time=ex.time+missed;}
  tone(n.ch,n.n,Math.max(.03,n.d-missed),n.v*boost,Math.max(ac.currentTime+.002,start+n.time),n.program,n.pan,expression);
 }
}catch(e){diag181.errors++;diag181.last=String(e.message||e);dropped16++;}if(performance.now()>deadline)break;}if((pcForeground||window.fonicaMobileClean)&&performance.now()-pumpStart>12)window.pc98AudioPriority14342=performance.now()+(window.fonicaMobileClean?150:70);warmIndex=Math.max(warmIndex,i);let warmCount14345=0;const warmDeadline46=Math.min(deadline,performance.now()+2);while(voices.length<budget&&!ecoPlaybackPressure()&&warmCount14345++<(pcForeground||window.fonicaMobileClean?1:2)&&(!(pcForeground||window.fonicaMobileClean)||cacheBytes<.8*(+$('cache17').value||24)*1048576)&&!urgent14342&&!away58&&(!notes[i]||start+notes[i].time>ac.currentTime+(window.fonicaMobileClean?1.1:.85))&&performance.now()>=(window.pc98VisualResumeAt||0)&&!window.pc98Lite128&&warmIndex<notes.length&&notes[warmIndex].time<t+3&&performance.now()<warmDeadline46&&(!notes[i]||notes[i].time>t+.22)){warmNote20(notes[warmIndex++]);}if(i===notes.length&&t>total+.8){const ended=queue21;stopAll();if(looping){window.haspLoop70=(window.haspLoop70||0)+1;playNotes(notes,label)}else advance21(ended)}}catch(e){diag181.errors++;diag181.last=String(e.message||e);stopAll();$('status').textContent='PLAYBACK ERROR: '+diag181.last;}};haspBgPump58=pump58;window.fonicaCycle14=window.fonicaMobileClean?25:20;timer=setInterval(()=>foregroundTick58(pump58),window.fonicaCycle14);haspBgInit58();haspBgSync58();pump58();}
function timeFmt(t){t=Math.max(0,Number.isFinite(t)?t:0);return String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');}
let dragging=false;function text46(el,value){if(el.textContent!==value)el.textContent=value}function liveTextMobile(el,value){text46(el,value);}
function updateTransport(elapsed){fade94Sync();const title26=mode?(nowMeta.title||'—'):'곡을 선택해 주세요',label26=mode?(paused?'PAUSED':'NOW PLAYING'):'READY';const name26=$('nowPlaying26Title'),state26=$('nowPlaying26Label');if(name26.textContent!==title26)name26.textContent=title26;if(state26.textContent!==label26)state26.textContent=label26;let dur=mode==='file'&&audio?audio.duration:mode==='music'?total:0;const seek=$('seek');seek.disabled=!(Number.isFinite(dur)&&dur>0);seek.max=Number.isFinite(dur)&&dur>0?dur:1;if(!dragging)seek.value=Math.min(+seek.max,elapsed);text46($('positionRead'),timeFmt(dragging?+seek.value:elapsed)+' / '+timeFmt(dur));const ct21=$('cdTrack21'),cr21=$('cdRemain21'),cp21=$('cdProgress21'),pos21=dragging?+seek.value:elapsed,idx21=$('demoChoice').selectedIndex;text46(ct21,(mode==='music'&&queue21?'TRACK '+String(idx21+1).padStart(2,'0'):'TRACK --')+' · '+(paused?'PAUSE':mode?'PLAY':'READY'));text46(cr21,'REMAIN '+(Number.isFinite(dur)&&dur>0?'-'+timeFmt(Math.max(0,dur-pos21)):'--:--'));cp21.style.transform='scaleX('+Math.max(0,Math.min(1,Number.isFinite(dur)&&dur>0?pos21/dur:0))+')';text46($('songHeader'),(paused?'PAUSED':mode?'PLAYING':'READY')+'.... MUSIC FILE');$('transportLamp').style.animationPlayState=mode&&!paused?'running':'paused';}
function seekTo(t){if(mode==='file'&&audio&&Number.isFinite(audio.duration)){audio.currentTime=Math.max(0,Math.min(t,audio.duration));return;}if(mode!=='music'||!session)return;const {notes,label}=session,wasPaused=paused;t=Math.max(0,Math.min(total,Number.isFinite(t)?t:0));stopAll(wasPaused);playNotes(notes,label,t,false,false,false,false,wasPaused);if(wasPaused){paused=true;ac.suspend().catch(()=>{});$('pauseResume').textContent='▶ RESUME';}}
$('pauseResume').onclick=async()=>{if(!ac||!mode)return;paused=!paused;if(paused){haspBgSync58();if(audio)audio.pause();await ac.suspend();}else{await ac.resume();haspBgSync58();if(audio)audio.play().catch(e=>$('status').textContent=e.message);}$('pauseResume').textContent=paused?'▶ RESUME':'Ⅱ PAUSE';};
$('seek').oninput=()=>{dragging=true;};$('seek').onchange=()=>{dragging=false;seekTo(+$('seek').value);};$('rewind').onclick=()=>seekTo((audio?audio.currentTime:ac?ac.currentTime-started:0)-10);$('forward').onclick=()=>seekTo((audio?audio.currentTime:ac?ac.currentTime-started:0)+10);
$('room').oninput=()=>{$('roomRead').textContent=$('room').value+'%';if(roomGain)roomGain.gain.setTargetAtTime(+$('room').value/100*processorRoom2026,ac.currentTime,.04);};
for(let ch=0;ch<21;ch++){if(isDrum(ch))continue;const l=document.createElement('label'),sel=document.createElement('select');l.textContent=names[ch];sel.add(new Option('AUTO / MIDI','auto'));GM_NAMES.forEach((n,i)=>sel.add(new Option(String(i+1).padStart(3,'0')+' '+n,String(i))));sel.onchange=()=>{overrides[ch]=sel.value==='auto'?null:+sel.value;legatoHistory[ch]=null;};l.append(sel);$('channelOverrides').append(l);}
$('resetOverrides').onclick=()=>{overrides.fill(null);legatoHistory.fill(null);$('channelOverrides').querySelectorAll('select').forEach(x=>x.value='auto');};

queueVisual14341();

const auditionPrograms=[['PIANO',0],['STRINGS',48],['SYNTH STRINGS',50],['TRUMPET / ROMANTIC STYLE',56],['BRASS SECTION',61],['FRENCH HORN',60],['BASS',33],['SYNTH LEAD',81],['FLUTE',73],['ORGAN',19],['GUITAR',25]];
function audition(label,program,drum){try{init();stopAll();mode='patch';started=ac.currentTime;let t=started+.08;setNowPlaying({file:'INSTRUMENT TEST',title:label,composer:'—',arranger:'OPNA Studio',memo:'Single instrument audition'});$('status').textContent=label+' TEST';let ch=drum===undefined?0:drumChannel(drum);let oldMute=mute[ch],oldSolo=solo[ch],hadSolo=solo.some(Boolean);if(oldMute||(hadSolo&&!oldSolo)){$('status').textContent+=' / 채널 MUTE 또는 SOLO 해제 필요';}if(drum!==undefined){[0,.28,.56,.84].forEach((dt,i)=>drumTone(ch,drum,.09+i*.015,t+dt));}else{if(program===56)$('tpMode').value='romantic';auditioning=true;try{(program>=32&&program<=39?[28,33,36,40]:[60,64,67,72]).forEach((n,i)=>tone(ch,n,sustainedString(program)?(i===3?1.6:.55):(i===3?1.25:.30),.105,t+i*(sustainedString(program)?.55:.38),program,0));}finally{auditioning=false;}}}catch(e){$('status').textContent=e.message;}}
for(const p of extendedPrograms)if(!auditionPrograms.some(x=>x[1]===p))auditionPrograms.push([GM_NAMES[p].toUpperCase(),p]);
for(const [label,program] of auditionPrograms){let b=document.createElement('button');b.textContent=label;b.onclick=()=>audition(label,program);$('testButtons').append(b);}
for(const [label,n] of [['KICK',36],['SNARE',38],['TOP / CYMBAL',49],['CLOSED HH',42],['OPEN HH',46],['TOM',45],['RIM',37]]){let b=document.createElement('button');b.textContent=label;b.onclick=()=>audition(label,undefined,n);$('testButtons').append(b);}

let drumSum=null,drumCompressor=null,drumDry=null,drumWet=null;
function updateDrumComp(){if(!drumCompressor)return;const t=ac.currentTime,on=$('drComp').checked;drumCompressor.threshold.setTargetAtTime(+$('drThreshold').value,t,.02);drumCompressor.ratio.setTargetAtTime(+$('drRatio').value,t,.02);drumDry.gain.setTargetAtTime(on?.65:1,t,.02);drumWet.gain.setTargetAtTime(on?.45:0,t,.02)}
for(const id of ['drComp','drThreshold','drRatio'])$(id).oninput=()=>{$('drThresholdRead').textContent=$('drThreshold').value+' dB';updateDrumComp()};
window.fonicaDisplayTime14360=(withLoad=false)=>{const elapsed=mode==='file'&&audio?audio.currentTime:mode?Math.max(0,(ac?.currentTime??0)-started):0;let load;if(withLoad){let count=0,now=ac?.currentTime||0;for(let i=0;i<live.length;i++)if(audible(i))for(const n of live[i])if(n.start<=now&&(n.visualUntil??n.end)>now)count++;load=Math.min(999,count*6+voices.length*3);}return {elapsed,clock:Math.floor(elapsed*(ac?.sampleRate||44100))%100000000,mode,paused,voices:voices.length,fps:Math.round(fpsVal),load};};
const fftScratchL=new Uint8Array(2048),fftScratchR=new Uint8Array(2048),rmsScratch=new WeakMap();let cacheBytes=0;let idleCache70=0;function scheduleCache70(){clearTimeout(idleCache70);idleCache70=setTimeout(()=>{if(mode||voices.length||auditioning||lockedPCM14315.size||recordedPending143.size)return;touhouReady06=null;const target=2*1048576;while(cacheBytes>target&&decodedSamples.size){const k=firstEvictablePCM14341();if(k===undefined)break;evictPCM14360(k);}drumSamples.clear();taikoPCM59=null;taikoCache35=null;},5000);}function firstEvictablePCM14341(){for(const k of decodedSamples.keys())if(!lockedPCM14315.has(k))return k;}function trimCache181(){const limit=(+$('cache17').value||12)*1048576;while(cacheBytes>limit&&decodedSamples.size){const k=firstEvictablePCM14341();if(k===undefined)break;evictPCM14360(k)}}
let mostRecentPCM46;
function evictPCM14360(key){const b=decodedSamples.get(key);if(!b)return false;cacheBytes-=b.length*b.numberOfChannels*4;decodedSamples.delete(key);sfKeys16.delete(key);if(mostRecentPCM46===key)mostRecentPCM46=undefined;return true;}
function cachedPCM98(key){
 const buffer=decodedSamples.get(key);
 if(buffer&&mostRecentPCM46!==key){
  decodedSamples.delete(key);
  decodedSamples.set(key,buffer);
  mostRecentPCM46=key;
 }
 return buffer;
}
function cachePCM(key,b){if(decodedSamples.has(key))return;const bytes=b.length*b.numberOfChannels*4;const limit=(+$('cache17').value||12)*1048576;if(bytes>limit)return;while(cacheBytes+bytes>limit&&decodedSamples.size){const k=firstEvictablePCM14341();if(k===undefined)return;evictPCM14360(k)}if(cacheBytes+bytes>limit)return;decodedSamples.set(key,b);mostRecentPCM46=key;cacheBytes+=bytes}
let pitchTargets=null;function capturePitch(o){if(pitchTargets&&o.detune)pitchTargets.add(o.detune)}
function expressiveVoice(ch,n,d,v,t,program,mpan,ex){const lane=ex.lane,offset=ex.time;let lo=0,hi=lane.length;while(lo<hi){const mid=(lo+hi)>>1;if(lane[mid].time<=offset)lo=mid+1;else hi=mid}let initial=lane[Math.max(0,lo-1)],original=initial;if(ex.originalTime!==undefined){let a=0,b=lane.length;while(a<b){let m=(a+b)>>1;if(lane[m].time<=ex.originalTime)a=m+1;else b=m}original=lane[Math.max(0,a-1)]}const ratio=Math.max(.001,original.gain),bus=buses[ch],basePan=mpan??0;
 // A pitch wheel stream should not schedule volume and pan automation.
 const changes={gain:[],pan:[],bend:[],mod:[]};
 let prev=initial;
 for(let i=lo;i<lane.length&&lane[i].time<offset+d;i++){
  const e=lane[i];
  if(e.gain!==prev.gain)changes.gain.push(e);
  if(e.pan!==prev.pan)changes.pan.push(e);
  if(e.bend!==prev.bend)changes.bend.push(e);
  if(e.mod!==prev.mod)changes.mod.push(e);
  prev=e;
 }
 const aux=[];
 let input=bus;
 const panOf=e=>Math.max(-1,Math.min(1,(e.pan??basePan)-basePan));
 if(panOf(initial)||changes.pan.length){
  const pan=ac.createStereoPanner();pan.pan.value=panOf(initial);
  for(const e of changes.pan)pan.pan.setTargetAtTime(panOf(e),t+e.time-offset,.01);
  pan.connect(input);input=pan;aux.push(pan);
 }
 if(initial.gain!==ratio||changes.gain.length){
  const g=ac.createGain();g.gain.value=initial.gain/ratio;
  for(const e of changes.gain)g.gain.setTargetAtTime(e.gain/ratio,t+e.time-offset,.008);
  g.connect(input);input=g;aux.push(g);
 }
 const targets=new Set();pitchTargets=targets;buses[ch]=input;
 try{baseTone(ch,n,d,v||((ex.rawV??.08)*.001),t,program,mpan)}
 finally{buses[ch]=bus;pitchTargets=null}
 const end=t+d+(sustainedString(program)?.50:.30);
 for(const param of targets){
  const base=param.value;param.setValueAtTime(base+initial.bend,t);
  for(const e of changes.bend)param.setTargetAtTime(base+e.bend,t+e.time-offset,.004);
 }
 const spooky=program===87&&jellyLeadActive143(ch,program)?jellySpookyProfile143:null;
 if(targets.size&&(!spooky||initial.mod!==40||changes.mod.length)&&(initial.mod||changes.mod.length)){
  const modDepth=spooky?spooky.pitchDepthSemitones*100:35;
  const lfo=ac.createOscillator(),depth=ac.createGain();
  lfo.frequency.value=spooky?.lfoRateHz??5.4;depth.gain.value=initial.mod/127*modDepth;
  lfo.connect(depth);for(const param of targets)depth.connect(param);
  for(const e of changes.mod)depth.gain.setTargetAtTime(e.mod/127*modDepth,t+e.time-offset,.01);
  lfo.start(t);lfo.stop(end);registerVoices14360(lfo);
  lfo.onended=()=>{forget21(lfo);lfo.disconnect();depth.disconnect()};
 }
 // Do not cut off a release tail at the end of its modulation.
 if(aux.length)retireAux84(end+1,aux);
}


function bandMax(a,l,h){let m=0;for(let i=l;i<h;i++)if(a[i]>m)m=a[i];return m}
function needsExpression(ex,d){if(!ex?.lane?.length)return false;const lane=ex.lane,t=ex.time;let lo=0,hi=lane.length;while(lo<hi){const m=(lo+hi)>>1;if(lane[m].time<=t)lo=m+1;else hi=m}const q=lane[Math.max(0,lo-1)];if(q.bend||q.mod||ex.originalTime!==undefined)return true;for(let i=lo;i<lane.length&&lane[i].time<=t+d;i++){const e=lane[i];if(e.bend!==q.bend||e.mod!==q.mod||e.gain!==q.gain||e.pan!==q.pan)return true}return false}
function classicDemo(id){const a=[];const add=(ch,n,time,d,v,program)=>a.push({ch,n,time,d,v,program});if(id==='bach'){const bars=[[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76],[60,64,69,76,81],[60,62,66,69,74],[59,62,67,74,79],[59,60,64,67,72]];bars.forEach((b,i)=>{[0,1,2,3,4,2,3,4,0,1,2,3,4,2,3,4].forEach((k,j)=>add(0,b[k],(i*16+j)*.155,.28,.09,0))});}else{const melody=[64,64,65,67,67,65,64,62,60,60,62,64,64,62,62,64,64,65,67,67,65,64,62,60,60,62,64,62,60,60];let t=0;melody.forEach((n,i)=>{const dur=[14,29].includes(i)?.8:.4;add(0,n,t,dur*.94,.105,56);if(i%4===0){const bass=[48,48,55,48,48,48,55,48][Math.floor(i/4)%8];add(1,bass-12,t,1.5,.08,33);add(2,bass+12,t,1.5,.045,48)}t+=dur});}return a.sort((x,y)=>x.time-y.time)}

const libraryTitles={"th07_04":"遠野幻想物語 | 토노 환상 이야기","th19_1s":"世界は可愛く出来ている | 세계는 귀엽게 만들어져 있다","yokai2":"YO-KAI Disco | 요괴 디스코","pristine":"始原のビート ～ Pristine Beat | 시원의 비트","voile":"ヴワル魔法図書館 | 브와르 마법도서관","locked":"ラクトガール ～ 少女密室 | 락드 걸 ~ 소녀밀실","eyes":"狂気の瞳 ～ Invisible Full Moon | 광기의 눈동자","asia":"プレインエイジア | 플레인 아시아","lunar":"月時計 ～ ルナ・ダイアル | 달시계 ~ 루나 다이얼","necro":"ネクロファンタジア | 네크로 판타지아","dream":"少女綺想曲 ～ Dream Battle | 소녀기상곡","border":"幽雅に咲かせ、墨染の桜 | 유아하게 피어라, 묵염의 벚꽃","septette":"亡き王女の為のセプテット | 죽은 왕녀를 위한 셉텟","owen":"U.N.オーエンは彼女なのか？ | U.N. 오웬은 그녀인가?","romantic":"Romantic Children | 로맨틱 칠드런","fall":"フォールオブフォール ～ 秋めく滝 | 폴 오브 폴 ~ 가을빛 폭포","history":"千年幻想郷 ～ History of the Moon | 천년환상향","phantom":"幽霊楽団 ～ Phantom Ensemble | 유령악단","native":"ネイティブフェイス | 네이티브 페이스","gods":"神々が恋した幻想郷 | 신들이 사랑한 환상향","spark":"恋色マスタースパーク | 사랑색 마스터 스파크","apple":"Bad Apple!! | 배드 애플!!","alien":"平安のエイリアン | 헤이안의 에일리언","idol":"偶像に世界を委ねて | 우상에 세계를 맡기고","broken75":"砕月 (萃夢想) | 쇄월 (췌몽상)","broken105":"砕月 (緋想天) | 쇄월 (비상천)","cirno":"おてんば恋娘 | 말괄량이 연랑","meiji":"明治十七年の上海アリス | 메이지 17년의 상하이 앨리스","flower":"フラワリングナイト | 플라워링 나이트","doll":"人形裁判 | 인형재판","ancient":"東方妖々夢 ～ Ancient Temple | 동방요요몽","hiroari":"広有射怪鳥事 ～ Till When? | 히로아리 괴조를 쏘다","voyage":"ヴォヤージュ1969 | 보야주 1969","extend":"エクステンドアッシュ | 익스텐드 애쉬","cage":"シンデレラケージ | 신데렐라 케이지","deaf":"もう歌しか聞こえない | 이제 노래밖에 들리지 않아","th10_2":"人恋し神様 ～ Romantic Fall | 사람을 그리워하는 신","th10_3":"稲田姫様に叱られるから | 이나다 공주님께 혼나니까","th10_4":"厄神様の通り道 ～ Dark Road | 액신님의 통행로","th10_5":"運命のダークサイド | 운명의 다크사이드","th10_7":"芥川龍之介の河童 ～ Candid Friend | 아쿠타가와 류노스케의 캇파","th10_9":"妖怪の山 ～ Mysterious Mountain | 요괴의 산","th10_11":"信仰は儚き人間の為に | 신앙은 덧없는 인간을 위해","th10_12":"御柱の墓場 ～ Grave of Being | 온바시라의 묘지","th10_13":"神さびた古戦場 ～ Suwa Foughten Field | 신성한 옛 전장","th10_14":"明日ハレの日、ケの昨日 | 내일은 특별한 날, 어제는 평범한 날","th11_3":"封じられた妖怪 ～ Lost Place | 봉인된 요괴","th11_5":"緑眼のジェラシー | 녹안의 질투","th11_7":"華のさかづき大江山 | 꽃의 술잔 오에야마","th11_8":"ハートフェルトファンシー | 하트펠트 팬시","th11_9":"少女さとり ～ 3rd eye | 소녀 사토리","th11_10":"廃獄ララバイ | 폐옥 럴러바이","th11_11":"死体旅行 ～ Be of good cheer! | 시체여행","th11_13":"霊知の太陽信仰 ～ Nuclear Fusion | 영지의 태양신앙","th11_14":"ラストリモート | 라스트 리모트","th11_15":"ハルトマンの妖怪少女 | 하르트만의 요괴소녀","th13_2":"死霊の夜桜 | 사령의 밤벚꽃","th13_3":"ゴーストリード | 고스트 리드","th13_5":"門前の妖怪小娘 | 문 앞의 요괴 소녀","th13_7":"リジッドパラダイス | 리지드 파라다이스","th13_8":"デザイアドライブ | 디자이어 드라이브","th13_9":"古きユアンシェン | 오래된 위안셴","th13_11":"大神神話伝 | 오미와 신화전","th13_13":"聖徳伝説 ～ True Administrator | 쇼토쿠 전설","th13_15":"佐渡の二ッ岩 | 사도의 후타츠이와","th15_2":"忘れがたき、よすがの緑 | 잊기 어려운, 인연의 녹색","th15_3":"兎は舞い降りた | 토끼는 내려앉았다","th15_5":"九月のパンプキン | 9월의 펌프킨","th15_7":"永遠の春夢 | 영원의 춘몽","th15_9":"逆転するホイールオブフォーチュン | 역전하는 휠 오브 포춘","th15_10":"遥か３８万キロのボヤージュ | 머나먼 38만 킬로의 보야주","th15_11":"星条旗のピエロ | 성조기의 피에로","th15_12":"故郷の星が映る海 | 고향 별이 비치는 바다","th15_13":"ピュアヒューリーズ ～ 心の在処 | 퓨어 퓨리즈 ~ 마음의 소재","th15_14":"見た事も無い悪夢の世界 | 본 적도 없는 악몽의 세계","th15_15":"パンデモニックプラネット | 판데모닉 플래닛","th12_13":"感情の摩天楼 ～ Cosmic Mind | 감정의 마천루","th14_11":"リバースイデオロギー | 리버스 이데올로기","th14_13":"輝く針の小人族 ～ Little Princess | 빛나는 바늘의 소인족","th16_11":"クレイジーバックダンサーズ | 크레이지 백댄서즈","th16_15":"秘神マターラ ～ Hidden Star in All Seasons | 비신 마타라","th18_13":"あの賑やかな市場は今どこに ～ Immemorial Marketeers | 그 활기찬 시장은 지금 어디에","th7_16":"少女幻葬 ～ Necro-Fantasy | 소녀환장","th7_6":"ブクレシュティの人形師 | 부쿠레슈티의 인형사","broken75alt":"砕月 (別採譜) | 쇄월 (별도 채보)"}, libraryKey='pc98-v13-midi-library';
// Korean-first titles are independent from source filenames and work names.
const koreanTitleOverrides14384=Object.freeze({"th17_3":["젤리 스톤","ジェリーストーン","Jelly Stone"],"broken75alt":["쇄월 (별도 채보)","砕月 (別採譜)"],"moon":["달까지 닿아라, 불사의 연기","月まで届け、不死の煙","Reach for the Moon, Immortal Smoke"],"tea":["상하이 홍차관","上海紅茶館","Chinese Tea"],"princess":["죽취비상","竹取飛翔","Lunatic Princess"],"suimusou":["췌몽상","萃夢想"],"bach":["Prelude in C major, BWV 846"],"beethoven":["Ode to Joy"],"bigblue":["Big Blue (F-ZERO GX)"],"sparkmandrill":["Spark Mandrill"],"deathglamour":["Death by Glamour"],"chronotrigger":["Chrono Trigger"],"satcafe":["위성 카페테라스","衛星カフェテラス","Satellite Café Terrace"],"wheelchair":["휠체어의 미래우주","車椅子の未来宇宙","The Wheelchair's Future in Space"],"farside":["달의 저편","向こう側の月","The Far Side of the Moon"],"demystify":["Demystify Feast"],"torifune":["위성 토리후네","衛星トリフネ","Satellite TORIFUNE"],"egoist":["오늘 밤은 표일한 에고이스트","今宵は飄逸なエゴイスト(Live ver)","Egoistic Flowers."],"sleepless":["동쪽 나라의 잠들지 않는 밤","東の国の眠らない夜","Sleepless Night of the Eastern Country"],"greenwich":["천공의 그리니치","天空のグリニッジ","Greenwich in the Sky"],"innocent":["동제","童祭","Innocent Treasures"],"hiroshige":["히로시게 36호","ヒロシゲ36号","Neo Super-Express"],"scarletdream":["홍루","紅楼","Eastern Dream"],"ancients":["이색연화접","二色蓮花蝶","Ancients"],"flawless":["천의무봉","天衣無縫","Flawless as Clothing of the Celestials"],"infinite":["신화 환상","神話幻想","Infinite Being"],"wonderland":["이상한 나라의 앨리스","不思議の国のアリス"],"th19_1s":["세계는 귀엽게 만들어져 있다","世界は可愛く出来ている"],"windgod":["풍신소녀 (쇼트 버전)","風神少女 (Short Version)"],"cage":["신데렐라 케이지","シンデレラケージ","Kagome-Kagome"],"th08_20":["유현의 단풍","幽玄の槭樹","Eternal Dream"],"doll":["인형재판 ~ 사람의 형상을 가지고 노는 소녀","人形裁判 ～ 人の形弄びし少女"],"extend":["익스텐드 애쉬 ~ 봉래인","エクステンドアッシュ ～ 蓬莱人"],"fusion_93_big_blue":["Big Blue (Mario Kart 8)"]});
function titleParts14384(value,fallback=''){
 const raw=String(value||'').replace(/^lib_/,'');
 const key=raw.startsWith('private143_')?({"fightman":"fusion_95_fightman","deantown":"fusion_92_dean_town","fuguestate":"fusion_92_fugue_state","teetime":"fusion_92_tee_time","sunnyside":"fusion_94_sunnyside_cruise","dolphin":"fusion_93_dolphin_shoals","superbell":"fusion_93_super_bell_subway","sunshine":"fusion_93_sunshine_airport","bigblue":"fusion_93_big_blue","mutecity":"fusion_93_mute_city","komugi":"th10_4","sweetmusic":"th10_4","icebhm23230":"th10_4","bun":"th10_4","bunhitok":"th10_2","bunfall":"fall","palto13":"th13_8","palto16":"th16_15","palto19":"th19_1s","paltoTohno":"th07_04"})[raw.slice(11)]||raw:raw;

 const clean=String(libraryTitles[key]||fallback||key).replace(/\s*\[(?:등록|미등록|저장됨|외부 MIDI \/ 미검증|REMOTE \/ TEST|재생 오류|중복 MIDI)\]\s*$/,'');
 const parts=koreanTitleOverrides14384[key];if(parts){
 const officialSubtitles={tea:'Chinese Tea',princess:'Lunatic Princess',egoist:'Egoistic Flowers.',innocent:'Innocent Treasures',hiroshige:'Neo Super-Express',scarletdream:'Eastern Dream',ancients:'Ancients',infinite:'Infinite Being',cage:'Kagome-Kagome',th08_20:'Eternal Dream'};
 if(key==='windgod')return {ko:'풍신소녀',jp:'風神少女'};
 return {ko:parts[0],jp:(parts[1]||'')+(officialSubtitles[key]?' ～ '+officialSubtitles[key]:'')};
 }
 const [a,b='']=clean.split(/\s*\|\s*/).map(x=>x.trim());
 if(key.startsWith('fusion_'))return {ko:a,jp:''};
 const hangul=s=>/[가-힣]/.test(s),japanese=s=>/[\u3040-\u30ff\u3400-\u9fff]/.test(s);
 // Keep titles originally written in Latin letters intact (including romanized album titles).
 if(a&&!hangul(a)&&!japanese(a)&&(/[A-Za-z]/.test(a)))return {ko:a,jp:''};
 let main=hangul(a)?a:hangul(b)?b:a,original=hangul(a)?b:a;
 if(!original||original===main)return {ko:main,jp:''};
 // The English subtitle is an original title component, not a translated duplicate.
 const chunks=original.split(/\s*[～~]\s*/);const jp=chunks.filter(japanese).join(' ～ '),en=chunks.filter(s=>!japanese(s)&&/[A-Za-z]/.test(s)).join(' ～ ');
 if(jp&&en){
   const suffix=main.match(/^(.*?)\s*[～~]\s*(.*)$/);
   if(suffix&&suffix[2].replace(/[.\s]+$/,'').toLowerCase()===en.replace(/[.\s]+$/,'').toLowerCase())main=suffix[1];
   return {ko:main,jp:jp+' ～ '+en};
 }
 return {ko:main,jp:original};
}
function displayTitle14384(value,fallback=''){const {ko,jp}=titleParts14384(value,fallback);return [ko,jp].filter(Boolean).join(' / ');}
const fonicaZun84={"moon":{"credit":"ZUN (archive attribution)","file":"18. Reach for the Moon, Immortal Smoke (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/18.%20Reach%20for%20the%20Moon%2C%20Immortal%20Smoke%20(ZUN).mid"},"princess":{"credit":"ZUN (archive attribution)","file":"15. Flight in the Bamboo Cutter ~ Lunatic Princess (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/15.%20Flight%20in%20the%20Bamboo%20Cutter%20~%20Lunatic%20Princess%20(ZUN).mid"},"tea":{"credit":"ZUN (archive attribution)","file":"6. Shanghai Scarlet Teahouse ~ Chinese Tea (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/6.%20Shanghai%20Scarlet%20Teahouse%20~%20Chinese%20Tea%20(ZUN).mid"},"th07_04":{"credit":"ZUN (archive attribution)","file":"4. The Fantastic Tales from Tono (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/7%20-%20Perfect%20Cherry%20Blossom/4.%20The%20Fantastic%20Tales%20from%20Tono%20(ZUN).mid"}};
const bundledLibrary=PC98_DATA["bundledLibrary"];
libraryTitles.th17_3="ジェリーストーン | 젤리 스톤";bundledLibrary.th17_3={"credit":"ryoya1295","file":"3. Jelly Stone (ryoya1295).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/17%20-%20Wily%20Beast%20and%20Weakest%20Creature/3.%20Jelly%20Stone%20(ryoya1295).mid","work":"동방귀형수","composer":"ZUN"};
libraryTitles.windgod="風神少女 (Short Version) | 풍신소녀";bundledLibrary.windgod={"credit":"Kanade_KND34","file":"11. Wind God Girl (Kanade_KND34).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/9%20-%20Phantasmagoria%20of%20Flower%20View/11.%20Wind%20God%20Girl%20(Kanade_KND34).mid","fallback":{"credit":"rongns_2","file":"11. Wind God Girl (rongns_2).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/9%20-%20Phantasmagoria%20of%20Flower%20View/11.%20Wind%20God%20Girl%20(rongns_2).mid"}};
bundledLibrary.th07_04=fonicaZun84.th07_04;
for(const [id,credit,path] of [["phantom","ZUN","1 - Shooter Games/7 - Perfect Cherry Blossom/9. Phantom Band ~ Phantom Ensemble (ZUN).mid"],["th10_2","hisaraito - ver. 2","1 - Shooter Games/10 - Mountain of Faith/2. A God That Misses People ~ Romantic Fall (hisaraito - ver. 2).mid"]]){const old=bundledLibrary[id];if(old){bundledLibrary[id]={credit,file:path.split("/").pop(),remoteMidi:"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/"+path.split("/").map(encodeURIComponent).join("/"),fallback:old};}}
Object.assign(bundledLibrary,{"bigblue":{"credit":"King Meteor (XG)","file":"FZGX_Big_Blue-KM.mid","remoteMidi":"https://www.vgmusic.com/new-files/FZGX_Big_Blue-KM.mid","work":"F-ZERO GX"},"sparkmandrill":{"credit":"Teck (XG)","file":"MMX1_sparkmandrill.mid","remoteMidi":"https://www.vgmusic.com/music/console/nintendo/snes/MMX1_sparkmandrill.mid","work":"록맨 X"},"deathglamour":{"credit":"Le Ruse Bird","file":"Death_by_Glamour.mid","remoteMidi":"https://www.vgmusic.com/music/computer/microsoft/windows/Death_by_Glamour.mid","work":"언더테일"},"chronotrigger":{"credit":"Spark","file":"02_Chrono_Trigger.mid","remoteMidi":"https://www.vgmusic.com/music/console/nintendo/snes/02_Chrono_Trigger.mid","work":"크로노 트리거"}});Object.assign(libraryTitles,{"bigblue":"Big Blue | F-ZERO GX","sparkmandrill":"Spark Mandrill | 록맨 X","deathglamour":"Death by Glamour | 언더테일","chronotrigger":"Chrono Trigger | 크로노 트리거"});
Object.assign(bundledLibrary,{"satcafe":{"credit":"hisaraito","file":"6. Satellite Café Terrace (hisaraito).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/4%20-%20Music%20CDs/ZUN's%20Music%20Albums/Magical%20Astronomy/6.%20Satellite%20Caf%C3%A9%20Terrace%20(hisaraito).mid","work":"대공마술"},"wheelchair":{"credit":"sweetmusic","file":"4. The Wheelchair's Future in Space (sweetmusic).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/4%20-%20Music%20CDs/ZUN's%20Music%20Albums/Magical%20Astronomy/4.%20The%20Wheelchair's%20Future%20in%20Space%20(sweetmusic).mid","work":"대공마술"},"farside":{"credit":"ryoya1295","file":"10. The Far Side of the Moon (ryoya1295).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/4%20-%20Music%20CDs/ZUN's%20Music%20Albums/Magical%20Astronomy/10.%20The%20Far%20Side%20of%20the%20Moon%20(ryoya1295).mid","work":"대공마술"},"demystify":{"credit":"hisaraito","file":"5. Demystify Feast (hisaraito).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/4%20-%20Music%20CDs/ZUN's%20Music%20Albums/Magical%20Astronomy/5.%20Demystify%20Feast%20(hisaraito).mid","work":"대공마술"},"torifune":{"credit":"feinbergmuso","file":"1. Satellite TORIFUNE (feinbergmuso).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/4%20-%20Music%20CDs/ZUN's%20Music%20Albums/Trojan%20Green%20Asteroid/1.%20Satellite%20TORIFUNE%20(feinbergmuso).mid","work":"조선유적"}});Object.assign(libraryTitles,{"satcafe":"위성 카페테라스 | 대공마술","wheelchair":"휠체어의 미래우주 | 대공마술","farside":"달의 저편 | 대공마술","demystify":"Demystify Feast | 대공마술","torifune":"위성 토리후네 | 조선유적"});
Object.assign(bundledLibrary,{"egoist":{"credit":"ShinkoNet","file":"Tonight Stars an Easygoing Egoist (Live ver.) ~ Egoistic Flowers (ShinkoNet).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/3%20-%20Fighting%20Games/15.5%20-%20Antinomy%20of%20Common%20Flowers/37.%20Tonight%20Stars%20an%20Easygoing%20Egoist%20(Live%20ver.)%20~%20Egoistic%20Flowers%20(ShinkoNet).mid","work":"빙의화"},"sleepless":{"credit":"Hasaraito","file":"Sleepless Night of the Eastern Country (Hasaraito).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/2%20-%20Spin-offs/9.5%20-%20Shoot%20the%20Bullet/4.%20Sleepless%20Night%20of%20the%20Eastern%20Country%20(Hasaraito).mid","work":"문화첩"},"greenwich":{"credit":"ryoya1295","file":"Greenwich in the Sky (ryoya1295).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/4%20-%20Music%20CDs/ZUN's%20Music%20Albums/Magical%20Astronomy/2.%20Greenwich%20in%20the%20Sky%20(ryoya1295).mid","work":"대공마술"},"innocent":{"credit":"SONARLE","file":"Kid's Festival ~ Innocent Treasures (SONARLE).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/4%20-%20Music%20CDs/ZUN's%20Music%20Albums/Changeability%20of%20Strange%20Dream/1.%20Kid's%20Festival%20~%20Innocent%20Treasures%20(SONARLE).mid","work":"몽위과학세기"},"hiroshige":{"credit":"KR.Palto47","file":"Hiroshige No.36 ~ Neo Super-Express (KR.Palto47 - SD20-80-90 Native).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/4%20-%20Music%20CDs/ZUN's%20Music%20Albums/Retrospective%2053%20minutes/1.%20Hiroshige%20No.36%20~%20Neo%20Super-Express%20(KR.Palto47%20-%20SD20-80-90%20Native).mid","work":"묘유동해도"},"scarletdream":{"credit":"ZUN","file":"Scarlet Tower ~ Eastern Dream... (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/17.%20Scarlet%20Tower%20~%20Eastern%20Dream...%20(ZUN).mid","work":"홍마향"},"ancients":{"credit":"ZUN","file":"Dichromatic Lotus Butterfly ~ Ancients (ZUN) (SC-88 Pro).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/7%20-%20Fan%20and%20Related%20Games/Related%20Games/Seihou%201%20-%20Shuusou%20Gyoku/18%20-%20Dichromatic%20Lotus%20Butterfly%20~%20Ancients%20(ZUN)%20(SC-88%20Pro).mid","work":"추상옥"},"flawless":{"credit":"adazakura","file":"Flawless as Clothing of the Celestials (adazakura - SD).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/3%20-%20Fighting%20Games/10.5%20-%20Scarlet%20Weather%20Rhapsody/14.%20Flawless%20as%20Clothing%20of%20the%20Celestials%20(adazakura%20-%20SD).mid","work":"비상천"},"infinite":{"credit":"unknown","file":"Legendary Illusion ~ Infinite Being (unknown).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/5%20-%20Mystic%20Square/15.%20Legendary%20Illusion%20~%20Infinite%20Being%20(unknown).mid","work":"괴기담"},"wonderland":{"credit":"ZUN","file":"Alice in wonderland (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/5%20-%20Mystic%20Square/16.%20Alice%20in%20wonderland%20(ZUN).mid","work":"괴기담"}});Object.assign(libraryTitles,{"egoist":"오늘 밤은 표일한 에고이스트 | 빙의화","sleepless":"동쪽 나라의 잠들지 않는 밤 | 문화첩","greenwich":"천공의 그리니치 | 대공마술","innocent":"동제 ~ Innocent Treasures | 몽위과학세기","hiroshige":"히로시게 36호 | 묘유동해도","scarletdream":"홍루 ~ Eastern Dream | 홍마향","ancients":"이색연화접 ~ Ancients | 추상옥","flawless":"천의무봉 | 비상천","infinite":"신화 환상 ~ Infinite Being | 괴기담","wonderland":"이상한 나라의 앨리스 | 괴기담"});
// Store only successfully parsed catalogue data. No playlist prefetch.
const saved12=new Set(),pending12=new WeakMap();
const local12=new Set(['tea','moon','princess','suimusou']);
// Bump this revision whenever bundled score data changes at an existing path.
const scoreRevision12='2026-12-26-r1';
const cacheKey12=x=>{
 const id=x?.remoteMidi||x?.path;
 return id&&!x.userImportedMidi?new URL('./.fonica-cache/'+encodeURIComponent(id),location.href).href:null;
};
const cache12=(async()=>{
 try{
  const c=await caches.open('fonica-scores-12');
  for(const req of await c.keys())saved12.add(req.url);
  return c;
 }catch{return null}
})();
function stored12(x){
 return !!x&&(!!x.data||saved12.has(cacheKey12(x))||stored12(x.fallback)||stored12(x.editionOld05));
}
function offline12(value){
 if(local12.has(value))return true;
 return value.startsWith('lib_')&&stored12(availableEntry1412(value.slice(4)));
}
async function remember12(x){
 const key=pending12.get(x),c=await cache12;
 if(!c||!key)return;
 try{
  await c.put(key,new Response(x.data,{headers:{'X-Fonica-Score-Revision':scoreRevision12}}));saved12.add(key);
  window.dispatchEvent(new Event('fonica-saved'));
 }catch{console.warn('Fonica: offline storage unavailable')}
}
async function loadSong85(entry){
 if(!entry||entry.data?.startsWith?.('TVRoZ')||entry.editionOld05)return readScore12(entry);
 const key=cacheKey12(entry),c=key&&await cache12;let cached=null;
 if(c&&saved12.has(key)){
  try{
   const response=await c.match(key);if(!response)throw Error('Missing cached MIDI');const data=await response.text();
   libraryValidate(b64ToBytes(data));cached={...entry,data};if(!entry.path||entry.remoteMidi||!navigator.onLine||response.headers.get('X-Fonica-Score-Revision')===scoreRevision12)return cached;
  }catch{saved12.delete(key);window.dispatchEvent(new Event('fonica-saved'))}
 }
 if(!navigator.onLine&&entry.fallback&&stored12(entry.fallback))return loadSong85(entry.fallback);
 let x;try{x=await readScore12(entry);}catch(error){if(cached)return cached;throw error;}
 if(c&&x&&key===cacheKey12(x))pending12.set(x,key);
 return x;
}
window.addEventListener('online',()=>{failedAuto1419.clear();failedMidiSources14384.clear()});
async function readScore12(entry){if(entry?.editionOld05)return loadEdition05(entry);if(!entry)throw Error('MIDI 데이터 없음');if(typeof entry.data==='string'&&entry.data.trim().startsWith('TVRoZ'))return entry;if(entry.remoteMidi){try{const r=await fetch(entry.remoteMidi,{cache:'force-cache',credentials:"omit",signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(10000):undefined});if(!r.ok)throw Error("원본 MIDI HTTP "+r.status);const a=new Uint8Array(await r.arrayBuffer());if(a.length<14||a.length>2097152||String.fromCharCode(...a.subarray(0,4))!=="MThd")throw Error("잘못된 원본 MIDI");let b="";for(let i=0;i<a.length;i+=8192)b+=String.fromCharCode(...a.subarray(i,i+8192));return {...entry,data:btoa(b)};}catch(error){if(entry.fallback)return loadSong85(entry.fallback);throw error;}}if(!entry.path)throw Error('MIDI 데이터 없음');const response=await fetch(entry.path,{cache:'no-cache'});if(!response.ok)throw Error('MIDI HTTP '+response.status);const data=await response.json();if(data.encoding==='gzip-base64'&&typeof data.gzip==='string'){const packed=Uint8Array.from(atob(data.gzip),c=>c.charCodeAt(0));const raw=new Uint8Array(await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());libraryValidate(raw);if(data.bytes!==raw.length)throw Error('내장 MIDI 크기 불일치');if(data.sha256&&globalThis.crypto?.subtle){const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),x=>x.toString(16).padStart(2,'0')).join('');if(hash!==data.sha256)throw Error('내장 MIDI 체크섬 불일치');}return {...entry,data:libraryEncode(raw)};}if(typeof data.data!=='string'||!data.data)throw Error('잘못된 MIDI 데이터');return {...entry,...data};}
async function librarySong85(k){return loadSong85(libraryData[k]);}
// Unmodified source MIDI files by Fredrik Johansson. CC BY-SA 4.0. https://github.com/fredrik-johansson/midi


// v1.43.30: verified source MIDI links, no copied commercial audio.
Object.assign(libraryTitles,{"th06_02":"ほおずきみたいに紅い魂 | 꽈리처럼 붉은 혼","th06_03":"妖魔夜行 | 요마야행","th06_04":"ルーネイトエルフ | 루네이트 엘프","th06_10":"メイドと血の懐中時計 | 메이드와 피의 회중시계","th06_12":"ツェペシュの幼き末裔 | 체페슈의 어린 후예","th06_14":"魔法少女達の百年祭 | 마법소녀들의 백년제","th06_16":"紅より儚い永遠 | 붉음보다 덧없는 영원"});
Object.assign(bundledLibrary,{"th06_02":{"credit":"ZUN (archive attribution)","file":"2. A Soul that is Red, like a Ground Cherry (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/2.%20A%20Soul%20that%20is%20Red%2C%20like%20a%20Ground%20Cherry%20(ZUN).mid","work":"동방홍마향","composer":"ZUN"},"th06_03":{"credit":"ZUN (archive attribution)","file":"3. Apparitions Stalk the Night (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/3.%20Apparitions%20Stalk%20the%20Night%20(ZUN).mid","work":"동방홍마향","composer":"ZUN"},"th06_04":{"credit":"ZUN (archive attribution)","file":"4. Lunate Elf (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/4.%20Lunate%20Elf%20(ZUN).mid","work":"동방홍마향","composer":"ZUN"},"th06_10":{"credit":"ZUN (archive attribution)","file":"10. The Maid and the Pocket Watch of Blood (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/10.%20The%20Maid%20and%20the%20Pocket%20Watch%20of%20Blood%20(ZUN).mid","work":"동방홍마향","composer":"ZUN"},"th06_12":{"credit":"ZUN (archive attribution)","file":"12. The Young Descendant of Tepes (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/12.%20The%20Young%20Descendant%20of%20Tepes%20(ZUN).mid","work":"동방홍마향","composer":"ZUN"},"th06_14":{"credit":"ZUN (archive attribution)","file":"14. The Centennial Festival for Magical Girls (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/14.%20The%20Centennial%20Festival%20for%20Magical%20Girls%20(ZUN).mid","work":"동방홍마향","composer":"ZUN"},"th06_16":{"credit":"ZUN (archive attribution)","file":"16. An Eternity that is More Transient than Scarlet (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/6%20-%20The%20Embodiment%20of%20Scarlet%20Devil/16.%20An%20Eternity%20that%20is%20More%20Transient%20than%20Scarlet%20(ZUN).mid","work":"동방홍마향","composer":"ZUN"}});
// v1.43.31: verified remote source MIDI for TH12, TH16, TH18.
const additions11={"th07_08":{"title":"天空の花の都 | 천공의 꽃의 도시","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/7%20-%20Perfect%20Cherry%20Blossom/8.%20The%20Capital%20City%20of%20Flowers%20in%20the%20Sky%20(ZUN).mid","credit":"ZUN","file":"8. The Capital City of Flowers in the Sky (ZUN).mid","work":"동방요요몽","composer":"ZUN"}},"th13_06":{"title":"素敵な墓場で暮しましょ | 멋진 묘지에서 삽시다","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/13%20-%20Ten%20Desires/6.%20Let's%20Live%20in%20a%20Lovely%20Cemetery%20(unknown).mid","credit":"unknown","file":"6. Let's Live in a Lovely Cemetery (unknown).mid","work":"동방신령묘","composer":"ZUN"}},"th14_05":{"title":"柳の下のデュラハン | 버드나무 아래의 듀라한","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/14%20-%20Double%20Dealing%20Character/5.%20Dullahan%20Under%20the%20Willows%20(unknown).mid","credit":"unknown","file":"5. Dullahan Under the Willows (unknown).mid","work":"동방휘침성","composer":"ZUN"}},"th18_02":{"title":"妖異達の通り雨 | 요이들의 소나기","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/18%20-%20Unconnected%20Marketeers/2.%20A%20Shower%20of%20Strange%20Occurrences%20(Karl%20Zu%C3%B1iga).mid","credit":"Karl Zuñiga","file":"2. A Shower of Strange Occurrences (Karl Zuñiga).mid","work":"동방홍룡동","composer":"ZUN"}},"th09_03":{"title":"オリエンタルダークフライト | 오리엔탈 다크 플라이트","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/9%20-%20Phantasmagoria%20of%20Flower%20View/3.%20Oriental%20Dark%20Flight%20(aoba-ss).mid","credit":"aoba-ss","file":"3. Oriental Dark Flight (aoba-ss).mid","work":"동방화영총","composer":"ZUN"}},"th09_12":{"title":"ポイズンボディ ～ Forsaken Doll | 포이즌 바디 ~ Forsaken Doll","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/9%20-%20Phantasmagoria%20of%20Flower%20View/12.%20Poison%20Body%20~%20Forsaken%20Doll%20(Kanade_KND34).mid","credit":"Kanade_KND34","file":"12. Poison Body ~ Forsaken Doll (Kanade_KND34).mid","work":"동방화영총","composer":"ZUN"}},"th09_14":{"title":"彼岸帰航 ～ Riverside View | 피안귀항 ~ Riverside View","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/9%20-%20Phantasmagoria%20of%20Flower%20View/14.%20Higan%20Retour%20~%20Riverside%20View%20(hisaraito).mid","credit":"hisaraito","file":"14. Higan Retour ~ Riverside View (hisaraito).mid","work":"동방화영총","composer":"ZUN"}},"th09_15":{"title":"六十年目の東方裁判 ～ Fate of Sixty Years | 60년째의 동방재판 ~ Fate of Sixty Years","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/9%20-%20Phantasmagoria%20of%20Flower%20View/15.%20Eastern%20Judgement%20in%20the%20Sixtieth%20Year%20~%20Fate%20of%20Sixty%20Years%20(Hisaraito).mid","credit":"Hisaraito","file":"15. Eastern Judgement in the Sixtieth Year ~ Fate of Sixty Years (Hisaraito).mid","work":"동방화영총","composer":"ZUN"}},"th11_02":{"title":"暗闇の風穴 | 어둠의 풍혈","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/11%20-%20Subterranean%20Animism/2.%20The%20Dark%20Blowhole%20(leastLPZ).mid","credit":"leastLPZ","file":"2. The Dark Blowhole (leastLPZ).mid","work":"동방지령전","composer":"ZUN"}},"th11_04":{"title":"渡る者の途絶えた橋 | 건너는 이가 끊긴 다리","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/11%20-%20Subterranean%20Animism/4.%20The%20Bridge%20People%20No%20Longer%20Cross%20(ryoya1295).mid","credit":"ryoya1295","file":"4. The Bridge People No Longer Cross (ryoya1295).mid","work":"동방지령전","composer":"ZUN"}},"th11_06":{"title":"旧地獄街道を行く | 옛 지옥가도를 가다","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/11%20-%20Subterranean%20Animism/6.%20Walking%20the%20Streets%20of%20a%20Former%20Hell%20(ryoya1295).mid","credit":"ryoya1295","file":"6. Walking the Streets of a Former Hell (ryoya1295).mid","work":"동방지령전","composer":"ZUN"}},"th13_04":{"title":"妖怪寺へようこそ | 요괴절에 어서 오세요","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/13%20-%20Ten%20Desires/4.%20Welcome%20to%20Youkai%20Temple%20(LeastLPZ).mid","credit":"LeastLPZ","file":"4. Welcome to Youkai Temple (LeastLPZ).mid","work":"동방신령묘","composer":"ZUN"}},"th13_10":{"title":"夢殿大祀廟 | 몽전대사묘","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/13%20-%20Ten%20Desires/10.%20The%20Hall%20of%20Dreams'%20Great%20Mausoleum%20(hisaraito).mid","credit":"hisaraito","file":"10. The Hall of Dreams' Great Mausoleum (hisaraito).mid","work":"동방신령묘","composer":"ZUN"}},"th13_12":{"title":"小さな欲望の星空 | 작은 욕망의 별하늘","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/13%20-%20Ten%20Desires/12.%20Starry%20Sky%20of%20Small%20Desires%20(icebhm23230).mid","credit":"icebhm23230","file":"12. Starry Sky of Small Desires (icebhm23230).mid","work":"동방신령묘","composer":"ZUN"}},"th13_14":{"title":"妖怪裏参道 | 요괴 뒷참배길","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/13%20-%20Ten%20Desires/14.%20Youkai%20Back%20Shrine%20Road%20(LeastLPZ).mid","credit":"LeastLPZ","file":"14. Youkai Back Shrine Road (LeastLPZ).mid","work":"동방신령묘","composer":"ZUN"}},"th14_03":{"title":"秘境のマーメイド | 비경의 머메이드","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/14%20-%20Double%20Dealing%20Character/3.%20Mermaid%20from%20the%20Uncharted%20Land%20(leastLPZ).mid","credit":"leastLPZ","file":"3. Mermaid from the Uncharted Land (leastLPZ).mid","work":"동방휘침성","composer":"ZUN"}},"th14_06":{"title":"満月の竹林 | 만월의 죽림","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/14%20-%20Double%20Dealing%20Character/6.%20Bamboo%20Forest%20of%20the%20Full%20Moon%20(Shirai%20Yuki%20-%20GM).mid","credit":"Shirai Yuki - GM","file":"6. Bamboo Forest of the Full Moon (Shirai Yuki - GM).mid","work":"동방휘침성","composer":"ZUN"}},"th14_07":{"title":"孤独なウェアウルフ | 고독한 웨어울프","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/14%20-%20Double%20Dealing%20Character/7.%20Lonesome%20Werewolf%20(LeastLPZ).mid","credit":"LeastLPZ","file":"7. Lonesome Werewolf (LeastLPZ).mid","work":"동방휘침성","composer":"ZUN"}},"th14_08":{"title":"マジカルストーム | 매지컬 스톰","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/14%20-%20Double%20Dealing%20Character/8.%20Magical%20Storm%20(pieordie1).mid","credit":"pieordie1","file":"8. Magical Storm (pieordie1).mid","work":"동방휘침성","composer":"ZUN"}},"th14_09":{"title":"幻想浄瑠璃 | 환상정유리","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/14%20-%20Double%20Dealing%20Character/9.%20Illusionary%20Joururi%20(pieordie1).mid","credit":"pieordie1","file":"9. Illusionary Joururi (pieordie1).mid","work":"동방휘침성","composer":"ZUN"}},"th14_10":{"title":"空中に沈む輝針城 | 공중에 가라앉는 휘침성","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/14%20-%20Double%20Dealing%20Character/10.%20The%20Shining%20Needle%20Castle%20Sinking%20In%20the%20Air%20(HertzDevil).mid","credit":"HertzDevil","file":"10. The Shining Needle Castle Sinking In the Air (HertzDevil).mid","work":"동방휘침성","composer":"ZUN"}},"th16_09":{"title":"魔法の笠地蔵 | 마법의 삿갓 지장","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/9.%20The%20Magic%20Straw-Hat%20Jizo%20(ryoya1295).mid","credit":"ryoya1295","file":"9. The Magic Straw-Hat Jizo (ryoya1295).mid","work":"동방천공장","composer":"ZUN"}},"th17_04":{"title":"ロストリバー | 로스트 리버","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/17%20-%20Wily%20Beast%20and%20Weakest%20Creature/4.%20Lost%20River%20(ryoya1295).mid","credit":"ryoya1295","file":"4. Lost River (ryoya1295).mid","work":"동방귀형수","composer":"ZUN"}},"th17_05":{"title":"石の赤子と水中の牛 | 돌의 아기와 물속의 소","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/17%20-%20Wily%20Beast%20and%20Weakest%20Creature/5.%20The%20Stone%20Baby%20and%20the%20Submerged%20Bovine%20(ryoya1295).mid","credit":"ryoya1295","file":"5. The Stone Baby and the Submerged Bovine (ryoya1295).mid","work":"동방귀형수","composer":"ZUN"}},"th17_07":{"title":"セラフィックチキン | 세라픽 치킨","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/17%20-%20Wily%20Beast%20and%20Weakest%20Creature/7.%20Seraphic%20Chicken%20(ryoya1295).mid","credit":"ryoya1295","file":"7. Seraphic Chicken (ryoya1295).mid","work":"동방귀형수","composer":"ZUN"}},"th17_09":{"title":"トータスドラゴン ～ 幸運と不運 | 토터스 드래곤 ~ 행운과 불운","entry":{"remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/17%20-%20Wily%20Beast%20and%20Weakest%20Creature/9.%20Tortoise%20Dragon%20~%20Fortune%20and%20Misfortune%20(ryoya1295).mid","credit":"ryoya1295","file":"9. Tortoise Dragon ~ Fortune and Misfortune (ryoya1295).mid","work":"동방귀형수","composer":"ZUN"}},
"th12_12":{"title":"法界の火 | 법계의 불","entry":{"path":"data/songs/g3/th12_12.json","credit":"terebi","file":"12. Fires of Hokkai (terebi).mid","work":"동방성련선","composer":"ZUN"}},
"th11_12":{"title":"業火マントル | 업화 맨틀","entry":{"path":"data/songs/g3/th11_12.json","credit":"hisaraito","file":"12. Hellfire Mantle (hisaraito).mid","work":"동방지령전","composer":"ZUN"}},
"th10_10":{"title":"少女が見た日本の原風景 | 소녀가 본 일본의 원풍경","entry":{"path":"data/songs/g3/th10_10.json","credit":"cross","file":"10. The Primal Scene of Japan the Girl Saw (cross).mid","work":"동방풍신록","composer":"ZUN"}},
"th07_15":{"title":"妖々跋扈 | 요요발호","entry":{"path":"data/songs/g3/th07_15.json","credit":"ZUN","file":"15. Spiritual Domination (ZUN).mid","work":"동방요요몽","composer":"ZUN"}},
"th07_03":{"title":"クリスタライズシルバー | 크리스털라이즈 실버","entry":{"path":"data/songs/g3/th07_03.json","credit":"ZUN","file":"3. Crystallized Silver (ZUN).mid","work":"동방요요몽","composer":"ZUN"}},
"th07_02":{"title":"無何有の郷 ～ Deep Mountain | 무하유의 향","entry":{"path":"data/songs/g3/th07_02.json","credit":"ZUN","file":"2. Paradise ~ Deep Mountain (ZUN).mid","work":"동방요요몽","composer":"ZUN"}},
"th06_01":{"title":"赤より紅い夢 | 붉음보다 붉은 꿈","entry":{"path":"data/songs/g3/th06_01.json","credit":"ZUN","file":"1. A Dream that is more Scarlet than Red (ZUN).mid","work":"동방홍마향","composer":"ZUN"}},
 "th15_01": {
  "title": "宇宙巫女現る | 우주무녀 나타나다",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/15%20-%20Legacy%20of%20Lunatic%20Kingdom/1.%20The%20Space%20Shrine%20Maiden%20Appears%20(Karl%20Zu%C3%B1iga).mid",
   "credit": "Karl Zuñiga",
   "file": "1. The Space Shrine Maiden Appears (Karl Zuñiga).mid",
   "work": "동방감주전",
   "composer": "ZUN"
  }
 },
 "th15_06": {
  "title": "宇宙を飛ぶ不思議な巫女 | 우주를 나는 신비한 무녀",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/15%20-%20Legacy%20of%20Lunatic%20Kingdom/6.%20The%20Mysterious%20Shrine%20Maiden%20Flying%20Through%20Space%20(Kitaichi%20Rei).mid",
   "credit": "Kitaichi Rei",
   "file": "6. The Mysterious Shrine Maiden Flying Through Space (Kitaichi Rei).mid",
   "work": "동방감주전",
   "composer": "ZUN"
  }
 },
 "th15_08": {
  "title": "凍り付いた永遠の都 | 얼어붙은 영원의 도시",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/15%20-%20Legacy%20of%20Lunatic%20Kingdom/8.%20Frozen%20Capital%20of%20Eternity%20(ryoya1295).mid",
   "credit": "ryoya1295",
   "file": "8. Frozen Capital of Eternity (ryoya1295).mid",
   "work": "동방감주전",
   "composer": "ZUN"
  }
 },
 "th15_16": {
  "title": "神社から見える月 | 신사에서 보이는 달",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/15%20-%20Legacy%20of%20Lunatic%20Kingdom/16.%20The%20Moon%20as%20Seen%20from%20the%20Shrine%20(TheDUBSpeedArts).mid",
   "credit": "TheDUBSpeedArts",
   "file": "16. The Moon as Seen from the Shrine (TheDUBSpeedArts).mid",
   "work": "동방감주전",
   "composer": "ZUN"
  }
 },
 "th16_03": {
  "title": "真夏の妖精の夢 | 한여름 요정의 꿈",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/3.%20A%20Midsummer%20Fairy%27s%20Dream%20(ryoya1295).mid",
   "credit": "ryoya1295",
   "file": "3. A Midsummer Fairy's Dream (ryoya1295).mid",
   "work": "동방천공장",
   "composer": "ZUN"
  }
 },
 "th16_06": {
  "title": "桜色の海を泳いで | 벚꽃빛 바다를 헤엄쳐",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/6.%20Swim%20In%20a%20Sakura-Colored%20Sea%20(ShinkoNet).mid",
   "credit": "ShinkoNet",
   "file": "6. Swim In a Sakura-Colored Sea (ShinkoNet).mid",
   "work": "동방천공장",
   "composer": "ZUN"
  }
 },
 "th16_12": {
  "title": "イントゥ・バックドア | 인투 백도어",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/12.%20Into%20Backdoor%20(ryoya1295).mid",
   "credit": "ryoya1295",
   "file": "12. Into Backdoor (ryoya1295).mid",
   "work": "동방천공장",
   "composer": "ZUN"
  }
 },
 "th16_14": {
  "title": "もうドアには入れない | 이젠 문으로 들어갈 수 없어",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/14.%20No%20More%20Going%20Through%20Doors%20(ryoya1295).mid",
   "credit": "ryoya1295",
   "file": "14. No More Going Through Doors (ryoya1295).mid",
   "work": "동방천공장",
   "composer": "ZUN"
  }
 },
 "th17_10": {
  "title": "ビーストメトロポリス | 비스트 메트로폴리스",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/17%20-%20Wily%20Beast%20and%20Weakest%20Creature/10.%20Beast%20Metropolis%20(ryoya1295).mid",
   "credit": "ryoya1295",
   "file": "10. Beast Metropolis (ryoya1295).mid",
   "work": "동방귀형수",
   "composer": "ZUN"
  }
 },
 "th17_11": {
  "title": "セラミックスの杖刀人 | 세라믹스의 조도인",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/17%20-%20Wily%20Beast%20and%20Weakest%20Creature/11.%20Joutounin%20of%20Ceramics%20(hisaraito).mid",
   "credit": "hisaraito",
   "file": "11. Joutounin of Ceramics (hisaraito).mid",
   "work": "동방귀형수",
   "composer": "ZUN"
  }
 },
 "th17_12": {
  "title": "エレクトリックヘリテージ | 일렉트릭 헤리티지",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/17%20-%20Wily%20Beast%20and%20Weakest%20Creature/12.%20Electric%20Heritage%20(KR.Palto47%20-%20SC88pro%20-%20GS).mid",
   "credit": "KR.Palto47 - SC88pro - GS",
   "file": "12. Electric Heritage (KR.Palto47 - SC88pro - GS).mid",
   "work": "동방귀형수",
   "composer": "ZUN"
  }
 },
 "th17_15": {
  "title": "聖徳太子のペガサス ～ Dark Pegasus | 쇼토쿠 태자의 페가수스 ~ Dark Pegasus",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/17%20-%20Wily%20Beast%20and%20Weakest%20Creature/15.%20Prince%20Shoutoku%27s%20Pegasus%20~%20Dark%20Pegasus%20(ryoya1295).mid",
   "credit": "ryoya1295",
   "file": "15. Prince Shoutoku's Pegasus ~ Dark Pegasus (ryoya1295).mid",
   "work": "동방귀형수",
   "composer": "ZUN"
  }
 },
 "th18_12": {
  "title": "ルナレインボー | 루나 레인보우",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/18%20-%20Unconnected%20Marketeers/12.%20Lunar%20Rainbow%20(Karl%20Zu%C3%B1iga).mid",
   "credit": "Karl Zuñiga",
   "file": "12. Lunar Rainbow (Karl Zuñiga).mid",
   "work": "동방홍룡동",
   "composer": "ZUN"
  }
 },
 "th18_14": {
  "title": "幻想の地下大線路網 | 환상 지하 대선로망",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/18%20-%20Unconnected%20Marketeers/14.%20The%20Great%20Fantastic%20Underground%20Railway%20Network%20(Karl%20Zu%C3%B1iga).mid",
   "credit": "Karl Zuñiga",
   "file": "14. The Great Fantastic Underground Railway Network (Karl Zuñiga).mid",
   "work": "동방홍룡동",
   "composer": "ZUN"
  }
 },
 "th18_15": {
  "title": "龍王殺しのプリンセス | 용왕을 죽이는 프린세스",
  "entry": {
   "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/18%20-%20Unconnected%20Marketeers/15.%20The%20Princess%20Who%20Slays%20Dragon%20Kings%20(KR.Palto47)%20SD80-90%20(Native).mid",
   "credit": "KR.Palto47",
   "file": "15. The Princess Who Slays Dragon Kings (KR.Palto47) SD80-90 (Native).mid",
   "work": "동방홍룡동",
   "composer": "ZUN"
  }
 }
};
const newSongs11=new Set(["lib_th09_03","lib_th09_12","lib_th09_14","lib_th09_15","lib_th11_02","lib_th11_04","lib_th11_06","lib_th13_04","lib_th13_10","lib_th13_12","lib_th13_14","lib_th14_03","lib_th14_06","lib_th14_07","lib_th14_08","lib_th14_09","lib_th14_10","lib_th16_09","lib_th17_04","lib_th17_05","lib_th17_07","lib_th17_09","lib_th07_08","lib_th13_06","lib_th14_05","lib_th18_02"]);
window.fonicaNew11=value=>newSongs11.has(value);
for(const [key,record] of Object.entries(additions11)){
 libraryTitles[key]=record.title;
 bundledLibrary[key]=record.entry;
}
Object.assign(libraryTitles,{"th12_01": "青空の影 | 푸른 하늘의 그림자","th12_17": "空の帰り道 ～ Sky Dream | 하늘의 귀갓길 ～ Sky Dream","th12_02": "春の湊に | 봄의 항구에서","th12_05": "万年置き傘にご注意を | 만년 방치된 우산에 주의를","th12_06": "スカイルーイン | 스카이 루인","th12_03":"小さな小さな賢将 | 작고 작은 현장","th12_04":"閉ざせし雲の通い路 | 닫힌 구름의 통행로","th12_07":"時代親父とハイカラ少女 | 시대 아저씨와 하이칼라 소녀","th12_09":"キャプテン・ムラサ | 캡틴 무라사","th12_10":"魔界地方都市エソテリア | 마계 지방도시 에소테리아","th16_02":"希望の星は青霄に昇る | 희망의 별은 푸른 하늘에 오른다","th16_05":"山奥のエンカウンター | 산속 깊은 곳의 인카운터","th16_07":"一対の神獣 | 한 쌍의 신수","th16_08":"幻想のホワイトトラベラー | 환상의 화이트 트래블러","th16_13":"秘匿されたフォーシーズンズ | 비닉된 포시즌스","th18_03":"大吉キトゥン | 대길 키튼","th18_05":"バンデットリィテクノロジー | 밴디트리 테크놀로지","th18_07":"スモーキングドラゴン | 스모킹 드래곤","th18_09":"神代鉱石 | 신대광석","th18_11":"星降る天魔の山 | 별이 내리는 천마의 산"});
Object.assign(bundledLibrary,{"th12_01": {"credit": "terebi", "file": "1. A Shadow In The Blue Sky (terebi).mid", "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/12%20-%20Undefined%20Fantastic%20Object/1.%20A%20Shadow%20In%20The%20Blue%20Sky%20(terebi).mid", "work": "동방성련선", "composer": "ZUN"},"th12_17": {"credit": "terebi", "file": "17. Returning Home From the Sky ~ Sky Dream (terebi).mid", "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/12%20-%20Undefined%20Fantastic%20Object/17.%20Returning%20Home%20From%20the%20Sky%20~%20Sky%20Dream%20(terebi).mid", "work": "동방성련선", "composer": "ZUN"},"th12_02": {"credit": "terebi", "file": "2. At the End of Spring (terebi).mid", "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/12%20-%20Undefined%20Fantastic%20Object/2.%20At%20the%20End%20of%20Spring%20(terebi).mid", "work": "동방성련선", "composer": "ZUN"},"th12_05": {"credit": "terebi", "file": "5. Beware The Umbrella Left There Forever (terebi).mid", "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/12%20-%20Undefined%20Fantastic%20Object/5.%20Beware%20The%20Umbrella%20Left%20There%20Forever%20(terebi).mid", "work": "동방성련선", "composer": "ZUN"},"th12_06": {"credit": "terebi", "file": "6. Sky Ruin (terebi).mid", "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/12%20-%20Undefined%20Fantastic%20Object/6.%20Sky%20Ruin%20(terebi).mid", "work": "동방성련선", "composer": "ZUN"},"th12_03":{"credit":"hisaraito","file":"3. A Tiny, Tiny, Clever Commander (hisaraito).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/12%20-%20Undefined%20Fantastic%20Object/3.%20A%20Tiny%2C%20Tiny%2C%20Clever%20Commander%20(hisaraito).mid","work":"동방성련선","composer":"ZUN"},"th12_04":{"credit":"terebi","file":"4. The Sealed Cloud Route (terebi).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/12%20-%20Undefined%20Fantastic%20Object/4.%20The%20Sealed%20Cloud%20Route%20(terebi).mid","work":"동방성련선","composer":"ZUN"},"th12_07":{"credit":"sweetmusic","file":"7. The Traditional Old Man And The Stylish Girl (sweetmusic).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/12%20-%20Undefined%20Fantastic%20Object/7.%20The%20Traditional%20Old%20Man%20And%20The%20Stylish%20Girl%20(sweetmusic).mid","work":"동방성련선","composer":"ZUN"},"th12_09":{"credit":"terebi","file":"9. Captain Murasa (terebi).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/12%20-%20Undefined%20Fantastic%20Object/9.%20Captain%20Murasa%20(terebi).mid","work":"동방성련선","composer":"ZUN"},"th12_10":{"credit":"hisaraito","file":"10. Rural Makai City Esoteria (hisaraito).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/12%20-%20Undefined%20Fantastic%20Object/10.%20Rural%20Makai%20City%20Esoteria%20(hisaraito).mid","work":"동방성련선","composer":"ZUN"},"th16_02":{"credit":"Hisaraito","file":"2. A Star of Hope Rises in the Blue Sky (Hisaraito).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/2.%20A%20Star%20of%20Hope%20Rises%20in%20the%20Blue%20Sky%20(Hisaraito).mid","work":"동방천공장","composer":"ZUN"},"th16_05":{"credit":"ryoya1295","file":"5. Deep-Mountain Encounter (ryoya1295).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/5.%20Deep-Mountain%20Encounter%20(ryoya1295).mid","work":"동방천공장","composer":"ZUN"},"th16_07":{"credit":"Hisaraito","file":"7. A Pair of Divine Beasts (Hisaraito - Ver. 2).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/7.%20A%20Pair%20of%20Divine%20Beasts%20(Hisaraito%20-%20Ver.%202).mid","work":"동방천공장","composer":"ZUN"},"th16_08":{"credit":"Hisaraito","file":"8. Illusionary White Traveler (Hisaraito).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/8.%20Illusionary%20White%20Traveler%20(Hisaraito).mid","work":"동방천공장","composer":"ZUN"},"th16_13":{"credit":"ShinkoNet","file":"13. The Concealed Four Seasons (ShinkoNet).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/13.%20The%20Concealed%20Four%20Seasons%20(ShinkoNet).mid","work":"동방천공장","composer":"ZUN"},"th18_03":{"credit":"Karl Zuñiga","file":"3. Kitten of Great Fortune (Karl Zuñiga).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/18%20-%20Unconnected%20Marketeers/3.%20Kitten%20of%20Great%20Fortune%20(Karl%20Zu%C3%B1iga).mid","work":"동방홍룡동","composer":"ZUN"},"th18_05":{"credit":"Karl Zuñiga","file":"5. Banditry Technology (Karl Zuñiga).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/18%20-%20Unconnected%20Marketeers/5.%20Banditry%20Technology%20(Karl%20Zu%C3%B1iga).mid","work":"동방홍룡동","composer":"ZUN"},"th18_07":{"credit":"KR.Palto47 (GS)","file":"7. Smoking Dragon (KR.Palto47) SC88pro (GS).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/18%20-%20Unconnected%20Marketeers/7.%20Smoking%20Dragon%20(KR.Palto47)%20SC88pro%20(GS).mid","work":"동방홍룡동","composer":"ZUN"},"th18_09":{"credit":"Karl Zuñiga","file":"9. Ore from the Age of the Gods (Karl Zuñiga).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/18%20-%20Unconnected%20Marketeers/9.%20Ore%20from%20the%20Age%20of%20the%20Gods%20(Karl%20Zu%C3%B1iga).mid","work":"동방홍룡동","composer":"ZUN"},"th18_11":{"credit":"Karl Zuñiga","file":"11. Starry Mountain of Tenma (Karl Zuñiga).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/18%20-%20Unconnected%20Marketeers/11.%20Starry%20Mountain%20of%20Tenma%20(Karl%20Zu%C3%B1iga).mid","work":"동방홍룡동","composer":"ZUN"}});
// Hifuu additions: source-attributed remote MIDI and a personal-import slot.
Object.assign(libraryTitles,{hifuu_shrine:"天鳥船神社 | 아메노토리후네 신사",hifuu_darkness:"燕石博物誌が連れてきた闇 | 연석박물지가 가져온 어둠"});
Object.assign(bundledLibrary,{hifuu_darkness:{"credit":"ShinkoNetCavy","file":"2. The Darkness Brought In by Swallowstone Naturalis Historia (ShinkoNetCavy).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/4%20-%20Music%20CDs/ZUN's%20Music%20Albums/Dateless%20Bar%20Old%20Adam/2.%20The%20Darkness%20Brought%20In%20by%20Swallowstone%20Naturalis%20Historia%20(ShinkoNetCavy).mid","work":"구약주점","composer":"ZUN","fallback":{"credit":"Dekyo Ongen","file":"2. The Darkness Brought In by Swallowstone Naturalis Historia (Dekyo Ongen).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/4%20-%20Music%20CDs/ZUN's%20Music%20Albums/Dateless%20Bar%20Old%20Adam/2.%20The%20Darkness%20Brought%20In%20by%20Swallowstone%20Naturalis%20Historia%20(Dekyo%20Ongen).mid","work":"구약주점","composer":"ZUN"}}});
// Imperishable Night: remaining OST tracks, linked to archive-attributed ZUN MIDI.
Object.assign(libraryTitles,{"th08_01":"永夜抄 ～ Eastern Night. | 영야초 ~ Eastern Night","th08_02":"幻視の夜 ～ Ghostly Eyes | 환시의 밤 ~ Ghostly Eyes","th08_03":"蠢々秋月 ～ Mooned Insect | 꿈틀거리는 가을 달 ~ Mooned Insect","th08_04":"夜雀の歌声 ～ Night Bird | 밤참새의 노랫소리 ~ Night Bird","th08_06":"懐かしき東方の血 ～ Old World | 그리운 동방의 피 ~ Old World","th08_08":"永夜の報い ～ Imperishable Night | 영야의 대가 ~ Imperishable Night","th08_16":"ヴォヤージュ1970 | 보야주 1970","th08_19":"月見草 | 달맞이꽃","th08_20":"Eternal Dream ～ 幽玄の槭樹 | Eternal Dream ~ 유현의 단풍","th08_21":"東方妖怪小町 | 동방요괴소정"});
Object.assign(bundledLibrary,{"th08_01":{"credit":"ZUN (archive attribution)","file":"1. Eternal Night Vignette ~ Eastern Night (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/1.%20Eternal%20Night%20Vignette%20~%20Eastern%20Night%20(ZUN).mid","work":"동방영야초","composer":"ZUN"},"th08_02":{"credit":"ZUN (archive attribution)","file":"2. Illusionary Night ~ Ghostly Eyes (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/2.%20Illusionary%20Night%20~%20Ghostly%20Eyes%20(ZUN).mid","work":"동방영야초","composer":"ZUN"},"th08_03":{"credit":"ZUN (archive attribution)","file":"3. Wriggling Autumn Moon ~ Mooned Insect (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/3.%20Wriggling%20Autumn%20Moon%20~%20Mooned%20Insect%20(ZUN).mid","work":"동방영야초","composer":"ZUN"},"th08_04":{"credit":"ZUN (archive attribution)","file":"4. Song of the Night Sparrow ~ Night Bird (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/4.%20Song%20of%20the%20Night%20Sparrow%20~%20Night%20Bird%20(ZUN).mid","work":"동방영야초","composer":"ZUN"},"th08_06":{"credit":"ZUN (archive attribution)","file":"6. Nostalgic Blood of the East ~ Old World (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/6.%20Nostalgic%20Blood%20of%20the%20East%20~%20Old%20World%20(ZUN).mid","work":"동방영야초","composer":"ZUN"},"th08_08":{"credit":"ZUN (archive attribution)","file":"8. Retribution for the Eternal Night ~ Imperishable Night (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/8.%20Retribution%20for%20the%20Eternal%20Night%20~%20Imperishable%20Night%20(ZUN).mid","work":"동방영야초","composer":"ZUN"},"th08_16":{"credit":"ZUN (archive attribution)","file":"16. Voyage 1970 (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/16.%20Voyage%201970%20(ZUN).mid","work":"동방영야초","composer":"ZUN"},"th08_19":{"credit":"ZUN (archive attribution)","file":"19. Evening Primrose (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/19.%20Evening%20Primrose%20(ZUN).mid","work":"동방영야초","composer":"ZUN"},"th08_20":{"credit":"ZUN (archive attribution)","file":"20. Eternal Dream ~ Mystical Maple (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/20.%20Eternal%20Dream%20~%20Mystical%20Maple%20(ZUN).mid","work":"동방영야초","composer":"ZUN"},"th08_21":{"credit":"ZUN (archive attribution)","file":"21. Eastern Youkai Beauty (ZUN).mid","remoteMidi":"https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/8%20-%20Imperishable%20Night/21.%20Eastern%20Youkai%20Beauty%20(ZUN).mid","work":"동방영야초","composer":"ZUN"}});
let libraryData={...bundledLibrary};try{Object.assign(libraryData,JSON.parse(localStorage.getItem(libraryKey)||'{}')||{})}catch(e){}for(const k of Object.keys(libraryData))if(/^(?:demo_|hasp_|fusion_93_|private143_(?:bigblue|mutecity|dolphin|superbell|sunshine)$)/.test(k))delete libraryData[k];
libraryTitles.megalovania='MEGALOVANIA | 메갈로바니아';
 function megaOptions83(){if(!libraryData.megalovania?.data)return;const demo=$('demoChoice'),lib=$('libChoice');if(!demo.querySelector('option[value="lib_megalovania"]')){const g=[...demo.querySelectorAll('optgroup')].find(x=>x.label==='EXTRA GAME MUSIC')||demo;g.append(new Option(libraryTitles.megalovania,'lib_megalovania'));}if(!lib.querySelector('option[value="megalovania"]')){const g=[...lib.querySelectorAll('optgroup')].find(x=>x.label==='EXTRA GAME MUSIC')||lib;g.append(new Option(libraryTitles.megalovania,'megalovania'));}}
 megaOptions83();
 
// Short independent UI alert: does not resume, mute or alter the music engine.
let missingBeep99Context=null,missingBeep99Last=-Infinity,missingBeep99Timer=null;
function localFusionEntry1412(k){const alias={fusion_95_fightman:'fightman',fusion_92_dean_town:'deantown',fusion_92_fugue_state:'fuguestate',fusion_92_tee_time:'teetime',fusion_94_sunnyside_cruise:'sunnyside',fusion_93_dolphin_shoals:'dolphin',fusion_93_super_bell_subway:'superbell',fusion_93_sunshine_airport:'sunshine',fusion_93_big_blue:'bigblue',fusion_93_mute_city:'mutecity'}[k];return alias?window.pc98DirectMidi143?.['private143_'+alias]:null;}
function midiEntryUsable14338(x){return !!x&&(typeof x.data==='string'&&x.data.trim().startsWith('TVRoZ')||typeof x.path==='string'&&x.path.trim().length>0||typeof x.remoteMidi==='string'&&x.remoteMidi.trim().length>0);}

// Editions are Fonica adoption order, independent of the player's sound mode.
const editions05={
 "th16_07":{"remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/main/1%20-%20Shooter%20Games/16%20-%20Hidden%20Star%20in%20Four%20Seasons/7.%20A%20Pair%20of%20Divine%20Beasts%20(ryoya1295).mid", "file": "7. A Pair of Divine Beasts (ryoya1295).mid", "credit": "ryoya1295", "work": "\ub3d9\ubc29\ucc9c\uacf5\uc7a5", "composer": "ZUN"},
  "th10_9": {
    "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/9.%20The%20Youkai%20Mountain%20~%20Mysterious%20Mountain%20(LeastLPZ).mid",
    "file": "9. The Youkai Mountain ~ Mysterious Mountain (LeastLPZ).mid",
    "credit": "LeastLPZ"
  },
  "th10_4": {
    "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/4.%20The%20Road%20of%20the%20Misfortune%20God%20~%20Dark%20Road%20(icebhm23230%20-%20XG).mid",
    "file": "4. The Road of the Misfortune God ~ Dark Road (icebhm23230 - XG).mid",
    "credit": "icebhm23230 - XG"
  },
  "th15_12": {
    "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/15%20-%20Legacy%20of%20Lunatic%20Kingdom/12.%20The%20Sea%20Where%20One's%20Home%20Planet%20Reflects%20(KR.Palto47%20-%20SD20%20GM2Native).mid",
    "file": "12. The Sea Where One's Home Planet Reflects (KR.Palto47 - SD20 GM2Native).mid",
    "credit": "KR.Palto47 - SD20 GM2Native"
  },
  "pristine": {
    "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/14%20-%20Double%20Dealing%20Character/15.%20Primordial%20Beat%20~%20Pristine%20Beat%20(TouhouMIDICreator).mid",
    "file": "15. Primordial Beat ~ Pristine Beat (TouhouMIDICreator).mid",
    "credit": "TouhouMIDICreator"
  },
  "th15_15": {
    "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/15%20-%20Legacy%20of%20Lunatic%20Kingdom/15.%20Pandemonic%20Planet%20(Kitaichi%20Rei).mid",
    "file": "15. Pandemonic Planet (Kitaichi Rei).mid",
    "credit": "Kitaichi Rei"
  },
  "megalovania": {
    "remoteMidi": "https://www.vgmusic.com/new-files/Undertale_-_Megalovania.mid",
    "file": "Undertale_-_Megalovania.mid",
    "credit": "Jay Reichard"
  },
  "bonetrousle": {
    "remoteMidi": "https://www.vgmusic.com/new-files/Undertale_-_Bonetrousle.mid",
    "file": "Undertale_-_Bonetrousle.mid",
    "credit": "Jay Reichard"
  },
  "hopesdreams": {"path": "midi/undertale/hopesdreams.json", "file": "Undertale_Hopes-and-Dreams.mid", "credit": "Dracula9AntiChapel", "source": "https://www.vgmusic.com/music/computer/microsoft/windows/Undertale_Hopes-and-Dreams.mid", "work": "언더테일", "composer": "Toby Fox"},
  "truehero": {"path": "midi/undertale/truehero.json", "file": "98_-_Battle_Against_a_True_Hero.mid", "credit": "Revle", "source": "https://www.vgmusic.com/music/computer/microsoft/windows/98_-_Battle_Against_a_True_Hero.mid", "work": "언더테일", "composer": "Toby Fox"},
  "th14_13": {
    "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/14%20-%20Double%20Dealing%20Character/13.%20Kobito%20of%20the%20Shining%20Needle%20~%20Little%20Princess%20(Hisaraito).mid",
    "file": "13. Kobito of the Shining Needle ~ Little Princess (Hisaraito).mid",
    "credit": "Hisaraito"
  },
  "th10_11": {
    "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/10%20-%20Mountain%20of%20Faith/11.%20Faith%20is%20for%20the%20Transient%20People%20(Hisaraito).mid",
    "file": "11. Faith is for the Transient People (Hisaraito).mid",
    "credit": "Hisaraito"
  },
  "th15_7": {
    "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/15%20-%20Legacy%20of%20Lunatic%20Kingdom/7.%20Eternal%20Spring%20Dream%20(hisaraito).mid",
    "file": "7. Eternal Spring Dream (hisaraito).mid",
    "credit": "Hisaraito"
  },
  "th13_8": {
    "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/13%20-%20Ten%20Desires/8.%20Desire%20Drive%20(hisaraito).mid",
    "file": "8. Desire Drive (hisaraito).mid",
    "credit": "Hisaraito"
  },
  "th11_14": {
    "remoteMidi": "https://raw.githubusercontent.com/AyHa1810/touhou-midi-collection/5a11a0a184102aa28ea85605e20a678fe68ea42e/1%20-%20Shooter%20Games/11%20-%20Subterranean%20Animism/14.%20Last%20Remote%20(hisaraito).mid",
    "file": "14. Last Remote (hisaraito).mid",
    "credit": "Hisaraito"
  }
};
const editionPrefs05=Object.create(null);
for(const k of Object.keys(editions05)){
 try{editionPrefs05[k]=localStorage.getItem('fonica.edition05.'+k)==='old'?'old':'new'}catch{editionPrefs05[k]='new'}
}
function editionKey05(){return $('demoChoice').value.replace(/^lib_/,'')}
function showEdition05(k=editionKey05(),actual){
 const bar=$('editionBar05');if(!bar||k!==editionKey05())return;
 const next=editions05[k];bar.hidden=!next;bar.style.display=next?'block':'none';if(!next)return;
 const old=previousEntry05(k),personal=(old?.userImportedMidi||old?.data&&old===libraryData[k]&&old!==bundledLibrary[k]);
 const sel=$('editionSelect05');sel.disabled=!!personal;sel.value=editionPrefs05[k];
 const x=actual||availableEntry1412(k);
 $('editionState05').textContent=(personal?'개인 MIDI':actual?.editionFallback05?'최신판 로드 실패 · 이전판 재생':actual?(actual.remoteMidi===next.remoteMidi?'최신판 재생':'기존 선택 재생'):'다음 재생')+' · '+(x?.credit||'');
 $('editionLink05').href=next.remoteMidi;
}
function setupEdition05(){
 return; // Remove the edition selection/status strip; keep existing MIDI playback logic.
 const bar=document.createElement('div');bar.id='editionBar05';bar.hidden=true;
 bar.style.cssText='margin:5px 0;padding:6px;background:#111523;color:#bdd4fa;font:12px system-ui;overflow-wrap:anywhere';
 bar.innerHTML='<label>악보 <select id="editionSelect05"><option value="new">최신판</option><option value="old">이전판</option></select></label> <span id="editionState05" aria-live="polite"></span> · <a id="editionLink05" target="_blank" rel="noopener noreferrer" style="color:#91ccff">최신 MIDI ↗</a>';
 const mount=()=>{const dock=$('fmdspDock14379');if(dock)dock.prepend(bar);else $('transportControls').after(bar)};
 mount();if(document.readyState!=='complete')window.addEventListener('load',()=>setTimeout(mount,0),{once:true});
 $('editionSelect05').onchange=function(){const k=editionKey05();if(!editions05[k])return;editionPrefs05[k]=this.value;try{localStorage.setItem('fonica.edition05.'+k,this.value)}catch{}showEdition05()};
 $('demoChoice').addEventListener('change',()=>showEdition05());
 showEdition05();
}
function availableEntry1412(k,original=false){
 const old=previousEntry05(k,original);
 if(!Object.hasOwn(editions05,k)||original||(old?.userImportedMidi||old?.data&&old===libraryData[k]&&old!==bundledLibrary[k])||editionPrefs05[k]==='old')return old;
 return {...editions05[k],editionOld05:old,composer:old?.composer,work:old?.work};
}
const parsedEditions05=new WeakMap();
async function loadEdition05(entry){
 const {editionOld05:old,...next}=entry;
 try{
  const x=await loadSong85(next);
  const raw=b64ToBytes(x.data);libraryValidate(raw);
  const notes=midi(raw);if(!notes.length)throw Error('빈 MIDI');
  parsedEditions05.set(x,notes);
  return x;
 }catch(error){
  console.warn('Fonica MIDI fallback',next.file,error);
  return {...await loadSong85(old),editionFallback05:true};
 }
}

if(document.getElementById("transportControls"))setTimeout(setupEdition05,0);
function previousEntry05(k,original=false){
 const palto=window.pc98PaltoSongs?.[k],bun=window.pc98BunSongs?.[k];
 const privateId=({th07_04:'paltoTohno',th19_1s:'palto19',th13_8:'palto13',th16_15:'palto16',th10_2:'bunhitok',fall:'bunfall'})[k];
 const candidates=[libraryData[k]?.userImportedMidi&&libraryData[k]?.data?libraryData[k]:null,k==='th07_04'?libraryData[k]:null,k==='pristine'&&libraryData[k]!==bundledLibrary[k]?libraryData[k]:null,localFusionEntry1412(k),window.pc98DirectMidi143?.[k],!original&&window.pc98BuiltInMidi144?.[k],palto?{data:palto,file:k+' KR.Palto47.mid',credit:'KR.Palto47'}:null,bun?{data:bun,file:k+' BUN.mid',credit:'ステンBUN'}:null,privateId?window.pc98DirectMidi143?.['private143_'+privateId]:null,k==='th10_4'&&!original&&window.pc98BunData?{data:window.pc98BunData,file:'BUNmidith10yakuj1.mid',credit:'ステンBUN'}:null,k==='th10_4'&&!original&&window.pc98XgData?{data:window.pc98XgData,file:'Dark Road - XG.mid',credit:'icebhm23230 (XG)'}:null,k==='th16_15'&&$('mataraMode272')?.value==='alternate'?mataraAlt272:null,libraryData[k],bundledLibrary[k]];
 return candidates.find(midiEntryUsable14338)||null;
}
const failedMidiSources14384=new Map();
function midiIdentity14384(entry){if(!entry)return '';if(typeof entry.data==='string'&&entry.data.startsWith('TVRoZ'))return 'data:'+entry.data;if(entry.path)return 'path:'+entry.path;if(entry.remoteMidi)return 'url:'+entry.remoteMidi;return '';}
function failedMidi14384(value){const k=String(value||'').replace(/^lib_/,'');return failedMidiSources14384.has(k)&&failedMidiSources14384.get(k)===midiIdentity14384(availableEntry1412(k));}
function missingTrack99(value){const k=String(value||'').replace(/^lib_/,'');if(!String(value||'').startsWith('lib_'))return false;return !availableEntry1412(k)}
function missingBeep99(value,force=false){if((!force&&!missingTrack99(value))||performance.now()-missingBeep99Last<280)return;missingBeep99Last=performance.now();try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const ctx=ac&&ac.state==='running'?ac:(missingBeep99Context&&missingBeep99Context.state!=='closed'?missingBeep99Context:(missingBeep99Context=new C()));const emit=()=>{if(ctx.state!=='running')return;const t=ctx.currentTime+.015;for(let i=0;i<2;i++){const o=ctx.createOscillator(),g=ctx.createGain(),at=t+i*.105;o.type='sine';o.frequency.value=i?1040:880;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.014,at+.008);g.gain.setValueAtTime(.014,at+.052);g.gain.linearRampToValueAtTime(0,at+.077);o.connect(g).connect(ctx.destination);o.onended=()=>{o.disconnect();g.disconnect()};o.start(at);o.stop(at+.08)}if(ctx===missingBeep99Context){clearTimeout(missingBeep99Timer);missingBeep99Timer=setTimeout(()=>{if(ctx===missingBeep99Context){missingBeep99Context=null;ctx.close().catch(()=>{})}},1200)}};if(ctx.state==='running')emit();else ctx.resume().then(emit).catch(()=>{})}catch(e){}}
$('demoChoice').addEventListener('change',e=>missingBeep99(e.currentTarget.value));
function libraryRefresh(){const demos=new Map(Array.from($('demoChoice').options,o=>[o.value,o])),maintenance14=new Map(Array.from($('libChoice').options,o=>[o.value,o]));for(const [k,title] of Object.entries(libraryTitles)){const opt=demos.get('lib_'+k);if(opt)opt.textContent=displayTitle14384(k,title)+(availableEntry1412(k)?.fusionUnverified?' [외부 MIDI / 미검증]':availableEntry1412(k)?' [등록]':' [미등록]');const maintenance=maintenance14.get(k);if(maintenance)maintenance.textContent=displayTitle14384(k,title)+(availableEntry1412(k)?' [등록]':' [미등록]');}$('libList').textContent=Object.entries(libraryTitles).filter(([k])=>availableEntry1412(k)).map(([k,title])=>'[OK] '+displayTitle14384(k,title)+(availableEntry1412(k)?.credit?' / '+availableEntry1412(k).credit:'')).join('\n');}
function librarySave(){try{localStorage.setItem(libraryKey,JSON.stringify(Object.fromEntries(Object.entries(libraryData).filter(([k,v])=>v!==bundledLibrary[k]))));$('libStatus').textContent='저장 완료 · 이 브라우저에서 오프라인 사용 가능'}catch(e){$('libStatus').textContent='브라우저 저장 제한: 현재 세션에 등록됨. 백업 버튼으로 저장하세요.'}libraryRefresh()}
const megaImport83=document.createElement('input');megaImport83.type='file';megaImport83.accept='.mid,.midi';megaImport83.hidden=true;const megaBtn83=document.createElement('button');megaBtn83.type='button';megaBtn83.textContent='MEGALOVANIA MIDI 등록';megaBtn83.onclick=()=>megaImport83.click();$('libFile').parentElement.append(megaBtn83,megaImport83);megaImport83.onchange=async()=>{try{const f=megaImport83.files[0];if(!f)return;const a=new Uint8Array(await f.arrayBuffer());libraryValidate(a);const notes=midi(a);if(!notes.some(n=>!isDrum(n.ch)))throw Error('멜로디 노트가 없는 MIDI입니다');libraryData.megalovania={data:libraryEncode(a),credit:$('libCredit').value.trim()||'개인 등록 / 채보 제작자 미확인',file:f.name};megaOptions83();if(!libAll255.some(x=>x.value==='lib_megalovania')){const other=libAll255.find(x=>x.value==='lib_yokai2');const code=other?.code||'?';libAll255.push({value:'lib_megalovania',index:libAll255.length+1,code,work:other?.work||'기타',ko:'메갈로바니아',jp:'MEGALOVANIA',char:'UNDERTALE / Sans'});if(!libGroups255.includes(code))libGroups255.push(code);}librarySave();libRender255();$('demoChoice').value='lib_megalovania';$('demoChoice').dispatchEvent(new Event('change'));}catch(e){$('libStatus').textContent=e.message}finally{megaImport83.value=''}};
 function libraryValidate(a){if(a.length<14||String.fromCharCode(...a.subarray(0,4))!=='MThd')throw Error('표준 MIDI 파일이 아닙니다');if(a.length>2*1024*1024)throw Error('곡당 2MB 제한');midiHeader85(a);}
function libraryEncode(a){let b='';for(let i=0;i<a.length;i+=8192)b+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(b)}
// Personal Pristine Beat MIDI replacement; original bundled copy remains intact.
window.haspPristineImport36=async function(file){const a=new Uint8Array(await file.arrayBuffer());libraryValidate(a);const notes=midi(a);if(!notes.some(n=>n.program===116&&!isDrum(n.ch)))throw Error('타이코 프로그램 116이 없는 MIDI입니다.');libraryData.pristine={data:libraryEncode(a),credit:'개인 등록 / 채보 제작자 미확인',file:file.name};librarySave();return notes.length;};
window.haspPristineReset36=function(){libraryData.pristine=bundledLibrary.pristine;librarySave();};

$('libFile').onchange=async()=>{try{const f=$('libFile').files[0];if(!f)return;const credit=$('libCredit').value.trim(),k=$('libChoice').value;if(!credit)throw Error('채보 제작자 이름을 입력하세요');const a=new Uint8Array(await f.arrayBuffer());libraryValidate(a);if(!midi(a).length)throw Error('재생 가능한 MIDI 노트 없음');const prev=availableEntry1412(k);libraryData[k]={data:libraryEncode(a),credit,file:f.name,userImportedMidi:true,work:prev?.work,composer:prev?.composer};librarySave()}catch(e){$('libStatus').textContent=e.message}finally{$('libFile').value=''}};
$('libRemove').onclick=()=>{delete libraryData[$('libChoice').value];librarySave()};
$('libExport').onclick=async()=>{const button=$('libExport');button.disabled=true;try{const parts=['{'];let count=0;for(const [key,entry] of Object.entries(libraryData)){const x=await loadSong85(entry);parts.push((count++?',':'')+JSON.stringify(key)+':'+JSON.stringify(x));}parts.push('}');const a=document.createElement('a'),u=URL.createObjectURL(new Blob(parts,{type:'application/json'}));a.href=u;a.download='PC98_Touhou_Library.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}catch(e){$('libStatus').textContent=e.message}finally{button.disabled=false}};
$('libImport').onchange=async()=>{try{const f=$('libImport').files[0];if(!f)return;if(f.size>26000000)throw Error('백업 크기 제한');const d=JSON.parse(await f.text()),checked={};for(const k of Object.keys(libraryTitles)){if(!d[k])continue;const x=d[k];if(typeof x.credit!=='string'||!x.credit.trim()||typeof x.data!=='string'||x.data.length>2800000)throw Error('잘못된 백업');const bytes=b64ToBytes(x.data);libraryValidate(bytes);const explicit=x.replaceExistingMidi===true||x.userImportedMidi===true;if(explicit){const n=midi(bytes);if(!n.length)throw Error('빈 MIDI: '+k);if(x.replaceExistingMidi===true&&(!n.some(q=>isDrum(q.ch))||new Set(n.filter(q=>!isDrum(q.ch)).map(q=>q.ch)).size<3))throw Error('다중 악기 및 드럼 검사 실패: '+k);}checked[k]={data:x.data,credit:x.credit,file:String(x.file||k+'.mid'),...(explicit?{userImportedMidi:true,source:typeof x.source==='string'&&/^https:\/\//i.test(x.source)?x.source:'',composer:typeof x.composer==='string'?x.composer:undefined,work:typeof x.work==='string'?x.work:undefined}:{})};}Object.assign(libraryData,checked);librarySave()}catch(e){$('libStatus').textContent=e.message}finally{$('libImport').value=''}};
const teaReference185=PC98_DATA["teaReference185"];
function estimateKey185(notes){const h=Array(12).fill(0);for(const n of notes)if(!isDrum(n.ch))h[n.n%12]+=Math.min(4,n.d||.1);const names=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];const profiles=[[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],[6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17]];const mean=h.reduce((a,b)=>a+b,0)/12;let results=[];for(let m=0;m<2;m++)for(let k=0;k<12;k++){const p=profiles[m],avg=p.reduce((a,b)=>a+b,0)/12;let xy=0,xx=0,yy=0;for(let i=0;i<12;i++){let x=h[(i+k)%12]-mean,y=p[i]-avg;xy+=x*y;xx+=x*x;yy+=y*y}results.push({key:names[k]+(m?'m':' major'),score:xy/(Math.sqrt(xx*yy)||1)})}return results.sort((a,b)=>b.score-a.score).slice(0,2).map(x=>x.key).join(' / ');}
// Centennial Festival: WAV-inspired bright piano arrangement, source MIDI untouched.
function centennialPiano14332(notes,k){
 if(k!=='lib_th06_14')return;
 for(const q of notes){
  if(q.program===80&&(q.ch===2||q.ch===6)){
   q.program=1;
   if(q.expressionData)q.expressionData={...q.expressionData,bankM:0,bankL:0};
  }else if(q.ch===17&&q.program===2){q.v*=.75;}
 }
}
// Original-key mode uses whole-song reference shifts, never saved per-part transpositions.
const wavKeyReference14336=Object.freeze({"moon":1,"beethoven":2,"lib_cirno":1,"lib_necro":-2,"lib_border":-3,"lib_owen":-4,"lib_meiji":-1,"lib_doll":-2,"lib_th13_8":12});
function keyReference14336(k,mode,source,manual=0){
 if(k==='lib_th08_16'){const game=mode==='game'||mode==='custom',correction=game?2:0;return {shift:correction+manual,correction,label:game?'GAME WAV reference / Dm→Em, Ebm→Fm':'SOURCE MIDI / encoded pitch',parts:false};}
 const game=mode==='game'||mode==='custom';
 const tono=k==='lib_th07_04';
 const knownTono=tono&&source?.credit==='ZUN (archive attribution)'&&source?.file==='4. The Fantastic Tales from Tono (ZUN).mid'&&typeof source.remoteMidi==='string';
 const sourceMatch=!source||!k.startsWith('lib_')||source.factoryMatch14336===true;
 const correction=game?(tono?(knownTono?2:0):(sourceMatch?(wavKeyReference14336[k]||0):0)):mode==='legacy'&&k==='tea'?-1:0;
 const label=mode==='midi'?'SOURCE MIDI / encoded pitch':mode==='legacy'?'LEGACY KEY':mode==='custom'?'CUSTOM / reference + part pitch':knownTono?'WAV reference estimate / Bm to C#m':game&&sourceMatch&&Object.hasOwn(wavKeyReference14336,k)?'GAME KEY / existing reference estimate':k==='tea'&&game?'REFERENCE / F# minor; opening D + F#': 'SOURCE pitch retained / WAV not verified';
 return {shift:correction+manual,correction,label,parts:mode==='custom'||mode==='legacy'};
}
// Only the verified bundled Hisaraito MIDI: CH08 doubles the violin at +8 st.
// The source bytes remain unchanged; SOURCE MIDI mode bypasses this correction.
function voyageTrumpetFactory14358(k,source){
 if(k!=='lib_th15_10'||source?.credit!=='Hisaraito'||typeof source.data!=='string'||source.data.length!==89592)return false;
 let h=2166136261;for(let i=0;i<source.data.length;i++)h=Math.imul(h^source.data.charCodeAt(i),16777619);
 return (h>>>0)===0x2855eea5;
}
function voyageTrumpetPart14358(ch,p){return ch===7&&p===56;}
function keyNotes182(notes,k,source){const mode=$('keyMode182').value,extra=Number($('keyOffset182').value)||0,sourceTono85=k==='lib_th07_04',hopesOriginal=k==='lib_hopesdreams';const ref=keyReference14336(k,mode,source,extra),shift=ref.shift;$('keyStatus182').textContent=ref.label+' / '+(shift>=0?'+':'')+shift+' st';const voyageFactory=voyageTrumpetFactory14358(k,source);const nitoriTuned=nitoriSource14360(k,source);pitchScan28(notes,k,voyageFactory,nitoriTuned);if(nitoriTuned)$('keyStatus182').textContent+=' | SOURCE RPN TUNING';if(voyageFactory&&mode==='game')$('keyStatus182').textContent+=' | MIDI CH08 TRUMPET −8 st';// Hisaraito's MIDI 15 trumpet doubles the lead 20 semitones down.
const mataraGame=k==='lib_th16_15'&&mode==='game'&&source?.factoryMatch14336===true&&source?.path==='data/songs/g9/th16_15.json'&&$('mataraMode272').value!=='original';
const result=notes.map(n=>isDrum(n.ch)?n:{...n,n:Math.max(0,Math.min(127,n.n+shift+(voyageFactory&&mode==='game'&&voyageTrumpetPart14358(n.ch,n.program)?-8:mataraGame&&n.ch===19&&n.program===56?8:k==='lib_th11_14'&&n.ch===0&&n.program===80&&mode==='game'?pitchOffset28(k,n.ch,n.program):(ref.parts||mode==='game'&&k==='lib_th10_7'&&n.program===6)&&!sourceTono85&&!hopesOriginal?pitchOffset28(k,n.ch,n.program):mode==='game'&&k==='lib_th15_13'&&source?.factoryMatch14336===true&&n.ch===20&&n.program===100?-3:0)))});$('keyStatus182').textContent+=' | MIDI estimate: '+estimateKey185(result);if(k==='lib_th08_16'&&(mode==='game'||mode==='custom')){for(const q of result)if(q.ch===3&&q.program===1){q.program=9;q.v*=.60;}}result.yokaiTimbre287=k==='lib_yokai2';if(k==='lib_yokai2')for(const n of result)if(!isDrum(n.ch)&&n.program===93)n.yokaiMelody286=true;if(k==='lib_th13_8')for(const q of result)if([6,7].includes(q.ch)&&q.program===0&&q.time<7.6){q.program=107;q.desireIntro2811=true;}if(k.startsWith('lib_th13_'))for(const q of result)if(isDrum(q.ch)&&[35,36].includes(q.n)){q.v*=1.48;if(q.rawV!==undefined)q.rawV*=1.48;}if(k==='lib_th10_4'){const groups=new Map();for(const q of result){if(isDrum(q.ch)||q.program>=32&&q.program<=39)continue;const id=q.ch+':'+q.program;if(!groups.has(id))groups.set(id,[]);groups.get(id).push(q);}for(const g of groups.values()){g.sort((a,b)=>a.time-b.time);const marked=new Map();for(let i=0;i+2<g.length;i++){const a=g[i],b=g[i+1],c=g[i+2],x=b.time-a.time,y=c.time-b.time;if(x<.085||x>.26||Math.abs(x-y)>x*.09||a.d<x*.65||b.d<y*.65||c.d>x*1.45)continue;for(const q of [a,b,c])marked.set(q,x);}for(const [q,step] of marked){q.d=Math.min(q.d,step*.78);q.v*=1.025;}}}if(k==='lib_pristine'){
 // Song-specific arrangement: preserve pitches, tempo, and original MIDI.
 const parts=new Map();
 for(const q of result){const id=q.ch+':'+(q.program??-1)+':'+(isDrum(q.ch)?q.n:0);if(!parts.has(id))parts.set(id,[]);parts.get(id).push(q);}
 for(const list of parts.values()){list.sort((a,b)=>a.time-b.time);let previous=-Infinity,run=0;
 for(const q of list){const gap=q.time-previous;run=gap>.19?0:run+1;previous=q.time;let f=1;
 if(isDrum(q.ch)){if([35,36].includes(q.n))f=run%4===0?1.08:1.01;else if([38,39,40].includes(q.n))f=gap<.12?(run%2===0?.97:.83):1.04;else if([42,44,46,49,52,57].includes(q.n))f=.91;}
 else if(q.program===116){f=gap<.13?(run%4===0?1.03:.83):1.05;if(q.n>=60)f*=.91;}
 else if(q.program===56){f=gap>.23?1.10:1.05;}
 else if(q.program===30)f=.96;
 else if(q.program===107)f=1.04;
 if(Number.isFinite(q.v))q.v=Math.min(.208,q.v*f);if(Number.isFinite(q.rawV))q.rawV=Math.min(.16,q.rawV*f);
 }}
}
if(k==='lib_native'&&source?.factoryMatch14336&&source.path==='data/songs/g2/native.json')nativeParts11(result);
centennialPiano14332(result,k);if(hopesOriginal){result.hopesGuitarMix=true;}result.moduleHints27=notes.moduleHints27;result.nativeEPGain81=k==='lib_native';result.balance184=balance184(result,k);result.pristineMix242=(k==='lib_pristine');result.mataraReed271=(k==='lib_th16_15');result.mataraBrass291=result.mataraReed271&&$('mataraMode272').value==='brass';result.mataraAuth289=result.mataraReed271&&['auth','brass'].includes($('mataraMode272').value);result.mataraStyle288=result.mataraReed271&&['style','auth','brass'].includes($('mataraMode272').value);result.mataraClean272=result.mataraReed271&&!result.mataraStyle288&&$('mataraMode272').value!=='original';if(result.mataraStyle288){for(const q of result){if(isDrum(q.ch))continue;const p=q.program;if(p===21){q.program=81;q.mataraLead288=true;}else if(p===29){q.program=30;}else if(p===30){q.program=29;}else if(p===54){q.program=62;}else if(p===5){q.program=0;} }result.balance184=balance184(result,k);const g=result.balance184.gain;g[5]*=1.18;g[3]*=.78;g[4]*=.86;g[19]*=1.12;if(result.mataraAuth289){for(const q of result){if(q.mataraLead288){q.mataraAuth289=true;q.mataraBrass291=result.mataraBrass291;}if(q.ch===19&&q.program===56&&q.time>=129.7&&q.n<60){q.v*=.62;if(q.rawV!==undefined)q.rawV*=.62;}}}}if(result.mataraClean272){for(let i=0;i<result.length;i++){const q=result[i];if(!isDrum(q.ch)&&[29,30].includes(q.program)&&q.n<=48)result[i]={...q,program:27,mataraOriginalProgram:q.program};}result.balance184=balance184(result,k);}result.preserveKit32=(k==='lib_history'||k==='lib_broken75alt');result.godsJazz14360=k==='lib_gods'&&source?.credit==='Kyolow33'&&source?.path==='data/songs/g4/th10_6_kyolow33.json';if(k==='lib_gods'&&source?.credit==='Kyolow33')for(const q of result)if(!isDrum(q.ch)&&q.program===6){q.v*=.5;if(q.rawV!==undefined)q.rawV*=.5;}
result.originalDrumKey83=k;return result;}
const mataraAlt272=PC98_DATA["mataraAlt272"];
const privateProfiles139={"th07_04":{"1":["OV Steel Gt2",25,0.9,4200,0.006,0.12,0],"2":["6-Str Bass",33,0.85,2400,0.009,0.09,0],"4":["St.ChoirAahs",52,0.8,2900,0.12,0.24,7],"6":["Strings 2",49,0.9,5100,0.07,0.2,5],"7":["Flute vib",73,0.9,6200,0.025,0.12,13],"8":["Bottle vib",76,0.8,3600,0.035,0.16,9],"9":["Gator Kit",-1,0.9,10000,0,0.05,0],"10":["Analog2 Set",-1,0.75,8500,0,0.05,0],"11":["Reed Romance",66,0.85,4200,0.035,0.13,10],"13":["42nd Bass",33,0.9,1700,0.012,0.08,0]},"th16_15":{"0":["Reed Romance",66,0.9,4200,0.035,0.13,10],"1":["Rock P-Bass Pick",34,0.88,3400,0.004,0.08,0],"2":["Rickenbacker Amp",30,0.72,3100,0.004,0.1,0],"3":["Romantic Tp",56,1,8500,0.008,0.12,16],"4":["St.Brass",61,0.9,6500,0.018,0.13,5],"5":["Model D Close",0,0.9,8000,0.003,0.12,0],"6":["Yamaha C7 Player",1,0.87,10000,0.003,0.18,0],"7":["Pristine Bell",98,0.8,12000,0.003,0.28,0],"8":["Pinstripe",100,0.78,4500,0.06,0.24,4],"9":["Elementic",-1,0.95,11000,0,0.05,0],"10":["Reed Romance D",65,0.8,3800,0.03,0.14,12],"11":["Reed Romance D",67,0.8,3200,0.04,0.14,9]},"th13_8":{"0":["Yamaha C7 Close",0,0.9,9000,0.003,0.12,0],"1":["Boesendorfer Player",1,0.85,6500,0.004,0.18,0],"2":["Model D Close",0,0.9,8000,0.003,0.12,0],"3":["Yamaha C7 Player",1,0.87,10000,0.003,0.18,0],"4":["Attack Clav 2",7,0.9,7800,0.002,0.07,0],"5":["Oct.JP Saw",81,0.8,6500,0.008,0.12,4],"6":["Syn Mallet 3",98,0.85,8500,0.003,0.19,0],"7":["Sweep Pad 3",95,0.75,3800,0.16,0.28,5],"8":["St.Slow Str",49,0.85,5000,0.13,0.25,5],"11":["SH101",39,0.88,2200,0.006,0.09,0],"12":["Reso Pulse",39,0.8,3400,0.008,0.12,0],"15":["Mini Works / Trance",-1,0.8,9500,0,0.05,0]},"th19_1s":{"0":["Solo Violin",40,0.9,6200,0.035,0.15,15],"1":["Loose Lips Trumpet",56,0.95,7200,0.015,0.14,12],"2":["Brass 1",61,0.9,5800,0.018,0.12,4],"3":["Yamaha C7 Player",1,0.88,10000,0.003,0.18,0],"4":["Model D Close",0,0.9,8000,0.003,0.12,0],"5":["Hardcore Finger Bass",33,0.9,2800,0.006,0.09,0],"6":["Studio Rock Bass",34,0.85,3800,0.004,0.08,0],"7":["Loose Lips Trombone",57,0.9,4900,0.025,0.15,9],"8":["Stereo Steel Guitar",25,0.9,7500,0.004,0.13,0],"9":["Triebwerk Drum Kit",-1,0.9,10000,0,0.05,0]}};
function privateShape139(n,k,ch){const p=privateProfiles139[k]?.[ch];if(!p)return;const [name,program,gain,cutoff,attack,release,vib]=p; if(program===-1){n.ch=drumChannel(n.n);n.program=undefined;}else n.program=program;n.expressionData={...n.expressionData,privatePatch:{name,gain,cutoff,attack,release,vib},...(program===56?{bankM:98,bankL:0}:{})};}
function privateVoices138(notes,k,credit){
 const palto=credit==='KR.Palto47',bun=credit==='ステンBUN';if(!palto&&!bun)return notes;
 const tohno=[0,25,33,0,52,0,49,73,76,undefined,undefined,66,0,33];
 for(const n of notes){const ch=n.ch<9?n.ch:n.ch===9?10:n.ch>=16?n.ch-5:9;let p=n.program;let ex={...n.expressionData};
 if(k==='th07_04'){if(ch===10){n.ch=drumChannel(n.n);n.program=undefined;ex={drumKit:25,bankM:120,bankL:0};n.v*=.55;}else if(isDrum(n.ch)){ex.drumKit=16;}else n.program=tohno[ch]??p;}
 else if(bun&&k==='th10_4'&&(ch===0||ch===1)){n.program=56;ex.bankM=98;ex.bankL=0;}
 else if(bun&&ch===10&&ex.bankM===106){n.ch=drumChannel(n.n);n.program=undefined;ex={drumKit:p||8,bankM:120,bankL:0};n.v*=.65;}
 else if(palto&&p===56){ex.bankM=98;ex.bankL=0;}
 if(!isDrum(n.ch)){if(p===30)n.v*=.78;if(p===33||p===36||p===39)n.v*=.88;if(p===49||p===52)n.d+=.035;}
 n.expressionData=ex;if(palto)privateShape139(n,k,ch);
 }return notes;
}
// Trim only library playback. Keep imported files and the MIDI editor on their source timeline.
// Matara only: transparent late-section backing trim, on the playback timeline.
function mataraLateMix14328(notes){
 if(notes.originalDrumKey83!=='lib_th16_15'||$('mataraMode272')?.value==='original')return notes;
 const result=Object.assign([],notes);
 for(let i=0;i<notes.length;i++){
  const q=notes[i];if(q.time<130||q.mataraLead288)continue;
  let target=1;
  if(isDrum(q.ch)){
   if([35,36,38,40,41,43,45,47,48,50].includes(q.n))target=1.06;
   else if([42,44,46,49,51,52,55,57,59].includes(q.n))target=.99;
  }
  else if([29,30].includes(q.program))target=1.06;
  else if([27,28,31].includes(q.program))target=1.04;
  else if(q.program>=48&&q.program<=55)target=1.12;
  else if(q.program>=56&&q.program<=63&&((q.ch===19&&q.n<60)||([3,4].includes(q.ch)&&q.n<72)))target=1.12;
  else if(q.program>=32&&q.program<=39)target=1.08;
  if(target===1)continue;
  const amount=Math.min(1,(q.time-130)/1.2),gain=1+(target-1)*amount;
  if(gain===1)continue;
  result[i]={...q,v:q.v*gain};
  if(Number.isFinite(q.rawV))result[i].rawV=q.rawV*gain;
 }
 return result;
}
// Playback-only trim for the two written guitar parts in Jelly Stone's transition.
function jellyStoneGuitarMix(notes){
 if(notes.originalDrumKey83!=='lib_th17_3'||!$('autoBalance184')?.checked)return notes;
 const levelDb=new Map([[0,-2],[2,-1.25]]);
 const quarterSecond=.25;
 const mixed=Object.assign([],notes);
 for(let i=0;i<notes.length;i++){
  const note=notes[i],db=levelDb.get(note.ch);
  if(db===undefined||note.program!==(note.ch===0?30:29)||overrides[note.ch]!=null||patchEdited[note.ch])continue;
  if(note.time<=34||note.time>=40)continue;
  const amount=Math.min(1,(note.time-34)/quarterSecond,(40-note.time)/quarterSecond);
  mixed[i]={...note,v:note.v*10**(db*amount/20)};
 }
 return mixed;
}
function playLibraryNotes(notes,label){
 const first=notes.reduce((t,n)=>Math.min(t,n.time),Infinity);
 if(!Number.isFinite(first)||first<1)return playNotes(jellyStoneGuitarMix(mataraLateMix14328(notes)),label);
 const shift=first-0.08;
 // Preserve array metadata and shift each shared controller lane once, including
 // pre-roll events. Seeking and looping reuse this same playback timeline.
 const shifted=Object.assign([],notes), lanes=new Map();
 for(let i=0;i<notes.length;i++){
  const n=notes[i], ex=n.expressionData;
  const copy=shifted[i]={...n,time:n.time-shift};
  if(!ex?.lane)continue;
  if(!lanes.has(ex.lane))lanes.set(ex.lane,ex.lane.map(e=>({...e,time:e.time-shift})));
  copy.expressionData={...ex,time:ex.time-shift,lane:lanes.get(ex.lane)};
 }
 return playNotes(jellyStoneGuitarMix(mataraLateMix14328(shifted)),label);
}
// The bundled Old Yuanxian MIDI has RPN coarse tuning (+12 on MIDI CH03)
// and GS rhythm assignments on MIDI CH15/16. Honor those source commands
// through the existing parser, without changing the defaults for other scores.
function yuanxianSource14359(k,source){
 if(k!=='th13_9'||source?.credit!=='hisaraito'||typeof source.data!=='string'||source.data.length!==177980)return false;
 let h=2166136261;for(let j=0;j<source.data.length;j++)h=Math.imul(h^source.data.charCodeAt(j),16777619);
 return (h>>>0)===0xf522e52e;
}
function nitoriSource14360(k,source){return (k==='th10_7'||k==='lib_th10_7')&&source?.credit==='ルヴィ'&&source?.path==='data/songs/g4/th10_7_ruvi.json';}
function libraryMidi14359(a,k,source){
 const sourcePartSettings=k==='th10_2'||k==='private143_bunhitok'||yuanxianSource14359(k,source);
 return midi(a,sourcePartSettings,sourcePartSettings||nitoriSource14360(k,source));
}
let parsedMidi14360=null;
function cloneMidi14360(notes){
 const lanes=new Map(),out=notes.map(note=>{const ex=note.expressionData;if(!ex)return {...note};let lane=ex.lane;if(lane){if(!lanes.has(lane))lanes.set(lane,lane.map(e=>({...e})));lane=lanes.get(lane);}return {...note,expressionData:{...ex,...(lane?{lane}:{})}};});
 out.moduleHints27=[...(notes.moduleHints27||[])];return out;
}
function cachedLibraryMidi14360(k,source){
 const data=source.data,settings=(k==='th10_2'||k==='private143_bunhitok'||yuanxianSource14359(k,source)?'gs':nitoriSource14360(k,source)?'coarse':'standard');
 if(parsedMidi14360?.data===data&&parsedMidi14360.settings===settings)return cloneMidi14360(parsedMidi14360.notes);
 const a=b64ToBytes(data);libraryValidate(a);const notes=libraryMidi14359(a,k,source);
 parsedMidi14360=null;
 if(!window.fonicaMobileClean&&notes.length<=24000&&data.length<=600000){
  const lanes=new Set(notes.map(n=>n.expressionData?.lane).filter(Boolean));let entries=0;for(const lane of lanes)entries+=lane.length;
  if(entries<=40000){parsedMidi14360={data,settings,notes};return cloneMidi14360(notes);}
 }
 return notes;
}
async function playLibrary(k){const epoch=playEpoch84;const original=!!window.pc98OriginalDark;window.pc98OriginalDark=false;await window.pc98DarkReady;await window.fonicaSFReady;if(epoch!==playEpoch84)return;const explicit=window.pc98ExplicitMidi14384;window.pc98ExplicitMidi14384=null;let x=explicit?.key===k&&midiEntryUsable14338(explicit.entry)?{...libraryData[k],...explicit.entry}:availableEntry1412(k,original);if(!x&&skipFailedNavigation14338('lib_'+k))return;if(!x&&(k==='th07_04'||k==='th19_1s')){missingBeep99('lib_'+k,true);$('status').textContent='개인 채보 비교 패널에서 MIDI를 등록하세요';return}if(!x){missingBeep99('lib_'+k,true);$('libChoice').value=k;$('libStatus').textContent='MIDI 파일과 채보 제작자를 등록하세요';$('touhouLibrary').open=true;$('touhouLibrary').scrollIntoView();$('status').textContent='미등록 곡';return}const sourceIdentity=midiIdentity14384(x);let a,parsed;try{x=await loadSong85(x);if(epoch!==playEpoch84)return;if(parsedEditions05.has(x)){libraryValidate(b64ToBytes(x.data));parsed=parsedEditions05.get(x);}else parsed=cachedLibraryMidi14360(k,x);if(x.fusionUnverified){const probe=parsed;if(!probe.some(n=>isDrum(n.ch))||new Set(probe.filter(n=>!isDrum(n.ch)).map(n=>n.ch)).size<3)throw Error('다중 악기 및 드럼 채보 검증 실패');if(probe.reduce((m,n)=>Math.max(m,n.time+n.d),0)<45)throw Error('45초 미만 채보: 전체 곡 여부 확인 필요');libraryData[k]={...x,fusionUnverified:false};librarySave();}if(!parsed.length)throw Error('재생 가능한 MIDI 노트 없음');}catch(err){if(epoch===playEpoch84&&sourceIdentity){failedMidiSources14384.set(k,sourceIdentity);err.fonicaSourceFailed=true;}throw err;}void remember12(x);failedMidiSources14384.delete(k);failedAuto1419.delete("lib_"+k);const canonical144=({private143_bun:'th10_4',private143_bunhitok:'th10_2',private143_bunfall:'fall',private143_palto13:'th13_8',private143_palto16:'th16_15',private143_palto19:'th19_1s',private143_paltoTohno:'th07_04'})[k]||k;let notes=privateVoices138(parsed,canonical144,x.credit);if(notes.length&&(x.credit==='KR.Palto47'||x.credit==='ステンBUN'||k.startsWith('private143_'))){let start=Infinity;for(const n of notes)start=Math.min(start,n.time);if(start>0&&Number.isFinite(start)){for(const n of notes)n.time-=start;}}k=canonical144;showEdition05(k,x);if(k==='th07_04'){const hints=notes.moduleHints27;notes=notes.filter(n=>n.time<270).map(n=>({...n,d:Math.min(n.d,270-n.time)}));notes.moduleHints27=hints;}setNowPlaying({trackKey:'lib_'+k,file:x.file,title:displayTitle14384(k,libraryTitles[k]),composer:x.composer||(k==='megalovania'||k==='deathglamour'?'Toby Fox':k.startsWith('demo_')?'Fredrik Johansson':k.startsWith('hasp_')?'HASP Originals':'ZUN / 上海アリス幻樂団'),arranger:x.credit,memo:'MIDI library / key mode selectable'});notes.originalDrumKey83='lib_'+k;playLibraryNotes(x.credit==='KR.Palto47'||x.credit==='ステンBUN'?notes:keyNotes182(notes,'lib_'+k,{...x,factoryMatch14336:!!bundledLibrary[k]&&x.file===bundledLibrary[k].file&&x.credit===bundledLibrary[k].credit&&(!!x.remoteMidi||!!x.path||libraryData[k]===bundledLibrary[k])}),'재생 중 / '+displayTitle14384(k,libraryTitles[k]));}
let songKeyMemory2026={};try{songKeyMemory2026=JSON.parse(localStorage.getItem('fonica.songKeys2026')||'{}')||{}}catch{}
function restoreSongKey2026(){const v=songKeyMemory2026[$('demoChoice').value];$('keyOffset182').value=String(v?.offset??0);$('keyMode182').value=v?.mode??'game';$('keyStatus182').textContent='Key applied at next playback';}
function saveSongKey2026(){const k=$('demoChoice').value;if(!k)return;songKeyMemory2026[k]={offset:Number($('keyOffset182').value)||0,mode:$('keyMode182').value};try{localStorage.setItem('fonica.songKeys2026',JSON.stringify(songKeyMemory2026))}catch{}}
$('demoChoice').addEventListener('change',restoreSongKey2026);for(const id of ['keyOffset182','keyMode182']){ $(id).addEventListener('input',saveSongKey2026);$(id).addEventListener('change',saveSongKey2026); }restoreSongKey2026();
libraryRefresh();
$('libStatus').textContent='재생 메뉴에서 곡을 선택하세요';


let sf16=null,bank16={},dropped16=0;const fx16=[],amp16map=new WeakMap(),sfKeys16=new Set();
// Keep a route for disabled chorus channels without running a silent LFO per channel.
function setupFx16(i,bus){
 fx16[i]={bus};
 updateChorus16(i,Number($('chor16_'+i)?.value||0)/100,true);
}
function updateChorus16(i,level,initial=false){
 const fx=fx16[i];
 if(!fx)return;
 if(!fx.g){
  if(!level)return;
  createChorus16(i,fx);
 }
 if(initial)fx.g.gain.value=level;
 else fx.g.gain.setTargetAtTime(level,ac.currentTime,.03);
}
function createChorus16(i,fx){const bus=fx.bus;const g=ac.createGain(),delay=ac.createDelay(.06),p=ac.createStereoPanner(),lfo=ac.createOscillator(),depth=ac.createGain();lfo.frequency.value=.33+i*.009;depth.gain.value=.0025;lfo.connect(depth).connect(delay.delayTime);lfo.start();g.gain.value=0;delay.delayTime.value=.018+(i%3)*.003;p.pan.value=i%2?.65:-.65;bus.connect(delay).connect(g).connect(p).connect(master);fx.g=g;}
function ampRoute16(bus){let x=amp16map.get(bus);if(x)return x;const hp=ac.createBiquadFilter(),shape=ac.createWaveShaper(),lp=ac.createBiquadFilter(),g=ac.createGain();hp.type='highpass';hp.frequency.value=100;lp.type='lowpass';lp.frequency.value=4200;shape.curve=Float32Array.from({length:1024},(_,i)=>Math.tanh((i/511.5-1)*2.4)/Math.tanh(2.4));g.gain.value=.55;hp.connect(shape).connect(lp).connect(g).connect(bus);amp16map.set(bus,hp);return hp;}
// RIFF SF2 PCM16 reader. Preset and instrument global/local zones.
function parseSF16(buf){const d=new DataView(buf),tag=o=>String.fromCharCode(...new Uint8Array(buf,o,4)),u=o=>d.getUint16(o,true),w=o=>d.getUint32(o,true);if(buf.byteLength<12||tag(0)!=='RIFF'||tag(8)!=='sfbk')throw Error('Invalid SF2');const chunks={};function scan(a,b){while(a+8<=b){let k=tag(a),n=w(a+4),e=a+8+n;if(e>b)throw Error('Truncated SF2');if(k==='LIST')scan(a+12,e);else chunks[k]=[a+8,n];a=e+(n&1);}}scan(12,Math.min(buf.byteLength,w(4)+8));for(const k of ['smpl','phdr','pbag','pgen','inst','ibag','igen','shdr'])if(!chunks[k])throw Error('Missing '+k);const list=(k,n,fn)=>{let [a,l]=chunks[k];return Array.from({length:Math.floor(l/n)},(_,i)=>fn(a+i*n))};const ph=list('phdr',38,o=>({name:new TextDecoder().decode(new Uint8Array(buf,o,20)).split('\0')[0].trim(),p:u(o+20),b:u(o+22),z:u(o+24)})),ins=list('inst',22,o=>u(o+20)),pb=list('pbag',4,o=>u(o)),ib=list('ibag',4,o=>u(o)),pg=list('pgen',4,o=>[u(o),u(o+2)]),ig=list('igen',4,o=>[u(o),u(o+2)]),sh=list('shdr',46,o=>({a:w(o+20),b:w(o+24),ls:w(o+28),le:w(o+32),sr:w(o+36),root:d.getUint8(o+40),fine:d.getInt8(o+41),type:u(o+44)}));const presets=new Map(),names=new Map();function zones(b,g,a,e){let out=[];for(let i=a;i<e;i++)out.push(Object.fromEntries(g.slice(b[i],b[i+1])));return out}function range(x,k,n){let r=x[k]??32512;return n>=(r&255)&&n<=(r>>8)}for(let i=0;i<ph.length-1;i++){let p=ph[i],out=[],global={};for(const zz of zones(pb,pg,p.z,ph[i+1].z)){if(zz[41]===undefined){global=zz;continue}let z={...global,...zz},idx=z[41];if(idx>=ins.length-1)continue;let gi={};for(const iz of zones(ib,ig,ins[idx],ins[idx+1])){if(iz[53]===undefined){gi=iz;continue}let q={...gi,...iz},h=sh[q[53]];if(h&&h.type<32768&&h.b>h.a&&h.b*2<=chunks.smpl[1]&&h.sr>=400&&h.sr<=96000)out.push({z,q,h,id:q[53]});}}if(out.length){presets.set(p.b+':'+p.p,out);names.set(p.b+':'+p.p,p.name)}}return {buf,d,offset:chunks.smpl[0],presets,names,range};}
const neoChoice142=new Map();
function isSlapPack142(){return !!sf16&&sf16.presets.size===2&&sf16.presets.has('0:36')&&sf16.presets.has('0:37');}
function neoZones142(ch,p,m,l){if(isSlapPack142())return !isDrum(ch)&&(p===36||p===37)?sf16.presets.get('0:'+p):null;const drum=isDrum(ch),forced=neoChoice142.get(ch),patch=bank16.neoPatchName||bank16.privatePatch?.name||'',norm=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'');let keys=drum?['128:'+p,'128:0']:[(m*128+l)+':'+p,m+':'+p,l+':'+p,'0:'+p];if(!drum&&patch){const match=[...sf16.names].find(([k,v])=>norm(v)===norm(patch));if(match)keys.unshift(match[0]);}if(!drum&&p===56&&m===98)keys.unshift('0:56');if(forced)keys.unshift(forced);const key=keys.find(k=>sf16.presets.has(k));return key?sf16.presets.get(key):null;}
function neoPanel142(){const el=$('neoPresets142');if(!el)return;el.replaceChildren();neoChoice142.clear();if(!sf16)return;for(let ch=0;ch<21;ch++){const l=document.createElement('label'),sel=document.createElement('select');l.textContent='CH '+(ch+1)+' ';sel.add(new Option('AUTO / MIDI BANK',''));for(const [k,v] of sf16.names){if((k.startsWith('128:'))!==isDrum(ch))continue;sel.add(new Option(k+' '+v,k));}sel.onchange=()=>{if(sel.value)neoChoice142.set(ch,sel.value);else neoChoice142.delete(ch)};l.append(sel);el.append(l);}}
function sfVoice16(ch,n,d,v,t,p,mpan){if(!sf16||!Number.isInteger(p))return false;let msb=bank16.bankM||0,lsb=bank16.bankL||0,vel=Math.max(1,Math.min(127,Math.round((bank16.rawV??v)/.16*127))),zones=neoZones142(ch,p,msb,lsb);if(!zones)return false;let matches=zones.filter(x=>x.h.b-x.h.a<=3000000&&[x.z,x.q].every(z=>sf16.range(z,43,n)&&sf16.range(z,44,vel))).slice(0,2);if(!matches.length)return false;for(const x of matches){let {h,q,z,id}=x;const edit=sfEdits17.get(id);if(edit){h={...h,ls:h.a+edit.ls,le:h.a+edit.le,root:edit.root};q={...q,54:1,58:edit.root};}let key='sf16:'+id,b=cachedPCM98(key);if(!b){if(h.b-h.a>3000000)continue;b=ac.createBuffer(1,h.b-h.a,h.sr);let a=b.getChannelData(0);for(let j=0;j<a.length;j++)a[j]=sf16.d.getInt16(sf16.offset+2*(h.a+j),true)/32768;cachePCM(key,b);if(decodedSamples.has(key))sfKeys16.add(key)}const signed=x=>((x||0)<<16)>>16,o=ac.createBufferSource(),g=ac.createGain(),pan=ac.createStereoPanner();o.buffer=b;o.playbackRate.value=2**((n-(q[58]??h.root)+signed(q[51])+signed(z[51])+(signed(q[52])+signed(z[52])+h.fine)/100)/12);capturePitch(o);if((q[54]&1)&&h.le>h.ls&&h.ls>=h.a&&h.le<=h.b){o.loop=true;o.loopStart=(h.ls-h.a)/h.sr;o.loopEnd=(h.le-h.a)/h.sr}let peak=Math.max(.0001,v*1.4/matches.length*10**(-Math.max(0,signed(q[48])+signed(z[48]))/200)),slap=isSlapPack142()&&(p===36||p===37),r=ads17.get(p)?.r??(slap?.075:.15),end=t+d+r;if(ads17.has(p))env17(g.gain,t,d,peak,ads17.get(p));else if(slap){const a=Math.min(.0025,d*.2),h=t+Math.max(.004,d),decay=Math.min(h,t+a+.055);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak*1.16,t+a);g.gain.exponentialRampToValueAtTime(Math.max(.0001,peak*.84),decay);g.gain.setValueAtTime(Math.max(.0001,peak*.84),h);g.gain.exponentialRampToValueAtTime(.0001,end);}else{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+(hopesBow11(p)?hopesAttack11(d):Math.min(.012,d*.3)));g.gain.setValueAtTime(peak,t+d);g.gain.exponentialRampToValueAtTime(.0001,end);}const art1420=bank16.stringArt1420;if(art1420&&!ads17.has(p))shapeString1420(g.gain,t,d,end,peak,art1420,p>=32);if(art1420)pitchString1421(o,t,d,art1420);pan.pan.value=Math.max(-1,Math.min(1,mpan??signed(q[17])/500));let body=null,snap=null;if(slap){body=ac.createBiquadFilter();body.type='peaking';body.frequency.value=170;body.Q.value=.9;body.gain.value=studioOn143('naturalBass1435')?.4:2;snap=ac.createBiquadFilter();snap.type='peaking';snap.frequency.value=p===36?1100:2100;snap.Q.value=.85;snap.gain.value=studioOn143('naturalBass1435')?(.5+vel/127*.65+(art1420?.ghost?-1:0)):2+vel/127*1.5+(art1420?.accent?.5:art1420?.ghost?-2:0);o.connect(body).connect(snap).connect(g);}else o.connect(g);g.connect(pan).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();body?.disconnect();snap?.disconnect();g.disconnect();pan.disconnect()};o.start(t);o.stop(end)}const art=bank16.stringArt1420;if(art){stringNoise1421(t,d,v,ch,mpan,art);overtoneString1421(ch,n,d,v,t,mpan,art);sympathetic143(ch,n,d,v,t,mpan,art);}track(ch,n,t,t+d,v,p,"PCM");return true;}
function clearSF16(){stopAll();sf16=null;neoPanel142();for(const k of sfKeys16)evictPCM14360(k);sfKeys16.clear();$('sfEnable16').checked=false;$('sfStatus16').textContent='INTERNAL BANK';}
function neoDB141(){return new Promise((resolve,reject)=>{const q=indexedDB.open('pc98-local-sf2',1);q.onupgradeneeded=()=>q.result.createObjectStore('bank');q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);});}
async function neoStore141(mode,file){const db=await neoDB141();try{return await new Promise((resolve,reject)=>{const tx=db.transaction('bank',mode==='get'?'readonly':'readwrite'),st=tx.objectStore('bank'),q=mode==='get'?st.get('active'):mode==='delete'?st.delete('active'):st.put(file,'active');tx.oncomplete=()=>resolve(q.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}finally{db.close();}}
async function neoLoad141(f){if(f.size>512*1024*1024)throw Error('SF2 limit 512 MiB');clearSF16();$('sfStatus16').textContent='Loading '+f.name;sf16=parseSF16(await f.arrayBuffer());neoPanel142();$('sfEnable16').checked=true;$('sfStatus16').textContent=f.name+' / '+(isSlapPack142()?'SLAP 1 + 2 ONLY / OTHER VOICES INTERNAL':sf16.presets.size+' presets / ACTIVE');}
$('sf16').onchange=async()=>{try{const f=$('sf16').files[0];if(!f)return;await neoLoad141(f);try{if(isSlapPack142()&&f.size<3000000){const a=new Uint8Array(await f.arrayBuffer());let str='';for(let i=0;i<a.length;i+=8192)str+=String.fromCharCode(...a.subarray(i,i+8192));localStorage.setItem('fonica.slap.backup',JSON.stringify({name:f.name,data:btoa(str)}));}else localStorage.removeItem('fonica.slap.backup');}catch(e){}navigator.storage?.persist?.().catch(()=>{});try{await neoStore141('put',new File([await f.arrayBuffer()],f.name));$('sfStatus16').textContent+=' / SAVED LOCALLY';}catch(e){$('sfStatus16').textContent+=' / storage unavailable';}}catch(e){$('sfStatus16').textContent=e.message}finally{$('sf16').value=''}};
$('sfClear16').onclick=async()=>{clearSF16();try{await neoStore141('delete')}catch(e){$('sfStatus16').textContent+=' / storage deletion failed';}};
let neoUser141=false; $('sf16').addEventListener('change',()=>{neoUser141=true},true);$('sfClear16').addEventListener('click',()=>{neoUser141=true;try{localStorage.removeItem('fonica.slap.backup')}catch(e){}},true);window.fonicaSFReady=neoStore141('get').catch(()=>null).then(async f=>{if(!f){try{const x=JSON.parse(localStorage.getItem('fonica.slap.backup')||'null');if(x){const a=Uint8Array.from(atob(x.data),c=>c.charCodeAt(0));f=new File([a],x.name)}}catch(e){}}if(f&&!sf16&&!neoUser141){await neoLoad141(f);$('sfStatus16').textContent+=' / RESTORED LOCALLY';}}).catch(e=>{$('sfStatus16').textContent='SF2 restore: '+e.message;});

for(let i=0;i<21;i++){if(isDrum(i))continue;let l=document.createElement('label');l.textContent=names[i]+' CHORUS';let a=document.createElement('input');a.type='range';a.min=0;a.max=35;a.value=0;a.id='chor16_'+i;a.oninput=()=>updateChorus16(i,+a.value/100);l.append(a);$('fx16').append(l)}
$('cleanup16').onclick=()=>{stopAll();decodedSamples.clear();cacheBytes=0;mostRecentPCM46=undefined;sfKeys16.clear();parsedMidi14360=null;dropped16=0;refreshDiagnostics138();};
$('view16').onchange=()=>{let v=$('view16').value;document.body.classList.toggle('pixelmode',v==='pixel');$('pixel16').hidden=v!=='pixel';$('lcd16').hidden=v!=='lcd';};
function refreshDiagnostics138(){
 const heap=performance.memory?.usedJSHeapSize;
 text46($('monitor16'),'FX '+auxAudio84.size+' | PCM '+(cacheBytes/1048576).toFixed(1)+'MB | SOURCES '+voices.length+' | DROPPED '+dropped16+' | LIGHT '+reduced21+' | LATE '+late20+' / '+Math.round(maxLate20*1000)+'ms | JS HEAP '+(heap?(heap/1048576).toFixed(0)+'MB':'N/A'));
 text46($('perf17'),'NODES '+voices.length+' / '+$('cap17').value+' | PCM '+(cacheBytes/1048576).toFixed(2)+' MB | SKIP '+dropped16);
}
function monitor16(){if(document.hidden||window.pc98Mini128)return;if(!$('perfDialog27').open&&$('lcd16').hidden&&($('pixel16').hidden||!$('pixel16').getClientRects().length))return;let now=ac?.currentTime||0;if($('perfDialog27').open)refreshDiagnostics138();if(document.hidden)return;if($('lcd16').hidden&&($('pixel16').hidden||!$('pixel16').getClientRects().length))return;const active=live.map(a=>a.filter(n=>n.start<=now&&n.end>now));if(!$('lcd16').hidden)$('lcd16').textContent='SOUND MODULE  /  '+$('clock').textContent+'\n'+active.map((a,i)=>String(i+1).padStart(2,'0')+' '+instrumentName(i,a[0]?.program).slice(0,23).padEnd(23)+' '+('▮'.repeat(Math.min(12,a.length*3))).padEnd(12,'·')).join('\n');if(window.fonicaMobileClean||$('pixel16').hidden||!$('pixel16').getClientRects().length)return;let c=$('pixel16').getContext('2d');c.fillStyle='#050811';c.fillRect(0,0,640,400);c.font='10px monospace';c.fillStyle='#8b9fff';pixelText17(c,'FMDSP / OPNA STUDIO 1.19     '+$('clock').textContent,8,13);c.strokeStyle='#4859bc';c.strokeRect(2,20,636,377);for(let i=0;i<21;i++){let col=i<11?0:1,y=28+(i%11)*32,x=8+col*316,a=active[i];c.fillStyle='#8b9fff';pixelText17(c,names[i]+' ',x,y+9);const shown=a.find(n=>n.fallback)||a[0];c.fillStyle=shown?.fallback?'#ff5252':'#8b9fff';pixelText17(c,instrumentName(i,shown?.program).slice(0,23),x+(names[i].length+1)*6,y+9);for(let j=0;j<48;j++){c.fillStyle=a.some(n=>n.n===j+36)?'#ffb000':'#bfc8ff';c.fillRect(x+j*5,y+13,4,11)}c.fillStyle='#6677cc';c.fillRect(x,y+26,Math.min(240,a.length*30),3)}c.fillStyle='#8b9fff';pixelText17(c,$('songTitle').textContent.slice(0,70),8,390);}
(window.fonicaUIPoll||setInterval)(()=>{if(!document.hidden)monitor16();},1500);


const ads17=new Map(),sfEdits17=new Map();
function env17(g,t,d,peak,e){d=Math.max(.03,d);let a=Math.min(e.a,d*.7),dec=Math.min(e.d,Math.max(.001,d-a)),sus=Math.max(.0001,peak*e.s);g.setValueAtTime(.0001,t);g.linearRampToValueAtTime(peak,t+a);g.linearRampToValueAtTime(sus,t+a+dec);g.setValueAtTime(sus,t+d);g.exponentialRampToValueAtTime(.0001,t+d+e.r)}
const bound17=(id,lo,hi,def)=>{let v=Number($(id).value);return Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):def};
for(let i=0;i<names.length;i++)if(!isDrum(i))$('part17').add(new Option(names[i],i));for(let i=0;i<128;i++){ $('patch17').add(new Option(String(i).padStart(3,'0')+' '+GM_NAMES[i],i));$('adsProg17').add(new Option(GM_NAMES[i],i));}$('patch17').add(new Option('AUTO / MIDI',-1),0);$('patch17').value=-1;
function part17(){let ch=+$('part17').value;$('patch17').value=overrides[ch]??-1;$('level17').value=Math.round(channelGain[ch]*100)}$('part17').onchange=part17;$('patch17').onchange=()=>{let ch=+$('part17').value,p=+$('patch17').value;overrides[ch]=p<0?null:p;};$('level17').oninput=()=>{channelGain[+$('part17').value]=+$('level17').value/100;mix()};part17();
function showAds17(){let e=ads17.get(+$('adsProg17').value);$('adsOn17').checked=!!e;for(let [id,k,mul,def] of [['a17','a',1000,15],['d17','d',1000,100],['s17','s',100,80],['r17','r',1000,150]])$(id).value=e?Math.round(e[k]*mul):def;}$('adsProg17').onchange=showAds17;$('saveAds17').onclick=()=>{let p=+$('adsProg17').value;if(!$('adsOn17').checked)ads17.delete(p);else ads17.set(p,{a:bound17('a17',1,1000,15)/1000,d:bound17('d17',1,2000,100)/1000,s:bound17('s17',0,100,80)/100,r:bound17('r17',5,2000,150)/1000});};$('resetAds17').onclick=()=>{ads17.delete(+$('adsProg17').value);showAds17()};$('testAds17').onclick=()=>{init();stopAll();let p=+$('adsProg17').value;auditioning=true;try{tone(0,p>=32&&p<=39?40:60,1,.12,ac.currentTime+.05,p,0)}finally{auditioning=false}};
let sfSeen17=null,sfList17=new Map();function sfRefresh17(){if(sfSeen17===sf16)return;sfSeen17=sf16;sfEdits17.clear();sfList17.clear();$('sfPick17').replaceChildren();if(sf16)for(const [preset,zones] of sf16.presets)for(const x of zones)if(!sfList17.has(x.id)){sfList17.set(x.id,{...x,preset});$('sfPick17').add(new Option('SAMPLE '+x.id+' / BANK:PATCH '+preset,x.id))}sfShow17()}
function sfShow17(){let x=sfList17.get(+$('sfPick17').value),c=$('wave17').getContext('2d');c.fillStyle='#030711';c.fillRect(0,0,320,80);if(!x||!sf16){$('sfInfo17').textContent='LOAD SF2 FIRST';return}let h=x.h,e=sfEdits17.get(x.id)||{ls:h.ls-h.a,le:h.le-h.a,root:h.root};$('ls17').value=e.ls;$('le17').value=e.le;$('root17').value=e.root;let len=h.b-h.a;c.strokeStyle='#8aa6ff';c.beginPath();for(let i=0;i<320;i++){let j=Math.min(len-1,Math.floor(i*len/320)),y=40-sf16.d.getInt16(sf16.offset+2*(h.a+j),true)/32768*38;i?c.lineTo(i,y):c.moveTo(i,y)}c.stroke();c.fillStyle='#8cff95';for(let n of [e.ls,e.le])c.fillRect(Math.max(0,Math.min(319,n/len*320)),0,1,80);$('sfInfo17').textContent=len+' FRAMES / '+h.sr+' Hz';}
$('sfPick17').onchange=sfShow17;$('loop17').onclick=()=>{let x=sfList17.get(+$('sfPick17').value);if(!x)return;let len=x.h.b-x.h.a,ls=Math.floor(bound17('ls17',0,len-2,0)),le=Math.floor(bound17('le17',ls+2,len,len));sfEdits17.set(x.id,{ls,le,root:Math.round(bound17('root17',0,127,60))});sfShow17()};$('sfReset17').onclick=()=>{sfEdits17.delete(+$('sfPick17').value);sfShow17()};$('sfTest17').onclick=()=>{let x=sfList17.get(+$('sfPick17').value);if(!x||!sf16)return;init();stopAll();let h=x.h,len=h.b-h.a;if(len>3000000)return;let b=ac.createBuffer(1,len,h.sr),a=b.getChannelData(0);for(let i=0;i<len;i++)a[i]=sf16.d.getInt16(sf16.offset+2*(h.a+i),true)/32768;let o=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime+.02,e=sfEdits17.get(x.id);o.buffer=b;if(e){o.loop=true;o.loopStart=e.ls/h.sr;o.loopEnd=e.le/h.sr;}g.gain.value=.14;o.connect(g).connect(master);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect()};o.start(t);o.stop(t+1.5)};
$('cache17').onchange=trimCache181;
const trackerNote17=n=>['C-','C#','D-','D#','E-','F-','F#','G-','G#','A-','A#','B-'][n%12]+(Math.floor(n/12)-1);
if(!window.fonicaMobileClean)setInterval(()=>{if(document.hidden||window.fonicaAudioUIBusy?.())return;const rack=$('work17'),visible=rack&&rack.getClientRects().length&&$('lcd17').getClientRects().length;if(visible){sfRefresh17();let ch=+$('part17').value,now=ac?.currentTime||0,p=overrides[ch]??live[ch]?.find(x=>x.start<=now&&x.end>now)?.program;const lcd=$('lcd17'),msg='PART '+String(ch+1).padStart(2,'0')+'  '+(p==null?'AUTO':String(p).padStart(3,'0'))+'\n'+(GM_NAMES[p]||'MIDI AUTO')+'\nLEVEL '+Math.round(channelGain[ch]*100)+'  '+$('clock').textContent;if(lcd.textContent!==msg)lcd.textContent=msg;}if(window.fonicaAudioUIBusy?.())return;if($('perfDialog27').open)$('perf17').textContent='NODES '+voices.length+' / '+$('cap17').value+' | PCM '+(cacheBytes/1048576).toFixed(2)+' MB | SKIP '+dropped16;if(!$('tracker17').open||!$('track17').getClientRects().length)return;let notes=session?.notes||[],idx=Math.min(eventIndex,notes.length),start=Math.max(0,idx-8),lines=[' ROW   CH  NOTE  INS  VOL  TIME'];for(let j=start;j<Math.min(notes.length,start+20);j++){let n=notes[j];lines.push((j===idx?'>':' ')+j.toString(16).padStart(4,'0')+'  '+n.ch.toString(16).padStart(2,'0')+'  '+trackerNote17(n.n)+'  '+(n.program??0).toString(16).padStart(2,'0')+'   '+Math.round(n.v/.16*127).toString(16).padStart(2,'0')+'   '+n.time.toFixed(2))}$('track17').textContent=lines.join('\n');},250);

const glyph17=document.createElement('canvas');glyph17.width=8;glyph17.height=10;const gc17=glyph17.getContext('2d',{willReadFrequently:true}),glyphCache17=new Map();function pixelText17(c,text,x,y){for(const ch of String(text)){let bits=glyphCache17.get(ch);if(!bits){gc17.clearRect(0,0,8,10);gc17.fillStyle='#fff';gc17.font='9px monospace';gc17.fillText(ch,0,8);const a=gc17.getImageData(0,0,8,10).data;bits=[];for(let j=0;j<80;j++)if(a[j*4+3]>100)bits.push(j);if(glyphCache17.size<256)glyphCache17.set(ch,bits)}for(const j of bits)c.fillRect(x+j%8,y-8+Math.floor(j/8),1,1);x+=6;}}


const mixState18=names.map(()=>({pan:0,low:0,high:0})),mixNodes18=[],masterNodes18={};
function setupMixer18(i,g){let low=ac.createBiquadFilter(),high=ac.createBiquadFilter(),pan=ac.createStereoPanner();low.type='lowshelf';low.frequency.value=180;high.type='highshelf';high.frequency.value=3500;g.connect(low).connect(high).connect(pan);mixNodes18[i]={low,high,pan};updateMix18(i);return pan}
function updateMix18(i){let n=mixNodes18[i],m=mixState18[i];if(n){n.low.gain.value=m.low+(eq23[i]?.[0]||0);n.high.gain.value=m.high+(eq23[i]?.[1]||0);n.pan.pan.value=m.pan/100}}
function setupMaster18(src,split){let dry=ac.createGain(),wet=ac.createGain(),trim=ac.createGain(),comp=ac.createDynamicsCompressor();comp.threshold.value=-3;comp.knee.value=0;comp.ratio.value=20;comp.attack.value=.001;comp.release.value=.10;src.connect(dry);src.connect(trim).connect(comp).connect(wet);fade94Node=ac.createGain();fade94Node.gain.value=1;for(let x of [dry,wet])x.connect(fade94Node);const output=ac.createGain();output.gain.value=10**(-2/20);fade94Node.connect(output).connect(ac.destination);if(split)output.connect(split);Object.assign(masterNodes18,{dry,wet,trim,comp});updateMaster18()}
function updateMaster18(){let {dry,wet,trim}=masterNodes18;if(!dry)return;let on=$('master18').checked;dry.gain.value=on?0:1;wet.gain.value=on?1:0;trim.gain.value=10**(Math.max(-12,Math.min(6,+$('trim18').value||0))/20)}
$('master18').onchange=updateMaster18;$('trim18').oninput=updateMaster18;
function ensembleVoice18(original,b,env,t,d,end,pan,ch,v){let amount=+$('width18').value/100;if(!amount||pressure21()||voices.length+4>=Math.max(32,+$('cap17').value||192))return;for(let sign of [-1,1]){let o=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();o.buffer=b;o.playbackRate.value=original.playbackRate.value;o.detune.value=original.detune.value+sign*8;capturePitch(o);o.loop=original.loop;if(o.loop){o.loopStart=original.loopStart;o.loopEnd=original.loopEnd}p.pan.value=Math.max(-1,Math.min(1,pan+sign*.42));let at=Math.min(.035,d*.2),peak=Math.max(.0001,v*amount*(polish31()?.58:.65));g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+at);g.gain.setValueAtTime(peak,t+Math.max(at+.001,d));g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g).connect(p).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect();p.disconnect()};o.start(t+.006);o.stop(end)}}
const mixEl18=$('mix18');mixEl18.innerHTML='<div class="mixrow18"><b>PART</b><b>LEVEL</b><b>PAN</b><b>LOW EQ</b><b>HIGH EQ</b><b>MUTE</b><b>SOLO</b></div>';
for(let i=0;i<names.length;i++){let row=document.createElement('div');row.className='mixrow18';let title=document.createElement('span');title.textContent=names[i];row.append(title);for(let [key,min,max,val] of [['gain',0,150,100],['pan',-100,100,0],['low',-12,12,0],['high',-12,12,0]]){let el=document.createElement('input');el.type='range';el.min=min;el.max=max;el.value=val;el.id='mix18_'+i+'_'+key;el.title=key+' '+val;el.oninput=()=>{el.title=key+' '+el.value;if(key==='gain'){channelGain[i]=+el.value/100;mix()}else{mixState18[i][key]=+el.value;updateMix18(i)}};row.append(el)}for(let [key,a] of [['mute',mute],['solo',solo]]){let el=document.createElement('input');el.type='checkbox';el.id='mix18_'+i+'_'+key;el.onchange=()=>{a[i]=el.checked;mix()};row.append(el)}mixEl18.append(row)}
const profIds18=['ensemble18','width18','master18','trim18','engine','tpMode','art16','bright','vibrato','space','velocityColor','legato','midiExpression','drumVol','topVol','sdVol','hhVol','drumBright','kit','amp16','sfEnable16','cap17','cache17'];
function snapshot18(){return {controls:Object.fromEntries(profIds18.filter(id=>$(id)).map(id=>[id,$(id).type==='checkbox'?$(id).checked:$(id).value])),gain:[...channelGain],mute:[...mute],solo:[...solo],overrides:[...overrides],eq:mixState18.map(x=>({...x})),chorus:names.map((_,i)=>$('chor16_'+i)?.value??0),ads:[...ads17],patches:JSON.parse(JSON.stringify(patches)),edited:[...patchEdited],volume:vol.value}}
const factory18=snapshot18();let profiles18={};try{profiles18=JSON.parse(localStorage.getItem('pc98-profiles18')||'{}')||{}}catch{}
function applyProfile18(x){if(!x)return;for(let [id,v] of Object.entries(x.controls||{})){let e=$(id);if(e){if(e.type==='checkbox')e.checked=!!v;else e.value=v}}for(let i=0;i<names.length;i++){channelGain[i]=x.gain?.[i]??1;mute[i]=!!x.mute?.[i];solo[i]=!!x.solo?.[i];overrides[i]=x.overrides?.[i]??null;Object.assign(mixState18[i],x.eq?.[i]||{pan:0,low:0,high:0});for(let k of ['pan','low','high'])$('mix18_'+i+'_'+k).value=mixState18[i][k];$('mix18_'+i+'_gain').value=channelGain[i]*100;$('mix18_'+i+'_mute').checked=mute[i];$('mix18_'+i+'_solo').checked=solo[i];let c=$('chor16_'+i);if(c){c.value=x.chorus?.[i]??0;c.oninput()}updateMix18(i)}ads17.clear();for(let [k,v] of x.ads||[])ads17.set(k,v);for(let i=0;i<6;i++){if(x.patches?.[i])patches[i]=JSON.parse(JSON.stringify(x.patches[i]));patchEdited[i]=!!x.edited?.[i]}if(x.volume!=null){vol.value=x.volume;vol.oninput()}mix();if(ac)updateDrumBrightness();updateMaster18();showPatch();part17();showAds17();}
function key18(){return $('demoChoice').value}function ref18(){applyProfile18(factory18);$('profile18').textContent='FACTORY REFERENCE / v1.17.1 settings'}
$('ref18').onclick=ref18;$('save18').onclick=()=>{profiles18[key18()]=snapshot18();try{localStorage.setItem('pc98-profiles18',JSON.stringify(profiles18));$('profile18').textContent='SAVED / '+key18()}catch{$('profile18').textContent='SESSION ONLY / storage blocked'}};$('load18').onclick=()=>{if(profiles18[key18()]){applyProfile18(profiles18[key18()]);$('profile18').textContent='LOADED / '+key18()}else if(key18()==='lib_history')ref18();else $('profile18').textContent='NO SAVED PROFILE'};
const origPlay18=$('play').onclick;$('play').onclick=()=>{if($('auto18').checked){if(key18()==='lib_history')ref18();else if(profiles18[key18()])applyProfile18(profiles18[key18()]);else ref18()}origPlay18()};
function operatorEnv18(g,t,d,end,peak,e){let a=Math.min(d*.45,Math.max(.001,e.a)),dec=Math.min(Math.max(.001,d-a),Math.max(.001,e.d)),sus=Math.max(0,peak*e.s);g.setValueAtTime(0,t);g.linearRampToValueAtTime(peak,t+a);g.linearRampToValueAtTime(sus,t+a+dec);g.setValueAtTime(sus,t+d);g.linearRampToValueAtTime(0,end)}
for(let i=0;i<4;i++)$('fmOps18').insertAdjacentHTML('beforeend',`<div>OP${i+1} <label>A ms <input type="number" min="1" max="500" value="12" id="oa18_${i}"></label><label>D ms <input type="number" min="1" max="1000" value="120" id="od18_${i}"></label><label>S % <input type="number" min="0" max="100" value="65" id="os18_${i}"></label></div>`);
function readOp18(){return Array.from({length:4},(_,i)=>({a:bound17('oa18_'+i,1,500,12)/1000,d:bound17('od18_'+i,1,1000,120)/1000,s:bound17('os18_'+i,0,100,65)/100}))}
function syncFM18(){let p=patches[+$('patchCh').value];$('fmEnv18').checked=!!p.opEnv18;for(let i=0;i<4;i++){let e=p.opEnv18?.[i]||{a:.012,d:.12,s:.65};$('oa18_'+i).value=e.a*1000;$('od18_'+i).value=e.d*1000;$('os18_'+i).value=e.s*100}}
const oldPatch18=$('patchCh').onchange;$('patchCh').onchange=()=>{oldPatch18();syncFM18()};$('fmApply18').onclick=()=>{let i=+$('patchCh').value;if($('fmEnv18').checked)patches[i].opEnv18=readOp18();else delete patches[i].opEnv18;patchEdited[i]=true};$('fmTest18').onclick=()=>{init();stopAll();let i=+$('patchCh').value;fmTone(i,60,.8,.12,ac.currentTime+.03,undefined,0)};
$('fmSave18').onclick=()=>{let a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(patches[+$('patchCh').value],null,2)],{type:'application/json'}));a.href=u;a.download='PC98-FM-patch.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};$('fmLoad18').onchange=async()=>{try{let f=$('fmLoad18').files[0];if(!f||f.size>16000)return;let x=JSON.parse(await f.text()),cl=(v,l,h,d)=>Number.isFinite(+v)?Math.max(l,Math.min(h,+v)):d;let p={alg:Math.round(cl(x.alg,0,7,4)),att:cl(x.att,1,500,12),rel:cl(x.rel,5,1500,100),mul:Array.from({length:4},(_,i)=>cl(x.mul?.[i],.5,15,1)),level:Array.from({length:4},(_,i)=>cl(x.level?.[i],0,100,50))};if(Array.isArray(x.opEnv18)&&x.opEnv18.length===4)p.opEnv18=x.opEnv18.map(e=>({a:cl(e.a,.001,.5,.012),d:cl(e.d,.001,1,.12),s:cl(e.s,0,1,.65)}));let i=+$('patchCh').value;patches[i]=p;patchEdited[i]=true;showPatch();syncFM18()}catch(e){$('profile18').textContent='PATCH ERROR: '+e.message}finally{$('fmLoad18').value=''}};
async function audit18(){let results=[];for(let opt of $('demoChoice').options){let k=opt.value;try{let data=k.startsWith('lib_')?(await librarySong85(k.slice(4)))?.data:({moon:MOON_B64,princess:PRINCESS_B64,tea:DEMO_MIDI_B64,suimusou:SUIMUSOU_B64})[k],notes=data?midi(b64ToBytes(data)):['bach','beethoven'].includes(k)?classicDemo(k):[];if(!notes.length)throw Error('No notes');const bad=notes.findIndex(n=>!Number.isFinite(n.time)||n.time<0||!Number.isFinite(n.d)||n.d<0||!Number.isInteger(n.n)||n.n<0||n.n>127||!Number.isInteger(n.ch)||n.ch<0||n.ch>=21||!Number.isFinite(n.v)||n.v<0);if(bad>=0)throw Error('Invalid note at index '+bad);results.push({k,ok:true,count:notes.length})}catch(e){results.push({k,ok:false,error:e.message})}}$('auditOut18').textContent=results.map(r=>r.k+' '+(r.ok?'OK '+r.count:'FAIL '+r.error)).join('\n');$('auditOut18').textContent+='\nTOTAL '+results.length+' / PASS '+results.filter(r=>r.ok).length+' / FAIL '+results.filter(r=>!r.ok).length;return results}
$('audit18').onclick=audit18;let peak18=new Float32Array(2048);(window.fonicaUIPoll||setInterval)(()=>{if(document.hidden)return;const lazyEl=$('lazy18'),meterEl=$('meter18');if(lazyEl.getClientRects().length){const msg=lazy18.count+' sample decodes / '+(cacheBytes/1048576).toFixed(2)+' MB PCM cache';if(lazyEl.textContent!==msg)lazyEl.textContent=msg;}if(!window.fonicaMobileClean&&meterEl.getClientRects().length&&an&&ac?.state==='running'&&(mode||voices.length)){an.getFloatTimeDomainData(peak18);let p=0;for(let x of peak18)p=Math.max(p,Math.abs(x));$('meter18').textContent='L PEAK '+(20*Math.log10(Math.max(.00001,p))).toFixed(1)+' dBFS / GR '+(masterNodes18.comp?.reduction||0).toFixed(1)+' dB'}},350,$('lazy18'));

const diag181={peak:0,errors:0,last:'—',heapPeak:0,cachePeak:0,dropStart:dropped16};
const panel181=document.createElement('details');panel181.style.cssText='border:1px solid #5368ac;padding:8px;margin:8px 0;color:#a4b7ff;background:#080b15';panel181.innerHTML='<summary>STABILITY / SESSION DIAGNOSTICS 1.18.1</summary><pre id="diag181out" style="white-space:pre-wrap"></pre><button id="diag181reset">RESET COUNTERS</button> <button id="diag181copy">COPY REPORT</button>'; $('audit18').parentElement.append(panel181);
function report181(){return ['OPNA: FM approximation / actual YM2608 core not installed','Peak source nodes: '+diag181.peak,'Current source nodes: '+voices.length,'Pending auxiliary graphs: '+auxAudio84.size,'Current PCM cache: '+(cacheBytes/1048576).toFixed(2)+' MB / '+decodedSamples.size+' buffers','Dropped notes since reset: '+(dropped16-diag181.dropStart),'Peak PCM cache: '+(diag181.cachePeak/1048576).toFixed(2)+' MB','JS heap peak (browser estimate): '+(diag181.heapPeak?(diag181.heapPeak/1048576).toFixed(1)+' MB':'N/A'),'Playback exceptions: '+diag181.errors,'Last error: '+diag181.last].join('\n')}
$('diag181reset').onclick=()=>{Object.assign(diag181,{peak:voices.length,errors:0,last:'—',heapPeak:0,cachePeak:cacheBytes,dropStart:dropped16});$('diag181out').textContent=report181()};$('diag181copy').onclick=async()=>{try{await navigator.clipboard.writeText(report181())}catch{const a=document.createElement('textarea');a.value=report181();panel181.append(a);a.select();}};
$('cache17').addEventListener('change',trimCache181);
// Release unused decoded audio only after an idle period, never during playback.
let idleCacheSince1419=0;
setInterval(()=>{if(mode||voices.length||auditioning||lockedPCM14315.size||recordedPending143.size){idleCacheSince1419=0;return;}const now=performance.now();if(!idleCacheSince1419){idleCacheSince1419=now;return;}if(now-idleCacheSince1419<20000)return;parsedMidi14360=null;if(cacheBytes<=6*1048576&&!drumSamples.size)return;const target=6*1048576;while(cacheBytes>target&&decodedSamples.size){const k=firstEvictablePCM14341();if(k===undefined)break;evictPCM14360(k);}drumSamples.clear();},15000);
if(!window.fonicaMobileClean)setInterval(()=>{const now=ac?.currentTime||0;if(document.hidden||!mode||document.documentElement.classList.contains('fonicaBlackScreenActive'))for(let i=0;i<live.length;i++){const lane=live[i];let w=0;for(let j=0;j<lane.length;j++)if(lane[j].end>now)lane[w++]=lane[j];lane.length=w;}diag181.peak=Math.max(diag181.peak,voices.length);diag181.cachePeak=Math.max(diag181.cachePeak,cacheBytes);diag181.heapPeak=Math.max(diag181.heapPeak,performance.memory?.usedJSHeapSize||0);if(!document.hidden&&panel181.open&&$('diag181out').getClientRects().length)$('diag181out').textContent=report181()},500);$('diag181out').textContent=report181();

// v1.21: playlist advancement only on natural completion of a built-in track.
let queue21=null;
// Album playback follows the same canonical work metadata as the library.
function albumOn139(){return !!$('seriesRepeat139')?.checked;}
function albumKey139(k){const code=trackWork14336(k)?.[0];return code&&code!=='?'?'work:'+code:'track:'+k;}
function nextAlbum139(list,k,delta=1,canPlay=playable1419,group=albumKey139){
 if(!k||!list.length)return null;
 const key=group(k),idx=Array.prototype.findIndex.call(list,o=>o.value===k),n=list.length,dir=delta<0?-1:1,start=idx<0?(dir>0?-1:0):idx;
 for(let step=1;step<=n;step++){const o=list[(start+dir*step+n*2)%n];if(o.value&&group(o.value)===key&&canPlay(o.value))return o;}
 return null;
}
const workDB21={"98":["Sound Demonstrations","SOUND DEMONSTRATIONS","Fredrik Johansson / CC BY-SA 4.0","#BD632E","music"],"99":["HASP Originals — Chromatic Horizons","HASP ORIGINALS","Chromatic Horizons","#B8562A","music"],"14":["동방휘침성","東方輝針城","Double Dealing Character","#D8A0C7","music"],"06":["동방홍마향","東方紅魔郷","Embodiment of Scarlet Devil","#A94562","moon"],"07":["동방요요몽","東方妖々夢","Perfect Cherry Blossom","#B38DCD","flower"],"075":["동방췌몽상","東方萃夢想","Immaterial and Missing Power","#D4A56A","moon"],"08":["동방영야초","東方永夜抄","Imperishable Night","#779DE8","moon"],"09":["동방화영총","東方花映塚","Phantasmagoria of Flower View","#D6A2A9","flower"],"10":["동방풍신록","東方風神録","Mountain of Faith","#C4A05E","mountain"],"105":["동방비상천","東方緋想天","Scarlet Weather Rhapsody","#E18B61","cloud"],"11":["동방지령전","東方地霊殿","Subterranean Animism","#D99D56","flame"],"12":["동방성련선","東方星蓮船","Undefined Fantastic Object","#9AB8A0","star"],"13":["동방신령묘","東方神霊廟","Ten Desires","#A7C6D7","flower"],"15":["동방감주전","東方紺珠伝","Legacy of Lunatic Kingdom","#B8C5F4","moon"],"17":["동방귀형수","東方鬼形獣","Wily Beast and Weakest Creature","#D8A365","star"],"04":["동방환상향","東方幻想郷","Lotus Land Story","#AB9CDE","flower"],"05":["동방괴기담","東方怪綺談","Mystic Square","#B49ACB","star"],"C":["클래식","CLASSICAL","Classical excerpts","#E7CD77","music"],"16":["동방천공장","東方天空璋","Hidden Star in Four Seasons","#B6C58B","flower"],"18":["동방홍룡동","東方虹龍洞","Unconnected Marketeers","#8FC7CA","star"]}, trackDB21={"th17_3":["17","에비스 에이카"],"demo_archvile":["98","Fredrik Johansson"],"demo_altitude":["98","Fredrik Johansson"],"demo_omega":["98","Fredrik Johansson"],"demo_locomotive":["98","Fredrik Johansson"],"hasp_aurora":["99","HASP Originals"],"hasp_ignition":["99","HASP Originals"],"hasp_nebula":["99","HASP Originals"],"hasp_taiko":["99","HASP Originals"],"pristine":["14","호리카와 라이코"],"moon":["08","후지와라노 모코우"],"tea":["06",""],"princess":["08","호라이산 카구야"],"suimusou":["075",""],"bach":["C","J. S. Bach"],"beethoven":["C","L. van Beethoven"],"fall":["10",""],"history":["08","야고코로 에이린"],"phantom":["07","프리즘리버 세 자매"],"native":["10","모리야 스와코"],"gods":["10",""],"spark":["08","키리사메 마리사"],"apple":["04",""],"alien":["12","호쥬 누에"],"idol":["17","하니야스신 케이키"],"septette":["06","레밀리아 스칼렛"],"owen":["06","플랑드르 스칼렛"],"romantic":["05",""],"lunar":["06","이자요이 사쿠야"],"necro":["07","야쿠모 유카리"],"dream":["08","하쿠레이 레이무"],"border":["07","사이교우지 유유코"],"voile":["06",""],"locked":["06","파츄리 널릿지"],"eyes":["08","레이센 우동게인 이나바"],"asia":["08","카미시라사와 케이네"],"broken75":["075",""],"broken105":["105",""],"cirno":["06","치르노"],"meiji":["06","홍 메이링"],"flower":["09","이자요이 사쿠야"],"doll":["07","앨리스 마가트로이드"],"ancient":["07",""],"hiroari":["07","콘파쿠 요우무"],"voyage":["08",""],"extend":["08",""],"cage":["08",""],"deaf":["08","미스티아 로렐라이"],"th10_3":["10","아키 미노리코"],"th10_5":["10","카기야마 히나"],"th10_7":["10","카와시로 니토리"],"th10_9":["10","샤메이마루 아야"],"th10_11":["10","코치야 사나에"],"th10_13":["10","야사카 카나코"],"th11_3":["11","쿠로다니 야마메"],"th11_5":["11","미즈하시 파르시"],"th11_7":["11","호시구마 유기"],"th11_9":["11","코메이지 사토리"],"th11_11":["11","카엔뵤 린"],"th11_13":["11","레이우지 우츠호"],"th11_15":["11","코메이지 코이시"],"th13_3":["13","사이교우지 유유코"],"th13_5":["13","카소다니 쿄코"],"th13_7":["13","미야코 요시카"],"th13_9":["13","카쿠 세이가"],"th13_11":["13","모노노베노 후토"],"th13_13":["13","토요사토미미노 미코"],"th13_15":["13","후타츠이와 마미조"],"th15_3":["15","세이란"],"th15_5":["15","링고"],"th15_7":["15","도레미 스위트"],"th15_9":["15","키신 사구메"],"th15_11":["15","클라운피스"],"th15_13":["15","순호"],"th15_15":["15","헤카티아 라피스라줄리"],"th12_13":["12","히지리 뱌쿠렌"],"th14_11":["14","키진 세이자"],"th14_13":["14","스쿠나 신묘마루"],"th16_11":["16","테이레이다 마이 / 니시다 사토노"],"th16_15":["16","마타라 오키나"],"th18_13":["18","텐큐 치마타"],"th7_16":["07","야쿠모 란"],"th7_6":["07",""],"broken75alt":["075",""]};
Object.assign(workDB21,{"095":["동방문화첩","東方文花帖","Shoot the Bullet","#D6A2A9","flower"],"155":["동방빙의화","東方憑依華","Antinomy of Common Flowers","#D6A2A9","flower"],"19":["동방수왕원","東方獣王園","Unfinished Dream of All Living Ghost","#B6C58B","flower"],"A1":["몽위과학세기","夢違科学世紀","ZUN Music Collection","#779DE8","music"],"A2":["묘유동해도","卯酉東海道","ZUN Music Collection","#779DE8","music"],"A3":["대공마술","大空魔術","ZUN Music Collection","#779DE8","music"],"A4":["조선유적","鳥船遺跡","ZUN Music Collection","#779DE8","music"],"A5":["추상옥","秋霜玉","Seihou Project","#779DE8","music"],"A6":["구약주점","旧約酒場","Dateless Bar Old Adam","#779DE8","music"],"90":["록맨 X","ROCKMAN X","Mega Man X","#779DE8","music"],"91":["크로노 트리거","CHRONO TRIGGER","Chrono Trigger","#779DE8","music"],"89":["F-ZERO GX","F-ZERO GX","F-ZERO GX","#779DE8","music"],"88":["요괴 디스코","YO-KAI Disco","Mamoru-kun","#779DE8","music"]});
Object.assign(trackDB21,{windgod:["09","샤메이마루 아야"],th07_04:["07",""],th19_1s:["19",""],egoist:["155",""],sleepless:["095",""],greenwich:["A3",""],innocent:["A1",""],hiroshige:["A2",""],scarletdream:["06",""],ancients:["A5",""],flawless:["105",""],infinite:["05",""],wonderland:["05",""],satcafe:["A3",""],wheelchair:["A3",""],farside:["A3",""],demystify:["A3",""],torifune:["A4",""],hifuu_shrine:["A4",""],hifuu_darkness:["A6",""],bigblue:["89",""],sparkmandrill:["90",""],chronotrigger:["91",""],deathglamour:["96","Toby Fox"],yokai2:["88",""]});
const libraryAliases14326={"lib_private143_fightman":"lib_fusion_95_fightman","lib_private143_deantown":"lib_fusion_92_dean_town","lib_private143_fuguestate":"lib_fusion_92_fugue_state","lib_private143_teetime":"lib_fusion_92_tee_time","lib_private143_sunnyside":"lib_fusion_94_sunnyside_cruise","lib_private143_dolphin":"lib_fusion_93_dolphin_shoals","lib_private143_superbell":"lib_fusion_93_super_bell_subway","lib_private143_sunshine":"lib_fusion_93_sunshine_airport","lib_private143_bigblue":"lib_fusion_93_big_blue","lib_private143_mutecity":"lib_fusion_93_mute_city","lib_private143_komugi":"lib_th10_4","lib_private143_sweetmusic":"lib_th10_4","lib_private143_icebhm23230":"lib_th10_4","lib_private143_bun":"lib_th10_4","lib_private143_bunhitok":"lib_th10_2","lib_private143_bunfall":"lib_fall","lib_private143_palto13":"lib_th13_8","lib_private143_palto16":"lib_th16_15","lib_private143_palto19":"lib_th19_1s","lib_private143_paltoTohno":"lib_th07_04"};
const options21=()=>Array.from($('demoChoice').options).filter(o=>!o.disabled&&o.value&&!libraryAliases14326[o.value]&&(o.value==='lib_th19_1s'||!missingTrack99(o.value)));
function art21(w){const c=w[3],kind=w[4];let pixels='';for(let i=0;i<26;i++){const x=(i*29+11)%120,y=(i*47+9)%112;pixels+=`<rect x="${x}" y="${y}" width="${i%5===0?3:1}" height="${i%5===0?3:1}" fill="${c}" opacity="${i%3===0?.8:.35}"/>`;}let icon={moon:'<path d="M69 19H92V26H101V40H108V67H101V81H91V90H67V85H53V77H44V61H39V44H46V32H56V25H69Z"/><path d="M79 19H92V26H101V40H108V67H101V81H91V90H77V80H87V64H92V46H87V32H79Z" fill="#0b1224"/>',flower:'<path d="M54 19H74V35H90V53H108V73H90V89H72V105H52V89H34V73H18V53H34V35H54Z"/><rect x="49" y="49" width="30" height="30" fill="#0b1224"/><rect x="57" y="57" width="14" height="14"/>',mountain:'<path d="M11 91L47 29L65 59L80 40L116 91Z"/><path d="M36 48L47 29L60 51L47 47Z" fill="#e1e5ef"/><path d="M73 52L80 40L91 58L80 54Z" fill="#e1e5ef"/>',flame:'<path d="M63 15L86 44L82 59L98 48L106 76L91 98H39L24 76L36 50L49 64L45 42Z"/><path d="M63 54L80 79L73 96H52L45 81Z" fill="#FBE0A0"/>',cloud:'<path d="M15 73V60H31V43H48V27H72V43H93V55H108V78H15Z"/><rect x="20" y="85" width="83" height="5"/>',star:'<path d="M64 13L78 48L115 48L85 71L97 108L64 85L31 108L43 71L13 48L50 48Z"/>',music:'<path d="M49 32L95 22V78H83V89H61V75H83V46L61 51V95H49V106H27V92H49Z"/>'}[kind]||'';return `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect width="128" height="128" fill="#0b1224"/>${pixels}<g fill="${c}">${icon}</g><path d="M4 18V4H18M110 4H124V18M4 110V124H18M110 124H124V110" stroke="${c}" fill="none" stroke-width="2"/><rect y="113" width="128" height="15" fill="#050811"/><text x="64" y="123" text-anchor="middle" font-size="8" font-family="monospace" fill="${c}">WORK ARCHIVE</text></svg>`;}
function showWork21(k){if(window.fonicaMobileClean)return;const list=options21(),idx=list.findIndex(o=>o.value===k),raw=k?.replace(/^lib_/,'')||'',key=({private143_bun:'th10_4',private143_komugi:'th10_4',private143_sweetmusic:'th10_4',private143_icebhm23230:'th10_4',private143_bunhitok:'th10_2',private143_bunfall:'fall',private143_palto13:'th13_8',private143_palto16:'th16_15',private143_palto19:'th19_1s',private143_paltoTohno:'th07_04'})[raw]||raw,fallback=key.match(/^th(\d+)_/),entry=trackDB21[key]||(fallback?[fallback[1].padStart(2,'0'),'']:null),w=entry&&workDB21[entry[0]];if(!w&&k&&idx>=0){$('work21code').textContent='MIDI / LIBRARY';$('work21name').textContent='음악 라이브러리';$('work21jp').textContent='TOUHOU PROJECT';$('work21song').textContent=list[idx].textContent;$('work21char').textContent='';$('work21pos').textContent=(idx+1)+' / '+list.length;$('work21next').textContent='NEXT / '+(nextPlayable1419(list,idx)?.textContent||'END OF LIBRARY');return;}if(!w){$('work21code').textContent='EXTERNAL / STANDBY';$('work21name').textContent='음악 라이브러리';$('work21jp').textContent='TOUHOU PROJECT';$('work21song').textContent='내장 곡을 선택해 재생하세요.';$('work21char').textContent='';$('work21pos').textContent='-- / '+list.length;$('work21next').textContent='NEXT / —';return;} $('work21code').textContent=entry[0]==='C'?'CLASSICAL':'TH '+entry[0];$('work21name').textContent=w[0];$('work21jp').textContent=w[1]+' / '+w[2];$('work21song').textContent=list[idx]?.textContent||key;$('work21char').textContent=entry[1]||'';$('work21pos').textContent=(idx+1)+' / '+list.length;$('work21next').textContent='NEXT / '+(nextPlayable1419(list,idx)?.textContent||'END OF LIBRARY');}
const failedAuto1419=new Set();let navigation14338=null;function playable1419(k){if(!k||!(navigator.onLine||offline12(k))||missingTrack99(k)||failedMidi14384(k)||failedAuto1419.has(k))return false;const options=$('demoChoice').options;for(let i=0;i<options.length;i++){const o=options[i];if(o.value===k&&!o.disabled&&!o.parentElement?.disabled&&!libraryAliases14326[k]&&!/\[미등록\]/.test(o.textContent))return true;}return false;}function skipFailedNavigation14338(k){if(queue21!==k)return false;const direction=navigation14338?.key===k?navigation14338.delta:($('autoNext21').checked?1:0);if(!direction)return false;failedAuto1419.add(k);if(!move21(k,direction)){navigation14338=null;queue21=null;$('status').textContent='재생 가능한 다음 곡 없음';}return true;}function selectNavigation14338(k,delta){if(!playable1419(k))return false;navigation14338={key:k,delta};$('demoChoice').value=k;$('demoChoice').dispatchEvent(new Event('change'));$('play').click();return true;}function nextPlayable1419(list,idx,delta=1){if(idx<0)return null;if(albumOn139())return nextAlbum139(list,list[idx]?.value,delta);for(let i=idx+delta;i>=0&&i<list.length;i+=delta){if(playable1419(list[i].value))return list[i];}return null;}
function move21(k,delta){const options=$('demoChoice').options;if(albumOn139()){const next=nextAlbum139(options,k,delta);return !!next&&selectNavigation14338(next.value,delta);}let list=Array.from(options),idx=list.findIndex(o=>o.value===k);if(idx<0)idx=delta>0?-1:list.length;for(let i=idx+delta;i>=0&&i<list.length;i+=delta){if(playable1419(list[i].value))return selectNavigation14338(list[i].value,delta);}return false;}
function advance21(k){if(!k||(!window.fonicaMobileClean&&!$('autoNext21').checked))return;navigation14338=null;fade94AutoDispatch=true;try{if(!move21(k,1)&&!(window.fonicaMobileClean&&!albumOn139()&&move21('',1))){$('status').textContent='PLAYLIST COMPLETE / 재생 목록 종료';queue21=null;}}finally{fade94AutoDispatch=false;}}
const oldPlay21=$('play').onclick;$('play').onclick=function(){fade94Incoming=fade94AutoDispatch;window.haspLoop70=0;queue21=$('demoChoice').value;showWork21(queue21);if(!window.fonicaMobileClean)field13(queue21);return oldPlay21.call(this);};
$('stop').addEventListener('click',()=>{fade94Incoming=false;navigation14338=null;queue21=null;showWork21(null)},true);$('file').addEventListener('change',()=>{fade94Incoming=false;navigation14338=null;queue21=null;showWork21(null)},true);
$('prev21').onclick=()=>move21(queue21||$('demoChoice').value,-1);$('next21').onclick=()=>move21(queue21||$('demoChoice').value,1);showWork21(null);


/* v1.21.1 supplemental patch: character portraits + expanded song balance */
const songProfile184={pristine:{lead:1.10,bass:1.04,pad:.94,drum:[1.06,1.03,.90,.91,1.06,1.02]},
  tea:{lead:1.08,bass:1.02,pad:.94,drum:[1.03,1.02,.88,.90,.98,.95]},
  fall:{lead:1.09,bass:1.04,pad:.90,drum:[1.02,1.03,.84,.87,.96,.90]},
  native:{lead:1.10,bass:1.04,pad:.92,drum:[1.00,1.03,.86,.89,.95,.92]},
  gods:{lead:1.06,bass:1.02,pad:.90,drum:[.98,1.01,.84,.87,.94,.90]},
  th10_2:{lead:1.04,bass:1.00,pad:.93,drum:[.97,.98,.83,.86,.93,.90]},
  th10_3:{lead:1.06,bass:1.01,pad:.93,drum:[.98,1.00,.84,.87,.94,.91]},
  th10_4:{lead:1.09,bass:1.02,pad:.90,drum:[1.00,1.02,.85,.88,.95,.92]},
  th10_5:{lead:1.09,bass:1.03,pad:.90,drum:[1.01,1.03,.86,.88,.96,.92]},
  th10_7:{lead:1.07,bass:1.03,pad:.92,drum:[1.00,1.02,.85,.88,.95,.91]},
  th10_9:{lead:1.08,bass:1.03,pad:.91,drum:[1.00,1.02,.85,.88,.95,.91]},
  th10_11:{lead:1.10,bass:1.04,pad:.92,drum:[1.01,1.03,.86,.89,.96,.92]},
  th10_12:{lead:1.04,bass:1.00,pad:.94,drum:[.98,.99,.83,.86,.93,.90]},
  th10_13:{lead:1.08,bass:1.03,pad:.91,drum:[1.00,1.02,.85,.88,.95,.91]},
  th10_14:{lead:1.04,bass:.99,pad:.94,drum:[.97,.98,.83,.86,.92,.89]},
  th11_3:{lead:1.08,bass:1.03,pad:.91,drum:[1.02,1.03,.86,.89,.97,.93]},
  th11_5:{lead:1.09,bass:1.02,pad:.92,drum:[1.01,1.03,.86,.89,.96,.92]},
  th11_7:{lead:1.06,bass:1.04,pad:.90,drum:[1.03,1.04,.87,.90,.98,.94]},
  th11_8:{lead:1.05,bass:1.00,pad:.95,drum:[.98,.99,.84,.87,.93,.90]},
  th11_9:{lead:1.08,bass:1.01,pad:.94,drum:[.99,1.01,.85,.88,.94,.91]},
  th11_10:{lead:1.03,bass:.99,pad:.95,drum:[.98,.99,.84,.87,.93,.90]},
  th11_11:{lead:1.07,bass:1.03,pad:.92,drum:[1.02,1.03,.86,.89,.96,.92]},
  th11_13:{lead:1.08,bass:1.04,pad:.90,drum:[1.03,1.04,.88,.91,.99,.95]},
  th11_14:{lead:1.04,bass:1.00,pad:.95,drum:[.98,.99,.84,.87,.93,.90]},
  th11_15:{lead:1.10,bass:1.03,pad:.92,drum:[1.02,1.03,.87,.90,.97,.93]},
  th13_2:{lead:1.03,bass:.98,pad:.95,drum:[.97,.98,.83,.86,.92,.89]},
  th13_3:{lead:1.05,bass:1.00,pad:.94,drum:[.98,.99,.84,.87,.93,.90]},
  th13_5:{lead:1.07,bass:1.01,pad:.93,drum:[.99,1.00,.84,.87,.94,.90]},
  th13_7:{lead:1.06,bass:1.01,pad:.93,drum:[1.00,1.01,.85,.88,.94,.91]},
  th13_8:{lead:1.07,bass:1.02,pad:.92,drum:[1.00,1.01,.85,.88,.95,.91]},
  th13_9:{lead:1.06,bass:1.01,pad:.93,drum:[.99,1.00,.84,.87,.94,.90]},
  th13_11:{lead:1.08,bass:1.02,pad:.92,drum:[1.01,1.02,.85,.88,.95,.91]},
  th13_13:{lead:1.09,bass:1.02,pad:.92,drum:[1.01,1.02,.85,.88,.95,.91]},
  th13_15:{lead:1.06,bass:1.02,pad:.92,drum:[1.00,1.01,.85,.88,.95,.91]},
  th15_2:{lead:1.02,bass:.98,pad:.95,drum:[.97,.98,.83,.86,.92,.89]},
  th15_3:{lead:1.05,bass:1.00,pad:.94,drum:[.99,1.00,.84,.87,.94,.90]},
  th15_5:{lead:1.07,bass:1.01,pad:.93,drum:[1.00,1.01,.85,.88,.95,.91]},
  th15_7:{lead:1.06,bass:1.00,pad:.95,drum:[.99,1.00,.84,.87,.94,.90]},
  th15_9:{lead:1.08,bass:1.02,pad:.92,drum:[1.01,1.02,.85,.88,.95,.91]},
  th15_10:{lead:1.04,bass:1.00,pad:.94,drum:[.98,.99,.84,.87,.93,.90]},
  th15_11:{lead:1.10,bass:1.02,pad:.92,drum:[1.02,1.03,.87,.90,.97,.93]},
  th15_12:{lead:1.03,bass:.99,pad:.95,drum:[.98,.99,.84,.87,.93,.90]},
  th15_13:{lead:1.09,bass:1.03,pad:.92,drum:[1.02,1.03,.86,.89,.97,.93]},
  th15_14:{lead:1.04,bass:1.00,pad:.94,drum:[.98,.99,.84,.87,.93,.90]},
  th15_15:{lead:1.10,bass:1.03,pad:.92,drum:[1.02,1.03,.87,.90,.97,.93]}
};
const _balance184=balance184;
balance184=function(notes,k){
  const b=_balance184(notes,k);
  const prof=songProfile184[(k||'').replace(/^lib_/,'')];
  if(!prof||b.reference)return b;
  const stats=Array.from({length:21},()=>({dur:0,pitch:0,count:0,programs:new Map()}));
  for(const n of notes){const q=stats[n.ch]; if(!q) continue; const d=Math.max(.03,Math.min(2,n.d)); q.dur+=d; q.pitch+=n.n*d; q.count++; q.programs.set(n.program,(q.programs.get(n.program)||0)+d);}
  const dom=stats.map((q,i)=>{const p=[...q.programs].sort((a,b)=>b[1]-a[1])[0]?.[0]; return {i,p,pitch:q.pitch/(q.dur||1),count:q.count};});
  const isBass=q=>(q.p>=32&&q.p<=39)||q.pitch<53;
  const isPad=q=>[48,49,50,51,88,89,90,91,92,93,94,95].includes(q.p);
  const lead=(b.lead>=0?b.lead:dom.filter(q=>q.count&&!isDrum(q.i)&&!isBass(q)).sort((a,b)=>b.count-a.count)[0]?.i)??-1;
  for(const q of dom){ if(!q.count) continue; if(isDrum(q.i)){ const d=prof.drum[q.i-10]; if(d) b.gain[q.i]=Math.round(Math.max(.65,Math.min(1.18,b.gain[q.i]*d))*1000)/1000; }
    else if(q.i===lead) b.gain[q.i]=Math.round(Math.max(.68,Math.min(1.16,b.gain[q.i]*prof.lead))*1000)/1000;
    else if(isBass(q)) b.gain[q.i]=Math.round(Math.max(.68,Math.min(1.14,b.gain[q.i]*prof.bass))*1000)/1000;
    else if(isPad(q)) b.gain[q.i]=Math.round(Math.max(.65,Math.min(1.12,b.gain[q.i]*prof.pad))*1000)/1000;
  }
  b.profile=true;
  return b;
};
// v1.27.27: song-specific guitar bus trims (dB), no changes to MIDI velocity or timbre.
const guitarTrim27={th13_9:-5,lunar:-2.5,pristine:-2.5,th11_3:-3,th14_11:-3,th10_12:-2};
const balanceBeforeGuitar27=balance184;
balance184=function(notes,k){
 const b=balanceBeforeGuitar27(notes,k),key=(k||'').replace(/^lib_/,'');

 if(b.reference||!Object.prototype.hasOwnProperty.call(guitarTrim27,key))return b;
 const guitarOnly=Array(21).fill(null);
 for(const n of notes){if(isDrum(n.ch)||n.ch<0||n.ch>=21)continue;const g=n.program===29||n.program===30;guitarOnly[n.ch]=(guitarOnly[n.ch]!==false)&&g;}
 const factor=Math.pow(10,guitarTrim27[key]/20);
 for(let i=0;i<21;i++)if(guitarOnly[i]===true)b.gain[i]=Math.round(b.gain[i]*factor*1000)/1000;
 return b;
};
// Melody protection: after existing song and guitar trims, preserve protected mixes.
const balanceBeforeLead1416=balance184;
balance184=function(notes,k){
 const b=balanceBeforeLead1416(notes,k);
 if(b.reference||notes.preserveKit32||['lib_broken75alt','lib_yokai2','lib_th13_8','lib_th16_15'].includes(k))return b;
 const ch=b.lead;if(!Number.isInteger(ch)||ch<0||isDrum(ch))return b;
 const leadNotes=notes.filter(n=>n.ch===ch);
 if(!leadNotes.length||leadNotes.some(n=>n.mataraLead288||n.yokaiMelody286))return b;
 const guitar=leadNotes.every(n=>n.program===29||n.program===30);
 if(guitar&&Object.prototype.hasOwnProperty.call(guitarTrim27,(k||'').replace(/^lib_/,'')))return b;
 const active=new Set(notes.filter(n=>!isDrum(n.ch)).map(n=>n.ch));
 if(active.size<2)return b;
 b.gain[ch]=Math.round(Math.min(1.25,Math.max(1.12,b.gain[ch]*1.08))*1000)/1000;
 b.leadProtected1416=true;return b;
};

// v1.40.24: conservative, note-statistics-based separation for selected library songs.
function refineSongMix14024(notes,b,isDrum){
  const ch=b.lead;
  if(!Number.isInteger(ch)||ch<0||ch>=21||isDrum(ch)||b.reference)return b;
  const stats=Array.from({length:21},()=>({dur:0,energy:0,pitch:0,count:0}));
  for(const n of notes){const q=stats[n.ch];if(!q||isDrum(n.ch)||!Number.isFinite(n.v)||!Number.isFinite(n.n)||!Number.isFinite(n.d))continue;const d=Math.max(.03,Math.min(2,n.d));q.dur+=d;q.energy+=n.v*n.v*d;q.pitch+=n.n*d;q.count++;}
  const lead=stats[ch];if(lead.count<8||lead.energy<=0)return b;
  const lp=lead.pitch/lead.dur, lr=Math.sqrt(lead.energy/lead.dur)*b.gain[ch];
  const rivals=stats.map((q,i)=>({i,q})).filter(({i,q})=>i!==ch&&q.count>=8&&q.energy>0&&Math.abs(q.pitch/q.dur-lp)<=12&&q.pitch/q.dur>=53&&q.dur>=lead.dur*.30);
  if(!rivals.length||!Number.isFinite(lr)||lr<=0)return b;
  const peak=Math.max(...rivals.map(({i,q})=>Math.sqrt(q.energy/q.dur)*b.gain[i]));
  if(!Number.isFinite(peak)||peak<lr*.85)return b;
  const original=b.gain[ch];b.gain[ch]=Math.round(Math.max(original,Math.min(1.28,original*1.06))*1000)/1000;
  for(const {i,q} of rivals){const level=Math.sqrt(q.energy/q.dur)*b.gain[i];if(level>=lr*.85){const trim=Math.max(.88,1-.08*Math.min(1.5,level/lr));b.gain[i]=Math.round(b.gain[i]*trim*1000)/1000;}}
  b.leadProtected1416=true;return b;
}
const qualityTargets14024=new Set(['lib_phantom','lib_native','lib_gods','lib_spark','lib_alien','lib_idol']);
const balanceBeforeQuality14024=balance184;
balance184=function(notes,k){const b=balanceBeforeQuality14024(notes,k);return qualityTargets14024.has(k)?refineSongMix14024(notes,b,isDrum):b;};
// HASP arrangement studio: conservative role-aware bus correction, preserving note data.
const arrangementHASP34=new Set(['lib_fall','lib_phantom','lib_native','lib_gods','lib_spark','lib_alien','lib_idol','lib_pristine','tea']);
const balanceBeforeArrangement34=balance184;
balance184=function(notes,k){
 const b=balanceBeforeArrangement34(notes,k);
 if(!arrangementHASP34.has(k)||b.reference||notes.preserveKit32||notes.mataraClean272||notes.mataraBrass291)return b;
 const lead=b.lead;if(!Number.isInteger(lead)||lead<0||lead>=21||isDrum(lead))return b;
 const stats=Array.from({length:21},()=>({duration:0,energy:0,pitch:0,pad:0,bass:0,guitar:0,count:0}));
 for(const n of notes){const q=stats[n.ch];if(!q||isDrum(n.ch)||!Number.isFinite(n.n)||!Number.isFinite(n.v)||!Number.isFinite(n.d))continue;const d=Math.max(.03,Math.min(2,n.d));q.duration+=d;q.energy+=n.v*n.v*d;q.pitch+=n.n*d;q.count++;if([48,49,50,51,88,89,90,91,92,93,94,95].includes(n.program))q.pad+=d;if(n.program>=32&&n.program<=39)q.bass+=d;if(n.program===29||n.program===30)q.guitar+=d;}
 const l=stats[lead];if(l.count<8||!l.energy)return b;
 const pitch=l.pitch/l.duration,level=Math.sqrt(l.energy/l.duration)*b.gain[lead];
 for(let i=0;i<21;i++){const q=stats[i];if(i===lead||q.count<8||!q.energy||q.bass/q.duration>.5)continue;
 const relative=Math.sqrt(q.energy/q.duration)*b.gain[i]/Math.max(.001,level);
 if(q.pad/q.duration>.65&&q.duration>=l.duration*.6&&Math.abs(q.pitch/q.duration-pitch)<=12&&relative>.9)b.gain[i]=Math.round(b.gain[i]*.89*1000)/1000;
 else if(q.guitar/q.duration>.8&&relative>1.15)b.gain[i]=Math.round(b.gain[i]*.90*1000)/1000;
 }
 return b;
};
const charDB21={"호리카와 라이코":{hair:"#bd4248",acc:"#b5526e",eye:"#b63e54",bg:"#65485e",icon:"music"},
"후지와라노 모코우":{hair:'#f6f6f4',acc:'#d83d3d',eye:'#c2532d',bg:'#8f2e34',icon:'ribbon'},"호라이산 카구야":{hair:'#1f2027',acc:'#e4d28d',eye:'#d96c75',bg:'#6d5a8d',icon:'fan'},"야고코로 에이린":{hair:'#c8c5f1',acc:'#7f7ce0',eye:'#8d46a8',bg:'#4e5d98',icon:'moon'},"프리즘리버 세 자매":{hair:'#d5b36e',acc:'#8cc6ff',eye:'#78532d',bg:'#6d4d8d',icon:'music'},"모리야 스와코":{hair:'#d4d35a',acc:'#6aa85a',eye:'#4f6f2d',bg:'#6c8d4c',icon:'frog'},"키리사메 마리사":{hair:'#f4d355',acc:'#312a4b',eye:'#745a13',bg:'#6e5b1e',icon:'star'},"호쥬 누에":{hair:'#1c212f',acc:'#5cc6be',eye:'#d9586f',bg:'#42586f',icon:'ufo'},"하니야스신 케이키":{hair:'#b89d75',acc:'#6ea6d6',eye:'#6c4e38',bg:'#7c6450',icon:'idol'},"레밀리아 스칼렛":{hair:'#9ec7ff',acc:'#d14f65',eye:'#d94c63',bg:'#7a3143',icon:'bat'},"플랑드르 스칼렛":{hair:'#f1dc6c',acc:'#d14f65',eye:'#da4e56',bg:'#7b3d46',icon:'crystal'},"이자요이 사쿠야":{hair:'#d8d8dd',acc:'#427bc0',eye:'#4b6a9d',bg:'#596a87',icon:'knife'},"야쿠모 유카리":{hair:'#e6d05b',acc:'#7c4f9f',eye:'#9966c6',bg:'#7d5a37',icon:'gap'},"하쿠레이 레이무":{hair:'#2e2121',acc:'#d84248',eye:'#76392b',bg:'#8d2d36',icon:'ribbon'},"사이교우지 유유코":{hair:'#f0a8c5',acc:'#4fbf86',eye:'#9f4f7a',bg:'#795a8d',icon:'butterfly'},"파츄리 널릿지":{hair:'#b786db',acc:'#e7d8a5',eye:'#6b3e92',bg:'#5a4d92',icon:'book'},"레이센 우동게인 이나바":{hair:'#8960a8',acc:'#e3d7e7',eye:'#d24a5e',bg:'#6f4b88',icon:'ears'},"카미시라사와 케이네":{hair:'#8bc5d6',acc:'#2d425b',eye:'#3b6379',bg:'#4a6775',icon:'horn'},"치르노":{hair:'#8ed9ff',acc:'#346bc5',eye:'#2972b6',bg:'#4778ad',icon:'ice'},"홍 메이링":{hair:'#4c4038',acc:'#44b34e',eye:'#2f7b3e',bg:'#8f4e44',icon:'dragon'},"앨리스 마가트로이드":{hair:'#e6cf77',acc:'#3953a5',eye:'#7b6941',bg:'#6b5f91',icon:'doll'},"콘파쿠 요우무":{hair:'#e2e7e8',acc:'#4ab57d',eye:'#5a8d74',bg:'#568b7a',icon:'sword'},"미스티아 로렐라이":{hair:'#f5b64c',acc:'#b34153',eye:'#81402f',bg:'#7b4f5f',icon:'bird'},"아키 미노리코":{hair:'#d89a4b',acc:'#be3c40',eye:'#7b4e29',bg:'#8d6435',icon:'leaf'},"카기야마 히나":{hair:'#79a86f',acc:'#d4434d',eye:'#507540',bg:'#5b7a58',icon:'swirl'},"카와시로 니토리":{hair:'#6ec1c3',acc:'#5d5fd1',eye:'#2f6a73',bg:'#4b6e83',icon:'gear'},"샤메이마루 아야":{hair:'#2b2c31',acc:'#c43939',eye:'#9b3c2a',bg:'#5b5c66',icon:'wing'},"코치야 사나에":{hair:'#66b96c',acc:'#5a7ae1',eye:'#31653c',bg:'#497969',icon:'snake'},"야사카 카나코":{hair:'#644a43',acc:'#c94a4e',eye:'#6c312d',bg:'#8e5a4a',icon:'rope'},"쿠로다니 야마메":{hair:'#f1cf44',acc:'#313131',eye:'#845b19',bg:'#635229',icon:'web'},"미즈하시 파르시":{hair:'#e4d453',acc:'#607c44',eye:'#6f8730',bg:'#66734a',icon:'heart'},"호시구마 유기":{hair:'#e8a54e',acc:'#7f2f2f',eye:'#7d4421',bg:'#8d5b35',icon:'horn'},"코메이지 사토리":{hair:'#e0b7d6',acc:'#7ca95c',eye:'#a15c8f',bg:'#7d5f78',icon:'eye'},"카엔뵤 린":{hair:'#df6e42',acc:'#23303a',eye:'#a5482d',bg:'#6f4f43',icon:'cat'},"레이우지 우츠호":{hair:'#29242f',acc:'#f08c32',eye:'#d95f2a',bg:'#5a4046',icon:'sun'},"코메이지 코이시":{hair:'#84c764',acc:'#f2c85a',eye:'#498a4a',bg:'#557f5c',icon:'heart'},"카소다니 쿄코":{hair:'#7f4d8a',acc:'#6bb7d6',eye:'#543062',bg:'#6b5d90',icon:'echo'},"미야코 요시카":{hair:'#4c68a5',acc:'#f2c55a',eye:'#314e84',bg:'#5b6f82',icon:'hat'},"카쿠 세이가":{hair:'#6d88d8',acc:'#4ebf98',eye:'#4367c2',bg:'#5370a0',icon:'spirit'},"모노노베노 후토":{hair:'#a56a4c',acc:'#e8c063',eye:'#714129',bg:'#8b613d',icon:'flame'},"토요사토미미노 미코":{hair:'#cf8559',acc:'#8e5bd6',eye:'#8d4c29',bg:'#876560',icon:'crown'},"후타츠이와 마미조":{hair:'#6c5a4c',acc:'#caa86a',eye:'#4c3a2b',bg:'#7b6858',icon:'leaf'},"세이란":{hair:'#9e8fd8',acc:'#e4dfee',eye:'#7357b0',bg:'#7062a0',icon:'ears'},"링고":{hair:'#cf7a54',acc:'#cfe369',eye:'#8d4c37',bg:'#8a6448',icon:'apple'},"도레미 스위트":{hair:'#d9cf67',acc:'#6bb4e4',eye:'#7a7027',bg:'#6e7a8a',icon:'sheep'},"키신 사구메":{hair:'#d9dde7',acc:'#3d4173',eye:'#5f6fa6',bg:'#56617a',icon:'wing'},"클라운피스":{hair:'#f1d65d',acc:'#d6515a',eye:'#de4d63',bg:'#5773a0',icon:'star'},"순호":{hair:'#efefef',acc:'#6c4ca3',eye:'#8b6bc2',bg:'#7b678c',icon:'moon'},"헤카티아 라피스라줄리":{hair:'#f07f40',acc:'#4e85da',eye:'#bf4d2d',bg:'#7c4f78',icon:'planet'}};
function portrait21(char, work){
if(!char||!charDB21[char])return null;const p=charDB21[char],c=work?.[3]||p.bg;const icons={ribbon:'<rect x="32" y="18" width="12" height="8" fill="'+p.acc+'"/><rect x="84" y="18" width="12" height="8" fill="'+p.acc+'"/><rect x="44" y="20" width="40" height="6" fill="'+p.acc+'"/>',fan:'<path d="M88 84L108 74V96Z" fill="'+p.acc+'"/><path d="M88 84 Q100 64 108 74" stroke="'+p.acc+'" fill="none"/>',moon:'<circle cx="98" cy="28" r="10" fill="'+p.acc+'"/><circle cx="102" cy="26" r="9" fill="#0b1224"/>',music:'<path d="M97 32V58H90V36Z" fill="'+p.acc+'"/><circle cx="92" cy="61" r="6" fill="'+p.acc+'"/><circle cx="102" cy="53" r="6" fill="'+p.acc+'"/>',frog:'<circle cx="96" cy="28" r="10" fill="'+p.acc+'"/><circle cx="92" cy="24" r="3" fill="#fff"/><circle cx="100" cy="24" r="3" fill="#fff"/><circle cx="92" cy="24" r="1.2" fill="#000"/><circle cx="100" cy="24" r="1.2" fill="#000"/>',star:'<path d="M97 18L101 28L112 28L103 34L107 45L97 38L87 45L91 34L82 28L93 28Z" fill="'+p.acc+'"/>',ufo:'<ellipse cx="98" cy="28" rx="15" ry="7" fill="'+p.acc+'"/><rect x="90" y="22" width="16" height="6" fill="#dfe8ff"/>',idol:'<rect x="90" y="18" width="16" height="22" fill="'+p.acc+'"/><rect x="86" y="38" width="24" height="5" fill="#dfe8ff"/>',bat:'<path d="M86 30L98 22L110 30L104 36L98 31L92 36Z" fill="'+p.acc+'"/>',crystal:'<path d="M88 22L97 18L106 22L102 34L92 34Z" fill="'+p.acc+'"/>',knife:'<rect x="97" y="16" width="5" height="22" fill="#dce5ff"/><rect x="95" y="38" width="9" height="4" fill="'+p.acc+'"/>',gap:'<ellipse cx="98" cy="28" rx="15" ry="8" fill="'+p.acc+'"/><ellipse cx="98" cy="28" rx="10" ry="4" fill="#f0ddb3"/>',butterfly:'<path d="M90 24C96 16 106 18 108 28C100 28 96 32 94 38C90 34 88 29 90 24Z" fill="'+p.acc+'"/><path d="M106 24C100 16 90 18 88 28C96 28 100 32 102 38C106 34 108 29 106 24Z" fill="#7dd79d"/>',book:'<rect x="88" y="18" width="20" height="16" fill="'+p.acc+'"/><line x1="98" y1="18" x2="98" y2="34" stroke="#6d5e44"/>',ears:'<rect x="35" y="12" width="9" height="18" fill="'+p.acc+'"/><rect x="84" y="12" width="9" height="18" fill="'+p.acc+'"/>',ice:'<path d="M98 16L106 28L98 40L90 28Z" fill="'+p.acc+'"/>',dragon:'<path d="M88 30 Q98 12 108 28 Q99 28 96 40" stroke="'+p.acc+'" fill="none" stroke-width="4"/>',doll:'<circle cx="98" cy="26" r="9" fill="'+p.acc+'"/><rect x="95" y="35" width="6" height="14" fill="'+p.acc+'"/>',sword:'<rect x="98" y="16" width="4" height="24" fill="#dfe8ff"/><rect x="94" y="38" width="12" height="3" fill="'+p.acc+'"/>',bird:'<path d="M87 31 Q98 18 109 31 Q100 29 96 42" fill="'+p.acc+'"/>',leaf:'<path d="M98 18 Q114 26 98 42 Q82 26 98 18Z" fill="'+p.acc+'"/>',swirl:'<path d="M98 18 A16 16 0 1 1 86 32" stroke="'+p.acc+'" fill="none" stroke-width="5"/>',gear:'<circle cx="98" cy="28" r="10" fill="'+p.acc+'"/><circle cx="98" cy="28" r="4" fill="#0b1224"/>',wing:'<path d="M86 28 Q98 12 110 24 Q100 24 96 40" fill="'+p.acc+'"/>',snake:'<path d="M90 18 Q102 16 106 24 Q100 24 98 38" stroke="'+p.acc+'" fill="none" stroke-width="4"/>',rope:'<path d="M84 20H112" stroke="'+p.acc+'" stroke-width="4"/><path d="M88 16V28M96 16V28M104 16V28" stroke="#e9cf96"/>',web:'<circle cx="98" cy="28" r="12" stroke="'+p.acc+'" fill="none"/><path d="M98 16V40M86 28H110M90 20L106 36M106 20L90 36" stroke="'+p.acc+'"/>',heart:'<path d="M98 40L88 30A6 6 0 0 1 98 22A6 6 0 0 1 108 30Z" fill="'+p.acc+'"/>',eye:'<ellipse cx="98" cy="28" rx="13" ry="8" fill="#efe9c6"/><circle cx="98" cy="28" r="4" fill="'+p.acc+'"/>',cat:'<path d="M88 20L92 14L96 20M100 20L104 14L108 20" stroke="'+p.acc+'" fill="none" stroke-width="3"/>',sun:'<circle cx="98" cy="28" r="10" fill="'+p.acc+'"/><path d="M98 12V18M98 38V44M82 28H88M108 28H114M87 17L91 21M105 35L109 39M109 17L105 21M87 39L91 35" stroke="'+p.acc+'"/>',echo:'<path d="M86 28 Q98 18 110 28 Q98 38 86 28Z" fill="none" stroke="'+p.acc+'" stroke-width="4"/>',hat:'<rect x="88" y="20" width="20" height="10" fill="'+p.acc+'"/><rect x="84" y="30" width="28" height="4" fill="#e7d78b"/>',spirit:'<path d="M98 16Q111 29 98 42Q85 29 98 16Z" fill="'+p.acc+'"/>',crown:'<path d="M86 34L90 20L98 28L106 20L110 34Z" fill="'+p.acc+'"/>',apple:'<circle cx="98" cy="29" r="10" fill="'+p.acc+'"/><path d="M98 18V12" stroke="#4d7b2a"/><path d="M98 13Q104 12 106 17" stroke="#4d7b2a" fill="none"/>',sheep:'<cloud/>',planet:'<circle cx="98" cy="28" r="10" fill="'+p.acc+'"/><ellipse cx="98" cy="28" rx="18" ry="5" fill="none" stroke="#8dc0ff" stroke-width="3"/>'};const extra=icons[p.icon]==='<cloud/>'?'<circle cx="98" cy="28" r="12" fill="'+p.acc+'"/><circle cx="88" cy="25" r="7" fill="'+p.acc+'"/><circle cx="108" cy="25" r="7" fill="'+p.acc+'"/>' :(icons[p.icon]||'');return `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect width="128" height="128" fill="#0b1224"/><rect x="0" y="0" width="128" height="40" fill="${c}" opacity="0.22"/><rect x="20" y="92" width="88" height="22" fill="${p.bg}" opacity="0.88"/><rect x="44" y="34" width="40" height="20" fill="${p.hair}"/><rect x="36" y="42" width="56" height="44" fill="${p.hair}"/><rect x="44" y="38" width="40" height="36" fill="#f4d8c4"/><rect x="50" y="53" width="6" height="6" fill="${p.eye}"/><rect x="72" y="53" width="6" height="6" fill="${p.eye}"/><rect x="58" y="66" width="12" height="3" fill="#cf8b73"/><rect x="54" y="82" width="20" height="8" fill="#dce5ff"/>${extra}<rect x="8" y="8" width="24" height="12" fill="#050811"/><text x="20" y="17" text-anchor="middle" font-size="8" font-family="monospace" fill="#E7CD77">CHAR</text><rect x="0" y="116" width="128" height="12" fill="#050811"/><text x="64" y="124" text-anchor="middle" font-size="8" font-family="monospace" fill="${c}">${char}</text></svg>`;}
const _art21=art21; art21=function(w,char){return portrait21(char,w)||_art21(w)};
showWork21=function(k){const list=options21(),idx=list.findIndex(o=>o.value===k),key=k?.replace(/^lib_/,'')||'',fallback=key.match(/^th(\d+)_/),entry=trackDB21[key]||(fallback?[fallback[1].padStart(2,'0'),'']:null),w=entry&&workDB21[entry[0]];if(!w){$('work21code').textContent='EXTERNAL / STANDBY';$('work21name').textContent='음악 라이브러리';$('work21jp').textContent='TOUHOU PROJECT';$('work21song').textContent='내장 곡을 선택해 재생하세요.';$('work21char').textContent='';$('work21pos').textContent='-- / '+list.length;$('work21next').textContent='NEXT / —';return;} $('work21code').textContent=entry[0]==='C'?'CLASSICAL':'TH '+entry[0];$('work21name').textContent=w[0];$('work21jp').textContent=w[1]+' / '+w[2];$('work21song').textContent=list[idx]?.textContent||key;$('work21char').textContent=entry[1]||'';$('work21pos').textContent=(idx+1)+' / '+list.length;$('work21next').textContent='NEXT / '+(nextPlayable1419(list,idx)?.textContent||'END OF LIBRARY');};
if($('balanceStatus184'))$('balanceStatus184').textContent='AUTO MIX / song profiles ready';

for(const id of ['pcm23','vel23','eq23','norm23'])$(id).onchange=()=>refresh23(session?.notes);
const pixelArt24={};
/* v1.25.9 portrait expansion only */

/* v1.25.10 portraits only */

trackDB21["broken75"][1]="이부키 스이카";
trackDB21["broken105"][1]="이부키 스이카";
trackDB21["broken75alt"][1]="이부키 스이카";
/* v1.25.18 classic portrait replacements */

/* Final user-supplied portrait overrides: last assignment wins. */

const oldArt24=art21;
const oldShow24=showWork21;showWork21=function(k){oldShow24(k);const key=(k||'').replace(/^lib_/,''),entry=trackDB21[key],fallback=key.match(/^th(\d+)_/),w=workDB21[entry?.[0]||fallback?.[1]?.padStart(2,'0')];$('work21').style.setProperty('--work-accent',w?.[3]||'#344e85');};
function mode24(){const m=$('voice24').value;const config=m==='heritage'?['fm',false,false,false,false,false]:m==='hybrid'?['hybrid',true,false,false,false,true]:['sample',true,true,true,true,true];$('engine').value=config[0];['pcm23','vel23','eq23','norm23','autoBalance184'].forEach((id,i)=>$(id).checked=config[i+1]);$('kit').value='clean';$('voiceInfo24').textContent=m==='heritage'?'FM 중심 / 전자 드럼 / 트럼펫 예외':m==='hybrid'?'FM + PCM / PCM drums':'PCM / EQ / velocity / level match';if(session){setBalance184(session.notes);refresh23(session.notes);}}
$('voice24').onchange=mode24;mode24();showWork21(null);


const defaults25=[35,25,70,95,50,60,25], mix25=defaults25.slice();
const labels25=['TRUMPET / BRASS','STRINGS','ELECTRIC PIANO','SYNTH','BASS','DISTORTION GUITAR','DRUMS'];
function family25(ch,p){if(isDrum(ch))return 6;if(p>=56&&p<=63)return 0;if(p>=40&&p<=55||p===110)return 1;if(p>=2&&p<=5)return 2;if(p>=80&&p<=103)return 3;if(p>=32&&p<=39)return 4;if(p===29||p===30)return 5;return -1;}
function draw25(){const el=$('blendRows25');el.replaceChildren();labels25.forEach((label,i)=>{const row=document.createElement('label');row.style.cssText='display:grid;grid-template-columns:1fr auto;gap:4px;background:#050811;padding:6px';const name=document.createElement('span');name.textContent=label;const out=document.createElement('output');out.style.color='#ffb000';const input=document.createElement('input');input.type='range';input.min=0;input.max=100;input.step=5;input.value=mix25[i];input.style.cssText='grid-column:1/-1;width:100%;accent-color:#779de8';input.setAttribute('aria-label',label+' FM percent');const update=()=>{out.textContent='FM '+mix25[i]+' / PCM '+(100-mix25[i])+'%';};input.oninput=()=>{mix25[i]=+input.value;update()};update();row.append(name,out,input);el.append(row)});}
$('reset25').onclick=()=>{defaults25.forEach((v,i)=>mix25[i]=v);draw25()};draw25();
function enabled25(){return $('blendOn25').checked&&!($('protect25').checked&&session?.notes?.balance184?.reference);}
// Targeted source-MIDI fidelity: retain original programs and prefer matching PCM
// where default FM blending obscures instrument identity. Explicit mixer changes,
// external SF2, FM mode, edited patches, and protected arrangements take priority.
const reproductionTargets143=new Set(['lib_fusion_95_asayake','lib_spark','lib_th15_3','lib_lunar','lib_th11_11','lib_th15_14','lib_th18_13','lib_th15_10','lib_th15_15','lib_broken75','lib_broken105','lib_apple']);
function reproductionActive143(ch,p){
 if(!session?.notes||!reproductionTargets143.has(session.notes.originalDrumKey83)||auditioning||isDrum(ch)||!Number.isInteger(p)||reference26()||$('engine').value==='fm'||$('sfEnable16').checked||!$('autoBalance184')?.checked||overrides[ch]!=null||ch<6&&patchEdited[ch])return false;
 const f=family25(ch,p);return f>=0&&enabled25()&&mix25[f]===defaults25[f];
}
function reproductionPCMProgram143(ch,p){
 return p===37&&!reproductionActive143(ch,p)?36:p;
}
const oldBase242_25=baseTone242;
baseTone242=function(ch,n,d,v,t=ac.currentTime,p,pan){if(session?.notes?.mataraClean272&&!auditioning&&!isDrum(ch)&&!$('sfEnable16').checked&&!(ch<6&&patchEdited[ch])&&[0,5,21,27,29,30,32,35,54].includes(p)){const scale=p===21?.82:[29,30].includes(p)?.65:p===27?.88:1;if(sampleVoice(ch,n,d,v*scale,t,p,pan))return;}if(p===21&&!isDrum(ch)&&!auditioning&&session?.notes?.mataraReed271&&!$('sfEnable16').checked&&!(ch<6&&patchEdited[ch])&&sampleVoice(ch,n,d,v,t,p,pan))return;const tp=p===56&&!isDrum(ch)?tpVariant33():null;if(tp&&realTrumpetSample(ch,n,d,v,t,pan,tp))return;if(windAux24(ch,p)&&p!==56&&sampleVoice(ch,n,d,v,t,p,pan))return;
// Prefer the written program rather than a generic FM layer for these songs.
// Fingered electric bass may still use its existing recorded sample path.
if(reproductionActive143(ch,p)){
 if(p===33&&recordedVoice143(ch,n,d,v,t,p,pan))return;
 if(sampleVoice(ch,n,d,v,t,p,pan))return;
 return oldBase242_25(ch,n,d,v,t,p,pan);
}
const f=family25(ch,p);if(!auditioning||!enabled25()||f<0||f===6||auditioning||ch<6&&patchEdited[ch])return oldBase242_25(ch,n,d,v,t,p,pan);const desired=moduleRatio27(f),a=window.pc98Lite128?0:pressure21()?(desired>=.5?1:0):desired,b=1-a;let ok=false;const before=live[ch].length;if(a!==desired)reduced21++;
if(isSlapPack142()&&$('sfEnable16').checked&&(p===36||p===37)&&!isDrum(ch)&&$('engine').value!=='fm'&&sfVoice16(ch,n,d,v,t,p,pan))return;
if(b>0){if($('sfEnable16').checked)ok=sfVoice16(ch,n,d,v*b,t,p,pan);if(!ok)ok=p===56&&$('tpMode')?.value==='romantic'?realTrumpetSample(ch,n,d,v*b,t,pan):sampleVoice(ch,n,d,v*b,t,p,pan);}
const synth=()=>p>=32&&p<=39?bassVoice(ch,n,d,v*(ok?a:1),t,p,pan):fmTone(ch,n,d,v*(ok?a:1),t,p,pan);
if(a>0||!ok){if(b>0&&!ok)withFallback1221('Requested PCM unavailable; synthesized voice',synth);else synth();if(ok&&live[ch].length>before+1)live[ch].pop();}
};
const oldDrum25=drumTone;
let hats25=[null,null];
drumTone=function(ch,n,v,t=ac.currentTime){if(!auditioning||!enabled25())return oldDrum25(ch,n,v,t);const desired=moduleRatio27(6),a=window.pc98Lite128?0:pressure21()?(desired>=.5?1:0):desired,b=1-a,before=live[ch].length;if(a!==desired)reduced21++;let ok=false;if(b>0){if(ch===13)lastHat=hats25[0];ok=drumVoice23(ch,n,v*b,t);if(ch===13)hats25[0]=lastHat;}if(a>0||!ok){const play=()=>{if(ch===13)lastHat=hats25[1];proceduralDrum(ch,n,v*(ok?a:1),t);if(ch===13)hats25[1]=lastHat;};if(b>0&&!ok)withFallback1221('Requested PCM drum unavailable; electronic rhythm',play);else play();if(ok&&live[ch].length>before+1)live[ch].pop();}};


// v1.25.5 library view: independent of playback order and audio engine.
const libAll255=options21().map((o,i)=>{const key=o.value.replace(/^lib_/,''),entry=trackDB21[key],raw=key.match(/^th(\d+)_/)?.[1],code=entry?.[0]||(raw?raw.padStart(2,'0'):'?'),work=workDB21[code]?.[0]||'기타',parts=o.textContent.replace(/\s*\[(?:등록|미등록)\]\s*$/,'').split(' | ');return {value:o.value,index:i+1,code,work,...titleParts14384(o.value,o.textContent),char:entry?.[1]||''};});
const libNorm255=x=>x.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
const libGroups255=[...new Set(libAll255.map(x=>x.code))].sort((a,b)=>(a==='C'?999:a==='?'?998:Number(a.length===3?a.slice(0,2)+'.'+a.slice(2):a))-(b==='C'?999:b==='?'?998:Number(b.length===3?b.slice(0,2)+'.'+b.slice(2):b)));
for(const c of libGroups255){const opt=document.createElement('option');opt.value=c;opt.textContent=((c==='98'||c==='99')?'':c==='C'||c==='?'?'':'TH '+c+' · ')+(workDB21[c]?.[0]||'기타');$('libWork255').append(opt);}
const favKey284='pc98.favorites.v1';let fav284=new Set(),favOnly284=false,favSaved284=true;try{const a=JSON.parse(localStorage.getItem(favKey284)||'[]');if(Array.isArray(a))fav284=new Set(a.filter(x=>typeof x==='string'));}catch(e){favSaved284=false;}
function favRefresh284(){const f=$('favFilter284');f.textContent=(favOnly284?'★':'☆')+' 즐겨찾기 ('+fav284.size+')';f.setAttribute('aria-pressed',String(favOnly284));f.title=favSaved284?'즐겨찾기만 표시':'브라우저 저장 제한: 현재 세션에만 유지';}
function favToggle284(k){if(fav284.has(k))fav284.delete(k);else fav284.add(k);try{localStorage.setItem(favKey284,JSON.stringify([...fav284]));favSaved284=true;}catch(e){favSaved284=false;}const root=$('libRows255'),pos=root.scrollTop;libRender255();root.scrollTop=pos;}
const rows15=new Map();let oldSelect15,oldPlay15;
function libSync255(){if(window.fonicaMobileClean)return;const selected=$('demoChoice').value,active=queue21;if(selected===oldSelect15&&active===oldPlay15)return;
 for(const key of new Set([oldSelect15,oldPlay15,selected,active])){
  const row=rows15.get(key);if(!row)continue;
  const {b,state}=row;
  b.setAttribute('aria-selected',String(key===selected));
  b.classList.toggle('playing255',key===active);
  state.textContent=key===active?'▶':key===selected?'◆':'';
 }
 oldSelect15=selected;oldPlay15=active;
 const item=libAll255.find(x=>x.value===active);$('libNow255').textContent=item?'▶ 재생곡 / '+item.ko:'재생 대기 / 외부 파일은 별도 재생';}
function libRender255(){if(window.fonicaMobileClean)return;const q=libNorm255($('libSearch255').value),code=$('libWork255').value,items=libAll255.filter(x=>(!favOnly284||fav284.has(x.value))&&(!code||x.code===code)&&libNorm255([x.ko,x.jp,x.char,x.work,x.code].join(' ')).includes(q));const root=$('libRows255');rows15.clear();oldSelect15=oldPlay15=undefined;const frag15=document.createDocumentFragment();$('libCount255').textContent=items.length+' / '+libAll255.length+' TRACKS';for(const c of libGroups255){const group=items.filter(x=>x.code===c);if(!group.length)continue;const h=document.createElement('h4');h.textContent=((Number(c)>=92||c==='C'||c==='?')?'':'TH '+c+' / ')+group[0].work+' · '+group.length+'곡';frag15.append(h);for(const x of group){const b=document.createElement('button');b.type='button';b.dataset.key=x.value;b.setAttribute('role','option');const num=document.createElement('span');num.className='num255';num.textContent=String(x.index).padStart(2,'0');const label=document.createElement('span'),title=document.createElement('b'),sub=document.createElement('small'),state=document.createElement('span');title.textContent=x.ko;sub.textContent=[x.jp,x.char].filter(Boolean).join(' · ');rows15.set(x.value,{b,state});b.setAttribute('aria-selected','false');state.className='state255';state.style.color='#6cf6ac';const entry=availableEntry1412(x.value.replace(/^lib_/,''));if(x.value.startsWith('lib_fusion_'))sub.textContent+=' · '+((entry?.data||entry?.path)?'등록 완료':entry?.remoteMidi?'외부 MIDI / 미검증':'MIDI 미등록');label.append(title,sub);b.append(num,label,state);const fresh11=newSongs11.has(x.value);if(fresh11){const badge=document.createElement('span');badge.textContent='[NEW]';badge.style.cssText='position:absolute;right:22px;top:50%;transform:translateY(-50%);color:#ff4545!important;font-size:11px;font-weight:bold;white-space:nowrap;pointer-events:none';if(fresh11){badge.textContent='[NEW!]';badge.style.setProperty('color','#45f2c1','important')}badge.title=fresh11?'BETA 1.1 신규 등록곡':'새 MIDI 악보가 추가된 곡';b.style.position='relative';b.style.paddingRight='85px';b.append(badge);}b.onclick=e=>{if(e.detail>1)return;const selected=$('demoChoice');if(selected.value!==x.value){selected.value=x.value;selected.dispatchEvent(new Event('change'));}if(selected.value===x.value)$('play').click();libSync255();};const row=document.createElement('div');row.className='favRow284';const star=document.createElement('button');star.type='button';star.className='favStar284';star.textContent=fav284.has(x.value)?'★':'☆';star.setAttribute('aria-pressed',String(fav284.has(x.value)));star.setAttribute('aria-label',x.ko+' 즐겨찾기 '+(fav284.has(x.value)?'해제':'추가'));star.onclick=()=>favToggle284(x.value);row.append(b,star);frag15.append(row);}}if(!items.length){const msg=document.createElement('p');msg.textContent=favOnly284?'표시할 즐겨찾기 없음 — ☆ 버튼으로 추가하세요.':'검색 결과 없음';msg.style.padding='12px';frag15.append(msg);}root.replaceChildren(frag15);favRefresh284();libSync255();}
$('libSearch255').addEventListener('input',libRender255);$('libWork255').addEventListener('change',libRender255);$('favFilter284').onclick=()=>{favOnly284=!favOnly284;libRender255();};$('libClear255').onclick=()=>{$('libSearch255').value='';$('libWork255').value='';favOnly284=false;libRender255();};$('libPlay255').onclick=()=>$('play').click();$('demoChoice').addEventListener('change',libSync255);const libShow255=showWork21;showWork21=function(k){libShow255(k);libSync255();};$('stop').addEventListener('click',libSync255);for(const id of ['file','music'])$(id).addEventListener('change',()=>{queue21=null;showWork21(null);},true);


// v1.25.18: preserve the original synthesis graph; gate scheduling on audio readiness.
const audioState26=$('audioState26');let audioErr26='',audioToken26=0,watch26=null;
function showAudio26(){let state=ac?ac.state:'not started';let v=+$('vol').value;let out='AUDIO / '+state.toUpperCase()+' / VOL '+v+'%';if(ac)out+=' / '+ac.sampleRate+' Hz';if(audioErr26)out+=' / '+audioErr26;if(audioState26.textContent!==out)audioState26.textContent=out;}
function unlockAudio26(){try{init();if(watch26!==ac){watch26=ac;ac.addEventListener('statechange',()=>{showAudio26();if(mode&&!paused)recover26();});}audioErr26='';const resume=ac.state==='running'?Promise.resolve():ac.resume();showAudio26();return new Promise((resolve,reject)=>{let timer26=setTimeout(()=>reject(Error('오디오 활성화 대기 중 — ENABLE AUDIO를 다시 누르세요')),3500);resume.then(()=>{clearTimeout(timer26);if(ac.state==='running')resolve();else reject(Error('오디오 출력 '+ac.state));},e=>{clearTimeout(timer26);reject(e);});}).then(()=>{audioErr26='';showAudio26();},e=>{audioErr26=String(e.message||e);showAudio26();throw e;});}catch(e){audioErr26=String(e.message||e);showAudio26();return Promise.reject(e);}}
const play26=$('play').onclick;
$('play').onclick=function(ev){const token=++audioToken26;if(ac&&ac.state==='running'){play26.call(this,ev);showAudio26();return;}unlockAudio26().then(()=>{if(token===audioToken26){play26.call(this,ev);showAudio26();}}).catch(()=>{if(token===audioToken26)$('status').textContent='AUDIO LOCKED / ENABLE AUDIO를 누르세요';});};
$('stop').addEventListener('click',()=>{++audioToken26;showAudio26();},true);
$('unlock26').onclick=()=>{if(paused&&mode){$('pauseResume').click();return;}unlockAudio26().catch(()=>{});};
$('test26').onclick=()=>{if(paused&&mode){audioErr26='먼저 RESUME 또는 STOP';showAudio26();return;}unlockAudio26().then(()=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='sine';o.frequency.value=440;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.025);g.gain.setValueAtTime(.07,t+.22);g.gain.linearRampToValueAtTime(0,t+.30);o.connect(g).connect(ac.destination);o.onended=()=>{o.disconnect();g.disconnect();};o.start(t);o.stop(t+.32);}).catch(()=>{});};
const pause26=$('pauseResume').onclick;
$('pauseResume').onclick=async function(ev){try{await pause26.call(this,ev);audioErr26='';}catch(e){audioErr26=String(e.message||e);if(ac&&ac.state!=='running'&&mode){paused=true;$('pauseResume').textContent='▶ RESUME';}}showAudio26();};
let resumePending83=false;function recover26(){if(recoverAudio101Pending)return;if(ac&&mode&&!paused&&ac.state!=='running'&&ac.state!=='closed'&&!resumePending83){resumePending83=true;const ctx=ac;Promise.race([ctx.resume(),new Promise((_,reject)=>setTimeout(()=>reject(Error('resume timeout')),2000))]).then(()=>{if(ac===ctx&&mode&&!paused){haspBgSync58();haspBgPump58?.();}}).catch(()=>{}).finally(()=>{resumePending83=false;showAudio26();});}else if(ac?.state==='running'&&mode&&!paused){haspBgSync58();haspBgPump58?.();}showAudio26();}

document.addEventListener('pointerup',e=>{if(ac&&mode&&!paused&&ac.state!=='running'&&!e.target.closest('#stop,#pauseResume,#play,#unlock26,#test26'))recover26();},true);
$('vol').addEventListener('input',showAudio26);setInterval(()=>{if(!document.hidden){if(mode&&!paused){if(!window.fonicaMobileClean||ac?.state!=='running')recover26();}else if(!window.fonicaMobileClean)showAudio26();}},1000);if(!window.fonicaMobileClean)showAudio26();
// Touch double-click is unreliable: the existing library PLAY button remains available.
if(matchMedia('(pointer: coarse)').matches){$('displayRate').value='5';$('cache17').value='32';$('cap17').value='192';}


// Capture before focused controls consume Space. Preserve text entry and IME.
window.addEventListener('keydown',e=>{
 if((e.code!=='Space'&&e.key!==' ')||e.defaultPrevented||e.isComposing||e.keyCode===229||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
 const t=e.composedPath()[0];
 if(t?.isContentEditable||t?.closest?.('textarea,[role="textbox"],[role="searchbox"]')||
    (t instanceof HTMLInputElement&&/^(text|search|email|url|password|tel)$/.test(t.type)))return;
 e.preventDefault();e.stopPropagation();if(e.repeat)return;
 const mobile=window.fonicaMobileClean&&document.body.shadowRoot?.getElementById('toggle');
 (mobile||$(mode?'pauseResume':'play')).click();
},true);
document.addEventListener('keydown',function(e){
 if(e.defaultPrevented||e.repeat||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
 const t=e.target;
 if(t instanceof Element && (t.closest('input,textarea,select,button,summary,a,[role="slider"],[role="textbox"]') || t.isContentEditable))return;
 if(e.key==='ArrowLeft'){e.preventDefault();$('prev21').click();}
 else if(e.key==='ArrowRight'){e.preventDefault();$('next21').click();}
});
// Restore keyboard shortcuts after mouse/touch transport button activation.
for(const id of ['play','stop','pauseResume','prev21','next21','rewind','forward']){
 $(id).addEventListener('click',e=>{if(e.detail>0&&document.activeElement===$(id))$(id).blur();});
}
// Shuffle: a randomized full-library deck and reversible playback history.
let shuffle29=false, deck29=[], history29=[], cursor29=-1, seen29=new Set(), moving29=false;
const shuffleButton29=$('shuffle29');
function keys29(){return [...new Set(options21().map(o=>o.value))].filter(playable1419);}
function fill29(exclude){deck29=keys29().filter(k=>!exclude.has(k));for(let i=deck29.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck29[i],deck29[j]]=[deck29[j],deck29[i]];}}
function reset29(k){history29=k?[k]:[];cursor29=history29.length-1;seen29=new Set(history29);fill29(seen29);}
function peek29(k){for(let i=cursor29+1;i<history29.length;i++)if(playable1419(history29[i]))return history29[i];deck29=deck29.filter(playable1419);if(!deck29.length)fill29(new Set(k?[k]:[]));return deck29[0];}
function mark29(k){if(!k||!keys29().includes(k))return;if(history29[cursor29]===k)return;history29=history29.slice(0,cursor29+1);history29.push(k);cursor29=history29.length-1;seen29.add(k);deck29=deck29.filter(x=>x!==k);}
function display29(k){if(albumOn139()){if(!window.fonicaMobileClean&&k){const next=nextAlbum139($('demoChoice').options,k);$('work21next').textContent='ALBUM NEXT / '+(next?.textContent||'—');}return;}if(!shuffle29||!k)return;const next=peek29(k);$('work21next').textContent='SHUFFLE NEXT / '+(options21().find(o=>o.value===next)?.textContent||'—');}
const normalShow29=showWork21;showWork21=function(k){normalShow29(k);display29(k);};
const normalMove29=move21;move21=function(k,delta){if(albumOn139()||!shuffle29)return normalMove29(k,delta);if(history29[cursor29]!==k)mark29(k);let next;if(delta<0){while(cursor29>0){const candidate=history29[--cursor29];if(playable1419(candidate)){next=candidate;break;}}if(!next)return false;}else{while(cursor29+1<history29.length){const candidate=history29[++cursor29];if(playable1419(candidate)){next=candidate;break;}}if(!next){deck29=deck29.filter(playable1419);if(!deck29.length){seen29=new Set([k]);fill29(seen29);}next=deck29.shift();if(!next)return false;mark29(next);}}moving29=true;try{return selectNavigation14338(next,delta);}finally{moving29=false;}};
const normalPlay29=$('play').onclick;$('play').onclick=function(ev){if(ev?.isTrusted){failedAuto1419.clear();navigation14338=null;}if(shuffle29&&!moving29)mark29($('demoChoice').value);return normalPlay29.call(this,ev);};
shuffleButton29.onclick=()=>{shuffle29=!shuffle29;if(shuffle29&&albumOn139())setAlbum139(false);shuffleButton29.setAttribute('aria-pressed',String(shuffle29));shuffleButton29.classList.toggle('on',shuffle29);shuffleButton29.textContent=shuffle29?'⇄ SHUFFLE ON':'⇄ SHUFFLE OFF';shuffleButton29.style.color=shuffle29?'#6cf6ac':'';if(shuffle29)reset29(queue21||$('demoChoice').value);showWork21(queue21);shuffleButton29.blur();};
const albumControl139=$('seriesRepeat139'),albumAuto139=$('autoNext21');
function setAlbum139(on){
 if(!albumControl139)return;
 albumControl139.checked=!!on;
 albumControl139.dispatchEvent(new Event('change',{bubbles:true}));
}
albumControl139?.addEventListener('change',()=>{
 if(albumOn139()){
  if(looping)$('loop').click();
  if(shuffle29)shuffleButton29.click();
  if(!albumAuto139.checked){albumAuto139.checked=true;albumAuto139.dispatchEvent(new Event('change',{bubbles:true}));}
 }
 if(!window.fonicaMobileClean)showWork21(queue21||$('demoChoice').value);
});
albumAuto139.addEventListener('change',()=>{if(!albumAuto139.checked&&albumOn139())setAlbum139(false);});
$('loop').addEventListener('click',()=>{if(looping&&albumOn139())setAlbum139(false);});


function reference26(){return !!(session?.notes?.balance184?.reference||session?.notes?.preserveKit32||['lib_history','lib_broken75alt'].includes($('demoChoice').value));}
function sound26(p){return !!$('enhance26')?.checked&&!reference26()&&!$('sfEnable16')?.checked&&[4,5,50,51,62,63].includes(p);}
function drumLevel26(i){return reference26()?1:(Number($('drum26_'+i)?.value??100)/100);}
const drumNames26=['KICK','SNARE / CLAP','CYMBAL','HI-HAT','TOMS','OTHER PERCUSSION'];
for(let i=10;i<16;i++){const l=document.createElement('label');l.style.cssText='display:grid;gap:3px';l.innerHTML=drumNames26[i-10]+' <output id="drumOut26_'+i+'">100%</output><input id="drum26_'+i+'" type="range" min="0" max="150" value="100">';$('drumLevels26').append(l);$('drum26_'+i).oninput=()=>{$('drumOut26_'+i).textContent=$('drum26_'+i).value+'%';mix();};}
function setDrums26(a){for(let i=10;i<16;i++){const e=$('drum26_'+i);e.value=a?.[i-10]??100;$('drumOut26_'+i).textContent=e.value+'%';}mix();}
$('resetDrum26').onclick=()=>{setDrums26();saveMix26();};
let memory26={};try{memory26=JSON.parse(localStorage.getItem('pc98-mix26')||'{}')||{};}catch{}
function saveMix26(){const k=queue21||$('demoChoice').value;if(!$('auto26').checked||!k||reference26())return;memory26[k]={gain:[...channelGain],eq:mixState18.map(x=>({...x})),drums:drumNames26.map((_,i)=>+$('drum26_'+(i+10)).value)};try{localStorage.setItem('pc98-mix26',JSON.stringify(memory26));$('saveStatus26').textContent='MIX SAVED / '+k;}catch{$('saveStatus26').textContent='SESSION ONLY / STORAGE BLOCKED';}}
function restoreMix26(k){const x=$('auto26').checked&&!reference26()?memory26[k]:null;setDrums26(x?.drums);if(!x)return;for(let i=0;i<names.length;i++){channelGain[i]=x.gain?.[i]??1;Object.assign(mixState18[i],x.eq?.[i]||{pan:0,low:0,high:0});$('mix18_'+i+'_gain').value=channelGain[i]*100;for(const key of ['pan','low','high'])$('mix18_'+i+'_'+key).value=mixState18[i][key];updateMix18(i);}mix();$('saveStatus26').textContent='MIX RESTORED / '+k;}
let saveTimer26;document.addEventListener('input',e=>{if(e.target.id.startsWith('mix18_')||e.target.id.startsWith('drum26_')||rows.some(r=>r.contains(e.target))){clearTimeout(saveTimer26);saveTimer26=setTimeout(saveMix26,300);}});
const advancedPlay26=$('play').onclick;$('play').onclick=function(e){clearTimeout(saveTimer26);const result=advancedPlay26.call(this,e);restoreMix26($('demoChoice').value);return result;};
// Live note metadata, not a claim of exact hardware patch identity.
(window.fonicaUIPoll||setInterval)(()=>{if(document.hidden||!$('monitor26').open||!$('advanced26').open)return;const t=ac?.currentTime??0;const lines=[];for(let i=0;i<names.length;i++){const a=live[i].filter(x=>x.start<=t&&x.end>=t);if(!a.length)continue;const z=a[a.length-1],p=z.program;let label=isDrum(i)?'DRUM KIT / '+kitNumber32():Number.isInteger(p)?'GM '+(p+1):'VOICE';if(sound26(p))label+=' / APPROX';if(z.fallback)label+=' / FALLBACK: '+z.fallback;lines.push(names[i]+'  '+label);}const e=$('monitorText26');e.textContent=lines.join('\n')||'NO ACTIVE NOTES';e.style.color=lines.some(x=>x.includes('FALLBACK'))?'#ff7777':'#b3c5ed';},500,$('monitor26'));


// v1.27: per-song tone-generator style routing, no additional audio nodes or samples.
const moduleNames27={legacy:'PC-98 HYBRID',gs:'SC-88 PRO STYLE',xg:'MU2000 STYLE',sd:'SD-90 STYLE',xv:'XV-5080 STYLE',motif:'MOTIF-RACK XS STYLE',opna:'OPNA STYLE',reference:'REFERENCE / ORIGINAL'};
const moduleDelta27={legacy:[0,0,0,0,0,0,0],gs:[-10,-10,-15,-20,-10,-10,-15],xg:[-5,-5,10,-10,-5,-5,-10],sd:[-15,-10,-10,-15,-10,-10,-10],xv:[-10,-15,-10,-35,-15,-20,-15],motif:[-10,-10,5,-40,-30,-35,-20],opna:[35,35,20,5,30,25,15],reference:[0,0,0,0,0,0,0]};
let currentModule27='legacy';
let adaptive23=null;
const short23={legacy:'PC-98',gs:'SC-88',xg:'MU2000',sd:'SD-90',xv:'XV-5080',motif:'MOTIF',opna:'OPNA',reference:'REF'};
function profile23(n,detected){if(isDrum(n.ch))return use90914()?'motif':(detected==='gs'||detected==='xg'?detected:'legacy');const f=family25(n.ch,n.program),e=n.expressionData||{};if(e.bankM>=96&&e.bankM<=99&&!e.bankL)return 'sd';if(e.bankL&&!e.bankM)return 'xg';if(e.bankM>0&&e.bankM<64&&!e.bankL)return 'gs';if(detected==='opna')return 'legacy';if(['gs','xg','sd'].includes(detected)&&f!==0&&f!==1&&f!==3)return detected;if(f===0)return 'sd';if(f===1||f===3)return 'xv';if(f===2||f===4||f===5||n.program>=0&&n.program<=7||n.program>=24&&n.program<=31)return 'motif';if(n.program>=64&&n.program<=79)return 'sd';return ['gs','xg','sd','xv','motif'].includes(detected)?detected:'legacy';}
function plan23(notes,detected){const sum={},parts=Array.from({length:21},()=>({})),families=Array.from({length:7},()=>({}));for(const n of notes){const k=profile23(n,detected),w=Math.max(.01,Number(n.d)||.01);sum[k]=(sum[k]||0)+w;if(parts[n.ch])parts[n.ch][k]=(parts[n.ch][k]||0)+w;const f=family25(n.ch,n.program);if(f>=0)families[f][k]=(families[f][k]||0)+w;}const ordered=Object.entries(sum).sort((a,b)=>b[1]-a[1]);const total=ordered.reduce((a,b)=>a+b[1],0)||1;let remaining=100;const shares=ordered.map(([k,w],i)=>{const pct=i===ordered.length-1?remaining:Math.min(remaining,Math.round(w/total*100));remaining-=pct;return [k,pct];});return {dominant:ordered[0]?.[0]||'legacy',shares,parts,families};}
function paintAdaptive23(){const w=$('windStatus24');if(w){const notes=session?.notes||[],count=new Set(notes.filter(n=>windAux24(n.ch,n.program)).map(n=>n.ch)).size;w.textContent=count?'VL70-m STYLE / WIND · '+count+' PARTS (APPROX.)':'VL70-m STYLE / STANDBY';const vn=$('vlName25'),vp=$('vlParts25'),vm=$('vlMeter25');if(vn){const active=notes.filter(n=>windAux24(n.ch,n.program));const names=new Map([[56,'TRUMPET'],[57,'TROMBONE'],[58,'TUBA'],[59,'MUTED TRUMPET'],[60,'FRENCH HORN'],[61,'BRASS'],[64,'SOPRANO SAX'],[65,'ALTO SAX'],[66,'TENOR SAX'],[67,'BARITONE SAX'],[68,'OBOE'],[69,'ENGLISH HORN'],[70,'BASSOON'],[71,'CLARINET'],[72,'PICCOLO'],[73,'FLUTE'],[74,'RECORDER'],[75,'PAN FLUTE'],[76,'BOTTLE'],[77,'SHAKUHACHI'],[78,'WHISTLE'],[79,'OCARINA']]);vn.textContent=count?(names.get(active[0].program)||'WIND'):'WIND / STANDBY';vp.textContent='PARTS '+String(count).padStart(2,'0')+' · PCM';vm.style.width=Math.min(100,count*12.5)+'%';}}const a=adaptive23,txt=a?a.shares.map(([k,v])=>short23[k]+' '+v+'%').join(' / '):'';for(const id of ['adaptiveTop23','adaptiveShare23']){const el=$(id);if(el)el.textContent=txt?(id==='adaptiveTop23'?'MAIN '+short23[a.dominant]+' '+a.shares[0][1]+'% · MIX · ':'NOTE DURATION SHARE · ')+txt:'';}rows.forEach((r,i)=>{const e=r.querySelector('.engine23');if(!e)return;const k=a?Object.entries(a.parts[i]).sort((x,y)=>y[1]-x[1])[0]?.[0]:currentModule27;e.textContent=a&&!k?'—':isDrum(i)&&session?.notes&&use90914()?'909':$('sfEnable16').checked?'SF2':short23[k]||'PC-98';});}

function detectModule27(notes){
 if(notes?.preserveKit32||notes?.balance184?.reference)return ['reference','Protected reference song'];
 const hints=new Set(notes?.moduleHints27||[]),banks=new Set();let sd=0,gs=0,xg=0;
 for(const n of notes||[]){if(!Number.isInteger(n.program)||isDrum(n.ch))continue;const e=n.expressionData||{},m=e.bankM||0,l=e.bankL||0,k=n.program+':'+m+':'+l;if(banks.has(k))continue;banks.add(k);if(m>=96&&m<=99&&l===0)sd++;else if(m===0&&l>0)xg++;else if(m>0&&m<64&&l===0)gs++;}
 if(hints.has('xg')&&!hints.has('gs'))return ['xg','Yamaha XG SysEx'];
 if(hints.has('gs')&&!hints.has('xg'))return ['gs','Roland GS SysEx'];
 if(hints.size>1)return ['legacy','Mixed GS / XG messages; original mix'];
 if(sd&&!gs&&!xg)return ['sd','Bank 96–99 pattern (estimated, not hardware ID)'];
 if(gs&&!xg&&!sd)return ['gs','MSB variation pattern (estimated)'];
 if(xg&&!gs&&!sd)return ['xg','LSB variation pattern (estimated)'];
 if(notes?.length&&notes.every(n=>!Number.isInteger(n.program)))return ['legacy','Register-derived notes / internal FM'];
 if(!gs&&!xg&&!sd&&['lib_pristine','lib_idol','lib_th13_8'].includes($('demoChoice').value))return ['motif','Curated modern GM track; suggested profile'];
 if(!gs&&!xg&&!sd&&new Set(['lib_th11_13','lib_th13_8','lib_th15_13','lib_th14_11','lib_th14_13','lib_th16_15']).has($('demoChoice').value))return ['xv','Curated synth-oriented GM track; suggested profile'];
 return ['legacy',gs||xg||sd?'Ambiguous bank pattern; original mix':'GM / no reliable module signature'];
}
function paintHardware29(){const rack=$('pitchRack28');if(!rack)return;const p=currentModule27;const info={legacy:['PC-98 HYBRID','PC-98','GM / FM + PCM'],reference:['REFERENCE ORIGINAL','PC-98','PROTECTED MIX'],gs:['SC-88 PRO STYLE','Sound Canvas','GS / APPROX.'],xg:['MU2000 STYLE','XG TONE','XG / APPROX.'],sd:['SD-90 STYLE','Studio Canvas','PCM / APPROX.'],xv:['XV-5080 STYLE','XV SYNTH','PCM / APPROX.'],motif:['MOTIF-RACK XS STYLE','MOTIF XS','PCM / APPROX.'],opna:['YM2608 STYLE','OPNA','FM / APPROX.']}[p]||['PC-98 HYBRID','PC-98','GM'];rack.dataset.module=p;$('hardwareName29').textContent=info[0];$('hardwareBrand29').textContent=info[1];$('hardwareType29').textContent=info[2];$('hardwareDetail29').textContent=($('moduleSelect27').value==='adaptive'?'ADAPTIVE · ':$('moduleSelect27').value==='auto'?'AUTO · ':'MANUAL · ')+$('moduleDetail27').textContent;}
function applyModule27(notes){const [detected,why]=notes.moduleDetected27??=detectModule27(notes);const chosen=$('moduleSelect27').value;currentModule27=detected==='reference'?'reference':$('sfEnable16').checked?'legacy':chosen==='auto'||chosen==='adaptive'?detected:chosen;adaptive23=chosen==='adaptive'&&detected!=='reference'&&!$('sfEnable16').checked?plan23(notes,detected):null;if(adaptive23)currentModule27=adaptive23.dominant;const approx=!['legacy','reference'].includes(currentModule27);if(currentModule27==='opna')currentModule27='legacy';$('moduleStatus27').textContent='MODULE / '+moduleNames27[currentModule27]+(approx?' / APPROX.':'');$('moduleDetail27').textContent=$('sfEnable16').checked?'External SF2 priority; module profile bypassed':(chosen==='auto'||detected==='reference'?why:'Manual override')+' · '+(approx?'Internal FM/PCM mix profile, no original ROM':'Existing engine retained');if(adaptive23){$('moduleStatus27').textContent='ADAPTIVE HYBRID / MAIN '+moduleNames27[currentModule27];$('moduleDetail27').textContent='Duration-weighted style mix / internal FM + PCM approximations';}paintHardware29();paint90914();paintAdaptive23();}
$('windMode24').addEventListener('change',()=>paintAdaptive23());
function clearModule27(){adaptive23=null;currentModule27='legacy';$('moduleStatus27').textContent='MODULE / '+($('moduleSelect27').value==='auto'?'AUTO · READY':'READY');$('moduleDetail27').textContent='Waiting for MIDI detection';paintHardware29();paint90914();paintAdaptive23();}
function moduleRatio27(f){if(adaptive23&&!auditioning&&!$('sfEnable16').checked&&session?.notes){const entries=Object.entries(adaptive23.families[f]||{}),total=entries.reduce((a,b)=>a+b[1],0);if(total)return Math.max(0,Math.min(1,(mix25[f]+entries.reduce((a,[k,w])=>a+w*(moduleDelta27[k]?.[f]||0),0)/total)/100));}const delta=auditioning||$('sfEnable16').checked||!session?.notes?0:(moduleDelta27[currentModule27]?.[f]||0);return Math.max(0,Math.min(1,(mix25[f]+delta)/100));}
$('moduleSelect27').onchange=()=>{if(session?.notes)applyModule27(session.notes);else clearModule27();};
$('sfEnable16').addEventListener('change',()=>{if(session?.notes)applyModule27(session.notes);});

// Pitch rack: integer semitone transpose, applied once to fresh MIDI events.
let pitchMemory28=Object.create(null),pitchSongKey28='',pitchStorageOK28=true,pitchDirty28=false,pitchVoyageFactory28=false,pitchNitoriSource14360=false;
try{const m=JSON.parse(localStorage.getItem('pc98-pitch-rack28')||'{}');if(m&&typeof m==='object'&&!Array.isArray(m))pitchMemory28=m;}catch{pitchStorageOK28=false;}
function pitchLocked28(k,p){return false;}
function pitchDefault2810(k,ch,p){if(pitchVoyageFactory28&&k===pitchSongKey28&&k==='lib_th15_10'&&voyageTrumpetPart14358(ch,p))return -8;if(k==='lib_th11_14'&&ch===0&&p===80)return -2;if(k==='lib_th15_13'&&ch===20&&p===100)return -3;return k==='lib_th16_15'&&ch===19&&p===56&&['auth','brass'].includes($('mataraMode272').value)?8:0;}
function pitchStorageKey14360(k){return pitchNitoriSource14360&&k===pitchSongKey28&&k==='lib_th10_7'?k+':source-rpn':k;}
function pitchOffset28(k,ch,p){if(pitchLocked28(k,p))return -3;const v=Number(pitchMemory28[pitchStorageKey14360(k)]?.[ch+':'+p]);return Number.isInteger(v)?Math.max(-12,Math.min(12,v)):pitchDefault2810(k,ch,p);}
function pitchScan28(notes,k,voyageFactory=false,nitoriTuned=false){pitchVoyageFactory28=voyageFactory;pitchNitoriSource14360=nitoriTuned;const sel=$('pitchTarget28'),prior=pitchSongKey28===k?sel.value:'';pitchSongKey28=k;pitchDirty28=false;sel.replaceChildren();const pairs=new Map();for(const n of notes){if(!isDrum(n.ch)&&Number.isInteger(n.program))pairs.set(n.ch+':'+n.program,[n.ch,n.program]);}for(const [key,[ch,p]] of [...pairs].sort((a,b)=>a[1][0]-b[1][0]||a[1][1]-b[1][1])){sel.add(new Option(names[ch]+' / '+(GM_NAMES[p]||('PROGRAM '+p))+(pitchLocked28(k,p)?' [LOCKED]':''),key));}if(!pairs.size)sel.add(new Option('NO MELODIC PARTS',''));else if(pairs.has(prior))sel.value=prior;else if(k==='lib_th15_13'){const locked=[...pairs].find(([,a])=>a[1]===100);if(locked)sel.value=locked[0];}sel.disabled=!pairs.size;$('pitchSong28').textContent=$('demoChoice').selectedOptions[0]?.textContent||k;pitchRender28();}
function pitchRender28(){const key=$('pitchTarget28').value,[ch,p]=key.split(':').map(Number),valid=!!pitchSongKey28&&!!key&&Number.isInteger(p),locked=valid&&pitchLocked28(pitchSongKey28,p),v=valid?pitchOffset28(pitchSongKey28,ch,p):0;$('pitchValue28').textContent=(v<0?'−':'+')+String(Math.abs(v)).padStart(2,'0');$('pitchCents28').textContent=(v>0?'+':'')+(v*100)+' CENT';$('pitchSlider28').value=v;for(const id of ['pitchSlider28','pitchDown28','pitchUp28','pitchReset28'])$(id).disabled=!valid||locked;$('pitchApply28').disabled=!pitchDirty28||$('demoChoice').value!==pitchSongKey28;$('pitchState28').textContent=!valid?'LOAD A SONG · DRUMS EXCLUDED':locked?'FACTORY LOCK · PURE FURIES −3 ST':pitchDirty28?'SAVED · APPLY / REPLAY TO HEAR':pitchStorageOK28?'READY · SONG / PART MEMORY':'SESSION MEMORY ONLY';}
function pitchSet28(v){const key=$('pitchTarget28').value,[ch,p]=key.split(':').map(Number);if(!pitchSongKey28||!key||!Number.isInteger(p)||pitchLocked28(pitchSongKey28,p))return;v=Math.max(-12,Math.min(12,Math.round(Number(v)||0)));(pitchMemory28[pitchStorageKey14360(pitchSongKey28)]??={})[key]=v;try{localStorage.setItem('pc98-pitch-rack28',JSON.stringify(pitchMemory28));}catch{pitchStorageOK28=false;}pitchDirty28=true;pitchRender28();}
$('pitchTarget28').onchange=pitchRender28;$('pitchSlider28').oninput=e=>pitchSet28(e.target.value);$('pitchDown28').onclick=()=>pitchSet28(+$('pitchSlider28').value-1);$('pitchUp28').onclick=()=>pitchSet28(+$('pitchSlider28').value+1);$('pitchReset28').onclick=()=>{const [ch,p]=$('pitchTarget28').value.split(':').map(Number);pitchSet28(pitchDefault2810(pitchSongKey28,ch,p));};$('pitchApply28').onclick=()=>{if(pitchSongKey28===$('demoChoice').value)$('play').click();};$('demoChoice').addEventListener('change',()=>{if($('demoChoice').value!==pitchSongKey28){pitchSongKey28='';pitchDirty28=false;$('pitchTarget28').replaceChildren(new Option('PLAY MIDI TO SCAN',''));$('pitchTarget28').disabled=true;$('pitchSong28').textContent='PLAY SELECTED SONG TO LOAD PARTS';pitchRender28();}});


// v1.27.14: contextual arrangement panel; keep original select and playback logic.
function mataraQuickSync2712(key=$('demoChoice').value){$('mataraQuick2712').hidden=key!=='lib_th16_15';}
const mataraShow2712=showWork21;showWork21=function(k){mataraShow2712(k);mataraQuickSync2712(k);};
$('demoChoice').addEventListener('change',()=>mataraQuickSync2712());
$('mataraApply2712').onclick=()=>{if($('demoChoice').value==='lib_th16_15')$('play').click();};
mataraQuickSync2712();

if(status)status.textContent="READY / STUDIO QUALITY ENGINE / BETA 1.3.10";


// Independent, cached procedural 909-inspired percussion. No extra parallel voices.
function use90914(){return !reference26()&&!$('sfEnable16')?.checked&&effectiveDrum82()==='909';}
function recorded808Selected81(){return !reference26()&&!$('sfEnable16')?.checked&&effectiveDrum82()==='808pcm';}
function recorded808Buffer81(n){const alias={43:41,44:42,47:45,48:50,51:49,52:49,55:49,57:49,59:49};const p=alias[n]??n,raw=window.haspRecorded808?.[p];if(!raw)return null;const key='fischer808:'+p;let b=cachedPCM98(key);if(b)return b;try{const bytes=b64ToBytes(raw),dv=new DataView(bytes.buffer),size=Math.min(dv.getUint32(40,true),bytes.length-44);if(dv.getUint16(20,true)!==1||dv.getUint16(22,true)!==1||dv.getUint16(34,true)!==16||size<2)return null;const len=Math.floor(size/2);b=ac.createBuffer(1,len,dv.getUint32(24,true));const x=b.getChannelData(0);let peak=.001;for(let i=0;i<len;i++){x[i]=dv.getInt16(44+i*2,true)/32768;peak=Math.max(peak,Math.abs(x[i]));}for(let i=0;i<len;i++)x[i]*=.72/peak;cachePCM(key,b);return b;}catch(e){return null;}}
function playRecorded80881(ch,n,v,t){const b=recorded808Buffer81(n);if(!b)return false;const o=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();o.buffer=b;const len=Math.min(b.duration,[.75,.6,1.5,n===46?.6:.16,.65,.6][ch-10]),end=t+len,peak=Math.max(.0001,v*[2.3,2,.78,.85,1.8,1.2][ch-10]);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+Math.min(.001,len/4));g.gain.setValueAtTime(peak,Math.max(t+.001,end-.025));g.gain.linearRampToValueAtTime(0,end);p.pan.value=[0,-.08,.35,.25,-.25,-.16][ch-10];o.connect(g).connect(p).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);[o,g,p].forEach(x=>x.disconnect())};chokeHat(ch,o,g,t,end);o.start(t);o.stop(end);track(ch,n,t,end,v,undefined,"PCM");return true;}
function paint90914(){const o=$('drumStatus14'),sel=$('drumEngine14');if(o)o.title=sel?.value==='auto'?(originalDrumProfile83(session?.notes)?.[1]||'MIDI kit / instrument analysis fallback'):'';if(o)o.textContent=reference26()?'REFERENCE / ORIGINAL':$('sfEnable16')?.checked?'EXTERNAL SF2 / PRIORITY':recorded808Selected81()?'TR-808 / RECORDED PCM'+(sel.value==='auto'?' / AUTO':''):manualKit81()!==null?(sel.value==='auto'&&touhouEnabled06(session?.notes)?touhouEnabled06(session.notes).label:([ ...sel.options ].find(x=>x.value===effectiveDrum82())?.textContent||'PCM'))+(sel.value==='auto'?' / AUTO':''):use90914()?'909 STYLE / ACTIVE'+(sel.value==='auto'?' / AUTO':''):'ORIGINAL KIT';}
function deepKick2814(n){const key='deepkick2814:'+n;let b=cachedPCM98(key);if(b)return b;const sr=22050,len=.24;b=ac.createBuffer(1,Math.ceil(sr*len),sr);const x=b.getChannelData(0);let phase=0;for(let i=0;i<x.length;i++){const t=i/sr;phase+=2*Math.PI*(48+95*Math.exp(-t*65))/sr;x[i]=Math.tanh(1.5*Math.sin(phase)*Math.exp(-t*14))*Math.min(1,t/.001)*Math.min(1,(len-t)/.025);}cachePCM(key,b);return b;}
function buffer90914(n){if([35,36].includes(n)&&$('demoChoice').value.startsWith('lib_th13_'))return deepKick2814(n);const era=era29(),e=eras29[era],key='909-14:'+n+(era?':era'+era:'');let b=cachedPCM98(key);if(b)return b;const sr=22050,hat=[42,44,46].includes(n),kick=[35,36].includes(n),snare=[38,40].includes(n),clap=n===39,tom=[41,43,45,47,48,50].includes(n),cym=[49,51,52,55,57,59].includes(n);if(!(hat||kick||snare||clap||tom||cym))return null;const len=(kick?.42:hat?(n===46?.32:.085):snare?.23:clap?.22:tom?.32:.65)*(e?.[3]||1);b=ac.createBuffer(1,Math.ceil(sr*len),sr);const a=b.getChannelData(0);let seed=(n+719)>>>0,lo=0,hi=0,phase=0;for(let i=0;i<a.length;i++){const t=i/sr;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const z=seed/2147483648-1;lo+=.18*(z-lo);hi+=.65*(z-hi);const noise=hi-lo,bright=z-hi;phase+=2*Math.PI*(kick?51+100*Math.exp(-t*55):tom?75+(n-41)*7+40*Math.exp(-t*45):180)/sr;let v=kick?.9*Math.sin(phase)*Math.exp(-t*11)+.12*noise*Math.exp(-t*130):snare?.65*noise*Math.exp(-t*22)+.37*Math.sin(phase)*Math.exp(-t*45):clap?.85*noise*(Math.exp(-t*100)+(t>.012?Math.exp(-(t-.012)*100):0)+(t>.024?Math.exp(-(t-.024)*40):0)):tom?.8*Math.sin(phase)*Math.exp(-t*13)+.14*noise*Math.exp(-t*50):(.55*bright+.3*noise)*Math.exp(-t*(hat?(n===46?14:65):7));if(e){if(kick)v+=.09*Math.sin(2*Math.PI*48*t)*Math.exp(-t*17);if(snare)v+=.10*Math.sin(2*Math.PI*185*t)*Math.exp(-t*32);if(hat||cym)v*=.92+.08*Math.cos(2*Math.PI*317*t);}a[i]=Math.tanh(v*1.4)*Math.min(1,t/.0006)*Math.min(1,(len-t)/.012);}cachePCM(key,b);return b;}
function play90914(ch,n,v,t){const b=buffer90914(n);if(!b)return false;const o=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner();o.buffer=b;const end=t+b.duration;g.gain.value=Math.max(.0001,v*[2.2,2,.85,1.1,1.8,1.25][ch-10]);p.pan.value=[0,-.12,.42,.28,-.32,-.2][ch-10];o.connect(g).connect(p).connect(buses[ch]);registerVoices14360(o);o.onended=()=>{forget21(o);[o,g,p].forEach(x=>x.disconnect());};chokeHat(ch,o,g,t,end);o.start(t);o.stop(end);track(ch,n,t,end,v,undefined,"SYNTH");return true;}
const polishLabel31=document.createElement('label');polishLabel31.style.cssText='display:block;font-size:11px;color:#ffb000;padding:4px';polishLabel31.innerHTML='<input type="checkbox" id="polish31" checked> v1.31 SOUND POLISH / OFF = ORIGINAL';$('drumEngine14').parentElement.append(polishLabel31);try{$('polish31').checked=localStorage.getItem('pc98-polish31')!=='off'}catch{}$('polish31').onchange=()=>{try{localStorage.setItem('pc98-polish31',$('polish31').checked?'on':'off')}catch{}};
const auth29=document.createElement('label');auth29.style.cssText='display:block;font-size:11px;color:#a7b8df;padding:4px';auth29.innerHTML='<input type=checkbox id=auth29 checked> WORK SOUND PROFILES (v1.29 tuning / desktop)';$('drumEngine14').parentElement.append(auth29);try{$('auth29').checked=localStorage.getItem('pc98-auth29')!=='off'}catch{}$('auth29').onchange=()=>{try{localStorage.setItem('pc98-auth29',$('auth29').checked?'on':'off')}catch{}};
$('drumEngine14').addEventListener('change',()=>{try{localStorage.setItem('pc98-drum14',$('drumEngine14').value)}catch{}paint90914();});try{const m=localStorage.getItem('pc98-drum14');if(['auto','original','909','808pcm','pcm0','pcm8','pcm16','pcm24','pcm25'].includes(m))$('drumEngine14').value=m;}catch{}$('demoChoice').addEventListener('change',paint90914);$('sfEnable16').addEventListener('change',paint90914);paint90914();



const panel33=document.createElement('details');panel33.innerHTML='<summary>INSTRUMENT EXPANSION / PCM COVERAGE v1.33</summary><label><input type="checkbox" id="expand33" checked> Dedicated synthetic fallback</label> <button type="button" id="scan33">SCAN ALL SONGS</button><pre id="scanOut33" style="white-space:pre-wrap;max-height:360px;overflow:auto"></pre>'; $('audit18').parentElement.append(panel33);
$('scan33').onclick=async()=>{const lines=[];for(const opt of $('demoChoice').options){try{const k=opt.value,data=k.startsWith('lib_')?(await librarySong85(k.slice(4)))?.data:({moon:MOON_B64,princess:PRINCESS_B64,tea:DEMO_MIDI_B64,suimusou:SUIMUSOU_B64})[k];if(!data){lines.push(k+' / no MIDI data');continue;}const missing=new Set();for(const n of midi(b64ToBytes(data))){if(isDrum(n.ch)||!Number.isInteger(n.program))continue;const p=n.program,extra=extendedPrograms.has(p),root=extra&&p>=32&&p<=39?Math.max(24,Math.min(84,24+Math.round((n.n-24)/12)*12)):Math.max(36,Math.min(108,36+Math.round((n.n-36)/18)*18));if(!(extra?extendedBank:sampleBank)[p+':'+root])missing.add(p);}lines.push(opt.textContent+' / '+([...missing].sort((a,b)=>a-b).map(p=>GM_NAMES[p]+(profiles33[p]?' [SYNTH OPTION]':' [CHECK PCM]')).join(', ')||'base PCM coverage OK'));}catch(err){lines.push(opt.value+' / ERROR '+err.message)}}$('scanOut33').textContent='Base PCM coverage only; special voices, SF2, bank variants and live routing not evaluated.\n'+lines.join('\n');};


const panel34=document.createElement('details');
panel34.innerHTML='<summary>INSTRUMENT ANALYZER v1.34.0</summary><button type="button" id="auditCurrent34">CURRENT SONG</button> <button type="button" id="auditAll34">ALL SONGS / PRIORITY</button><pre id="auditOut34" style="white-space:pre-wrap;max-height:420px;overflow:auto;color:inherit"></pre>';
panel33.after(panel34);
async function inspect34(k){
 const data=k.startsWith('lib_')?(window.pc98PaltoSongs?.[k.slice(4)]||window.pc98BunSongs?.[k.slice(4)]||(await librarySong85(k.slice(4)))?.data):({moon:MOON_B64,princess:PRINCESS_B64,tea:DEMO_MIDI_B64,suimusou:SUIMUSOU_B64})[k];
 if(!data)return null;
 const rows=new Map();
 for(const n of midi(b64ToBytes(data))){
 const drum=isDrum(n.ch),p=drum?-1:n.program;if(!drum&&!Number.isInteger(p))continue;
 const key=n.ch+':'+p,extra=extendedPrograms.has(p),root=drum?n.n:extra&&p>=32&&p<=39?Math.max(24,Math.min(84,24+Math.round((n.n-24)/12)*12)):Math.max(36,Math.min(108,36+Math.round((n.n-36)/18)*18));
 const row=rows.get(key)||{name:instrumentName(n.ch,p),ch:n.ch,p,total:0,pcm:0,synth:0,missing:0};
 row.total++;if((extra?extendedBank:sampleBank)[p+':'+root])row.pcm++;else if(!drum&&profiles33[p])row.synth++;else row.missing++;rows.set(key,row);
 }
 return [...rows.values()];
}
async function report34(all){
 const opts=[...$('demoChoice').options].filter(o=>all||o.value===$('demoChoice').value),results=[];
 for(const o of opts){try{const rows=await inspect34(o.value);if(!rows){results.push({score:-1,text:o.textContent+' / NO MIDI DATA'});continue;}const sum=rows.reduce((a,r)=>({total:a.total+r.total,pcm:a.pcm+r.pcm,synth:a.synth+r.synth,missing:a.missing+r.missing}),{total:0,pcm:0,synth:0,missing:0});const score=sum.total?sum.missing/sum.total:0;const detail=rows.map(r=>'CH '+(r.ch+1)+' '+r.name+' | PCM '+r.pcm+' / SYNTH OPTION '+r.synth+' / CHECK '+r.missing).join('\n');results.push({score,text:o.textContent+' | PCM '+sum.pcm+'/'+sum.total+' | SYNTH OPTION '+sum.synth+' | CHECK '+sum.missing+'\n'+detail});}catch(e){results.push({score:-1,text:o.textContent+' / ERROR '+e.message});}}
 if(all)results.sort((a,b)=>b.score-a.score);
 $('auditOut34').textContent='Static MIDI note coverage; not actual playback routing. Special voices, SF2 and protected presets may differ. Priority = share of notes without base PCM or dedicated synth option.\n\n'+results.map(r=>r.text).join('\n\n');
}
$('auditCurrent34').onclick=()=>report34(false);$('auditAll34').onclick=()=>report34(true);const tonePanel14325=document.createElement('details');tonePanel14325.innerHTML='<summary>TONE REPRODUCTION / LIVE FALLBACK REPORT</summary><p>실제 엔진에서 보고한 대체 경로만 집계합니다. 모든 음색의 원본 일치 여부를 보증하지 않습니다.</p><button type="button" id="toneScan14325">READ SESSION</button> <button type="button" id="toneReset14325">RESET</button><pre id="toneOut14325" style="white-space:pre-wrap;max-height:280px;overflow:auto"></pre>';panel34.after(tonePanel14325);$('toneScan14325').onclick=()=>{$('toneOut14325').textContent=[...toneAudit14325.values()].sort((a,b)=>b.count-a.count).map(r=>'CH '+(r.ch+1)+' / '+instrumentName(r.ch,r.program)+' / '+r.count+' notes / '+r.reason).join('\n')||'No reported fallback events (not proof of original sound).';};$('toneReset14325').onclick=()=>{toneAudit14325.clear();$('toneOut14325').textContent='RESET';};


window.pc98EditorSong=async function(){const k=$('demoChoice').value;if(k==='lib_th10_4'){await window.pc98DarkReady;if(window.pc98BunData)return {data:window.pc98BunData,name:'BUNmidith10yakuj1.mid'};if(window.pc98XgData)return {data:window.pc98XgData,name:'Dark Road XG.mid'}}await window.pc98DarkReady;const data=k.startsWith('lib_')?(window.pc98PaltoSongs?.[k.slice(4)]||window.pc98BunSongs?.[k.slice(4)]||(await librarySong85(k.slice(4)))?.data):({moon:MOON_B64,princess:PRINCESS_B64,tea:DEMO_MIDI_B64,suimusou:SUIMUSOU_B64})[k];if(!data)throw Error('이 곡의 MIDI 데이터가 없습니다');return {data,name:k+'.mid'}};

for(const id of ['haspBg58','haspFM58','haspMix58']){const e=$(id);if(!e)continue;try{const v=localStorage.getItem(id);if(v!==null)e.checked=v==='1';}catch{}e.addEventListener('change',()=>{try{localStorage.setItem(id,e.checked?'1':'0')}catch{}if(id==='haspBg58')haspBgSync58();if(id==='haspMix58'&&session)setBalance184(session.notes);});}
const health80=document.createElement('details');health80.innerHTML='<summary>PLAYBACK HEALTH / v1.40.80</summary><button type="button" id="healthRefresh80">CHECK CURRENT SESSION</button><pre id="healthOut80" style="white-space:pre-wrap"></pre>';panel34.after(health80);$('healthRefresh80').onclick=()=>{const notes=session?.notes||[],invalid=notes.filter(n=>!Number.isFinite(n.time)||!Number.isFinite(n.d)||n.d<=0||!Number.isInteger(n.n)||n.n<0||n.n>127||!Number.isInteger(n.ch)||n.ch<0||n.ch>=21).length;const routes=new Set();for(const lane of live)for(const n of lane)if(n.fallback)routes.add(n.fallback);$('healthOut80').textContent=['Scheduled MIDI notes: '+notes.length,'Invalid parsed notes: '+invalid,'Late events: '+late20,'Max lateness: '+(maxLate20*1000).toFixed(1)+' ms','Dropped events (engine counter): '+dropped16,'Source nodes: '+voices.length,'PCM cache: '+(cacheBytes/1048576).toFixed(2)+' MB','Playback exceptions (session diagnostics): '+diag181.errors,'Current live fallback reasons: '+([...routes].join(' / ')||'none visible'),'Static PCM coverage: use INSTRUMENT ANALYZER; no hardware ROM equivalence claimed.'].join('\n');};
window.pc98EditorClock=()=>({time:audio?audio.currentTime:ac?Math.max(0,ac.currentTime-started):0,active:mode==='music'||!!audio,paused:paused});




/* Fonica 86: actual loaded MIDI credit and horizontal work archive. */
function archive86(k,actual=false){
 const key=String(k||'').replace(/^lib_/,'');
 const opt=options21().find(o=>o.value===k);
 const credit=$('work21credit86');
 if(!credit)return;
 const entry=libraryData[key];
 const title=actual?nowMeta.title:(opt?.textContent||'곡을 선택해 주세요');
 const parts=String(title||'').replace(/\s*\[(?:등록|미등록|외부 MIDI \/ 미검증)\]\s*$/,'').split(/\s+(?:\||\/)\s+/);
 const main=parts[0]||'—';
 $('work21song').textContent=main;
 const sub=$('work21original341');if(sub)sub.textContent=parts.filter(x=>x!==main).join(' / ');
 const author=actual?nowMeta.arranger:(entry?.credit||fonicaZun84[key]?.credit||'');
 credit.textContent=author||'';
 credit.title=author?'MIDI ARRANGER / '+author:'';
 if(opt&&!actual&&$('work21code').textContent==='EXTERNAL / STANDBY'){
 $('work21code').textContent='MIDI / LIBRARY';
 $('work21name').textContent=entry?.work||opt.parentElement?.label||'음악 라이브러리';
 $('work21jp').textContent='MIDI LIBRARY';
 const list=options21(),i=list.indexOf(opt);$('work21pos').textContent=(i+1)+' / '+list.length;
 $('work21next').textContent='NEXT / '+(list[i+1]?.textContent||'END OF LIBRARY');
 }
}
const archiveShow86=showWork21;showWork21=function(k){archiveShow86(k);archive86(k,false);};
const archiveMeta86=setNowPlaying;setNowPlaying=function(meta){if(meta?.trackKey){meta={...meta,title:displayTitle14384(meta.trackKey,meta.title)};}else if(meta?.title&&(/^DEMO \/|^BUILT-IN \//.test(meta.file||'')||['ZUN','U2 / ZUN'].includes(meta.composer))){const k=$('demoChoice').value;if(k&&!k.startsWith('lib_'))meta={...meta,title:displayTitle14384(k,meta.title),trackKey:k};}archiveMeta86(meta);const k=meta?.trackKey||queue21;archive86(k,true);if(meta?.trackKey)applyWorkMetadata14336(k);};
$('demoChoice').addEventListener('change',()=>{if(!mode)showWork21($('demoChoice').value);});
archive86(queue21,false);

// Optional external tracks are installed only after the original player has initialized.
try {
 const foxTracks={"megalovania":{"credit":"fakt13","file":"megalovania_by_fakt13.mid","remoteMidi":"https://www.vgmusic.com/music/computer/microsoft/windows/megalovania_by_fakt13.mid","work":"언더테일","composer":"Toby Fox"},"bonetrousle":{"credit":"Lu9","file":"UT_Bonetrousle_Lu9.mid","remoteMidi":"https://www.vgmusic.com/music/computer/microsoft/windows/UT_Bonetrousle_Lu9.mid","work":"언더테일","composer":"Toby Fox"},"hopesdreams":{"credit":"Dracula9AntiChapel","file":"Undertale_Hopes-and-Dreams.mid","remoteMidi":"https://www.vgmusic.com/music/computer/microsoft/windows/Undertale_Hopes-and-Dreams.mid","work":"언더테일","composer":"Toby Fox"},"truehero":{"credit":"S_T_D","file":"BattleAgainstATrueHero.mid","remoteMidi":"https://www.vgmusic.com/music/computer/microsoft/windows/BattleAgainstATrueHero.mid","work":"언더테일","composer":"Toby Fox"},"corefox":{"credit":"Zumi","file":"CORE_.mid","remoteMidi":"https://www.vgmusic.com/music/computer/microsoft/windows/CORE_.mid","work":"언더테일","composer":"Toby Fox"},"rudebuster":{"credit":"Giftshaven","file":"Deltarune-RudeBuster.mid","remoteMidi":"https://www.vgmusic.com/new-files/Deltarune-RudeBuster.mid","work":"델타룬","composer":"Toby Fox"},"fieldhopes":{"credit":"ShinkoNetCavy","file":"DELTARUNE_-_Chapter_1_-_Field_of_Hopes_and_Dreams_-_ShinkoNetCavy.mid","remoteMidi":"https://www.vgmusic.com/new-files/DELTARUNE_-_Chapter_1_-_Field_of_Hopes_and_Dreams_-_ShinkoNetCavy.mid","work":"델타룬","composer":"Toby Fox"},"worldrevolving":{"credit":"ilmutus / Maria Remedios","file":"Deltarune_-_THE_WORLD_REVOLVING.mid","remoteMidi":"https://www.vgmusic.com/new-files/Deltarune_-_THE_WORLD_REVOLVING.mid","work":"델타룬","composer":"Toby Fox"},"bigshot":{"credit":"some other random person","file":"BIG_SHOT.mid","remoteMidi":"https://www.vgmusic.com/new-files/BIG_SHOT.mid","work":"델타룬","composer":"Toby Fox"}},foxTitles={"megalovania":"MEGALOVANIA | 메갈로바니아","bonetrousle":"Bonetrousle | 보네트러스일","hopesdreams":"Hopes and Dreams | 희망과 꿈","truehero":"Battle Against a True Hero | 진정한 영웅과의 전투","corefox":"CORE | 코어","rudebuster":"Rude Buster | 루드 버스터","fieldhopes":"Field of Hopes and Dreams | 희망과 꿈의 들판","worldrevolving":"THE WORLD REVOLVING | 회전하는 세계","bigshot":"BIG SHOT | 빅 샷"};
 for(const [k,url,file,credit] of [["megalovania","https://raw.githubusercontent.com/MythicManiac/MidiToMaplestory/master/Undertale_-_100_MEGALOVANIA.mid","Undertale_-_100_MEGALOVANIA.mid","채보 제작자 미확인"],["rudebuster","https://raw.githubusercontent.com/LukeZGD/LukeZGD.github.io/main/midi-files/midis/Deltarune%20-%20Rude%20Buster%20-%20MIDI%20by%20LukeeGD.mid","Deltarune - Rude Buster - MIDI by LukeeGD.mid","LukeeGD"],["worldrevolving","https://raw.githubusercontent.com/LukeZGD/LukeZGD.github.io/main/midi-files/midis/Deltarune%20-%20The%20World%20Revolving%20-%20MIDI%20by%20LukeeGD.mid","Deltarune - The World Revolving - MIDI by LukeeGD.mid","LukeeGD"]])Object.assign(foxTracks[k],{remoteMidi:url,file,credit});
for(const [k,url,file,credit] of [["fieldhopes","https://raw.githubusercontent.com/LukeZGD/LukeZGD.github.io/main/midi-files/midis/Deltarune%20-%20Field%20of%20Hopes%20and%20Dreams%20(MIDI%20by%20LukeeGD).mid","Deltarune - Field of Hopes and Dreams (MIDI by LukeeGD).mid","LukeeGD"],["bigshot","https://raw.githubusercontent.com/HunteRae1/midis/main/BIG_SHOT.mid","BIG_SHOT.mid","채보 제작자 미확인"],["bonetrousle","https://raw.githubusercontent.com/Wyn-Price/SkeletalBand/master/midis/bonetrousle.mid","bonetrousle.mid","채보 제작자 미확인"],["hopesdreams","https://raw.githubusercontent.com/vVvOvOvVv/Lightners-Live/main/Assets/Audio/Music/Song%20Tracks/Hopes%20and%20Dreams/Hopes%20and%20Dreams.mid","Hopes and Dreams.mid","채보 제작자 미확인"],["truehero","https://raw.githubusercontent.com/cymheart/tauMidi/main/TauTest/midi/Battle%20Against%20a%20True%20Hero.mid","Battle Against a True Hero.mid","채보 제작자 미확인"]])Object.assign(foxTracks[k],{remoteMidi:url,file,credit});
Object.assign(foxTracks,{"checkerdance":{"credit":"LukeeGD","file":"Deltarune - Checker Dance (MIDI by LukeeGD).mid","remoteMidi":"https://raw.githubusercontent.com/LukeZGD/LukeZGD.github.io/main/midi-files/midis/Deltarune%20-%20Checker%20Dance%20(MIDI%20by%20LukeeGD).mid","work":"델타룬","composer":"Toby Fox"},"vssusie":{"credit":"LukeeGD","file":"Deltarune - vs Susie - MIDI by LukeeGD.mid","remoteMidi":"https://raw.githubusercontent.com/LukeZGD/LukeZGD.github.io/main/midi-files/midis/Deltarune%20-%20vs%20Susie%20-%20MIDI%20by%20LukeeGD.mid","work":"델타룬","composer":"Toby Fox"}});Object.assign(foxTitles,{"checkerdance":"Checker Dance | 체커 댄스","vssusie":"Vs. Susie | 수지와의 전투"});
const undertaleAdditions11={
  "ut34": {
    "path": "midi/undertale/ut34.json",
    "file": "UT_Once_Upon_A_Time_Lu9.mid",
    "credit": "Lu9",
    "source": "https://www.vgmusic.com/music/computer/microsoft/windows/UT_Once_Upon_A_Time_Lu9.mid",
    "work": "언더테일",
    "composer": "Toby Fox"
  },
  "ut18": {
    "path": "midi/undertale/ut18.json",
    "file": "Undertale-Toriels_Theme.mid",
    "credit": "Mrshadowcat",
    "source": "https://www.vgmusic.com/music/computer/microsoft/windows/Undertale-Toriels_Theme.mid",
    "work": "언더테일",
    "composer": "Toby Fox"
  },
  "ut38": {
    "path": "midi/undertale/ut38.json",
    "file": "UT_Ruins_Lu9.mid",
    "credit": "Lu9",
    "source": "https://www.vgmusic.com/music/computer/microsoft/windows/UT_Ruins_Lu9.mid",
    "work": "언더테일",
    "composer": "Toby Fox"
  },
  "ut21": {
    "path": "midi/undertale/ut21.json",
    "file": "14_-_Heartache.mid",
    "credit": "Revle",
    "source": "https://www.vgmusic.com/music/computer/microsoft/windows/14_-_Heartache.mid",
    "work": "언더테일",
    "composer": "Toby Fox"
  },
  "ut58": {
    "path": "midi/undertale/ut58.json",
    "file": "ut_muscle.mid",
    "credit": "JJokerDude",
    "source": "https://www.vgmusic.com/music/computer/microsoft/windows/ut_muscle.mid",
    "work": "언더테일",
    "composer": "Toby Fox"
  },
  "ut3": {
    "path": "midi/undertale/ut3.json",
    "file": "AnotherMedium-Updated.mid",
    "credit": "SNN135",
    "source": "https://www.vgmusic.com/music/computer/microsoft/windows/AnotherMedium-Updated.mid",
    "work": "언더테일",
    "composer": "Toby Fox"
  },
  "ut44": {
    "path": "midi/undertale/ut44.json",
    "file": "UT_Spider_Dance_v2_Lu9.mid",
    "credit": "Lu9",
    "source": "https://www.vgmusic.com/music/computer/microsoft/windows/UT_Spider_Dance_v2_Lu9.mid",
    "work": "언더테일",
    "composer": "Toby Fox"
  },
  "ut28": {
    "path": "midi/undertale/ut28.json",
    "file": "metal_crusher.mid",
    "credit": "ShinkoNetCavy",
    "source": "https://www.vgmusic.com/music/computer/microsoft/windows/metal_crusher.mid",
    "work": "언더테일",
    "composer": "Toby Fox"
  },
  "ut1": {
    "path": "midi/undertale/ut1.json",
    "file": "Undertale_ASGORE.mid",
    "credit": "Dracula9AntiChapel",
    "source": "https://www.vgmusic.com/music/computer/microsoft/windows/Undertale_ASGORE.mid",
    "work": "언더테일",
    "composer": "Toby Fox"
  },
  "ut56": {
    "path": "midi/undertale/ut56.json",
    "file": "Your_Best_Nightmare.mid",
    "credit": "ShinkoNetCavy + yoyoo1",
    "source": "https://www.vgmusic.com/music/computer/microsoft/windows/Your_Best_Nightmare.mid",
    "work": "언더테일",
    "composer": "Toby Fox"
  }
};
Object.assign(foxTracks,undertaleAdditions11);
Object.assign(foxTitles,{"ut34": "Once Upon a Time | 옛날 옛적에", "ut18": "Fallen Down | 떨어진 아이", "ut38": "Ruins | 폐허", "ut21": "Heartache | 마음의 고통", "ut58": "sans. | 샌즈", "ut3": "Another Medium | 또 다른 매체", "ut44": "Spider Dance | 거미의 춤", "ut28": "Metal Crusher | 메탈 크러셔", "ut1": "ASGORE | 아스고어", "ut56": "Your Best Nightmare | 최고의 악몽"});

for(const [k,entry] of Object.entries(foxTracks)){
  if(!libraryData[k]||(!libraryData[k].data&&libraryData[k].remoteMidi?.includes('vgmusic.com')))libraryData[k]=entry;
  libraryTitles[k]=foxTitles[k];
  const demo=$('demoChoice'),lib=$('libChoice');
  const groupName=entry.work==='언더테일'?'UNDERTALE / Toby Fox':'DELTARUNE / Toby Fox';
  for(const [sel,value] of [[demo,'lib_'+k],[lib,k]]){
   if(!sel||Array.from(sel.options).some(o=>o.value===value))continue;
   let group=Array.from(sel.querySelectorAll('optgroup')).find(o=>o.label===groupName);
   if(!group){group=document.createElement('optgroup');group.label=groupName;sel.append(group)}
   group.append(new Option(foxTitles[k],value));
  }
  const code=entry.work==='언더테일'?'96':'97';
  if(!workDB21[code])workDB21[code]=[entry.work,entry.work==='언더테일'?'UNDERTALE':'DELTARUNE','Toby Fox','#d8c5a7','music'];
  trackDB21[k]=[code,'Toby Fox'];
  if(!libGroups255.includes(code)){libGroups255.push(code);$('libWork255').append(new Option(entry.work,code))}
  if(!libAll255.some(x=>x.value==='lib_'+k)){libAll255.push({value:'lib_'+k,index:libAll255.length+1,code,work:entry.work,...titleParts14384(k,foxTitles[k]),char:'Toby Fox'})}
 }
 
// Local fusion library: only validated multi-channel files are registered.
try{
const fusionGroups=[['94','T-SQUARE',['TRUTH','OMENS OF LOVE','TAKARAJIMA','EXPLORER','TWILIGHT IN UPPER WEST','SUNNYSIDE CRUISE']],['95','CASIOPEA',['ASAYAKE','GALACTIC FUNK','FIGHTMAN','LOOKING UP','MID-MANHATTAN','MISTY LADY','DOWN UP BEAT','EYES OF THE MIND','THE SKY']],['92','VULFPECK',['Dean Town','Fugue State','Tee Time']]];
const host=$('libFile').parentElement,select=document.createElement('select'),pick=document.createElement('input'),button=document.createElement('button');pick.type='file';pick.accept='.mid,.midi';pick.hidden=true;button.type='button';button.textContent='J-FUSION MIDI 등록';button.onclick=()=>pick.click();
for(const [code,artist,songs] of fusionGroups){workDB21[code]=[artist,artist,'J-FUSION','#d8c5a7','music'];for(const title of songs){const k='fusion_'+code+'_'+title.toLowerCase().replace(/[^a-z0-9]+/g,'_');select.append(new Option(artist+' / '+title,k));const sources={'ASAYAKE':22365,'MISTY LADY':22375,'LOOKING UP':22373,'DOWN UP BEAT':22368,'EYES OF THE MIND':22369,'THE SKY':22380};if(artist==='CASIOPEA'&&sources[title]&&!libraryData[k]?.data){libraryData[k]={remoteMidi:'https://bitmidi.com/uploads/'+sources[title]+'.mid',file:title+'.mid',credit:'BitMidi / arranger unknown',work:artist,composer:artist,fusionUnverified:true};}const remoteSources={'Dean Town':['https://forum.singularsound.com/uploads/short-url/e9KynzrkcYhI9kJyKkuowxfO4x.mid','Singular Sound community / arranger unverified']};if(remoteSources[title]&&!libraryData[k]?.data){const [remoteMidi,credit]=remoteSources[title];libraryData[k]={remoteMidi,file:title+'.mid',credit,work:artist,composer:artist==='Mario Kart 8'?'Nintendo':artist,fusionUnverified:true};}if(k==='fusion_92_dean_town'&&!libraryData[k]?.data){libraryData[k]={path:'data/songs/fusion/dean-town.json',file:'Dean_Town(1).mid',credit:'User-supplied MIDI / arranger unverified',work:'VULFPECK',composer:'VULFPECK'};}addFusion(k,code,artist,title);}}
function addFusion(k,code,artist,title){libraryTitles[k]=title+' | '+artist;trackDB21[k]=[code,artist];for(const [sel,value] of [[$('demoChoice'),'lib_'+k],[$('libChoice'),k]]){if(Array.from(sel.options).some(o=>o.value===value))continue;let g=Array.from(sel.querySelectorAll('optgroup')).find(o=>o.label===artist);if(!g){g=document.createElement('optgroup');g.label=artist;sel.append(g)}g.append(new Option(libraryTitles[k]+(libraryData[k]?.fusionUnverified?' [REMOTE / TEST]':''),value));}if(!libGroups255.includes(code)){libGroups255.push(code);$('libWork255').append(new Option(artist,code))}if(!libAll255.some(o=>o.value==='lib_'+k))libAll255.push({value:'lib_'+k,index:libAll255.length+1,code,work:artist,...titleParts14384(k,title),char:artist});}
const sourcePages1413={fusion_94_truth:'https://www.midishow.com/en/midi/44591.html',fusion_92_dean_town:'https://forum.singularsound.com/t/vulfpeck-deantown/7640',fusion_94_sunnyside_cruise:'https://www.midishow.com/en/midi/sunnyside-cruise-midi-download-215478',fusion_94_omens_of_love:'https://onlinesequencer.net/5028696',fusion_94_takarajima:'https://www.midishow.com/en/midi/takarajima-the-square-midi-download-198851',fusion_94_explorer:'https://www.midishow.com/en/midi/explorer-midi-download-215479',fusion_95_galactic_funk:'https://onlinesequencer.net/3846846',fusion_95_fightman:'https://onlinesequencer.net/4565322',fusion_92_fugue_state:'https://onlinesequencer.net/1866314',fusion_92_tee_time:'https://onlinesequencer.net/3833324'};const sourceBtn1413=document.createElement('button');sourceBtn1413.type='button';sourceBtn1413.textContent='선택곡 MIDI 출처';sourceBtn1413.onclick=()=>{const k=select.value,u=libraryData[k]?.source||sourcePages1413[k]||libraryData[k]?.remoteMidi;if(u)window.open(u,'_blank','noopener,noreferrer');else $('libStatus').textContent='검증된 출처 없음';};host.append(sourceBtn1413);const deanSource1415=document.createElement('a');deanSource1415.href='https://forum.singularsound.com/t/vulfpeck-deantown/7640';deanSource1415.target='_blank';deanSource1415.rel='noopener noreferrer';deanSource1415.textContent='DEAN TOWN · MIDI 2종';host.append(deanSource1415);
const packInput=document.createElement('input');packInput.type='file';packInput.accept='.json,application/json';packInput.hidden=true;const packButton=document.createElement('button');packButton.type='button';packButton.textContent='MIDI PACK 일괄 등록';packButton.onclick=()=>packInput.click();host.append(packButton,packInput);
packInput.onchange=async()=>{try{const f=packInput.files[0];if(!f)return;if(f.size>8*1024*1024)throw Error('팩 용량 제한 8MB');const pack=JSON.parse(await f.text());if(pack.format!=='fonica-midi-pack-v1'||!pack.songs||typeof pack.songs!=='object')throw Error('잘못된 MIDI PACK 형식');const staged=[];for(const [k,x] of Object.entries(pack.songs)){const opt=Array.from(select.options).find(o=>o.value===k);if(!opt||typeof x?.data!=='string')throw Error('지원하지 않는 곡: '+k);const a=b64ToBytes(x.data);libraryValidate(a);const n=midi(a);if(!n.some(q=>isDrum(q.ch))||new Set(n.filter(q=>!isDrum(q.ch)).map(q=>q.ch)).size<3)throw Error('다중 악기 및 드럼 검사 실패: '+k);const [artist,title]=opt.textContent.split(' / ');staged.push([k,{data:libraryEncode(a),file:String(x.file||title+'.mid'),credit:String(x.credit||'개인 MIDI PACK'),source:typeof x.source==='string'&&/^https:\/\//i.test(x.source)?x.source:'',userImportedMidi:true,work:artist,composer:artist==='Mario Kart 8'?'Nintendo':artist},artist,title]);}if(!staged.length)throw Error('빈 MIDI PACK');for(const [k,x,artist,title] of staged){libraryData[k]=x;addFusion(k,k.split('_')[1],artist,title)}librarySave();libRender255();$('demoChoice').value='lib_'+staged[0][0];$('demoChoice').dispatchEvent(new Event('change'));$('libStatus').textContent=staged.length+'곡 MIDI PACK 등록 완료 / '+$('libStatus').textContent;}catch(e){$('libStatus').textContent=e.message}finally{packInput.value=''}};
host.append(select,button,pick);pick.onchange=async()=>{try{const f=pick.files[0];if(!f)return;const a=new Uint8Array(await f.arrayBuffer());libraryValidate(a);const notes=midi(a);if(!notes.some(n=>isDrum(n.ch))||new Set(notes.filter(n=>!isDrum(n.ch)).map(n=>n.ch)).size<3)throw Error('드럼 및 다중 악기 MIDI 필요');const k=select.value,[artist,title]=select.selectedOptions[0].textContent.split(' / '),code=k.split('_')[1];libraryData[k]={data:libraryEncode(a),file:f.name,credit:$('libCredit').value.trim()||'개인 등록 / 채보 제작자 미확인',userImportedMidi:true,work:artist,composer:artist};addFusion(k,code,artist,title);librarySave();libRender255();$('demoChoice').value='lib_'+k;$('demoChoice').dispatchEvent(new Event('change'));$('libStatus').textContent=title+' / 등록 완료';}catch(e){$('libStatus').textContent=e.message}finally{pick.value=''}};
}catch(e){console.warn('Fusion library:',e)}
const hopesImport=document.createElement('input');hopesImport.type='file';hopesImport.accept='.mid,.midi';hopesImport.hidden=true;
const hopesButton=document.createElement('button');hopesButton.type='button';hopesButton.textContent='Hopes and Dreams MIDI 교체';hopesButton.onclick=()=>hopesImport.click();
$('libFile').parentElement.append(hopesButton,hopesImport);
hopesImport.onchange=async()=>{try{const f=hopesImport.files[0];if(!f)return;const a=new Uint8Array(await f.arrayBuffer());libraryValidate(a);const notes=midi(a);if(!notes.some(n=>isDrum(n.ch))||new Set(notes.filter(n=>!isDrum(n.ch)).map(n=>n.ch)).size<4)throw Error('다중 악기 및 드럼 MIDI 필요');libraryData.hopesdreams={data:libraryEncode(a),credit:'사용자 등록 MIDI',file:f.name,work:'언더테일',composer:'Toby Fox'};librarySave();libRender255();$('demoChoice').value='lib_hopesdreams';$('demoChoice').dispatchEvent(new Event('change'));$('libStatus').textContent='Hopes and Dreams 다중 악기 채보 교체 완료';}catch(e){$('libStatus').textContent=e.message}finally{hopesImport.value=''}};
for(const id of ['autoGuitarFX1434','guitarFXType1433','cabType143','guitarFX1433','amp16','cab143'])$(id)?.addEventListener('change',guitarStatus1434);guitarStatus1434();
$('naturalBass1435')?.addEventListener('change',()=>updateBass1435(session?.notes));const leadCtrl1433=$('leadProtect1433');if(leadCtrl1433)leadCtrl1433.onchange=()=>{if(session?.notes)setBalance184(session.notes)};const sampleStatus143=$('sampleStatus143');if(sampleStatus143){const sync=()=>{if(sampleStatus143.getClientRects().length){let count=0;for(const k of decodedSamples.keys())if(k.startsWith('record143:'))count++;const msg='RECORDED '+count+' / 84 · FETCH '+recordedPending143.size+' · FAILED '+recordedFail143.size;if(sampleStatus143.textContent!==msg)sampleStatus143.textContent=msg;}};(window.fonicaUIPoll||setInterval)(()=>{if(!document.hidden)sync()},1200,sampleStatus143);$('sampleRetry143').onclick=()=>{recordedFail143.clear();sync()};}
const stringTest1420=$('stringTest1420');if(stringTest1420)stringTest1420.onclick=async()=>{try{init();stopAll();const epoch=playEpoch84;await ac.resume();if(epoch!==playEpoch84)return;const p=+$('stringTestProgram1420').value,bass=p>=32,root=bass?40:52;const selected=$('stringTechnique1421')?.value||'AUTO',normal=[[0,.16,.78,0],[2,.18,.52,.16],[0,.17,.38,.34],[0,.05,.19,.59],[5,.12,.86,.69],[5,.085,.36,.85],[7,.13,.90,1],[12,.55,.75,1.22]],phrases={HAMMER:[[0,.16,.82,0,'DOWN'],[2,.38,.55,.16,'HAMMER']],PULL:[[5,.16,.82,0,'DOWN'],[2,.38,.55,.16,'PULL']],SLIDE:[[0,.18,.82,0,'DOWN'],[5,.55,.56,.18,'SLIDE']],SWEEP:[[0,.5,.70,0,'SWEEP'],[4,.5,.68,.032,'SWEEP'],[7,.5,.66,.064,'SWEEP'],[12,.5,.63,.096,'SWEEP']],FUNK:Array.from({length:8},(_,i)=>[i%4===0?4:0,.065,i%2?.44:.8,i*.12,i%2?'DEAD':'FUNK']),TREMOLO:[[0,.85,.78,0,'TREMOLO']],TAP:[[0,.18,.8,0,'DOWN'],[7,.22,.67,.18,'TAP'],[12,.36,.62,.40,'TAP']]};const phrase=selected==='AUTO'?normal:phrases[selected]||[[0,.28,.78,0,'DOWN'],[0,.68,.78,.42,selected]];const notes=phrase.map(([step,d,vel,time,tech])=>({ch:0,n:root+step,d,v:.12*vel,rawV:.16*vel,program:p,time,pan:0,expressionData:{rawV:.16*vel,stringTechnique1421:tech}}));setNowPlaying({file:'INTERNAL / STRING MODEL',title:'Guitar & Bass Articulation Test',composer:'Fonica / original test phrase',arranger:'Internal model',memo:'Pick, legato, ghost, accent and sustained note'});playNotes(notes,'STRING MODEL / '+(GM_NAMES[p]||p));queue21=null;}catch(e){$('status').textContent='STRING TEST ERROR: '+e.message;}};

}catch(e){console.warn('Optional Toby Fox library:',e)}





// Matara-only user-owned sample bank. MIDI program numbers are zero-based.
const mataraUserPCM14317=new Map();let mataraUserBytes14317=0;
function mataraSample14317(ch,n,p){
 if($('demoChoice')?.value!=='lib_th16_15'||$('engine')?.value==='fm'||auditioning)return null;
 if(isDrum(ch)){const b=mataraUserPCM14317.get('d'+n);return b?{b,rate:1,dr:true}:null;}
 let best=null,dist=13;for(const [key,b] of mataraUserPCM14317){const m=/^p(\d+)-n(\d+)$/.exec(key);if(!m||+m[1]!==p)continue;const delta=n-(+m[2]);if(Math.abs(delta)<dist){dist=Math.abs(delta);best={b,rate:2**(delta/12),dr:false};}}return best;
}
function mataraUserVoice14317(ch,n,d,v,t,p,mpan){
 const x=mataraSample14317(ch,n,p);if(!x)return false;
 const o=ac.createBufferSource(),g=ac.createGain(),pan=ac.createStereoPanner();o.buffer=x.b;o.playbackRate.value=x.rate;if(!x.dr)capturePitch(o);
 const len=Math.max(.004,Math.min(x.b.duration/x.rate,x.dr?[.27,.19,2.2,n===46?.45:.10,.26,.20][ch-10]:Math.max(.03,d)+.12)),end=t+len,a=Math.min(.003,len/4),release=Math.min(.025,len/3),peak=Math.max(.0001,v*(x.dr?([2.2,2,.85,1,1.8,1.25][ch-10]||1):1.2));
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setValueAtTime(peak,Math.max(t+a,end-release));g.gain.linearRampToValueAtTime(0,end);pan.pan.value=x.dr?([0,-.12,.42,.28,-.32,-.2][ch-10]||0):(mpan??0);
 o.connect(g).connect(pan).connect(buses[ch]);if(x.dr)chokeHat(ch,o,g,t,end);registerVoices14360(o);o.onended=()=>{forget21(o);o.disconnect();g.disconnect();pan.disconnect()};o.start(t);o.stop(end);track(ch,n,t,end,v,p,"PCM");return true;
}
const mataraPanel14317=document.createElement('details');mataraPanel14317.style.cssText='margin:8px 0;padding:8px;border:1px solid #705044;color:#aaaac2;background:#111;font:12px monospace';mataraPanel14317.innerHTML='<summary>MATARA / ORIGINAL INSTRUMENT SAMPLES</summary><p>보유한 정식 음원에서 내보낸 WAV·FLAC·OGG 파일을 등록합니다. 비신 마타라에만 적용되며, 서버에 업로드하지 않습니다. 원본 음원은 포함되지 않습니다.</p><p>파일명: d38.wav (MIDI 스네어), d36.wav (킥), p21-n60.wav (프로그램 21, C4). 프로그램 번호는 0부터 시작합니다. 실제 채보의 프로그램 번호에 맞춰 주세요.</p><input type="file" id="mataraPCMFiles14317" accept=".wav,.flac,.ogg" multiple> <button id="mataraPCMClear14317" type="button">CLEAR</button><pre id="mataraPCMStatus14317">NO USER SAMPLES / INTERNAL KIT</pre>';
$('transportControls').after(mataraPanel14317);
function mataraPCMStatus14317(extra=''){ $('mataraPCMStatus14317').textContent=mataraUserPCM14317.size+' SAMPLES / '+(mataraUserBytes14317/1048576).toFixed(1)+' MiB / SESSION ONLY\n'+[...mataraUserPCM14317.keys()].join(' ')+'\n'+extra; }
$('mataraPCMFiles14317').onchange=async function(){const files=Array.from(this.files||[]).slice(0,128);this.value='';if(mode){mataraPCMStatus14317('Stop playback before importing.');return;}this.disabled=true;$('mataraPCMClear14317').disabled=true;let errors=0;try{init();for(const file of files){const key=file.name.toLowerCase().replace(/\.(wav|flac|ogg)$/,'');if(!/^(d\d{1,3}|p\d{1,3}-n\d{1,3})$/.test(key)||key.match(/\d+/g).some(x=>+x>127)||file.size>16*1048576){errors++;continue;}try{const b=await ac.decodeAudioData(await file.arrayBuffer());const old=mataraUserPCM14317.get(key),bytes=b.length*b.numberOfChannels*4,previous=old?old.length*old.numberOfChannels*4:0;if(mataraUserBytes14317-previous+bytes>32*1048576||b.duration>15){errors++;continue;}mataraUserPCM14317.set(key,b);mataraUserBytes14317+=bytes-previous;}catch(e){errors++;}}}catch(e){errors++;}finally{this.disabled=false;$('mataraPCMClear14317').disabled=false;mataraPCMStatus14317(errors?errors+' files skipped (format, size, or decode)':'READY / MATARA ONLY');}};
$('mataraPCMClear14317').onclick=()=>{if(mode){mataraPCMStatus14317('Stop playback before clearing.');return;}mataraUserPCM14317.clear();mataraUserBytes14317=0;mataraPCMStatus14317();};

/* Fonica performance monitor: bounded, opt-in diagnostic capture. */
const probe1437={node:null,ctx:null,loading:false,last:null,received:0,log:[],enabled:false,marks:[],lastWrite:0,error:''};
async function attachProbe1437(){if(!ac||!fade94Node||probe1437.loading||probe1437.node||!ac.audioWorklet)return;const ctx=ac;probe1437.loading=true;try{await ctx.audioWorklet.addModule('audio-probe.js?v=1437');if(ctx!==ac)return;const n=new AudioWorkletNode(ctx,'fonica-probe-1437',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]});n.port.onmessage=e=>{probe1437.last=e.data;probe1437.received=performance.now()};fade94Node.connect(n);n.connect(ctx.destination);probe1437.node=n;probe1437.ctx=ctx;}catch(e){probe1437.error=String(e.message||e)}finally{probe1437.loading=false}}
function detachProbe1437(){const n=probe1437.node;if(n){try{fade94Node.disconnect(n);n.disconnect();n.port.close()}catch(e){}probe1437.node=null;}probe1437.last=null;}
function snapshot1437(){const p=probe1437.last,age=performance.now()-probe1437.received;return {at:Date.now(),song:nowMeta.title,position:Math.max(0,(ac?.currentTime||0)-started),mode:$('perf128')?.value,playing:mode==='music'&&!paused,state:ac?.state||'idle',level:adaptive1436,nodes:voices.length,pcmMB:+(cacheBytes/1048576).toFixed(2),late:late20,dropped:dropped16,errors:diag181.errors,baseLatency:ac?.baseLatency??null,outputLatency:ac?.outputLatency??null,probeAge:p?Math.round(age):null,rms:p&&age<1800?p.rms:null,peak:p&&age<1800?p.peak:null,frame:p?.frame??null,frameGaps:p?.gaps??null,nonfinite:p?.bad??null,probeError:probe1437.error};}
function saveProbe1437(){try{localStorage.setItem('fonica.diagnostics1437',JSON.stringify({samples:probe1437.log,marks:probe1437.marks}))}catch(e){probe1437.error='Storage: '+e.message}}
const perfPanel1437=document.createElement('details');perfPanel1437.style.cssText='margin:8px 0;padding:8px;border:1px solid #465576;color:#e7b87a;background:#101522;font:12px monospace';perfPanel1437.innerHTML='<summary>ENGINE PERFORMANCE / DIAGNOSTICS</summary><p>측정은 선택 사항입니다. 물리적인 출력 끊김은 직접 표시해 주세요.</p><button type="button" id="probeStart1437">START CAPTURE</button> <button type="button" id="probeMark1437">무음 발생 표시</button> <button type="button" id="probeExport1437">EXPORT JSON</button> <a href="diagnostics.html" target="_blank" rel="noopener" style="color:#ffad55">DIAGNOSTICS LAB</a><pre id="probeRead1437" style="white-space:pre-wrap"></pre>'; $('transportControls').after(perfPanel1437);
$('probeStart1437').onclick=()=>{probe1437.enabled=!probe1437.enabled;if(probe1437.enabled){probe1437.log=[];probe1437.marks=[];probe1437.error='';attachProbe1437()}else{saveProbe1437();detachProbe1437()}$('probeStart1437').textContent=probe1437.enabled?'STOP CAPTURE':'START CAPTURE'};
$('probeMark1437').onclick=()=>{if(!probe1437.enabled)return;probe1437.marks.push(snapshot1437());if(probe1437.marks.length>100)probe1437.marks.shift();saveProbe1437()};
$('probeExport1437').onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({samples:probe1437.log,marks:probe1437.marks},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='fonica-diagnostics.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
if(!window.fonicaMobileClean)setInterval(()=>{if(!probe1437.enabled)return;if(!probe1437.node&&ac&&!probe1437.error)attachProbe1437();const x=snapshot1437();probe1437.log.push(x);if(probe1437.log.length>600)probe1437.log.shift();if(perfPanel1437.open)$('probeRead1437').textContent=['AUTO LEVEL '+x.level+' / '+x.state,'SOURCE NODES '+x.nodes+' / PCM '+x.pcmMB+' MB','LATE '+x.late+' / DROPPED '+x.dropped+' / ERRORS '+x.errors,'MASTER RMS '+(x.rms===null?'N/A':x.rms.toFixed(5))+' / PROBE AGE '+(x.probeAge??'N/A')+' ms','OUTPUT LATENCY '+(x.outputLatency==null?'N/A':Math.round(x.outputLatency*1000)+' ms'),x.probeError].join('\n');if(Date.now()-probe1437.lastWrite>=3000){probe1437.lastWrite=Date.now();saveProbe1437()}},500);

function workSort14326(code){if(/^\d{3}$/.test(code))return Number(code)/10;if(/^\d+$/.test(code))return Number(code);return code==='C'?200:code.startsWith('A')?30+Number(code.slice(1)):999;}
// OST / Music Room track numbers for legacy IDs; numbered TH IDs use their suffix.
const ostOrder14333=Object.freeze({"apple":7,"romantic":6,"infinite":15,"wonderland":16,"tea":6,"cirno":5,"meiji":7,"voile":8,"locked":9,"lunar":11,"septette":13,"owen":15,"scarletdream":17,"phantom":9,"doll":7,"ancient":10,"hiroari":11,"border":13,"necro":18,"suimusou":1,"broken75":34,"broken75alt":34,"deaf":5,"asia":7,"dream":9,"spark":10,"cage":11,"eyes":12,"voyage":13,"history":14,"princess":15,"extend":17,"moon":18,"flower":4,"windgod":11,"sleepless":4,"gods":6,"fall":8,"native":15,"flawless":14,"broken105":28,"alien":15,"pristine":15,"idol":13,"innocent":1,"hiroshige":1,"greenwich":2,"wheelchair":4,"demystify":5,"satcafe":6,"farside":10,"torifune":1,"hifuu_shrine":5,"hifuu_darkness":2,"ancients":18,"private143_bun":4,"private143_bunhitok":2,"private143_bunfall":8,"private143_palto13":8,"private143_palto16":15,"private143_palto19":1,"private143_paltoTohno":4});
function ostTrack14333(value){
 const k=String(value||'').replace(/^lib_/,'');
 if(Object.hasOwn(ostOrder14333,k))return ostOrder14333[k];
 const m=/^th\d+_(\d+)$/.exec(k);
 return m?Number(m[1]):Infinity;
}
function ostCompare14333(a,b){
 const x=ostTrack14333(a.value),y=ostTrack14333(b.value);
 return x===y?0:x-y;
}
// Canonical work metadata used for imported aliases, archive and the grouped library.
function canonicalWorkKey14336(value){
 const key=String(value||'').replace(/^lib_/,'');
 return ({private143_bun:'th10_4',private143_komugi:'th10_4',private143_sweetmusic:'th10_4',private143_icebhm23230:'th10_4',private143_bunhitok:'th10_2',private143_bunfall:'fall',private143_palto13:'th13_8',private143_palto16:'th16_15',private143_palto19:'th19_1s',private143_paltoTohno:'th07_04'})[key]||key;
}
function trackWork14336(value){
 const key=canonicalWorkKey14336(value),raw=key.match(/^th(\d+)_/);
 if(key==='th07_04')return ['07',''];
 return trackDB21[key]||(raw?[raw[1].padStart(2,'0'),'']:null);
}
function applyWorkMetadata14336(k){
 const entry=trackWork14336(k),w=entry&&workDB21[entry[0]];
 if(!w)return;
 $('work21code').textContent=entry[0]==='C'?'CLASSICAL':'TH '+entry[0];
 $('work21name').textContent=w[0];$('work21jp').textContent=w[1]+' / '+w[2];$('work21char').textContent=entry[1]||'';
 $('work21').style.setProperty('--work-accent',w[3]||'#344e85');
}
function tidyLibrary14326(){
 const demo=$('demoChoice'),selected=libraryAliases14326[demo.value]||demo.value,previousFilter=$('libWork255').value;
 for(const sel of [demo,$('libChoice')]){const isDemo=sel===demo,old=sel.value,keep=libraryAliases14326[isDemo?old:'lib_'+old],seen=new Set(),groups=new Map(),opts=[...sel.options];for(const o of opts){const key=isDemo?o.value.replace(/^lib_/,''):o.value;if(!o.value||o.disabled)continue;if(libraryAliases14326['lib_'+key]||seen.has(o.value)){o.remove();continue;}seen.add(o.value);if(isDemo){const label=displayTitle14384(key,o.textContent);const status=key===o.value?'':availableEntry1412(key)?.fusionUnverified?' [외부 MIDI / 미검증]':availableEntry1412(key)?' [등록]':' [미등록]';o.textContent=label+status;}const raw=key.match(/^th(\d+)_/)?.[1],code=trackWork14336(key)?.[0]||(raw?raw.padStart(2,'0'):'?'),label=workDB21[code]?.[0]||o.parentElement?.label||'기타';if(!groups.has(code))groups.set(code,{label,options:[]});groups.get(code).options.push(o);}
 for(const g of [...sel.querySelectorAll('optgroup')])if(!g.querySelector('option:disabled'))g.remove();
 for(const [code,g] of [...groups].sort((a,b)=>workSort14326(a[0])-workSort14326(b[0]))){const el=document.createElement('optgroup');el.label=g.label;for(const o of g.options.sort(ostCompare14333))el.append(o);sel.append(el);}if(keep)sel.value=isDemo?keep:keep.slice(4);else if([...sel.options].some(o=>o.value===old))sel.value=old;
 }
 if([...demo.options].some(o=>o.value===selected))demo.value=selected;
 let favChanged=false;for(const [alias,canonical] of Object.entries(libraryAliases14326)){if(fav284.delete(alias)){fav284.add(canonical);favChanged=true;}}if(favChanged)try{localStorage.setItem(favKey284,JSON.stringify([...fav284]))}catch{}
 const prev=new Map(libAll255.map(x=>[x.value,x]));libAll255.splice(0);for(const [i,o] of options21().entries()){const key=o.value.replace(/^lib_/,''),raw=key.match(/^th(\d+)_/)?.[1],entry=trackWork14336(key),code=entry?.[0]||(raw?raw.padStart(2,'0'):'?'),work=workDB21[code]?.[0]||prev.get(o.value)?.work||'기타',parts=(libraryTitles[key]||o.textContent).replace(/\s*\[(?:등록|미등록)\]\s*$/,'').split(' | '),old=prev.get(o.value);libAll255.push({value:o.value,index:i+1,code,work,...titleParts14384(o.value,o.textContent),char:entry?.[1]||old?.char||''});}
 libGroups255.splice(0,libGroups255.length,...[...new Set(libAll255.map(x=>x.code))].sort((a,b)=>workSort14326(a)-workSort14326(b)));const filter=$('libWork255');for(const o of [...filter.options])if(o.value)o.remove();for(const c of libGroups255)filter.append(new Option(workDB21[c]?.[0]||'기타',c));filter.value=libGroups255.includes(previousFilter)?previousFilter:'';libRender255();
}

const hiddenUnregistered14330=new Map();
const duplicateMidi14384=new Set();
function syncRegisteredPlaylist14330(){
 const demo=$('demoChoice'),selected=libraryAliases14326[demo.value]||demo.value;
 // Keep all registration slots in maintenance, not in the playback queue.
 const all=new Map([...demo.options].filter(o=>o.value&&!o.disabled).map(o=>[o.value,o]));for(const [value,o] of hiddenUnregistered14330)if(!all.has(value))all.set(value,o);
 const seen=new Map();duplicateMidi14384.clear();
 for(const [value,o] of all){
  if(libraryAliases14326[value]){o.remove();hiddenUnregistered14330.delete(value);continue;}
  if(!value.startsWith('lib_'))continue;
  const key=value.slice(4),entry=availableEntry1412(key),identity=midiIdentity14384(entry);
  const missing=!entry;
  if(!missing&&identity&&seen.has(identity))duplicateMidi14384.add(value);
  else if(!missing&&identity)seen.set(identity,value);
  if((missing&&value!=='lib_th19_1s')||duplicateMidi14384.has(value)){hiddenUnregistered14330.set(value,o);o.remove();}
  else {if(![...demo.options].some(x=>x.value===value))demo.append(o);hiddenUnregistered14330.delete(value);}
 }
 for(const o of $('libChoice').options){const k=o.value;if(!k||o.disabled)continue;const value='lib_'+k;const state=duplicateMidi14384.has(value)?'중복 MIDI':failedMidi14384(value)?'재생 오류':availableEntry1412(k)?'등록':'미등록';o.textContent=displayTitle14384(k,o.textContent)+' ['+state+']';}
 if([...demo.options].some(o=>o.value===selected))demo.value=selected;
 else if(!options21().some(o=>o.value===demo.value))demo.value=options21()[0]?.value||'';
}
window.fonicaRetryMidi14384=function(){failedMidiSources14384.clear();failedAuto1419.clear();libraryRefresh();};
const retryMidi14384=document.createElement('button');retryMidi14384.type='button';retryMidi14384.textContent='외부 MIDI 다시 확인';retryMidi14384.onclick=()=>{window.fonicaRetryMidi14384();$('libStatus').textContent='재생 오류 항목을 다시 확인할 수 있습니다.';};$('libFile').parentElement.append(retryMidi14384);
for(const k of ["th06_02","th06_03","th06_04","th06_10","th06_12","th06_14","th06_16"]){
 trackDB21[k]=['06',''];
 for(const [sel,value] of [[$('demoChoice'),'lib_'+k],[$('libChoice'),k]]){
  if(![...sel.options].some(o=>o.value===value))sel.append(new Option(libraryTitles[k]+' [등록]',value));
 }
}
for(const [k,entry] of Object.entries({...Object.fromEntries(Object.keys(additions11).map(k=>[k,[k.slice(2,4),'']])),"th12_01" : ["12", ""],"th12_17": ["12", ""],"th12_02": ["12", ""],"th12_05": ["12", "타타라 코가사"],"th12_06": ["12", ""],"th12_03":["12","나즈린"],"th12_04":["12",""],"th12_07":["12","쿠모이 이치린"],"th12_09":["12","무라사 미나미츠"],"th12_10":["12",""],"th16_02":["16",""],"th16_05":["16","사카타 네무노"],"th16_07":["16","코마노 아운"],"th16_08":["16",""],"th16_13":["16","마타라 오키나"],"th18_03":["18","고토쿠지 미케"],"th18_05":["18","야마시로 타카네"],"th18_07":["18","코마쿠사 산뇨"],"th18_09":["18","타마츠쿠리 미스마루"],"th18_11":["18","이즈나마루 메구무"]})){
 trackDB21[k]=k==="th07_03"?["07","레티 화이트록"]:entry;
 for(const [sel,value] of [[$('demoChoice'),'lib_'+k],[$('libChoice'),k]]){
  if(![...sel.options].some(o=>o.value===value))sel.append(new Option(libraryTitles[k]+' [등록]',value));
 }
}
for(const [k,entry] of Object.entries({"th08_01":["08",""],"th08_02":["08",""],"th08_03":["08","리글 나이트버그"],"th08_04":["08",""],"th08_06":["08",""],"th08_08":["08",""],"th08_16":["08",""],"th08_19":["08",""],"th08_20":["08",""],"th08_21":["08",""]})){
 trackDB21[k]=entry;
 for(const [sel,value] of [[$('demoChoice'),'lib_'+k],[$('libChoice'),k]]){
  if(![...sel.options].some(o=>o.value===value))sel.append(new Option(libraryTitles[k],value));
 }
}
for(const k of ['hifuu_shrine','hifuu_darkness','th19_1s']){
 for(const [sel,value] of [[$('demoChoice'),'lib_'+k],[$('libChoice'),k]]){
  if(![...sel.options].some(o=>o.value===value))sel.append(new Option(libraryTitles[k],value));
 }
}
trackDB21.th07_04=['07',''];trackDB21.private143_paltoTohno=['07',''];
const refreshRegistered14330=libraryRefresh;
libraryRefresh=function(){
 refreshRegistered14330();
 syncRegisteredPlaylist14330();
 tidyLibrary14326();
 $('libList').textContent=Object.entries(libraryTitles).filter(([k])=>!libraryAliases14326['lib_'+k]&&!duplicateMidi14384.has('lib_'+k)&&availableEntry1412(k)).map(([k,title])=>'[OK] '+displayTitle14384(k,title)+(availableEntry1412(k)?.credit?' / '+availableEntry1412(k).credit:'')).join('\n');
};
try{
 libraryRefresh();
 window.addEventListener('fonica-local-midi-updated',libraryRefresh);
 window.pc98DarkReady?.then(()=>{if(window.pc98BunData||window.pc98XgData||Object.keys(window.pc98PaltoSongs||{}).length||Object.keys(window.pc98BunSongs||{}).length||Object.keys(window.pc98DirectMidi143||{}).length)libraryRefresh()}).catch(console.warn);
}catch(e){console.warn('Library organization:',e);}

// Metadata display only; no audio work or animation.
function syncWorkArchive14334(k){
 const track=$('work21track14334'),char=$('work21char');
 const rank=ostTrack14333(k);
 if(track)track.textContent=k&&Number.isFinite(rank)?'TRK '+String(rank).padStart(2,'0'):'';
 if(char&&char.textContent.startsWith('THEME / '))char.textContent=char.textContent.slice(8);
 if($('work21next'))$('work21next').title=$('work21next').textContent;
}

/* Lightweight 32x32 track portraits, drawn only when the selection changes. */
const portrait14339={
 moon:['모코우','#eee6d9','#b72d38','ribbon'],princess:['카구야','#29242e','#cf8cad','long'],meiji:['메이링','#b84c35','#40885c','cap'],history:['에이린','#d8d7e0','#a43c55','nurse'],native:['스와코','#e4c46a','#91794e','frog'],spark:['마리사','#e8d28a','#38303e','witch'],alien:['누에','#292937','#a92d48','wings'],idol:['케이키','#d7c27a','#4b9869','ribbon'],septette:['레밀리아','#b8b9e8','#bb4759','cap'],owen:['플랑드르','#f1d36f','#c83c42','wings'],lunar:['사쿠야','#c5ced7','#3d669b','maid'],flower:['사쿠야','#c5ced7','#3d669b','maid'],necro:['유카리','#e1c66e','#86509a','cap'],dream:['레이무','#332b29','#c33e3e','ribbon'],border:['유유코','#e0a6bd','#638aaf','cap'],th13_3:['유유코','#e0a6bd','#638aaf','cap'],locked:['파츄리','#a48abc','#d6a6c8','cap'],eyes:['레이센','#b7a0cf','#554c7b','ears'],asia:['케이네','#a6b9c8','#476c9a','cap'],cirno:['치르노','#8fc8e9','#438bc3','wings'],doll:['앨리스','#e3cb80','#5479aa','ribbon'],hiroari:['요우무','#e3e4dc','#4b8b75','ribbon'],deaf:['미스티아','#bb98ad','#926750','wings'],windgod:['아야','#302a2d','#a53e3d','cap'],th10_9:['아야','#302a2d','#a53e3d','cap'],th10_3:['미노리코','#e4c66b','#a44e34','cap'],th10_5:['히나','#55967e','#bd4e55','ribbon'],th10_7:['니토리','#76b7dc','#4c9773','cap'],th10_11:['사나에','#80b894','#e5e8dd','ribbon'],th10_13:['카나코','#736aaf','#ad4e49','rope'],th11_3:['야마메','#d7b25d','#98623f','ribbon'],th11_5:['파르시','#e8d18a','#60845d','ears'],th11_7:['유기','#e2c87a','#b74c3d','horn'],th11_9:['사토리','#d5a0c5','#86b3d7','eye'],th11_11:['린','#b85544','#37312d','ears'],th11_13:['우츠호','#302b2d','#e2e2d4','wings'],th11_15:['코이시','#b6d6ac','#5c8060','cap'],th13_5:['쿄코','#87aa79','#b46d88','ears'],th13_7:['요시카','#557c9a','#a44c54','cap'],th13_9:['세이가','#6bafd0','#e2d6cf','ribbon'],th13_11:['후토','#c6cbd3','#7794ae','cap'],th13_13:['미코','#e3c67c','#9960a0','ears'],th13_15:['마미조','#8c6750','#897854','ears'],th15_3:['세이란','#8ec3db','#7795ae','ears'],th15_5:['링고','#d8b876','#bc8553','ears'],th15_7:['도레미','#5c6ba7','#e1d9d0','cap'],th15_9:['사구메','#dedbd3','#85758e','wings'],th15_11:['클라운피스','#e6d080','#b84b55','cap'],th15_13:['순호','#e5c783','#5f394c','long'],th15_15:['헤카티아','#c44e45','#49404b','rope'],th12_13:['뱌쿠렌','#bcb0d8','#d7ad65','long'],th14_11:['세이자','#ded9d1','#ab4548','horn'],th14_13:['신묘마루','#c2a0c8','#af7250','cap'],th16_15:['오키나','#e0cb8a','#785a93','cap'],th18_13:['치마타','#a8c3d6','#b75d94','ribbon'],th7_16:['란','#e5cf85','#b8bbdc','ears'],pristine:['라이코','#b74945','#a94c56','ribbon']};
const symbol14339={tea:'tea',suimusou:'gourd',fall:'waterfall',gods:'shrine',phantom:'music',apple:'apple',voile:'book',voyage:'moon',extend:'flame',cage:'bamboo',broken75:'moon',broken105:'moon',torifune:'ship',satcafe:'tea',wheelchair:'star',farside:'moon',greenwich:'star',bigblue:'car',sparkmandrill:'bolt',chronotrigger:'clock',deathglamour:'music',th10_2:'leaf',th10_4:'leaf',th10_12:'shrine',th10_14:'leaf',th11_8:'eye',th11_10:'flame',th11_14:'star',th13_2:'flower',th13_8:'music',th15_2:'leaf',th15_10:'moon',th15_12:'star',th15_14:'moon',th06_02:'flower',th06_03:'moon',th06_04:'flower',th06_10:'clock',th06_12:'moon',th06_14:'book',th06_16:'moon',th07_04:'leaf',th7_6:'book',ancient:'shrine',sleepless:'moon',scarletdream:'moon',hiroshige:'train',bach:'music',beethoven:'music'};
const thumbCanvas14339=document.createElement('canvas');thumbCanvas14339.width=32;thumbCanvas14339.height=32;thumbCanvas14339.id='trackThumb14339';thumbCanvas14339.setAttribute('role','img');$('work21title86')?.prepend(thumbCanvas14339);
let thumbLast14339='';
function updateThumb14339(k){
 if(k===thumbLast14339)return;thumbLast14339=k;thumbCanvas14339.hidden=!k;if(!k)return;
 let raw=String(k).replace(/^lib_/,'');raw=({private143_bun:'th10_4',private143_bunhitok:'th10_2',private143_bunfall:'fall',private143_palto13:'th13_8',private143_palto16:'th16_15',private143_palto19:'th19_1s',private143_paltoTohno:'th07_04'})[raw]||raw;
 const p=portrait14339[raw],kind=symbol14339[raw]||workDB21[trackWork14336(raw)?.[0]]?.[4]||'music',c=thumbCanvas14339.getContext('2d');if(!c)return;c.clearRect(0,0,32,32);const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};const dark='#211a19',skin='#f1c9a4',light='#f6ddad';
 if(p){const [name,h,a,style]=p;r(8,8,16,17,dark);r(6,11,20,12,h);r(9,8,14,3,h);r(10,13,12,10,skin);r(9,11,14,4,h);const eye=raw==='th11_9'?'#ae526f':raw==='cirno'?'#367db6':raw==='owen'||raw==='septette'||raw==='moon'?'#ac3744':dark;r(10,17,2,3,eye);r(20,17,2,3,eye);r(14,21,4,1,'#bd806a');r(8,25,16,5,a);r(13,24,6,3,light);r(15,27,2,3,dark);
 if(style==='long'){r(6,18,4,10,h);r(22,18,4,10,h)}else if(style==='witch'){r(3,10,26,3,dark);r(10,5,13,5,dark);r(14,2,7,3,dark);r(9,8,15,2,light)}else if(style==='ears'){r(8,1,4,9,h);r(20,1,4,9,h);r(9,2,2,5,skin);r(21,2,2,5,skin)}else if(style==='horn'){r(5,3,4,7,light);r(23,3,4,7,light)}else if(style==='wings'){r(2,19,4,8,a);r(26,19,4,8,a);r(3,16,3,3,light);r(26,16,3,3,light)}else if(style==='frog'){r(5,5,22,7,a);r(7,2,6,6,light);r(19,2,6,6,light);r(9,3,2,2,dark);r(21,3,2,2,dark)}else if(style==='cap'||style==='nurse'||style==='maid'){r(7,5,18,6,a);r(10,3,12,3,light);r(12,7,8,2,light);if(style==='nurse')r(15,4,2,6,'#b33b42')}else if(style==='eye'){r(7,8,18,2,'#ad557f');r(22,7,3,4,'#ad557f');r(11,24,10,7,a);r(13,25,6,5,'#a53149');r(14,26,4,3,'#f1b9bd');r(15,26,2,3,'#79243d');r(8,23,2,5,'#ad557f');r(22,21,2,7,'#ad557f');r(12,29,8,2,'#d9a1c6')}else if(style==='rope'){r(4,8,3,16,light);r(25,8,3,16,light)}else{r(5,4,9,5,a);r(18,4,9,5,a);r(14,6,4,5,light)}
 
 // Pixel-level highlights, stepped outlines and character-specific accessories.
 const shade=(hex,f)=>'#'+hex.slice(1).match(/../g).map(v=>Math.min(255,Math.round(parseInt(v,16)*f)).toString(16).padStart(2,'0')).join('');
 const hs=shade(h,.68),hh=shade(h,1.19),as=shade(a,.66),ah=shade(a,1.22);
 r(6,14,1,8,hs);r(25,13,1,9,hs);r(8,12,1,7,hh);r(23,12,1,6,hs);
 r(10,15,3,1,h);r(14,15,2,1,h);r(19,15,3,1,h);r(11,12,3,1,hh);r(16,12,4,1,hh);
 r(11,17,1,1,'#fff1dc');r(21,17,1,1,'#fff1dc');r(11,20,2,1,'#e3a28e');r(19,20,2,1,'#e3a28e');r(15,21,2,1,'#ac6d60');
 r(8,26,1,4,as);r(23,26,1,4,as);r(10,29,3,1,ah);r(19,29,3,1,ah);
 if(style==='ribbon'){r(5,5,1,3,as);r(26,5,1,3,as);r(7,4,5,1,ah);r(20,4,5,1,ah);r(12,8,2,3,a);r(18,8,2,3,a)}
 if(style==='cap'||style==='nurse'||style==='maid'){r(7,10,18,1,as);r(9,5,3,1,ah);r(21,5,3,1,ah)}
 if(style==='long'){r(7,20,1,7,hh);r(24,20,1,7,hs)}
 if(raw==='moon'){r(3,12,5,3,'#b72d38');r(5,15,2,5,'#b72d38');r(24,11,5,3,'#b72d38');r(26,14,2,5,'#b72d38');r(9,24,5,6,'#eee6d9');r(18,24,5,6,'#eee6d9');r(12,25,2,5,'#b72d38');r(18,25,2,5,'#b72d38')}
 if(raw==='dream'){r(4,3,9,5,'#c33e3e');r(19,3,9,5,'#c33e3e');r(7,4,4,1,light);r(21,4,4,1,light);r(14,5,4,4,'#c33e3e');r(9,25,4,5,light);r(19,25,4,5,light)}
 if(raw==='owen'){r(2,19,1,9,dark);r(29,19,1,9,dark);['#b8a0dd','#82b8dc','#8db887','#e9c66e','#cf6f64'].forEach((v,i)=>{r(2+i*2,22+(i%2)*3,2,3,v);r(28-i*2,22+(i%2)*3,2,3,v)})}
 if(raw==='cirno'){r(3,16,3,6,'#aadcf3');r(26,16,3,6,'#aadcf3');r(1,22,5,3,'#72a9cf');r(26,22,5,3,'#72a9cf');r(12,7,8,3,'#438bc3')}
 if(raw==='meiji'){r(13,5,6,4,'#e5d184');r(15,4,2,6,'#e5d184');r(6,20,3,8,h);r(23,20,3,8,h)}
 if(raw==='th11_9'){r(7,22,1,6,'#b55d83');r(24,20,1,7,'#b55d83');r(12,27,1,2,'#a53149');r(19,27,1,2,'#a53149');r(15,27,1,1,'#fff1dc')}
 if(raw==='th11_15'){r(5,8,22,2,'#32332d');r(9,4,14,5,'#32332d');r(10,7,12,1,'#d8c074');r(13,26,6,3,'#6a8ab0');r(14,27,4,1,'#b6c9da')}
 if(raw==='spark'){r(9,8,14,2,'#f2e6cb');r(23,8,5,3,'#f2e6cb');r(6,23,3,7,h);r(5,28,5,2,hh)}
 if(raw==='eyes'){r(9,1,3,9,'#ded8d7');r(20,1,3,9,'#ded8d7');r(10,3,1,5,'#d0a2ae');r(21,3,1,5,'#d0a2ae')}
 if(raw==='native'){r(9,3,2,2,dark);r(21,3,2,2,dark);r(10,3,1,1,light);r(22,3,1,1,light)}
 
 // Distinct silhouettes and signature accessories take priority over shading.
 const mark=(x,y,w,h,col)=>r(x,y,w,h,col);
 const bow=(x,y,col)=>{r(x,y,5,4,col);r(x+6,y,5,4,col);r(x+4,y+1,3,3,light)};
 const star=(x,y,col)=>{r(x+2,y,1,5,col);r(x,y+2,5,1,col);r(x+1,y+1,3,3,col)};
 switch(raw){
 case 'moon':r(5,17,4,12,h);r(23,17,4,12,h);bow(10,2,'#b72d38');r(5,20,2,4,'#b72d38');r(25,20,2,4,'#b72d38');break;
 case 'princess':r(4,9,5,21,h);r(23,9,5,21,h);r(9,10,14,4,h);r(10,25,12,5,'#d58dba');r(13,25,6,3,'#ead7b7');break;
 case 'meiji':r(5,5,22,5,'#40885c');r(9,2,14,4,'#40885c');star(14,4,'#e7d28a');break;
 case 'history':r(7,4,18,7,'#e8e4df');r(14,5,3,5,'#b72d38');r(13,6,5,3,'#b72d38');r(8,24,8,6,'#a43c55');r(16,24,8,6,'#526a99');break;
 case 'native':r(4,5,24,7,'#a58d57');r(6,1,7,7,light);r(19,1,7,7,light);r(8,3,3,3,dark);r(21,3,3,3,dark);break;
 case 'spark':r(2,10,28,3,'#302a35');r(9,5,15,5,'#302a35');r(13,1,8,5,'#302a35');r(11,8,12,2,light);bow(20,8,light);break;
 case 'septette':r(6,3,20,8,'#f1d1d3');r(8,9,16,2,'#b94a5b');bow(16,4,'#b94a5b');r(1,18,5,8,'#513444');r(26,18,5,8,'#513444');break;
 case 'owen':r(7,3,18,7,'#f1d1d3');r(9,8,14,2,'#b94a5b');r(21,14,4,11,h);r(1,18,6,2,dark);r(25,18,6,2,dark);break;
 case 'lunar':case 'flower':r(7,5,18,4,light);for(let i=0;i<4;i++)r(8+i*5,3,3,3,light);r(6,18,3,8,h);r(23,18,3,8,h);r(7,24,2,2,'#438e63');r(23,24,2,2,'#438e63');break;
 case 'necro':r(5,4,22,7,'#e8d8d8');r(7,9,18,2,'#ad4b60');bow(10,4,'#ad4b60');r(4,15,4,13,h);r(24,15,4,13,h);break;
 case 'dream':bow(3,2,'#c33e3e');bow(18,2,'#c33e3e');r(13,3,6,5,'#c33e3e');r(9,25,4,5,light);r(19,25,4,5,light);break;
 case 'border':case 'th13_3':r(6,4,20,7,'#7da2c4');r(9,3,14,2,'#7da2c4');r(13,5,6,4,light);r(15,6,2,2,'#d78891');break;
 case 'locked':r(5,4,22,7,'#dbb5d6');r(9,2,14,3,'#dbb5d6');r(20,4,4,5,'#e9cd78');r(22,4,2,3,'#dbb5d6');r(5,16,4,13,h);r(23,16,4,13,h);break;
 case 'eyes':r(7,0,5,11,'#eee5e0');r(20,0,5,11,'#eee5e0');r(9,2,2,6,'#d5a0af');r(21,2,2,6,'#d5a0af');r(15,24,2,6,'#bd4753');break;
 case 'cirno':bow(10,4,'#438bc3');r(1,15,3,7,'#a7d9f1');r(5,19,3,7,'#75b1d6');r(28,15,3,7,'#a7d9f1');r(24,19,3,7,'#75b1d6');break;
 case 'doll':r(7,7,18,3,'#bb4555');r(8,6,3,2,'#bb4555');r(21,6,3,2,'#bb4555');r(13,25,6,4,'#bd4d54');break;
 case 'hiroari':bow(4,4,'#29272a');r(27,12,2,17,'#dce6e2');r(25,24,5,2,'#bd9b63');break;
 case 'windgod':case 'th10_9':r(12,2,8,6,'#a53e3d');r(15,1,2,2,'#a53e3d');r(2,19,4,8,dark);r(26,19,4,8,dark);break;
 case 'th10_3':r(5,3,5,5,'#c47d43');r(10,2,5,5,'#a94b3e');r(20,3,5,5,'#b67641');break;
 case 'th10_5':bow(10,2,'#bd4e55');r(14,7,4,8,'#bd4e55');break;
 case 'th10_7':r(5,4,22,7,'#4c9773');r(9,2,14,3,'#4c9773');r(13,5,6,3,'#e0dfb2');break;
 case 'th10_11':r(5,12,4,15,h);r(23,12,4,15,h);r(6,5,5,4,'#b8d5a4');r(8,4,2,2,dark);r(22,6,4,5,light);break;
 case 'th10_13':r(2,6,3,22,'#d9d0b4');r(27,6,3,22,'#d9d0b4');for(let y=8;y<28;y+=4){r(2,y,3,1,'#9f8970');r(27,y,3,1,'#9f8970')}break;
 case 'th11_7':r(13,0,6,8,'#bc4d41');r(15,1,2,4,'#e68c6c');r(6,3,4,6,h);r(22,3,4,6,h);break;
 case 'th11_9':r(6,8,20,2,'#ad557f');r(12,25,8,5,'#a53149');r(14,26,4,3,'#eac0c5');r(15,26,2,3,'#79243d');r(7,22,1,7,'#ad557f');r(24,20,1,9,'#ad557f');break;
 case 'th11_11':r(5,2,5,8,dark);r(22,2,5,8,dark);r(7,4,2,4,'#b85544');r(23,4,2,4,'#b85544');r(5,19,3,10,h);r(24,19,3,10,h);break;
 case 'th11_13':r(1,14,5,13,dark);r(26,14,5,13,dark);r(13,25,6,5,'#c63c3c');r(15,26,2,2,light);r(25,22,5,9,'#7b867d');break;
 case 'th11_15':r(4,8,24,3,'#34332d');r(9,3,14,6,'#34332d');r(9,7,14,1,'#d8c074');r(12,25,8,4,'#6685a5');r(14,27,4,1,'#c3d2d6');break;
 case 'th13_7':r(13,3,6,10,'#e7d7ae');r(15,5,2,5,'#8c5d46');break;
 case 'th15_11':r(7,2,8,7,'#b84b55');r(17,2,8,7,'#527bb0');star(13,5,light);break;
 case 'th15_15':r(3,2,6,6,'#7da0c4');r(13,0,6,6,'#d1b36f');r(23,2,6,6,'#a85855');break;
 case 'th14_13':r(4,5,24,4,'#ab7654');r(7,9,18,3,'#ab7654');r(9,4,14,1,'#e2be85');break;
 case 'pristine':r(2,24,7,6,'#a94c56');r(23,24,7,6,'#a94c56');r(3,24,5,2,light);r(24,24,5,2,light);break;
 }
 thumbCanvas14339.title=name;thumbCanvas14339.setAttribute('aria-label',name+' 도트 캐릭터');
 }else{const gold='#e5b77d',red='#bb5647',green='#779d77',white='#e7ddc9';const shapes={
 moon:()=>{r(8,5,15,22,gold);r(5,10,5,12,gold);r(20,8,6,16,gold);r(16,4,10,16,'#100b08');r(24,3,2,2,white)},
 tea:()=>{r(6,12,19,12,white);r(25,14,4,6,gold);r(25,15,2,4,'#100b08');r(8,13,15,3,red);r(4,25,24,2,gold);r(12,4,2,6,white);r(19,2,2,7,white)},
 shrine:()=>{r(3,6,26,4,red);r(6,12,20,3,red);r(8,9,4,19,red);r(20,9,4,19,red);r(2,5,28,1,gold)},
 leaf:()=>{r(14,4,4,23,gold);r(5,7,9,7,green);r(18,10,9,7,green);r(8,17,8,6,red);r(18,19,6,5,gold)},
 book:()=>{r(3,7,13,19,red);r(16,7,13,19,gold);r(6,9,8,13,white);r(18,9,8,13,white);r(15,8,2,20,dark)},
 apple:()=>{r(7,10,18,15,red);r(10,7,12,20,red);r(15,3,2,8,gold);r(17,4,8,4,green)},
 flame:()=>{r(9,15,15,12,red);r(12,8,10,17,red);r(15,3,5,19,gold);r(14,17,6,10,gold)},
 flower:()=>{r(12,4,8,24,red);r(4,12,24,8,red);r(8,8,16,16,red);r(13,13,6,6,gold)},
 star:()=>{r(14,3,4,26,gold);r(3,14,26,4,gold);r(9,9,14,14,gold);r(12,12,8,8,white)},
 waterfall:()=>{r(3,5,9,22,green);r(23,5,6,22,green);r(12,5,11,22,'#91b6c4');r(15,6,2,20,white);r(6,27,22,2,'#91b6c4')},
 clock:()=>{r(8,4,16,24,gold);r(4,8,24,16,gold);r(7,7,18,18,dark);r(15,9,2,8,white);r(16,16,6,2,white)},
 music:()=>{r(13,5,3,20,gold);r(15,5,10,4,gold);r(22,6,3,6,gold);r(6,22,10,6,gold)}};
 (shapes[kind]||shapes.music)();thumbCanvas14339.title=(libraryTitles[raw]||raw)+' / '+kind;thumbCanvas14339.setAttribute('aria-label',kind+' 도트 상징');
 }
}

const showArchive14334=showWork21;
showWork21=function(k){if(window.fonicaMobileClean)return;showArchive14334(k);applyWorkMetadata14336(k);syncWorkArchive14334(k);updateThumb14339(k);};
showWork21($('demoChoice').value);
const reproductionLink14326=document.createElement('a');reproductionLink14326.href='tone-reproduction.html';reproductionLink14326.target='_blank';reproductionLink14326.rel='noopener';reproductionLink14326.textContent='TONE REPRODUCTION LAB / 음색 재현 실험실';reproductionLink14326.style.cssText='display:block;margin:8px;color:#ffad55';$('transportControls').after(reproductionLink14326);
/* Read-only UI priority signals. The audio scheduler itself is not modified. */
// Watch both master channels only during active MIDI passages.
let guardSession=null,silentChecks=0,lastRepair=-Infinity,guardClock=-1,guardPollAt=-Infinity;
const guardSamples=new Float32Array(512);
function restoreOutput(manual=false){
 if(!session||mode!=='music'||paused||!ac||(!manual&&performance.now()-lastRepair<30000))return;
 const previous=ac,{notes,label}=session,pos=Math.max(0,Math.min(total,previous.currentTime-started));
 let fresh;
 try{fresh=playbackContext58(true)}catch{if(manual)seekTo(pos);return}
 lastRepair=performance.now();silentChecks=0;
 stopAll(true);
 if(haspBgNode58){haspBgNode58.port.onmessage=null;haspBgNode58.disconnect();haspBgNode58=null}
 detachProbe1437();
 previous.close().catch(()=>{});
 buses.length=meters.length=drumEQ.length=fx16.length=0;
 for(const map of [expansionWaves80,brassWaves,romanticTpWaves,bassWaves1433])map.clear();
 monitorSweepAt=-Infinity;
 init(fresh);
 playNotes(notes,label,pos);
 if(fresh.state!=='running')recover26();
}
window.addEventListener('keydown',e=>{
 if(e.key==='F8'&&!e.repeat&&!e.isComposing&&mode==='music'&&!paused){
  e.preventDefault();restoreOutput(true)
 }
},true);
// Only infer a stalled sink after observing a working output clock.
let sinkOwner=null,sinkStamp=0,sinkMoving=false,sinkLast=0;
function outputStalled(ctx){
 if(typeof ctx.getOutputTimestamp!=='function')return false;
 let stamp;
 try{stamp=ctx.getOutputTimestamp().contextTime}catch{return false}
 if(!Number.isFinite(stamp)||stamp<=0){sinkOwner=null;return false}
 if(sinkOwner!==session||stamp<sinkStamp){
  sinkOwner=session;sinkStamp=stamp;sinkMoving=false;sinkLast=ctx.currentTime;
 }else if(stamp>sinkStamp){
  sinkMoving=true;sinkLast=ctx.currentTime;sinkStamp=stamp;
 }
 return sinkMoving&&ctx.currentTime-sinkLast>=3&&ctx.currentTime-stamp>2;
}
if(!window.fonicaMobileClean)window.addEventListener('load',()=>setTimeout(()=>{
 const bar=$('selector14390Bar');if(!bar)return;
 const b=document.createElement('button');b.type='button';b.textContent='AUDIO';
 b.title='소리가 끊기면 오디오 출력 재시작 (F8)';b.setAttribute('aria-label',b.title);
 b.onclick=()=>{if(mode==='music'&&!paused)restoreOutput(true);else $('unlock26')?.click()};
 bar.querySelector('#selectorPlay')?.after(b);
},0),{once:true});
if(!window.fonicaMobileClean)setInterval(()=>{
 if(!ac||!session||mode!=='music'||paused||ac.state!=='running'||!an||!anR||+vol.value===0){silentChecks=0;sinkOwner=null;if(!session){guardSession=null;guardClock=-1;}return}
 const tick=performance.now(),gap=tick-guardPollAt;guardPollAt=tick;
 if(document.hidden||away58||handoff58||tick<visibilityGrace58||gap>1500||visualHeadroom14361()<.06){
  silentChecks=0;sinkOwner=null;guardClock=-1;return;
 }
 if(outputStalled(ac)){restoreOutput();return}
 const time=ac.currentTime,pos=time-started;
 if(guardSession!==session){guardSession=session;silentChecks=0;guardClock=-1}
 if(pos<1||pos>total-2||time===guardClock){silentChecks=0;return}
 guardClock=time;
 for(const meter of [an,anR]){
  meter.getFloatTimeDomainData(guardSamples);
  for(const v of guardSamples)if(Number.isFinite(v)&&Math.abs(v)>0.00001){silentChecks=0;return}
 }
 const notes=session.notes;
 let lo=0,hi=notes.length;
 while(lo<hi){const m=(lo+hi)>>1;if(notes[m].time<pos-.55)lo=m+1;else hi=m}
 let hits=0;
 for(let j=lo;j<notes.length&&notes[j].time<pos-.08;j++){
  const n=notes[j];if(!isDrum(n.ch)&&n.time+n.d>pos+.04&&n.v>.006&&audible(n.ch)&&buses[n.ch]?.gain.value>.001)hits++;
 }
 silentChecks=hits?silentChecks+1:0;
 if(silentChecks>=5)restoreOutput();
},500);

window.fonicaAudioUIActive=()=>!!(mode&&!paused&&ac?.state==='running');
window.fonicaClockUIBusy14361=()=>visualHardBusy14361();
window.fonicaAudioUIBusy=()=>!!(mode==='music'&&!paused&&haspBgPump58&&ac?.state==='running'&&performance.now()<(window.pc98AudioPriority14342||0));
/* Fonica UI-only live monitor. Counts active note events by actual voice route, not MIDI channel name or RMS. */
window.fonicaLiveDisplay=()=>{
 const playing=!!mode&&!paused&&ac?.state==='running',key=mode==='music'&&session?.notes?queue21:null;
 const counts={PCM:0,SYNTH:0,FM:0,RENDER:0,UNKNOWN:0};
 const bars=Array(8).fill(0);
 if(playing&&!window.fonicaMobileClean){
  const now=ac.currentTime;
  for(let ch=0;ch<live.length;ch++)if(audible(ch))for(const n of live[ch])if(n.start<=now&&n.end>now){const route=n.routeFonica||'UNKNOWN';counts[route]=(counts[route]||0)+1;}
  if(!window.fonicaMobileClean&&key&&an&&anR){
   // Reuse FFT scratch buffers and the existing analysers; no additional audio graph.
   const nowT=performance.now();if(nowT-spectrumSample1227>=80&&(window.pc98Mini128||!specVisible46||!pcSpecVisible||nowT-spectrumTick2717>220)){an.getByteFrequencyData(fftScratchL);anR.getByteFrequencyData(fftScratchR);spectrumSample1227=nowT;}
   const hz=ac.sampleRate/an.fftSize,edges=[35,80,160,320,640,1280,2560,5120,12000];
   for(let k=0;k<8;k++){const lo=Math.max(1,Math.floor(edges[k]/hz)),hi=Math.min(fftScratchL.length,Math.max(lo+1,Math.ceil(edges[k+1]/hz)));let peak=0;for(let j=lo;j<hi;j++)peak=Math.max(peak,fftScratchL[j],fftScratchR[j]);bars[k]=peak/255;}
  }
 }
 return {key,playing,counts,bars,composer:queue21&&nowMeta.trackKey===queue21?nowMeta.composer:''};
};
// Render once at selection, then once when the score is ready. No animation loop.
const places13=window.fonicaMobileClean?{}:{
"th12_12":["STAGE 06","법계","","gold","void","fire","lights"],
"th11_12":["STAGE 06","작열지옥터","","red","machine","fire","bridge"],
"th10_10":["STAGE 05","모리야 신사 참배길","","gold","shrine","stairs","leaves"],
"th07_15":["EX","봄의 환상향","","violet","garden","tree","seals","petals"],
"th07_03":["STAGE 01","눈 덮인 산길","레티 화이트록","ice","forest","crystal","snow"],
"th07_02":["STAGE 01","눈 내리는 산길","","ice","hills","snow","trees"],
"th06_01":["TITLE","붉은 안개","","red","lake","moon","mist"],"apple":["STAGE 03","환상향 · 곡명 모티프","","violet","hills","apple","stars"],
"romantic":["STAGE 03","마계","","blue","hills","stars","cross"],
"infinite":["STAGE 06","마계","신키","red","city","wings","fire"],
"wonderland":["EX","이상한 나라","앨리스","violet","sky","book","stars"],
"th06_02":["STAGE 01","밤길","","red","forest","moon","mist"],
"th06_03":["STAGE 01","밤길","루미아","night","forest","eclipse","mist"],
"th06_04":["STAGE 02","안개의 호수","","red","lake","mist","moon"],
"cirno":["STAGE 02","안개의 호수","치르노","ice","lake","crystal","mist"],
"tea":["STAGE 03","홍마관 정원","","red","mansion","gate","flowers"],
"meiji":["STAGE 03","홍마관 정문","홍 메이링","red","mansion","rainbow","gate"],
"voile":["STAGE 04","홍마관 대도서관","","violet","hall","books","candle"],
"locked":["STAGE 04","홍마관 대도서관","파츄리 널리지","violet","hall","books","book"],
"th06_10":["STAGE 05","홍마관 복도","","red","hall","clock","candle"],
"lunar":["STAGE 05","홍마관","이자요이 사쿠야","blue","hall","clock","moon"],
"th06_12":["STAGE 06","홍마관 최상층","","red","mansion","moon","bats"],
"septette":["STAGE 06","홍마관","레밀리아 스칼렛","red","sky","moon","bats"],
"th06_14":["EX","홍마관 대도서관","","red","hall","books","stars"],
"owen":["EX","홍마관","플랑드르 스칼렛","red","hall","wings","crystal"],
"th06_16":["ENDING","붉은 안개","","rose","lake","mist","stars"],
"scarletdream":["STAFF","홍마관의 밤","","night","mansion","moon","mist"],
"th07_04":["STAGE 02","마요이가","첸","rose","hills","house","petals"],
"th7_6":["STAGE 03","눈 덮인 숲","","ice","forest","snow","strings"],
"doll":["STAGE 03","인형사의 숲","앨리스 마가트로이드","violet","forest","strings","book"],
"phantom":["STAGE 04","명계의 결계","프리즘리버 세 자매","blue","sky","gate","notes"],
"ancient":["STAGE 05","백옥루로 가는 계단","","rose","hills","stairs","petals"],
"hiroari":["STAGE 05","백옥루 석단","콘파쿠 요우무","night","hills","stairs","blade"],
"border":["STAGE 06","백옥루 사이교우아야카시","사이교우지 유유코","rose","garden","tree","petals"],
"th7_16":["EX","명계의 경계","야쿠모 란","violet","garden","moon","seals"],
"necro":["PH","명계의 경계","야쿠모 유카리","violet","sky","eyes","moon"],
"suimusou":["테마","연회","","gold","shrine","moon","lantern"],
"broken75":["테마","달과 연회","이부키 스이카","night","shrine","mist","moon"],
"broken75alt":["테마","달과 연회","이부키 스이카","violet","shrine","moon","lantern"],
"th08_01":["TITLE","영원한 밤","","night","sky","moon","stars"],
"th08_02":["STAGE 01","반딧불이의 밤길","","night","forest","lights","moon"],
"th08_03":["STAGE 01","반딧불이의 밤길","리글 나이트버그","green","forest","lights","stars"],
"th08_04":["STAGE 02","밤의 숲","","blue","forest","mist","birds"],
"deaf":["STAGE 02","밤의 숲","미스티아 로렐라이","night","forest","birds","notes"],
"th08_06":["STAGE 03","인간 마을","","night","hills","house","lights"],
"asia":["STAGE 03","인간 마을","카미시라사와 케이네","blue","hills","house","moon"],
"th08_08":["STAGE 04","미혹의 죽림으로 가는 길","","violet","forest","moon","bamboo"],
"dream":["STAGE 4A","밤길","하쿠레이 레이무","red","forest","moon","seals"],
"spark":["STAGE 4B","밤길","키리사메 마리사","blue","forest","stars","beam"],
"cage":["STAGE 05","영원정 복도","","night","hall","bamboo","moon"],
"eyes":["STAGE 05","영원정","레이센 우동게인 이나바","red","hall","eyes","moon"],
"voyage":["STAGE 06","달로 가는 길","","violet","sky","moon","beam"],
"history":["STAGE 6A","가짜 달","야고코로 에이린","blue","sky","moon","stars"],
"princess":["STAGE 6B","진짜 달","호라이산 카구야","gold","sky","moon","bamboo"],
"th08_16":["LAST","최후의 스펠","","red","sky","stars","beam"],
"extend":["EX","미혹의 죽림","","night","forest","bamboo","lights"],
"moon":["EX","미혹의 죽림","후지와라노 모코우","red","forest","bamboo","fire"],
"th08_19":["ENDING","새벽의 꽃","","rose","garden","flowers","moon"],
"th08_20":["STAFF","단풍과 달","","gold","forest","leaves","moon"],
"th08_21":["LAST WORD","스펠 카드","","night","sky","seals","stars"],
"flower":["테마","꽃과 시계","이자요이 사쿠야","blue","garden","flowers","clock"],
"windgod":["테마","텐구와 바람","샤메이마루 아야","gold","hills","birds","leaves"],
"sleepless":["취재","야간 촬영","","night","hills","moon","camera"],
"th10_2":["STAGE 01","요괴의 산 기슭","","gold","forest","leaves","field"],
"th10_3":["STAGE 01","가을의 산기슭","아키 미노리코","gold","hills","field","leaves"],
"th10_4":["STAGE 02","요괴의 수해","","green","forest","river","leaves"],
"th10_5":["STAGE 02","요괴의 수해","카기야마 히나","green","forest","river","spiral"],
"gods":["STAGE 03","미답의 계곡","","gold","hills","river","mist"],
"th10_7":["STAGE 03","미답의 계곡","카와시로 니토리","green","hills","river","splash"],
"fall":["STAGE 04","구천의 폭포","","gold","hills","falls","leaves"],
"th10_9":["STAGE 04","구천의 폭포","샤메이마루 아야","red","hills","falls","birds"],
"th10_11":["STAGE 05","모리야 신사 참배길","코치야 사나에","green","shrine","stairs","leaves"],
"th10_12":["STAGE 06","신령의 호수","","gold","lake","posts","mist"],
"th10_13":["STAGE 06","신령의 호수","야사카 카나코","red","lake","posts","sun"],
"th10_14":["EX","모리야 신사","","gold","shrine","leaves","gate"],
"native":["EX","모리야 신사","모리야 스와코","green","shrine","rings","leaves"],
"flawless":["테마","천계","히나나위 텐시","blue","sky","rock","clouds"],
"broken105":["테마","달과 안개","이부키 스이카","rose","hills","moon","mist"],
"th11_3":["STAGE 01","환상풍혈","쿠로다니 야마메","gold","cave","web","lights"],
"th11_5":["STAGE 02","지상의 다리","미즈하시 파르시","green","cave","bridge","river"],
"th11_7":["STAGE 03","옛 도시","호시구마 유기","gold","city","lantern","house"],
"th11_8":["STAGE 04","지령전","","violet","hall","glass","lights"],
"th11_9":["STAGE 04","지령전","코메이지 사토리","rose","hall","glass","eyes"],
"th11_10":["STAGE 05","작열지옥터","","red","cave","fire","mist"],
"th11_11":["STAGE 05","작열지옥터","카엔뵤 린","red","cave","fire","wheels"],
"th11_13":["STAGE 06","핵융합로","레이우지 우츠호","red","machine","sun","fire"],
"th11_14":["EX","모리야 신사로 가는 길","","blue","hills","stairs","clouds"],
"th11_15":["EX","모리야 신사","코메이지 코이시","violet","shrine","eyes","flowers"],
"th12_01":["TITLE","하늘의 그림자","","blue","sky","ship","clouds"],
"th12_02":["STAGE 01","봄의 들판","","green","hills","flowers","ship"],
"th12_03":["STAGE 01","봄의 들판","나즈린","gold","hills","field","rings"],
"th12_04":["STAGE 02","구름길","","blue","sky","clouds","rain"],
"th12_05":["STAGE 02","구름길","타타라 코가사","violet","sky","rain","umbrella"],
"th12_06":["STAGE 03","성련선 상공","","blue","sky","clouds","ship"],
"th12_07":["STAGE 03","성련선","쿠모이 이치린과 운잔","rose","sky","clouds","rings"],
"th12_09":["STAGE 04","성련선 내부","무라사 미나미츠","blue","hall","anchor","wheels"],
"th12_10":["STAGE 05","마계 에소테리아","","violet","city","stars","crystal"],
"th12_13":["STAGE 06","법계","히지리 뱌쿠렌","gold","sky","book","rainbow"],
"alien":["EX","밤하늘","호쥬 누에","night","sky","ufo","stars"],
"th12_17":["STAFF","돌아오는 하늘길","","rose","sky","clouds","ship"],
"th13_2":["STAGE 01","밤의 백옥루","","night","garden","tree","petals"],
"th13_3":["STAGE 01","백옥루","사이교우지 유유코","rose","garden","lights","petals"],
"th13_5":["STAGE 02","명련사 참배길","카소다니 쿄코","green","hills","gate","stairs"],
"th13_7":["STAGE 03","명련사 묘지","미야코 요시카","violet","garden","graves","seals"],
"th13_8":["STAGE 04","몽전대사묘로 가는 동굴","","blue","cave","lights","crystal"],
"th13_9":["STAGE 04","대사묘의 동굴","곽청아","green","cave","lights","spiral"],
"th13_11":["STAGE 05","몽전대사묘","모노노베노 후토","blue","hall","ship","lights"],
"th13_13":["STAGE 06","신령묘","토요사토미미노 미코","gold","hall","lights","blade"],
"th13_15":["EX","명련사","후타츠이와 마미조","night","garden","house","leaves"],
"th14_11":["STAGE 05","휘침성 내부","키진 세이자","violet","hall","inverted","arrows"],
"th14_13":["STAGE 06","휘침성","스쿠나 신묘마루","red","sky","inverted","mallet"],
"pristine":["EX","뇌운","호리카와 라이코","violet","sky","thunder","drums"],
"th15_01":["TITLE","달과 우주","","night","sky","planet","stars"],
"th15_2":["STAGE 01","요괴의 산기슭","","green","hills","moon","mist"],
"th15_3":["STAGE 01","요괴의 산기슭","세이란","blue","hills","moon","mallet"],
"th15_5":["STAGE 02","산의 호수","링고","gold","lake","moon","rings"],
"th15_06":["STAGE 03","꿈의 세계","","violet","sky","spiral","stars"],
"th15_7":["STAGE 03","꿈의 세계","도레미 스위트","rose","sky","spiral","clouds"],
"th15_08":["STAGE 04","달의 도시","","ice","city","moon","mist"],
"th15_9":["STAGE 04","달의 도시","키신 사가메","ice","city","wings","stars"],
"th15_10":["STAGE 05","고요의 바다","","night","lunar","planet","stars"],
"th15_11":["STAGE 05","고요의 바다","클라운피스","red","lunar","stars","torch"],
"th15_12":["STAGE 06","지구가 비치는 바다","","blue","lake","planet","stars"],
"th15_13":["STAGE 06","지구가 비치는 바다","순호","violet","lake","planet","rings"],
"th15_14":["EX","꿈의 세계","","night","sky","spiral","eyes"],
"th15_15":["EX","꿈의 세계","헤카티아 라피스라줄리","red","sky","planet","trio"],
"th15_16":["ENDING","신사에서 보는 달","","blue","shrine","moon","stars"],
"egoist":["결전","태양의 라이브 스테이지","요리가미 조온과 시온","gold","city","notes","beam"],
"th16_02":["STAGE 01","한여름의 안개의 호수","","blue","lake","sun","clouds"],
"th16_03":["STAGE 01","한여름의 안개의 호수","이터니티 라바","green","lake","sun","wings"],
"th16_05":["STAGE 02","가을의 요괴의 산","사카타 네무노","gold","forest","leaves","blade"],
"th16_06":["STAGE 03","봄의 하쿠레이 신사","","rose","shrine","tree","petals"],
"th16_07":["STAGE 03","봄의 하쿠레이 신사","코마노 아운","rose","shrine","tree","guards","petals"],
"th16_08":["STAGE 04","한겨울의 마법의 숲","","ice","forest","snow","mist"],
"th16_11":["STAGE 05","후호의 나라","테이레이다 마이와 니시다 사토노","green","void","doors","bamboo"],
"th16_12":["STAGE 06","후호의 나라","","violet","void","doors","stars"],
"th16_13":["STAGE 06","후호의 나라","마타라 오키나","gold","void","doors","seasons"],
"th16_14":["EX","후호의 나라","","red","void","doors","spiral"],
"th16_15":["EX","후호의 나라","마타라 오키나","night","void","doors","throne"],
"th17_3":["STAGE 01","사이노카와라","에비스 에이카","violet","lake","stones","lights"],
"th17_10":["STAGE 05","축생계","","blue","city","towers","mist"],
"th17_11":["STAGE 05","축생계","조토구 마유미","gold","city","towers","clay"],
"th17_12":["STAGE 06","영장원","","green","city","towers","circuit"],
"idol":["STAGE 06","영장원","하니야스신 케이키","blue","city","circuit","clay"],
"th17_15":["EX","축생계 인접 폭풍 지대","쿠로코마 사키","red","sky","wings","thunder"],
"th18_03":["STAGE 01","비 내리는 산기슭","고토쿠지 미케","green","forest","rain","coins"],
"th18_05":["STAGE 02","요괴의 산","야마시로 타카네","green","hills","cards","leaves"],
"th18_07":["STAGE 03","무지갯빛 용의 동굴 입구","코마쿠사 산뇨","violet","hills","mist","pipe"],
"th18_09":["STAGE 04","무지갯빛 용의 동굴","타마츠쿠리 미스마루","blue","cave","crystal","rings"],
"th18_11":["STAGE 05","요괴의 산 정상","이즈나마루 메구무","night","hills","stars","birds"],
"th18_12":["STAGE 06","달무지개가 뜬 하늘","","night","sky","moon","rainbow"],
"th18_13":["STAGE 06","산 정상의 시장","텐큐 치마타","violet","sky","rainbow","cards"],
"th18_14":["EX","무지갯빛 용의 동굴","","gold","cave","crystal","rails"],
"th18_15":["EX","무지갯빛 용의 동굴","히메무시 모모요","red","cave","crystal","pick"],
"innocent":["앨범","꿈과 축제","","rose","shrine","lantern","petals"],
"hiroshige":["앨범","히로시게 초특급","","blue","hills","train","clouds"],
"greenwich":["곡명 모티프","천구와 자오선","","night","sky","rings","stars"],
"wheelchair":["곡명 모티프","미래의 우주","","violet","sky","planet","wheels"],
"demystify":["곡명 모티프","연회","","gold","garden","lantern","moon"],
"satcafe":["곡명 모티프","위성 카페","","night","sky","planet","cup"],
"farside":["곡명 모티프","달의 뒷면","","ice","lunar","eclipse","stars"],
"torifune":["앨범","위성 토리후네","","green","forest","planet","circuit"],
"ancients":["테마","두 빛깔의 나비","하쿠레이 레이무","rose","shrine","wings","flowers"],
"hifuu_darkness":["앨범","박물지와 어둠","","night","hall","books","eyes"],
"yokai2":["STAGE","명계 입구","","red","shrine","fire","lantern"],
"bigblue":["COURSE","빅 블루 해상 코스","","blue","lake","road","towers"],
"sparkmandrill":["STAGE","발전소","스파크 맨드릴","gold","machine","thunder","circuit"],
"chronotrigger":["TITLE","시간의 추","","gold","void","clock","pendulum"],
"fusion_92_dean_town":["곡명 모티프","베이스와 도시","","gold","city","bass","lights"],
"fusion_93_big_blue":["COURSE","빅 블루 수로","","blue","lake","falls","road"],
"fusion_93_mute_city":["COURSE","뮤트 시티","","violet","city","road","arrows"],
"fusion_93_super_bell_subway":["COURSE","슈퍼 벨 지하철","","gold","hall","train","rails"],
"fusion_93_sunshine_airport":["COURSE","선샤인 공항","","blue","lake","plane","towers"],
"fusion_93_cloudtop_cruise":["COURSE","구름 위 덩굴길","","blue","sky","clouds","vine"],
"fusion_93_mario_circuit":["COURSE","마리오 서킷","","green","hills","castle","road"],
"fusion_93_electrodrome":["COURSE","일렉트로드롬","","violet","city","notes","road"],
"fusion_93_snes_rainbow_road":["COURSE","무지개 로드","","night","void","stars","spectrum"],
"fusion_95_asayake":["곡명 모티프","아침놀","","red","lake","sun","cityline"],
"fusion_95_looking_up":["곡명 모티프","올려다본 하늘","","blue","city","sun","clouds"],
"fusion_95_misty_lady":["곡명 모티프","안개 속 거리","","violet","city","mist","lantern"],
"fusion_95_down_up_beat":["곡명 모티프","리듬의 오르내림","","red","void","arrows","notes"],
"fusion_95_eyes_of_the_mind":["곡명 모티프","마음의 눈","","violet","void","eyes","rings"],
"fusion_95_the_sky":["곡명 모티프","하늘","","blue","sky","sun","birds"],
"deathglamour":["CORE","스포트라이트 무대","메타톤 EX","rose","machine","beam","heart"],
"megalovania":["NEW HOME","마지막 복도","샌즈","gold","hall","glass","bones"],
"bonetrousle":["SNOWDIN","마을 밖 눈길","파피루스","ice","forest","snow","bones"],
"hopesdreams":["BARRIER","결계","아스리엘 드리무어","violet","void","rainbow","heart"],
"truehero":["WATERFALL","다리 위의 결투","불사의 언다인","blue","cave","bridge","spears"],
"corefox":["CORE","코어 내부","","blue","machine","circuit","bridge"],
"ut34":["INTRO","에봇산","","gold","hills","sun","hole"],
"ut18":["RUINS","폐허의 꽃밭","토리엘","gold","cave","flowers","beam"],
"ut38":["RUINS","보랏빛 폐허","","violet","hall","leaves","flowers"],
"ut21":["RUINS","폐허의 출구","토리엘","violet","hall","gate","fire"],
"ut58":["테마","눈길의 초소","샌즈","ice","forest","house","snow"],
"ut3":["HOTLAND","용암과 증기","","red","machine","fire","pipe"],
"ut44":["HOTLAND","거미줄 통로","머펫","violet","hall","web","cup"],
"ut28":["HOTLAND","퀴즈 쇼","메타톤","gold","machine","quiz","lights"],
"ut1":["BARRIER","결계 앞","아스고어","red","void","trident","fire"],
"ut56":["결전","여섯 영혼","포토샵 플라위","green","void","screen","souls"],
"rudebuster":["전투","다크 월드","","violet","void","grid","blade"],
"fieldhopes":["CHAPTER 1","희망과 꿈의 들판","","violet","hills","stars","trees"],
"worldrevolving":["CHAPTER 1","지하 감옥","제빌","violet","hall","bars","spiral"],
"bigshot":["CHAPTER 2","여왕의 저택 지하실","스팸톤 NEO","rose","machine","strings","rails"],
"checkerdance":["CHAPTER 1","대체커판","","red","garden","checker","crown"],
"vssusie":["CHAPTER 1","카드 성 감옥","수지와 랜서","blue","hall","bars","axe"]};
const fieldIcons={"anchor":"...xxx.../...x.x.../...xxx.../....x..../..xxxxx../....x..../x...x...x/ox..x..xo/.oxxxxo../...ooo...","apple":"....oo../...oo.../.rr.rr../rrrrrrr/rrrrrrr/rrrrrrr/.rrrrr../..r.r...","arrows":"x...x.../.x...x../..x...x./...x...x/..x...x./.x...x../x...x...","axe":"..x..rr/.oxxrrr/..oxxrr/...ox.r/..o..../.o...../o......","bass":"......xx/.....x../....x.../..ox..../.oxo..../ooox.../oxo..../oo.....","blade":".......x/......xx/.....xx./....xx../.o.xx.../..ox..../..ro..../.r..o...","bones":"xx.....xx/xxxxxxxxx/xx.....xx/........./.xx...xx./.xxxxxxx./.xx...xx.","book":"xxxx.xxxx/xoooxooox/xxxxxooox/xoooxooox/xxxxxooox/xoooxooox/xxxx.xxxx","camera":"..xxx..../xxxxxxxxx/xoooxooox/xoox.xoox/xoooxooox/xxxxxxxxx","candle":"..x../.xrx./..o../.xxx./.xxo./.xxo./.xxo./ooooo","cards":"xxxx..../xoox.xx./xrrx.oxo/xrrx.oxo/xoox.oxo/xxxx.xxx","castle":"....r..../....rr.../....x..../x.x.x.x.x/xxxoxoxxx/xoxxxxxox/xxxx.xxxx/xxx...xxx","clay":"..ooo../.ooooo./.o.o.o./.ooooo./o.ooo.o/ooooo.o/..ooooo/..ooo../.ooooo.","cross":"...x.../...x.../xxxxxxx/...x.../...x.../...x.../...x...","crown":"x...x...x/xx.xxx.xx/.xxxxxxx./.orrooro./.xxxxxxx.","crystal":"....x..../...xox../..xooxx./.xoooxxx/xooooxxx/.xoooxx./..xoox../...xx...","cup":"..x.x.../.x.x..../......../xxxxxx../xooooxxx/xoooox.x/.xxxxxx./oooooooo","eyes":"...xxxx.../.xxorroxx./xoorrrooox/.xxorroxx./...xxxx...","guards":"xx...xx/xxxxxxx/xoxxxox/.xxoxx./..xxx../.xxxxx./.x.x.x./xx.x.xx","heart":".rr..rr./rrrrrrrr/rrrrrrrr/.rrrrrr./..rrrr../...rr...","hole":"..oooooo../.o......o./o........o/.o......o./..oooooo..","lantern":".oooo./rrrrrr/rxxxxr/rxxxxr/rrrrrr/.oooo./..rr..","mallet":".xxxxxx./xxooooxx/xxooooxx/.xxxxxx./...oo.../...oo.../...oo...","notes":"..xxxxxx/..x....x/..x....x/..x..xxx/xxx..xxx/xxx.....","pendulum":"....x.../....x.../...x..../...x..../..x...../.ooo..../oxxxo.../.ooo....","pick":"..xxx.../.....xx./.....oxx/....o..x/...o...x/..o...../.o......","pipe":".....oo./.....oo./....o.../.......x/xxxxxxxx/......oo","plane":"....xx......./.....xx....../xx....xx...../.xxxxxxxxxxxx/..oooooooooo./.....xx....../....xx.......","quiz":".xxxxx./xx...xx/.....xx/...xxx./...x.../......./...x...","rock":"..xxx../.xooox./xxxxxxx/.ooooo./..ooo..","screen":"xxxxxxxxx/xooooooox/xoxxxoxox/xooooxoox/xxxxxxxxx/....x..../..xxxxx..","seals":"xxxxx/xxrxx/xrrrx/xxrxx/xrrrx/xxrxx/xxxxx/xx.xx","spears":"..x...x...x./.xxx.xxx.xxx/xxxxxoxxxxxxx/..x...x...x./..x...x...x./..x...x...x./..x...x...x.","splash":"...x...x./x......../.x..x..x./..x.x.x../...xxx.../xxxxxxxxx","throne":"x...o...x/xx.ooo.xx/xoxxxxxox/xorrrrrox/xorrrrrox/xxxrrrxxx/xooooooox/x.......x","thunder":"....xxx/...xxx./..xxx../.xxxxx./...xx../..xx.../.xx..../.x.....","torch":"...r../..rr.r/.rrrxr/rrxxxr/.rxxr./..oo../..oo../..oo..","trident":"x..x..x/x..x..x/x..x..x/.xxxxx./...x.../...x.../...x.../...x...","ufo":"...xxx.../..xooox../.xxxxxxx./xrorororx/.ooooooo.","umbrella":"....x..../..xxxxx../.xxxxxxx./xxxxxxxxx/....o..../....o..../..o.o..../...o.....","vine":"....oo../.oo.o.../..ooo.../....ooo./...o..oo/ooo...../.oo...../...o....","wings":"x.............x/xx...........xx/xxxx.......xxxx/.xxxx.....xxxx./..xxxx...xxxx../...+.+x.x+.+.../....+.....+...."};
// One static, seeded pixel landscape per selection, with no asset requests.
const portraits16={"레티 화이트록": 0, "신키": 1, "앨리스": 2, "루미아": 3, "치르노": 4, "홍 메이링": 5, "파츄리 널리지": 6, "이자요이 사쿠야": 7, "레밀리아 스칼렛": 8, "플랑드르 스칼렛": 9, "첸": 10, "앨리스 마가트로이드": 11, "프리즘리버 세 자매": 12, "콘파쿠 요우무": 13, "사이교우지 유유코": 14, "야쿠모 란": 15, "야쿠모 유카리": 16, "이부키 스이카": 17, "리글 나이트버그": 18, "미스티아 로렐라이": 19, "카미시라사와 케이네": 20, "하쿠레이 레이무": 21, "키리사메 마리사": 22, "레이센 우동게인 이나바": 23, "야고코로 에이린": 24, "호라이산 카구야": 25, "후지와라노 모코우": 26, "샤메이마루 아야": 27, "아키 미노리코": 28, "카기야마 히나": 29, "카와시로 니토리": 30, "코치야 사나에": 31, "야사카 카나코": 32, "모리야 스와코": 33, "히나나위 텐시": 34, "쿠로다니 야마메": 35, "미즈하시 파르시": 36, "호시구마 유기": 37, "코메이지 사토리": 38, "카엔뵤 린": 39, "레이우지 우츠호": 40, "코메이지 코이시": 41, "나즈린": 42, "타타라 코가사": 43, "쿠모이 이치린과 운잔": 44, "무라사 미나미츠": 45, "히지리 뱌쿠렌": 46, "호쥬 누에": 47, "카소다니 쿄코": 48, "미야코 요시카": 49, "곽청아": 50, "모노노베노 후토": 51, "토요사토미미노 미코": 52, "후타츠이와 마미조": 53, "키진 세이자": 54, "스쿠나 신묘마루": 55, "호리카와 라이코": 56, "세이란": 57, "링고": 58, "도레미 스위트": 59, "키신 사가메": 60, "클라운피스": 61, "순호": 62, "헤카티아 라피스라줄리": 63, "요리가미 조온과 시온": 64, "이터니티 라바": 65, "사카타 네무노": 66, "코마노 아운": 67, "테이레이다 마이와 니시다 사토노": 68, "마타라 오키나": 69, "에비스 에이카": 70, "조토구 마유미": 71, "하니야스신 케이키": 72, "쿠로코마 사키": 73, "고토쿠지 미케": 74, "야마시로 타카네": 75, "코마쿠사 산뇨": 76, "타마츠쿠리 미스마루": 77, "이즈나마루 메구무": 78, "텐큐 치마타": 79, "히메무시 모모요": 80, "스파크 맨드릴": 81, "메타톤 EX": 82, "샌즈": 83, "파피루스": 84, "아스리엘 드리무어": 85, "불사의 언다인": 86, "토리엘": 87, "머펫": 88, "메타톤": 89, "아스고어": 90, "포토샵 플라위": 91, "제빌": 92, "스팸톤 NEO": 93, "수지와 랜서": 94};
function showPortrait16(box,id){
 const slot=portraits16[places13[id]?.[2]];
 let art=box.querySelector('.portrait16');
 if(slot===undefined||window.fonicaMobileClean){art?.remove();return}
 const sheet=Math.floor(slot/16);
 if(!art||art.dataset.sheet!==String(sheet)){
  art?.remove();
  art=document.createElement('div');
  art.className='portrait16';
  art.dataset.sheet=String(sheet);
  art.setAttribute('aria-hidden','true');
  art.style.cssText='position:absolute;right:2%;bottom:-1.5%;height:100%;aspect-ratio:1;max-width:38%;pointer-events:none;clip-path:inset(1.6% 1.7% 0);background-size:400% 400%;background-repeat:no-repeat;';
  art.style.backgroundImage='url("portraits/cast-'+sheet+'.webp")';
  box.append(art);
 }
 art.style.backgroundPosition=(slot%4*100/3)+'% '+(Math.floor(slot/4)%4*100/3)+'%';
}
let lastField13='',visible15=false,painted15='',frame15=0;
function scheduleArt15(){
 if(frame15||!visible15||document.hidden||!lastField13||painted15===lastField13)return;
 frame15=requestAnimationFrame(()=>{
  frame15=0;if(!visible15||document.hidden||painted15===lastField13)return;
  const key=lastField13,song=libAll255.find(x=>x.value===key);
  if(!song)return;
  paintField15($('field13'),key,key.replace(/^lib_/,''),song);showPortrait16($('field13'),key.replace(/^lib_/,''));painted15=key;
 });
}
function field13(key){
 return; // Artwork panel removed; keep audio and channel visualization untouched.
 if(window.fonicaMobileClean||!key||lastField13===key||!$('mixBlock'))return;
 const song=libAll255.find(s=>s.value===key);if(!song)return;
 const id=key.replace(/^lib_/,''),info=places13[id],who=info?info[2]:trackWork14336(id)?.[1];
 let box=$('field13');
 if(!box){
  box=document.createElement('figure');box.id='field13';
  box.innerHTML='<canvas width="384" height="96" aria-hidden="true"></canvas><figcaption><span></span><b></b><small></small></figcaption><div id="pcmInfo13" hidden><progress></progress><small></small></div>';
  $('mixBlock').after(box);
  if(typeof IntersectionObserver==='function'){
   const watch=new IntersectionObserver(([e])=>{visible15=e.isIntersecting;scheduleArt15()},{rootMargin:'64px'});
   watch.observe(box);
  }else visible15=true;
  document.addEventListener('visibilitychange',scheduleArt15);
  const status=$('status'),progress=$('pcmInfo13');
  new MutationObserver(()=>{const v=status.textContent;progress.hidden=!/^(PCM ·|SPOOKY LEAD \/)/.test(v);if(!progress.hidden)progress.lastChild.textContent=v}).observe(status,{childList:true});
 }
 lastField13=key;
 const label=[song.work,info?.[0]].filter(Boolean).join('   /   '),desc=[who,info?.[1]?.split(' · ')[0]].filter(Boolean).join('  ·  ');
 const cap=box.querySelector('figcaption');cap.firstChild.textContent=label;cap.children[1].textContent=song.ko;cap.lastChild.textContent=desc||song.jp||'';
 box.title=[song.ko,info?.[1],who].filter(Boolean).join(' / ');
 scheduleArt15();
}
function paintField15(box,key,id,song){
 const g=box.firstChild.getContext('2d',{alpha:false});
 const [,,,tone,land,...motifs]=places13[id]||['','','','night','sky','stars'];
 let seed=31;for(const ch of key)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
 const n=k=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%k;
 const [a,b,c,d]=({
 night:'080e2b 26376c 657cb2 fff2ca',blue:'172b68 2478ac 73cde1 f3ffed',green:'0b2440 24706a 8bc78d fff6ad',rose:'46275e b35a91 f9abc0 fff1dc',red:'270e35 973054 f96a48 ffe296',violet:'180f42 503589 a979de ffc9f2',ice:'29376d 647fba accfea f4ffff',gold:'381839 a74846 f99849 fff1ab'
 }[tone]).split(' ').map(x=>'#'+x),k='#080e20',hot='#ff5368',colors=[hot,'#ff9651','#ffdf65','#67e6b7','#55afff','#a384ff'];
 function r(x,y,w,h,f=k){g.fillStyle=f;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
 function line(x,y,X,Y,f=k,w=1){let m=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))));for(let j=0;j<=m;j++)r(x+(X-x)*j/m,y+(Y-y)*j/m,w,w,f)}
 function oval(x,y,u,v,f=k){for(let j=-v;j<=v;j++){let t=Math.round(u*Math.sqrt(1-(j/v)**2));r(x-t,y+j,2*t+1,1,f)}}
 const dot=(x,y,u,f)=>oval(x,y,u,u,f),ring=(x,y,u,f=d,h=a)=>{dot(x,y,u,f);dot(x,y,u-2,h)};
 function roof(x,y,w,f=k){for(let i=0;i<11;i++){let t=w-17+i*1.65;r(x-t,y+i,2*t,1,f)}r(x-w-3,y+9,2*w+7,2,f)}
 function home(x,y,w){r(x-w,y,2*w,21);for(let i=-w+3;i<w-3;i+=6)r(x+i,y+4,3,8,c);roof(x,y-10,w+5);r(x-w-6,y,2*w+12,1,d)}
 function gate(x,y){for(let i of [-17,17]){r(x+i-3,y,6,44);r(x+i-2,y,2,40,hot)}r(x-27,y,54,5,hot);r(x-31,y-3,62,4);r(x-23,y+9,46,3,hot);r(x-3,y+3,6,8)}
 function pine(x,y,h,f){r(x-1,y-h,3,h,f);for(let j=0;j<3;j++)for(let i=0;i<h*.33;i++)r(x-i*.54,y-h+h*j*.22+i,1+i*1.08,1,f)}
 const grad=g.createLinearGradient(0,0,0,96);grad.addColorStop(0,a);grad.addColorStop(.6,b);grad.addColorStop(1,c);r(0,0,384,96,grad);
 if(!['void','sky','hall','machine'].includes(land)){
 for(let j=0;j<2;j++)for(let x=0;x<384;x++){let y=52+j*13+7*Math.sin(x*.057+j)+6*Math.cos(x*.1)+n(3);r(x,y,1,96-y,j?a:b)}
 }
 r(0,80,384,16,k);
 switch(land){
 case 'forest':case 'garden':case 'hills':
 for(let x=130;x<395;x+=6+n(9))pine(x,83,10+n(land==='forest'?56:land==='garden'?24:12),n(3)?a:k);break;
 case 'shrine':home(225,61,32);if(!motifs.includes('gate'))gate(349,39);break;
 case 'mansion':home(272,54,67);for(let x of [209,243,329]){r(x-10,33,21,49);roof(x,23,16);for(let j=0;j<3;j++)r(x-3,38+j*12,6,6,c)}break;
 case 'lake':r(0,63,384,33,b);for(let j=0;j<190;j++)r(130+n(256),64+n(32),2+n(21),1,[a,c,d][n(3)]);break;
 case 'city':for(let x=130;x<384;x+=14){let y=19+n(50);r(x,y,13,80-y,a);for(let i=y+3;i<77;i+=5)for(let j=2;j<12;j+=4)if(n(3))r(x+j,i,2,2,n(4)?b:d)}break;
 case 'hall':for(let x=144;x<392;x+=42){oval(x,38,14,29,a);r(x-14,36,29,37,a);r(x+17,0,9,80);r(x+18,0,2,80,b);r(x+13,72,17,7)}r(0,79,384,2,c);break;
 case 'cave':for(let x=128;x<390;x+=6){let h=n(24);r(x,0,7,h+4);r(x+2,h,3,9);r(x,78-n(11),7,25,a)}break;
 case 'machine':for(let x=150;x<395;x+=30){r(x,0,23,80,a);r(x+2,0,2,80,c);for(let j=9;j<80;j+=21){r(x-3,j,29,6);r(x+5,j+2,7,1,d)}}break;
 case 'lunar':for(let i=0;i<24;i++)oval(160+n(225),81+n(16),4+n(19),2,b);break;
 case 'sky':case 'void':r(0,80,384,16,grad);break;
 }
 for(let index=0;index<motifs.length;index++){
 const type=motifs[index],x=index?321:242,y=48;
 switch(type){
 case 'moon':case 'sun':case 'eclipse':case 'planet':
 dot(x,31,21,d);if(type==='eclipse')dot(x,31,19,k);
 if(type==='planet'){dot(x,31,20,'#3987d4');for(let i=0;i<13;i++)oval(x+n(23)-11,20+n(23),3+n(5),2,i%3?'#6bd7b2':d)}break;
 case 'stars':case 'snow':case 'rain':case 'lights':case 'petals':case 'leaves':case 'mist':
 for(let j=0;j<75;j++){let u=148+n(236),v=n(91);if(type==='mist'){g.globalAlpha=.2;r(u,45+n(33),n(66)+7,3,d);g.globalAlpha=1}
 else if(type==='rain')line(u,v,u-3,v+7,c);
 else if(type==='lights'){dot(u,v,2,b);dot(u,v,1,d)}
 else if(type==='leaves'||type==='petals')line(u,v,u+2,v-1,type==='petals'?j%2?d:'#ff95c2':j%2?hot:c,2);
 else {r(u,v,1,1,d);if(j%9===0){r(u-2,v,5,1,d);r(u,v-2,1,5,d)}}}break;
 case 'clouds':for(let i=0;i<14;i++)oval(166+n(220),12+n(63),10+n(23),2+n(4),i%3?c:d);break;
 case 'gate':gate(x,36);break;
 case 'house':home(x,58,34);break;
 case 'posts':for(let u of [188,221,350,371]){let h=u===221||u===350?28:14;r(u,h,10,76-h);r(u,h,3,73-h,c);r(u-1,h+7,12,3,d);r(u-2,h,14,2,d)}break;
 case 'stones':for(let u=180;u<390;u+=26){let h=2+n(6);for(let j=0;j<h;j++){oval(u,86-7*j,12-j,4,a);oval(u-1,84-7*j,10-j,2,j%2?c:b)}}break;
 case 'bamboo':for(let u=x-44;u<x+48;u+=11+n(8)){line(u,0,u+6,90,k,4);for(let j=0;j<5;j++){r(u+j,16*j,6,2,b);line(u+j,16*j,u+j+(j%2?13:-9),16*j-8,a,2)}}break;
 case 'tree':case 'trees':for(let u of type==='tree'?[x]:[x-28,x+20]){r(u,33,7,53);for(let j=-2;j<=2;j++){line(u,57,u+j*16,32,k,4);for(let i=0;i<9;i++)dot(u+j*16+n(15)-7,17+n(22),7+n(6),[c,b,d][n(3)])}}break;
 case 'stairs':case 'road':case 'rails':case 'spectrum':case 'river':
 for(let j=0;j<48;j++){let t=5+j*.95,u=x+(type==='river'||type==='road'?Math.sin(j*.14)*19:0);r(u-t,48+j,2*t,1,type==='river'?j%4?b:c:type==='stairs'?j%5?a:c:k);for(let i of [-1,1])r(u+i*t,48+j,3,1,d);if(type==='rails'&&j%6===0)r(u-t,48+j,t*2,2,b);if(type==='spectrum')colors.forEach((f,i)=>r(u-t+i*t/3,48+j,t/3,1,f))}break;
 case 'falls':for(let j=-29;j<30;j++)r(x+j,34+n(8),1,61,[b,c,d][n(3)]);for(let j=0;j<30;j++)oval(x+n(80)-40,86+n(10),6,3,c);break;
 case 'bridge':r(161,61,224,7);r(161,50,224,2,d);for(let j=162;j<384;j+=17)r(j,49,3,13);break;
 case 'fire':for(let j=150;j<384;j+=3){let h=n(26);r(j,85-h,4,20+h,hot);r(j,92-h*.6,4,h+7,c);r(j,94-h*.3,4,h+3,d)}break;
 case 'rainbow':for(let j=0;j<6;j++)for(let i=-65;i<=65;i++)r(x+i,72-Math.sqrt(65**2-i*i)+j*3,3,3,colors[j]);break;
 case 'books':for(let i=-46;i<46;i+=6)for(let j=0;j<4;j++){r(x+i,7+j*18,5,16,[b,c,a][n(3)]);r(x+i,10+j*18,4,1,d);r(x+i,23+j*18,6,2)}break;
 case 'doors':for(let i=0;i<5;i++){let u=172+i*45,v=10+Math.abs(i-2)*11;r(u,v,32,56);r(u+3,v+3,26,50,c);r(u+5,v+5,21,48,a);r(u+21,v+27,3,3,d)}break;
 case 'clock':case 'wheels':case 'rings':case 'coins':case 'drums':
 for(let j of type==='clock'?[0]:[-1,0,1]){let u=x+j*27,v=41+Math.abs(j)*17;ring(u,v,j?12:19,d,type==='coins'?c:type==='drums'?hot:a);if(type==='clock'){line(u,v,u+9,v-8,d,2);line(u,v,u-7,v-12,d,2)}if(type==='wheels')for(let i=0;i<8;i++)line(u,v,u+11*Math.cos(i*.785),v+11*Math.sin(i*.785),c)}break;
 case 'circuit':case 'grid':case 'bars':case 'glass':case 'checker':case 'field':
 for(let j=0;j<8;j++)for(let i=0;i<8;i++){let u=x-40+i*10,v=8+j*9;if(type==='field')line(u,v+45,u+4,v+37,d,2);else if(type==='bars')r(u,v,5,9);else if(type==='circuit'){r(u,v,11,1,c);if(n(3)){r(u,v,1,10,d);dot(u,v,2,c)}}else r(u,v,9,8,type==='glass'?colors[n(6)]:type==='grid'?a:(i+j)%2?k:c)}break;
 case 'tower':case 'towers':case 'cityline':for(let i=-3;i<=3;i++){let h=16+n(42);r(x+i*13,80-h,11,h);r(x+i*13+1,80-h,2,h,c);r(x+i*13+5,70-h,1,11,d)}break;
 case 'train':r(x-63,51,119,23,d);r(x-63,66,119,4,hot);for(let j=0;j<12;j++)r(x-60+j*10,54,7,9,a);for(let i=0;i<20;i++)r(x+55+i,51+i,1,23-i,d);break;
 case 'spiral':case 'web':for(let j=0;j<380;j++){let t=j*.09,u=x+Math.cos(t)*j*.1,v=y+Math.sin(t)*j*.1;r(u,v,2,2,d);if(type==='web'&&j%43===0)line(x,y,u*2-x,v*2-y,c)}break;
 case 'beam':for(let j=0;j<90;j++){g.globalAlpha=.32;r(x-j*.46,j,j*.92+1,1,d)}g.globalAlpha=1;break;
 case 'inverted':for(let i=0;i<4;i++){let w=42-i*9;r(x-w,5+i*16,2*w,12);r(x-w-5,4+i*16,2*w+10,2,c);r(x-4,8+i*16,8,5,d)}break;
 case 'ship':for(let i=0;i<14;i++)r(x-36+i,52+i,72-2*i,1);r(x,18,3,36);for(let i=0;i<27;i++)r(x+3,21+i,i,1,d);r(x-31,53,63,2,c);break;
 case 'seasons':case 'souls':case 'trio':colors.slice(0,type==='trio'?3:type==='seasons'?4:6).forEach((f,i)=>dot(x+29*Math.cos(i*1.25),48+27*Math.sin(i*1.25),type==='trio'?10:5,f));break;
 case 'birds':case 'bats':for(let i=0;i<10;i++){let u=x-42+n(86),v=10+n(48);line(u-5,v-3,u,v,k,2);line(u,v,u+5,v-3,k,2);if(type==='bats')r(u-3,v,7,3)}break;
 case 'flowers':case 'graves':for(let i=0;i<25;i++){let u=160+n(219),v=67+n(29);if(type==='flowers'){dot(u,v,3,i%3?c:d);dot(u,v,1,hot)}else{r(u,v-12,8,16,a);r(u,v-12,8,2,c)}}break;
 case 'strings':for(let i=-2;i<=2;i++){let u=x+i*19,v=33+n(23);line(u,0,u,v,d);dot(u,v,4,d);line(u-6,v+7,u+6,v+7,c,2);r(u-3,v+4,7,13,hot)}break;
 default:{
 const pattern=fieldIcons[type];if(!pattern)throw Error(type);
 const rows=pattern.split('/'),scale=type==='wings'||type==='plane'?4:3;
 for(let offset of type==='guards'?[-21,21]:[0])rows.forEach((row,j)=>[...row].forEach((v,i)=>{if(v!=='.'){let u=x+offset+(i-rows[0].length/2)*scale,z=(type==='guards'?64:y)+(j-rows.length/2)*scale;r(u+1,z+1,scale,scale);r(u,z,scale,scale,v==='x'?d:v==='o'?c:v==='r'?hot:colors[i%6])}}))
 }
 }
 }
 const shade=g.createLinearGradient(0,0,218,0);shade.addColorStop(0,'#090e22');shade.addColorStop(.6,'#090e22ef');shade.addColorStop(1,'#090e2200');r(0,0,219,96,shade);
}
if(!window.fonicaMobileClean){
 window.addEventListener('load',()=>setTimeout(()=>{
  field13($('demoChoice').value);
  const art=$('field13'),meter=$('mixBlock');if(art&&meter&&meter.nextElementSibling!==art)meter.after(art);
 }),{once:true});
 $('demoChoice').addEventListener('change',()=>field13($('demoChoice').value));
}
function mountMidiPlayer(){
 $('autoNext21').checked=true;looping=false;
 const host=document.body,root=host.attachShadow({mode:'open'});
 document.documentElement.classList.remove('haspBooting64','loadingMidi');
 document.title='Fonica BETA 1.3.10 · MIDI Player';
 for(const node of [document.documentElement,host])node.style.cssText='margin:0!important;padding:0!important;display:block!important;overflow:hidden!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important;background:#0d0e18!important;height:100%!important';
 root.innerHTML=`<style>
 *{box-sizing:border-box}main{height:100vh;height:100dvh;color:#e5e7ff;background:#0d0e18;display:flex;flex-direction:column;font:15px/1.4 var(--ui13,system-ui);max-width:760px;margin:auto;padding-top:env(safe-area-inset-top);color-scheme:dark}
 header,nav,.time{display:flex;align-items:center;justify-content:space-between}header{order:0;padding:14px 18px 10px}strong{font-size:23px;letter-spacing:-1px}small,.time{font:11px var(--ui13,system-ui);font-variant-numeric:tabular-nums;color:#a2a9cf;letter-spacing:1px}
 button,input{color:inherit;background:none;border:0;font:inherit;touch-action:manipulation}button{min-height:46px}button:active{background:#31324a}#open{color:#b9b5ff;font-size:14px}
 .tools12{order:2;display:flex;gap:8px;margin:0 16px 10px;grid-area:auto}
 #saved,#album{border:1px solid #474660;border-radius:12px;padding:0 12px;color:#cbc9ef;font-size:13px}
 #saved[aria-pressed=true],#album[aria-pressed=true]{background:#b9b5ff;color:#151526}
 .saved>small:first-child{color:#66e6bf}.saved>small:first-child:after{content:' ✓';letter-spacing:0}
 #find{flex:1;min-width:0;background:#1c1d2d;padding:11px 14px;border-radius:12px;font-size:16px}
 section{order:3;overflow:auto;overscroll-behavior:contain;flex:1;min-height:0}
 section button{display:grid;width:100%;text-align:left;grid-template-columns:40px minmax(0,1fr);padding:12px 18px;border-bottom:1px solid #202132;align-items:center;content-visibility:auto;contain-intrinsic-size:auto 63px}
 section button[hidden]{display:none}b,span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}b{font-weight:550}span{font-size:12px;color:#a2a4bc;margin-top:2px}
 [aria-current]{color:#c0baff;background:#22213c}footer{order:1;margin:0 12px 12px;border:1px solid #373750;background:#191a2b;border-top:1px solid #373750;padding:14px 20px calc(12px + env(safe-area-inset-bottom))}
 .volumeRow{display:flex;align-items:center;gap:12px;margin-top:8px;color:#a2a9cf;font-size:12px}.volumeRow input{flex:1;min-width:0;accent-color:#b7b1ff}.volumeRow output{min-width:38px;text-align:right} #seek{width:100%;margin:0;accent-color:#b7b1ff;height:30px}nav{justify-content:space-evenly;margin-top:4px}nav button{width:54px;border-radius:50%;height:54px;display:grid;place-items:center}#toggle{background:#b9b5ff;color:#151526}svg{width:23px;fill:currentColor}
 @media(max-height:480px){main{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr}header,.tools12,section{grid-column:1}footer{grid-column:2;grid-row:1/4;min-width:0;align-content:center}header{padding-block:0}}
 </style><main><header><div><strong>Fonica</strong>　<small>MOBILE · 1.3.9</small></div><button id="open">＋ 파일 열기</button></header>
 <div class="tools12"><input id="find" type="search" placeholder="곡명 또는 작품 검색" aria-label="곡 검색"><button id="saved" aria-pressed="false">저장됨</button><button id="album" aria-pressed="false" title="같은 작품 내 반복 재생">앨범 반복</button></div>
 <section aria-label="곡 목록"><p id="empty" hidden>검색 결과가 없어요.</p></section>
 <footer><b id="title"></b><span id="state" role="status"></span><progress id="pcm13" style="width:100%;height:5px;accent-color:#b9b5ff" hidden></progress>
 <input id="seek" type="range" min="0" step="0.1" value="0" aria-label="재생 위치">
 <div class="time"><time id="pos"></time><time id="end"></time></div>
 <nav><button id="prev" aria-label="이전 곡"></button><button id="toggle"></button><button id="stop" aria-label="정지"></button><button id="next" aria-label="다음 곡"></button></nav><label class="volumeRow">음량<input id="mobileVol" type="range" min="0" max="100" step="1" aria-label="음량"><output id="mobileVolText"></output></label></footer></main>`;
 const el=id=>root.getElementById(id),list=root.querySelector('section'),seek=el('seek'),choice=$('demoChoice');
 const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
 el('prev').innerHTML=icon('M5 5h3v14H5z M19 5v14L8 12z');
 el('next').innerHTML=icon('M16 5h3v14h-3z M5 5v14l11-7z');
 el('stop').innerHTML=icon('M5 5h14v14H5z');
 const mobileVol=el('mobileVol');mobileVol.value=vol.value;el('mobileVolText').textContent=vol.value+'%';mobileVol.oninput=()=>{vol.value=mobileVol.value;vol.dispatchEvent(new Event('input'));el('mobileVolText').textContent=vol.value+'%'};
 const rowsByKey=new Map();
 let current,local=null,drag=false,tick=0,playing=null,stopped=true;
 function select(key){
  current?.button.removeAttribute('aria-current');
  current=rowsByKey.get(key);current?.button.setAttribute('aria-current','true');
 }
 function start(key){
  if(!navigator.onLine&&!offline12(key)){$('status').textContent='인터넷에 연결해 먼저 재생해 주세요';stopped=false;sync();return}
  local=null;stopped=false;select(key);choice.value=key;
  choice.dispatchEvent(new Event('change'));$('play').click();sync();
 }
 for(const song of libAll255){
  const button=document.createElement('button');
  button.innerHTML='<small></small><div><b></b><span></span></div>';
  button.firstChild.textContent=String(song.index).padStart(3,'0');
  button.querySelector('b').textContent=song.ko||song.jp;
  if(newSongs11.has(song.value)){
   button.style.gridTemplateColumns='40px minmax(0,1fr) auto';
   const badge=document.createElement('small');badge.style.cssText='color:#45f2c1;font-weight:bold;margin-left:8px';badge.textContent='[NEW!]';button.append(badge);
  }
  button.querySelector('span').textContent=[song.work,song.jp].filter(Boolean).join(' · ');
  button.dataset.value=song.value;list.append(button);
  rowsByKey.set(song.value,{song,button,terms:libNorm255(button.textContent)});
 }
 select(rowsByKey.has(choice.value)?choice.value:libAll255[0]?.value);
 list.onclick=e=>{const key=e.target.closest('button')?.dataset.value;if(key)start(key)};
 let onlySaved=!navigator.onLine;
 const savedButton=el('saved'),albumButton=el('album');
 const syncAlbum=()=>albumButton.setAttribute('aria-pressed',String(albumOn139()));
 albumButton.onclick=()=>setAlbum139(!albumOn139());
 albumControl139?.addEventListener('change',syncAlbum);syncAlbum();
 function filter12(){
  const q=libNorm255(el('find').value);let count=0,ready=0;
  for(const row of rowsByKey.values()){
   if(row.saved)ready++;
   row.button.hidden=(onlySaved&&!row.saved)||!row.terms.includes(q);
   if(!row.button.hidden)count++;
  }
  savedButton.textContent='저장됨 '+ready;
  savedButton.setAttribute('aria-pressed',String(onlySaved));
  el('empty').hidden=count>0;
 }
 function refresh12(){
  for(const [key,row] of rowsByKey){
   const saved=offline12(key);
   if(saved===row.saved)continue;
   row.saved=saved;row.button.classList.toggle('saved',saved);
   row.button.querySelector('small').setAttribute('aria-label',saved?'오프라인 가능':'온라인');
  }
  filter12();
 }
 cache12.then(refresh12);
 window.addEventListener('fonica-saved',refresh12);
 window.addEventListener('fonica-local-midi-updated',refresh12);
 const filterChanged=()=>{filter12();list.scrollTop=0};
 el('find').oninput=filterChanged;
 savedButton.onclick=()=>{onlySaved=!onlySaved;filterChanged()};
 function connection12(){onlySaved=!navigator.onLine;refresh12()}
 window.addEventListener('online',connection12);window.addEventListener('offline',connection12);
 if('serviceWorker' in navigator&&location.protocol!=='file:'){
  navigator.serviceWorker.register('./fonica-sw.js').catch(()=>console.warn('Fonica: offline boot unavailable'));
 }
 const file=$('music');file.accept='.mid,.midi';
 el('open').onclick=()=>{file.value='';file.click()};
 async function playFile(f){
  $('stop').click();select(null);local=f;stopped=false;
  try{init();const epoch=playEpoch84;const bytes=await f.arrayBuffer();if(epoch!==playEpoch84)return;
   const notes=midi(new Uint8Array(bytes));if(!notes.length)throw Error('재생할 음표가 없어요.');
   playNotes(notes,f.name);
  }catch(e){$('status').textContent='MIDI 오류 · '+e.message}
  sync();
 }
 file.onchange=()=>{if(file.files[0])playFile(file.files[0])};
 for(const id of ['prev','next'])el(id).onclick=()=>{
  if(!move21(queue21||choice.value,id==='next'?1:-1))return;local=null;stopped=false;sync();
  current?.button.scrollIntoView({block:'nearest'});
 };
 el('toggle').onclick=()=>{if(mode)$('pauseResume').click();else if(local)playFile(local);else if(current)start(current.song.value);sync()};
 el('stop').onclick=()=>{$('stop').click();stopped=true;sync()};
 seek.oninput=()=>{drag=true;el('pos').textContent=timeFmt(+seek.value)};
 seek.onpointercancel=()=>{drag=false};
 seek.onchange=()=>{drag=false;seekTo(+seek.value);sync()};
 function set(id,value){if(el(id).textContent!==value)el(id).textContent=value}
 function sync(){
  clearTimeout(tick);if(document.hidden)return;
  if(queue21&&queue21!==current?.song.value){local=null;select(queue21)}
  const on=!!mode&&!paused,t=mode?Math.max(0,Math.min(total,ac.currentTime-started)):0;
  if(playing!==on){playing=on;el('toggle').innerHTML=icon(on?'M5 4h5v16H5z M14 4h5v16h-5z':'M6 3v18l15-9z');el('toggle').setAttribute('aria-label',on?'일시정지':'재생')}
  set('title',local?.name||current?.song.ko||'곡을 선택하세요');
  const preparing=!mode&&/PCM|PREPARING/.test($('status').textContent)&&!stopped;
  el('pcm13').hidden=!preparing;
  set('state',mode?(paused?'일시정지':'재생 중'):(stopped?'재생 대기':$('status').textContent));
  if(!drag){seek.disabled=!mode;seek.max=mode?total:1;seek.value=t;set('pos',timeFmt(t))}
  set('end',timeFmt(mode?total:0));
  if(on)tick=setTimeout(sync,500);
 }
 new MutationObserver(()=>{if(!playing||!mode)sync()}).observe($('status'),{childList:true,characterData:true,subtree:true});
 document.addEventListener('visibilitychange',sync);sync();
}
if(window.fonicaMobileClean){
 window.pc98Lite128=true;window.pc98Mobile282='ultra';
 for(const [id,value] of Object.entries({cap17:32,cache17:32,width18:0,room:0}))if($(id))$(id).value=value;
 for(const id of ['stable21','eco'])if($(id))$(id).checked=true;
 if($('ensemble18'))$('ensemble18').checked=false;
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountMidiPlayer,{once:true});else mountMidiPlayer();
}
if(document.readyState==='complete')mountPanel17();else window.addEventListener('load',mountPanel17,{once:true});
})().catch(e=>{console.error(e);window.fonicaInitError100=String(e.message||e);if(window.fonicaMobileClean)document.documentElement.classList.add('midiError');const el=document.getElementById("status");if(el)el.textContent="INIT ERROR: "+e.message;return false;});
