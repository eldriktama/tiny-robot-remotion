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
 const lid=eye?C(f,460,510):0;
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
 {a:0,b:120,who:'TIKO',line:'Lho? Planet baru? Ini jelas nggak ada di peta… atau petanya yang malas update?'},
 {a:120,b:270,who:'TIKO',line:'Halo? Ada penghuni? Kurir paket? Siapa saja?'},
 {a:270,b:450,who:'TIKO',line:'Hening banget. Jangan-jangan planet ini belum bayar Wi-Fi.'},
 {a:450,b:630,who:'TIKO',line:'Oke. Ralat. Planetnya… PUNYA MATA?!'},
 {a:630,b:780,who:'PLANET',line:'Akhirnya… ada yang menemukanku.'},
 {a:780,b:900,who:'TIKO',line:'Bagus. Aku baru datang, sudah ditatap masa depan.'}
];

export const DimensiKecilEpisode01:React.FC=()=>{
 const f=useCurrentFrame();
 const scene=f<120?0:f<270?1:f<450?2:f<630?3:f<780?4:5;
 const opacity=interpolate(f,[0,8,892,899],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const tikoX=scene===0?S(f,0,119,280,380):scene===1?S(f,120,269,380,485):scene===2?S(f,270,449,485,425):scene===3?460:scene===4?S(f,630,779,460,400):S(f,780,899,400,455);
 const tikoY=scene===0?1100+Math.sin(f*.1)*22:scene===1?1080:scene===2?1120:scene===3?1130:scene===4?1120:1120;
 const pose=scene===3?'shock':scene===4?'nervous':scene===2?'curious':scene===1?'curious':scene===5?'nervous':'walk';
 const current=captions.find(c=>f>=c.a&&f<c.b)!;
 const capIn=C(f,current.a,current.a+10),capOut=1-C(f,current.b-10,current.b);
 return <AbsoluteFill style={{background:'#07152e',opacity,overflow:'hidden'}}>
  <Audio src={staticFile('episode01-soundtrack.wav')} volume={0.8}/>
  <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}>
   <defs>
    <linearGradient id="space" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#06132c"/><stop offset=".65" stopColor="#123d65"/><stop offset="1" stopColor="#386f89"/></linearGradient>
    <linearGradient id="planet" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8af1f2"/><stop offset=".5" stopColor="#2389c2"/><stop offset="1" stopColor="#092c69"/></linearGradient>
    <radialGradient id="glow"><stop stopColor="#85f5ff" stopOpacity=".7"/><stop offset="1" stopColor="#85f5ff" stopOpacity="0"/></radialGradient>
    <filter id="glow"><feGaussianBlur stdDeviation="22"/></filter>
   </defs>
   <rect width="1080" height="1920" fill="url(#space)"/>
   <Starfield f={f}/>
   {scene<3&&<g opacity={scene===0?1:.4}>
    <rect x="65" y="380" width="300" height="180" rx="22" fill="#082947" stroke="#65dfe9" strokeWidth="4" opacity=".75"/>
    <path d="M100 430 H320 M100 470 H280 M100 510 H300" stroke="#58d9e6" strokeWidth="5" opacity=".5"/>
    <circle cx={190+Math.sin(f*.1)*15} cy="470" r="8" fill="#ffd16b"/>
   </g>}
   {scene<4&&<g transform={`translate(${S(f,0,500,790,620)} ${S(f,0,500,720,790)}) scale(${S(f,0,500,.68,1)})`}><Planet f={f} eye={false}/></g>}
   {scene>=4&&<g><Planet f={f} eye={true}/></g>}
   {scene===2&&<g opacity={C(f,300,420)}><circle cx="620" cy="790" r={10+f%30} fill="none" stroke="#a8f5f4" strokeWidth="5" opacity=".5"/></g>}
   {scene>=3&&scene<=4&&<g opacity={C(f,450,485)}><path d="M120 810 Q540 650 960 810" stroke="#b9f8ff" strokeWidth="5" fill="none" opacity=".25"/></g>}
   <Tiko f={f} x={tikoX} y={tikoY} scale={scene===0?.9:1} pose={pose}/>
   {scene===3&&<g opacity={C(f,450,480)}><path d="M400 1000 L330 930 M520 1000 L590 930" stroke="#fff3c4" strokeWidth="8" strokeLinecap="round"/></g>}
   {scene>=4&&<g>{Array.from({length:18},(_,i)=><circle key={i} cx={(i*181+f*1.7)%1080} cy={(i*113+f*.9)%1920} r={2+i%4} fill="#bffaff" opacity=".5"/>)}</g>}
  </svg>
  {f<120&&<div style={{position:'absolute',top:120,left:45,right:45,textAlign:'center',color:'white',font:'900 48px Arial',textShadow:'0 5px 18px #06132c'}}>DIMENSI KECIL <span style={{color:'#8df3ee'}}>• 01</span></div>}
  <div style={{position:'absolute',left:48,right:48,bottom:145,opacity:capIn*capOut,background:'rgba(4,20,39,.82)',border:'2px solid rgba(139,240,236,.7)',borderRadius:28,padding:'24px 28px',textAlign:'center',boxShadow:'0 10px 40px rgba(0,0,0,.3)'}}>
   <div style={{font:'900 24px Arial',letterSpacing:3,color:current.who==='PLANET'?'#ffca7b':'#79f0e8',marginBottom:12}}>{current.who}</div>
   <div style={{font:'700 34px Arial',lineHeight:1.25,color:'#fff',textShadow:'0 2px 8px #000'}}>{current.line}</div>
  </div>
  {f>=870&&<div style={{position:'absolute',top:760,left:0,right:0,textAlign:'center',font:'900 72px Arial',color:'#fff',textShadow:'0 5px 25px #001'}}><div style={{fontSize:34,letterSpacing:9,color:'#8af1e9'}}>SERIAL ANTOLOGI</div>DIMENSI KECIL</div>}
  <div style={{position:'absolute',bottom:48,left:55,right:55,height:7,background:'rgba(255,255,255,.25)',borderRadius:9}}><div style={{height:'100%',width:`${f/899*100}%`,background:'#80f1e9',borderRadius:9}}/></div>
 </AbsoluteFill>;
};
