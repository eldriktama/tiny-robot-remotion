import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';

const C=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
const S=(f:number,a:number,b:number,x:number,y:number)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
const pulse=(f:number,n:number)=>Math.sin(f*2*Math.PI/n);

const Tiko:React.FC<{f:number;x:number;y:number;scale?:number;pose:string}> = ({f,x,y,scale=1,pose})=>{
 const blink=(f%137<5 || (f+17)%191<4);
 const shock=pose==='shock', curious=pose==='curious', nervous=pose==='nervous', walk=pose==='walk';
 const bob=walk?Math.abs(pulse(f,12))*9:Math.sin(f*.12)*5;
 const arm=shock?-48:curious?-28:nervous?34:walk?Math.sin(f*.52)*24:-8;
 const eyeH=blink?3:shock?23:curious?18:15;
 const gaze=curious?7:0;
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
 const pose=scene===6?'shock':scene===7?'nervous':scene===5?'curious':scene===4?'walk':scene===8?'nervous':scene===9?'curious':'walk';
 const current=captions.find(c=>f>=c.a&&f<c.b)!;
 const capIn=C(f,current.a,current.a+18),capOut=1-C(f,current.b-18,current.b);
 const eyeReveal=scene===6||scene===7;
 const scanPulse=scene>=3&&scene<=5;
 const impact=f>=2220&&f<2260;
 const shake=impact?Math.sin(f*2.4)*9:0;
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
   <g transform={`translate(${shake} 0)`}>
    <Starfield f={f}/>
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
  <div style={{position:'absolute',left:48,right:48,bottom:145,opacity:capIn*capOut,background:'rgba(4,20,39,.82)',border:'2px solid rgba(139,240,236,.7)',borderRadius:28,padding:'24px 28px',textAlign:'center',boxShadow:'0 10px 40px rgba(0,0,0,.3)'}}>
   <div style={{font:'900 24px Arial',letterSpacing:3,color:current.who==='PLANET'?'#ffca7b':'#79f0e8',marginBottom:12}}>{current.who}</div>
   <div style={{font:'700 34px Arial',lineHeight:1.25,color:'#fff',textShadow:'0 2px 8px #000'}}>{current.line}</div>
  </div>
  {f>=3330&&<div style={{position:'absolute',top:760,left:0,right:0,textAlign:'center',font:'900 72px Arial',color:'#fff',textShadow:'0 5px 25px #001'}}><div style={{fontSize:34,letterSpacing:9,color:'#8af1e9'}}>SERIAL ANTOLOGI</div>DIMENSI KECIL</div>}
  <div style={{position:'absolute',bottom:48,left:55,right:55,height:7,background:'rgba(255,255,255,.25)',borderRadius:9}}><div style={{height:'100%',width:`${f/3579*100}%`,background:'#80f1e9',borderRadius:9}}/></div>
 </AbsoluteFill>;
};
