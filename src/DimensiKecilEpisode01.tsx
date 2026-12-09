import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';

const C=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
const S=(f:number,a:number,b:number,x:number,y:number)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});

const pulse=(f:number,n:number)=>Math.sin(f*2*Math.PI/n);

// Director's Cut camera plan: each cut changes framing and point of attention.
// Coordinates refer to the 1080x1920 stage; zooms are deliberately restrained
// so the 2.5D artwork remains readable rather than pretending to be full 3D.
const cameraShots=[
 {a:0,b:180,z:.78,x:540,y:960},       // extreme wide: establish cockpit and scale
 {a:180,b:360,z:1.18,x:210,y:470},    // insert: unknown map signal
 {a:360,b:540,z:1.34,x:280,y:1000},   // TIKO close-up
 {a:540,b:720,z:.92,x:540,y:930},     // medium: TIKO and cockpit
 {a:720,b:900,z:1.12,x:810,y:760},    // planet reveal insert
 {a:900,b:1080,z:1.42,x:280,y:1000}, // reaction close-up
 {a:1080,b:1260,z:.82,x:540,y:960},  // over-the-shoulder scale
 {a:1260,b:1440,z:1.08,x:810,y:760}, // planet approach
 {a:1440,b:1620,z:1.26,x:280,y:1000},// medium close-up TIKO
 {a:1620,b:1800,z:.92,x:540,y:960},  // wide alien landscape
 {a:1800,b:1980,z:1.18,x:810,y:790}, // scan/ground detail
 {a:1980,b:2160,z:1.38,x:280,y:1000},// tension close-up
 {a:2160,b:2310,z:1.58,x:550,y:800}, // extreme close-up eye reveal
 {a:2310,b:2490,z:1.3,x:280,y:1000}, // snap reaction
 {a:2490,b:2670,z:1.26,x:550,y:800}, // planet speaks
 {a:2670,b:2850,z:1.25,x:280,y:1000},// TIKO listening
 {a:2850,b:3030,z:1.12,x:280,y:1000},// comedy close-up
 {a:3030,b:3210,z:.82,x:540,y:960},  // scale-revealing two-shot
 {a:3210,b:3390,z:.76,x:540,y:960},  // cinematic pull-back
 {a:3390,b:3580,z:.9,x:540,y:960},   // end title hold
];


const Tiko:React.FC<{f:number;x:number;y:number;scale?:number;pose:string}> = ({f,x,y,scale=1,pose})=>{
 const blink=(f%137<5 || (f+17)%191<4);
 const shock=pose==='shock', curious=pose==='curious', nervous=pose==='nervous', walk=pose==='walk', scan=pose==='scan', brace=pose==='brace', point=pose==='point';
 const bob=walk?Math.abs(pulse(f,12))*9:brace?Math.sin(f*.28)*10:scan?Math.sin(f*.18)*3:Math.sin(f*.12)*5;
 const arm=shock?-48:curious?-28:nervous?34:scan?-62:brace?52:point?-72:walk?Math.sin(f*.52)*24:-8;
 const eyeH=blink?3:shock?23:curious?18:nervous?12:15;
 const gaze=curious?7:point?12:scan?-9:0;
 return <g transform={`translate(${x} ${y+bob}) scale(${scale})`}>
  <ellipse cx="0" cy="250" rx="96" ry="18" fill="#10253a" opacity=".24"/>
  <g transform={`rotate(${walk?pulse(f,12)*3:shock?-7:0} 0 90)`}>
   <path d="M-42 150 L-52 211" stroke="#9db7c2" strokeWidth="28" strokeLinecap="round"/>
   <path d="M42 150 L52 211" stroke="#9db7c2" strokeWidth="28" strokeLinecap="round"/>
   <g transform={`rotate(${walk?pulse(f,12)*25:0} -48 205)`}>
    <rect x="-78" y="192" width="58" height="65" rx="22" fill="#8daabd" stroke="#f2f6f5" strokeWidth="6"/>
    <path d="M-80 245 Q-50 265 -19 245" stroke="#126d78" strokeWidth="9" fill="none"/>
   </g>
   <g transform={`rotate(${walk?-pulse(f,12)*25:0} 48 205)`}>
    <rect x="20" y="192" width="58" height="65" rx="22" fill="#8daabd" stroke="#f2f6f5" strokeWidth="6"/>
    <path d="M20 245 Q50 265 80 245" stroke="#126d78" strokeWidth="9" fill="none"/>
   </g>
   <rect x="-72" y="58" width="144" height="112" rx="38" fill="#f2f6f5" stroke="#8daabd" strokeWidth="7"/>
   <path d="M-48 75 Q0 58 48 75" stroke="#fff" strokeWidth="8" fill="none" opacity=".8"/>
   <rect x="-40" y="92" width="80" height="48" rx="16" fill="#126d78"/>
   <circle cx="0" cy="116" r="15" fill="#53e8f0"/>
   <path d="M-55 155 L-83 184" stroke="#126d78" strokeWidth="9"/>
   <rect x="30" y="130" width="54" height="66" rx="12" fill="#8b5a3c" stroke="#d4a16e" strokeWidth="5"/>
   <path d="M-72 88 Q-105 110 -93 153" stroke="#8daabd" strokeWidth="25" strokeLinecap="round" transform={`rotate(${arm} -72 88)`}/>
   <circle cx="-93" cy="153" r="17" fill="#ffb94f" transform={`rotate(${arm} -72 88)`}/>
   <path d="M72 88 Q104 118 91 156" stroke="#8daabd" strokeWidth="25" strokeLinecap="round" transform={`rotate(${shock?-75:walk?-arm:12} 72 88)`}/>
   <circle cx="91" cy="156" r="17" fill="#ffb94f" transform={`rotate(${shock?-75:walk?-arm:12} 72 88)`}/>
   <rect x="-88" y="-105" width="176" height="160" rx="55" fill="#f2f6f5" stroke="#8daabd" strokeWidth="8"/>
   <path d="M-59 -94 Q-20 -119 25 -98" stroke="#fff" strokeWidth="11" fill="none" strokeLinecap="round"/>
   <rect x="-68" y="-78" width="136" height="93" rx="32" fill="#10243b" stroke="#126d78" strokeWidth="6"/>
   <ellipse cx={-31+gaze} cy="-32" rx="16" ry={eyeH} fill="#53e8f0"/>
   <ellipse cx={31+gaze} cy="-32" rx="16" ry={eyeH} fill="#53e8f0"/>
   <circle cx={-36+gaze} cy="-40" r="5" fill="#fff"/><circle cx={26+gaze} cy="-40" r="5" fill="#fff"/>
   {shock?<ellipse cx="0" cy="1" rx="13" ry="9" fill="#ffb94f"/>:<path d={nervous?"M-17 1 Q0 -10 17 1":"M-20 -2 Q0 12 20 -2"} stroke="#53e8f0" strokeWidth="4" fill="none" strokeLinecap="round"/>}
   <path d="M0 -105 L4 -143" stroke="#8daabd" strokeWidth="9" strokeLinecap="round"/>
   <circle cx="6" cy="-151" r="13" fill="#ffb94f" stroke="#fff0c8" strokeWidth="4"/>
   <path d="M-88 -40 Q-105 -25 -93 -5" stroke="#fff" strokeWidth="5" fill="none" opacity=".7"/>
  </g>
 </g>;
};

const Planet:React.FC<{f:number;eye:boolean}> = ({f,eye})=>{
 const lid=eye?C(f,2220,2310):0;
 return <g transform="translate(550 790)">
  <circle r="305" fill="#75eaff" opacity=".18" filter="url(#glow)"/>
  <circle r="270" fill="url(#planet)" stroke="#b7f4ff" strokeWidth="8"/>
  <path d="M-210 -90 l70 -80 92 18 40 55 -50 62 -90 2 -36 60 -65 -25Z M35 -210 l112 32 42 76 -52 60 -64 -9 -36 -72Z M-5 40 l98 -55 100 43 28 92 -78 85 -90 -35 -42 -75Z" fill="#56c88a"/>
  <path d="M-230 135 Q-70 40 70 110 T250 130" stroke="#d7fff0" strokeWidth="15" fill="none" opacity=".35"/>
  <ellipse cx="45" cy="-15" rx="160" ry="240" fill="#071d4b" opacity=".2"/>
  {eye&&<g>
   <ellipse cx="0" cy="15" rx="180" ry="105" fill="#071b38" opacity=".8"/>
   <ellipse cx="0" cy={15+S(f,460,510,-72,0)} rx="164" ry={lid*90+8} fill="#f3f5e9" stroke="#16304c" strokeWidth="15"/>
   {lid>.7&&<><ellipse cx="12" cy="15" rx="66" ry="70" fill="#42b6c7"/><ellipse cx="18" cy="20" rx="32" ry="48" fill="#071a31"/><circle cx="-2" cy="-8" r="17" fill="#fff"/></>}
   <path d={`M-175 -${60*lid} Q0 -${160*lid} 175 -${60*lid}`} stroke="#17425b" strokeWidth="27" fill="none" strokeLinecap="round"/>
  </g>}
 </g>;
};

const Starfield:React.FC<{f:number}>=({f})=><g>{Array.from({length:85},(_,i)=><circle key={i} cx={(i*193+f*(.25+i%4*.1))%1080} cy={(i*317)%1920} r={1.5+i%3} fill="#e9fbff" opacity={.25+.6*(.5+.5*pulse(f+i,50))}/>)}</g>;


const Environment:React.FC<{f:number;scene:number}>=({f,scene})=>{
 const drift=(f*.22)%1080;
 const ground=scene>=3;
 return <g>
  {scene<3&&<g>
   <path d="M0 0 H1080 V1920 H0Z" fill={scene===0?"#07172c":"#102d4c"} opacity=".18"/>
   <path d="M0 0 Q540 190 1080 0 V1920 Q540 1680 0 1920Z" fill="none" stroke="#6de7ef" strokeWidth="28" opacity={scene===0?".38":".16"}/>
   <path d="M-40 1260 Q540 1100 1120 1260 V1920 H-40Z" fill="#091d35" stroke="#4cc8d4" strokeWidth="8" opacity=".9"/>
   <path d="M60 1350 L250 1300 420 1350 M660 1350 L830 1300 1020 1350" stroke="#62e4e8" strokeWidth="7" fill="none" opacity=".55"/>
   <rect x="80" y="1440" width="250" height="130" rx="24" fill="#092c47" stroke="#5ee8eb" strokeWidth="6"/>
   <rect x="750" y="1440" width="250" height="130" rx="24" fill="#092c47" stroke="#5ee8eb" strokeWidth="6"/>
   {Array.from({length:6},(_,i)=><circle key={i} cx={125+i*34} cy={1495+(i%2)*28} r="8" fill={i%2?"#ffb94f":"#62f5e9"} opacity={.5+.4*Math.sin(f*.1+i)}/>)}
   <path d="M0 1710 Q540 1640 1080 1710 V1920 H0Z" fill="#06182d" opacity=".9"/>
   <path d="M0 1730 Q540 1660 1080 1730" stroke="#65e9ec" strokeWidth="5" fill="none" opacity=".5"/>
  </g>}
  {ground&&<g>
   <path d="M0 1050 Q170 900 330 1030 T670 990 T1080 950 V1920 H0Z" fill={scene>=6?"#101d3c":"#173f58"}/>
   <path d="M0 1170 L170 930 300 1110 470 850 640 1110 830 900 1080 1120 V1920 H0Z" fill="#24556b" opacity=".72"/>
   <path d="M0 1330 Q240 1180 470 1320 T920 1280 T1080 1320 V1920 H0Z" fill="#102f49"/>
   <path d="M0 1540 Q230 1470 470 1530 T1080 1500 V1920 H0Z" fill="#0b263d"/>
   {Array.from({length:13},(_,i)=>{
    const x=((i*173-drift+1300)%1260)-90;
    const h=55+(i*37)%95;
    return <g key={i} transform={`translate(${x} ${1410+(i%4)*62})`}>
     <path d={`M0 0 Q-28 -${h*.45} -8 -${h} Q8 -${h*.45} 0 0`} fill={i%2?"#54c99d":"#7be7c6"} opacity=".72"/>
     <circle cx="0" cy={-h} r="9" fill="#b8fff0" opacity={.55+.35*Math.sin(f*.09+i)}/>
    </g>;
   })}
   {Array.from({length:8},(_,i)=>{
    const x=((i*211+drift*.55)%1260)-90;
    return <g key={i} transform={`translate(${x} ${1120+(i%3)*95})`} opacity=".8">
     <path d="M-42 18 L-18 -35 22 -43 49 8 20 37Z" fill={i%2?"#547d8a":"#355f78"} stroke="#9ce9e8" strokeWidth="4"/>
     <path d="M-14 -25 L20 -32" stroke="#d3ffff" strokeWidth="5" opacity=".4"/>
    </g>;
   })}
   <path d="M0 1660 Q250 1590 540 1650 T1080 1610" stroke="#64dfd1" strokeWidth="5" fill="none" opacity=".22"/>
  </g>}
  {scene===1&&<g opacity=".7">
   <circle cx="870" cy="420" r="95" fill="#9be9ff" opacity=".12"/>
   <circle cx="870" cy="420" r="64" fill="none" stroke="#9be9ff" strokeWidth="4" strokeDasharray="9 14"/>
   <path d="M650 520 Q820 450 990 530" stroke="#9be9ff" strokeWidth="4" fill="none"/>
  </g>}
  {scene===2&&<g opacity=".6">
   {Array.from({length:12},(_,i)=><path key={i} d={`M${i*100} 0 L${i*100-170} 700`} stroke="#91f8ff" strokeWidth="3" opacity={.2+.25*Math.sin(f*.2+i)}/>)}
   <path d={`M0 ${760+Math.sin(f*.1)*18} Q540 690 1080 760`} stroke="#b4ffff" strokeWidth="6" fill="none" opacity=".45"/>
  </g>}
  {scene>=3&&scene<=5&&<g opacity=".7">
   <circle cx="820" cy="690" r={120+Math.sin(f*.07)*8} fill="none" stroke="#83f6e7" strokeWidth="4" strokeDasharray="12 20"/>
   <path d={`M700 690 Q820 ${580+Math.sin(f*.06)*15} 940 690 Q820 800 700 690Z`} fill="#7cf0d5" opacity=".08"/>
  </g>}
  {scene>=6&&<g opacity=".5">
   <path d={`M0 700 Q540 ${640+Math.sin(f*.04)*25} 1080 700`} stroke="#9ffbff" strokeWidth="5" fill="none"/>
   <circle cx="540" cy="790" r={370+Math.sin(f*.06)*14} fill="none" stroke="#9ffbff" strokeWidth="3" strokeDasharray="22 28"/>
  </g>}
 </g>;
};

const captions=[
 {a:0,b:360,who:'TIKO',line:'Halo, para penjelajah dimensi! Selamat datang kembali di kapal kecilku.'},
 {a:360,b:720,who:'TIKO',line:'Tempat di mana teknologi canggih bertemu dengan keputusan-keputusan bodoh. Namaku TIKO!'},
 {a:720,b:1050,who:'TIKO',line:'Robot penjelajah, pencari masalah profesional, dan satu-satunya kru yang belum pernah dapat kenaikan gaji.'},
 {a:1050,b:1410,who:'TIKO',line:'Lho? Ada planet di sini? Ini tidak ada di peta. Planet ilegal?'},
 {a:1410,b:1770,who:'TIKO',line:'Halo! Ada penghuni? Kurir paket? Petugas keamanan?'},
 {a:1770,b:2130,who:'TIKO',line:'Jangan-jangan galaksinya belum bayar biaya administrasi?'},
 {a:2130,b:2490,who:'TIKO',line:'WOI! PLANETNYA PUNYA MATA!'},
 {a:2490,b:2850,who:'PLANET',line:'Akhirnya... Ada yang menemukanku...'},
 {a:2850,b:3210,who:'TIKO',line:'Aku bahkan belum sarapan. Kalau planet ini minta nomor rekening, kita langsung pulang.'},
 {a:3210,b:3580,who:'TIKO',line:'Kalau menemukan planet yang punya mata, sapa dulu. Tapi jangan terlalu dekat. Kita tidak tahu dia sudah sikat gigi atau belum!'}
];

export const DimensiKecilEpisode01:React.FC=()=>{
 const f=useCurrentFrame();
 const scene=f<360?0:f<720?1:f<1050?2:f<1410?3:f<1770?4:f<2130?5:f<2490?6:f<2850?7:f<3210?8:9;
 const opacity=interpolate(f,[0,10,3570,3579],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const tikoX=scene<2?S(f,0,719,260,390):scene<4?S(f,720,1409,390,490):scene<6?450:scene<8?S(f,2130,2849,450,380):S(f,2850,3579,380,470);
 const tikoY=scene<2?1090+Math.sin(f*.1)*22:scene<4?1080:scene<6?1120:scene<8?1120:1100;
 const pose=scene===6?'shock':scene===7?'nervous':scene===5?'curious':scene===4?'walk':scene===8?'nervous':scene===9?'curious':scene===3?'scan':scene===2?'brace':scene===1?'point':'walk';
 const current=captions.find(c=>f>=c.a&&f<c.b)!;
 const capIn=C(f,current.a,current.a+18),capOut=1-C(f,current.b-18,current.b);
 const eyeReveal=scene===6||scene===7;
 const scanPulse=scene>=3&&scene<=5;
 const impact=f>=2220&&f<2260;
 const shake=impact?Math.sin(f*2.4)*9:0;
 const shot=cameraShots.find(s=>f>=s.a&&f<s.b)??cameraShots[cameraShots.length-1];
 const cameraScale=S(f,shot.a,Math.min(shot.a+14,shot.b),shot.z*.96,shot.z);
 const cameraX=540-cameraScale*shot.x;
 const cameraY=960-cameraScale*shot.y;
 return <AbsoluteFill style={{background:'#07152e',opacity,overflow:'hidden'}}>
  <Audio src={staticFile('episode01-voice.wav')} volume={1}/>
  <Audio src={staticFile('episode01-soundtrack.wav')} volume={0.48}/>
  <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}>
   <defs>
    <linearGradient id="space" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#06132c"/><stop offset=".65" stopColor="#123d65"/><stop offset="1" stopColor="#386f89"/></linearGradient>
    <linearGradient id="planet" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8af1f2"/><stop offset=".5" stopColor="#2389c2"/><stop offset="1" stopColor="#092c69"/></linearGradient>
    <radialGradient id="glow"><stop stopColor="#85f5ff" stopOpacity=".7"/><stop offset="1" stopColor="#85f5ff" stopOpacity="0"/></radialGradient>
    <filter id="glow"><feGaussianBlur stdDeviation="22"/></filter>
    <linearGradient id="scan" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#78f5ef" stopOpacity="0"/><stop offset=".5" stopColor="#78f5ef" stopOpacity=".7"/><stop offset="1" stopColor="#78f5ef" stopOpacity="0"/></linearGradient>
   </defs>
   <rect width="1080" height="1920" fill="url(#space)"/>
   <g transform={`translate(${cameraX+shake} ${cameraY}) scale(${cameraScale})`}>
    <Environment f={f} scene={scene}/><Starfield f={f}/>
    <g opacity={scene<3?1:.35} transform={`translate(${Math.sin(f*.012)*22} ${Math.cos(f*.009)*14})`}>
     {Array.from({length:7},(_,i)=><ellipse key={i} cx={160+i*150} cy={330+(i%3)*95} rx={95+i%3*24} ry={38+i%2*22} fill="#5bd8e8" opacity={.035+i%3*.018} filter="url(#glow)"/>)}
    </g>
    {scene<6&&<g opacity={scene<2?1:.55}>
     <rect x="65" y="380" width="300" height="180" rx="22" fill="#082947" stroke="#65dfe9" strokeWidth="4" opacity=".75"/>
     <path d="M100 430 H320 M100 470 H280 M100 510 H300" stroke="#58d9e6" strokeWidth="5" opacity=".5"/>
     <circle cx={190+Math.sin(f*.1)*15} cy="470" r="8" fill="#ffd16b"/>
     <path d={`M65 ${380+(f%360)*.5} H365`} stroke="url(#scan)" strokeWidth="10" opacity={scanPulse ? .8 : .2}/>
     <circle cx="215" cy="470" r={42+Math.sin(f*.12)*5} fill="none" stroke="#6cf4ee" strokeWidth="3" strokeDasharray="12 10" opacity={scanPulse ? .8 : .25}/>
    </g>}
    {scene<7&&<g transform={`translate(${S(f,0,2100,820,610)} ${S(f,0,2100,720,790)}) scale(${S(f,0,2100,.58,1)})`}><Planet f={f} eye={false}/></g>}
    {eyeReveal&&<g><Planet f={f} eye={true}/><ellipse cx="550" cy="805" rx={300+Math.sin(f*.08)*10} ry={310+Math.cos(f*.08)*8} fill="none" stroke="#9af8ff" strokeWidth="5" opacity={.35+.2*Math.sin(f*.1)}/></g>}
    {scanPulse&&<g opacity={.65}><circle cx="550" cy="790" r={220+(f%60)*2} fill="none" stroke="#8cf7f4" strokeWidth="4" strokeDasharray="18 20"/><path d={`M250 ${790+(f%300)} H850`} stroke="#a4ffff" strokeWidth="4" opacity=".5"/></g>}
    {scene===6&&<g opacity={C(f,2130,2250)}>{Array.from({length:32},(_,i)=><circle key={i} cx={550+Math.cos(i*2.4)*(170+(f%16)*5)} cy={805+Math.sin(i*2.4)*(100+(f%16)*4)} r={2+i%5} fill="#d5ffff"/> )}</g>}
    <Tiko f={f} x={tikoX} y={tikoY} scale={scene<2?.9:1} pose={pose}/>
    {scene===6&&<g opacity={C(f,2160,2230)}><path d="M400 1000 L330 930 M520 1000 L590 930" stroke="#fff3c4" strokeWidth="8" strokeLinecap="round"/></g>}
    {scene>=7&&<g>{Array.from({length:22},(_,i)=><circle key={i} cx={(i*181+f*1.7)%1080} cy={(i*113+f*.9)%1920} r={2+i%4} fill="#bffaff" opacity=".5"/>)}</g>}
   </g>
  </svg>
  {f<720&&<div style={{position:'absolute',top:120,left:45,right:45,textAlign:'center',color:'white',font:'900 48px Arial',textShadow:'0 5px 18px #06132c'}}>DIMENSI KECIL <span style={{color:'#8df3ee'}}>• 01</span></div>}
  {/* Subtitles are intentionally withheld until phrase-level timings are verified against the original voice recording. */}
  {f>=3330&&<div style={{position:'absolute',top:760,left:0,right:0,textAlign:'center',font:'900 72px Arial',color:'#fff',textShadow:'0 5px 25px #001'}}><div style={{fontSize:34,letterSpacing:9,color:'#8af1e9'}}>SERIAL ANTOLOGI</div>DIMENSI KECIL</div>}
  <div style={{position:'absolute',bottom:48,left:55,right:55,height:7,background:'rgba(255,255,255,.25)',borderRadius:9}}><div style={{height:'100%',width:`${f/3579*100}%`,background:'#80f1e9',borderRadius:9}}/></div>
 </AbsoluteFill>;
};
