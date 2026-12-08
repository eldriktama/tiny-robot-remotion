import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const lerp = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a,b], [x,y], {...clamp, easing:Easing.inOut(Easing.quad)});

const Starfield: React.FC<{frame:number}> = ({frame}) => <g opacity=".9">
  {Array.from({length:110},(_,i)=>{
    const x=(i*173+Math.floor(frame*(i%4+1)*.65))%1080;
    const y=(i*317)%1920;
    const r=2+(i%4===0?2:0);
    const op=.35+.65*(.5+.5*Math.sin(frame*.07+i));
    return <circle key={i} cx={x} cy={y} r={r} fill="#d9f4ff" opacity={op}/>;
  })}
</g>;

const Earth: React.FC<{x:number;y:number;r:number;frame:number}> = ({x,y,r}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r*1.34} fill="url(#earthGlow)" opacity=".42"/>
    <circle r={r} fill="url(#ocean)" stroke="#a9efff" strokeWidth="8"/>
    <g clipPath="url(#earthClip)">
      <path d={`M ${-r*.66} ${-r*.1} l ${r*.08} ${-r*.43} ${r*.3} ${-r*.24} ${r*.3} ${r*.12} ${r*.08} ${r*.22} ${-r*.2} ${r*.26} ${-r*.12} ${r*.24} ${-r*.24} ${r*.16} ${-r*.12} ${-r*.24} ${-r*.28} ${-r*.09} Z`} fill="#4dd28d"/>
      <path d={`M ${r*.08} ${-r*.7} l ${r*.34} ${r*.08} ${r*.3} ${r*.28} ${-r*.06} ${r*.24} ${-r*.24} ${r*.13} ${-r*.12} ${r*.36} ${-r*.24} ${r*.18} ${-r*.14} ${-r*.28} Z`} fill="#67d995"/>
      <path d={`M ${-r*.85} ${-r*.38} Q 0 ${-r*.65} ${r*.85} ${-r*.25}`} fill="none" stroke="#efffff" strokeWidth={r*.07} opacity=".7"/>
      <path d={`M ${-r*.8} ${r*.12} Q 0 ${-r*.1} ${r*.9} ${r*.22}`} fill="none" stroke="#efffff" strokeWidth={r*.05} opacity=".5"/>
      <ellipse cx={r*.42} cy="0" rx={r*.58} ry={r*1.08} fill="#071b49" opacity=".27"/>
    </g>
    <ellipse cx={-r*.34} cy={-r*.45} rx={r*.36} ry={r*.13} fill="#fff" opacity=".2" transform="rotate(-32)"/>
  </g>
);

const Robot: React.FC<{x:number;y:number;scale:number;frame:number;wonder?:boolean;arms?:boolean}> = ({x,y,scale,frame,wonder=true,arms=false}) => {
  const bob=Math.sin(frame*.12)*7;
  const wave=Math.sin(frame*.17)*.12;
  return <g transform={`translate(${x} ${y+bob}) scale(${scale})`}>
    <ellipse cx="0" cy="145" rx="100" ry="25" fill="#052d4d" opacity=".22"/>
    <path d="M -4 -150 L 12 -204" stroke="#9bc6d7" strokeWidth="12" strokeLinecap="round"/>
    <circle cx="19" cy="-213" r="16" fill="#ffcb62" stroke="#fff0b8" strokeWidth="6"/>
    <g stroke="#8caebf" strokeWidth="25" strokeLinecap="round" fill="none">
      <path d="M -75 -35 L -132 15" />
      <path d={`M 75 -35 L 132 ${arms ? -4+wave*90 : 15}`} />
    </g>
    <g fill="#f3b36a" stroke="#ffe0a7" strokeWidth="6"><circle cx="-135" cy="18" r="18"/><circle cx="135" cy={arms?-7+wave*90:18} r="18"/></g>
    <rect x="-80" y="-68" width="160" height="190" rx="48" fill="url(#bodyMetal)" stroke="#648ca4" strokeWidth="9"/>
    <rect x="-47" y="-2" width="94" height="65" rx="22" fill="#3fc8c8" stroke="#bafff2" strokeWidth="5"/>
    <path d="M -31 17 Q 0 -1 31 17" stroke="#dfffff" strokeWidth="5" fill="none" opacity=".8"/>
    <rect x="-105" y="-205" width="210" height="150" rx="62" fill="url(#headMetal)" stroke="#6e9bb2" strokeWidth="10"/>
    <rect x="-82" y="-183" width="164" height="91" rx="36" fill="#132c4b" stroke="#78dce5" strokeWidth="6"/>
    {wonder ? <g fill="#72f4ed"><ellipse cx="-37" cy="-139" rx="16" ry="21"/><ellipse cx="37" cy="-139" rx="16" ry="21"/></g> : <g fill="#72f4ed"><rect x="-56" y="-148" width="32" height="22" rx="10"/><rect x="24" y="-148" width="32" height="22" rx="10"/></g>}
    <path d="M -60 -193 Q -30 -211 4 -197" stroke="#fff" strokeWidth="8" opacity=".5" fill="none" strokeLinecap="round"/>
    <rect x="-65" y="110" width="54" height="48" rx="18" fill="#91b5c5" stroke="#587f99" strokeWidth="6"/>
    <rect x="11" y="110" width="54" height="48" rx="18" fill="#91b5c5" stroke="#587f99" strokeWidth="6"/>
  </g>;
};

const Cloud: React.FC<{x:number;y:number;s:number;opacity?:number}> = ({x,y,s,opacity=1}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity} fill="#fff">
  <ellipse cx="0" cy="28" rx="110" ry="48"/><ellipse cx="-45" cy="0" rx="55" ry="57"/><ellipse cx="24" cy="-22" rx="72" ry="78"/><ellipse cx="83" cy="9" rx="55" ry="53"/>
</g>;

const Caption: React.FC<{frame:number;start:number;headline:string;sub:string}> = ({frame,start,headline,sub}) => {
  const op=interpolate(frame,[start,start+10],[0,1],clamp);
  const rise=interpolate(frame,[start,start+14],[45,0],clamp);
  return <div style={{position:'absolute',top:150,left:58,right:58,transform:`translateY(${rise}px)`,opacity:op,background:'rgba(5,17,40,.64)',border:'2px solid rgba(131,232,246,.55)',borderRadius:34,padding:'34px 28px',textAlign:'center',boxShadow:'0 20px 70px rgba(0,0,0,.22)'}}>
    <div style={{fontFamily:'Arial, sans-serif',fontWeight:900,fontSize:54,letterSpacing:1.4,color:'#fff',textShadow:'0 5px 16px rgba(0,0,0,.55)'}}>{headline}</div>
    <div style={{fontFamily:'Arial, sans-serif',fontWeight:700,fontSize:28,letterSpacing:2,color:'#83f3ec',marginTop:12}}>{sub}</div>
  </div>;
};

const Ground: React.FC<{frame:number}> = ({frame}) => <g>
  <path d="M0 1510 Q220 1350 440 1480 T1080 1450 L1080 1920 L0 1920Z" fill="#245f69"/>
  <path d="M0 1620 Q250 1470 490 1600 T1080 1550 L1080 1920 L0 1920Z" fill="#279f75"/>
  {Array.from({length:100},(_,i)=>{const x=(i*131)%1080;const y=1610+(i*67)%280;return <path key={i} d={`M${x} ${y} l-8 -${14+(i%4)*4}`} stroke="#83e2a7" strokeWidth="4" opacity=".65"/>;})}
  {[[130,1730],[890,1800],[280,1860],[760,1680]].map(([x,y],i)=><g key={i}><path d={`M${x} ${y} v-40`} stroke="#68d18f" strokeWidth="6"/><circle cx={x} cy={y-45} r="13" fill="#ffd978"/></g>)}
</g>;

export const TinyRobotEarth: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const scene1=frame<75;
  const scene2=frame>=75&&frame<159;
  const scene3=frame>=159&&frame<234;
  const scene4=frame>=234;
  const fade=interpolate(frame,[0,8,292,299],[0,1,1,0],clamp);
  const cam=scene1?lerp(frame,0,74,1,1.12):scene2?lerp(frame,75,158,1.08,1.18):scene3?lerp(frame,159,233,1.08,1):lerp(frame,234,299,1,1.08);
  const bg1=scene1?'#07122f':scene2?'#4b9bd2':scene3?'#9bc8e4':'#244f7b';
  const bg2=scene1?'#132b55':scene2?'#b9e7f1':scene3?'#f6c99e':'#f2a178';
  const robotY=scene1?1120:scene2?lerp(frame,75,158,820,1080):scene3?lerp(frame,159,233,1120,1030):1070;
  const robotX=scene1?330:scene2?540:scene3?540:540;
  return <AbsoluteFill style={{background:`linear-gradient(180deg,${bg1},${bg2})`,opacity:fade,overflow:'hidden'}}>
    <Audio src={staticFile('soundtrack.wav')} volume={0.9}/>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,transform:`scale(${cam})`}}>
      <defs>
        <radialGradient id="earthGlow"><stop stopColor="#a7f5ff" stopOpacity=".75"/><stop offset="1" stopColor="#39aaff" stopOpacity="0"/></radialGradient>
        <radialGradient id="ocean"><stop stopColor="#47c4ed"/><stop offset=".55" stopColor="#1267b5"/><stop offset="1" stopColor="#082a65"/></radialGradient>
        <linearGradient id="bodyMetal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".5" stopColor="#b9d4e1"/><stop offset="1" stopColor="#7395ab"/></linearGradient>
        <linearGradient id="headMetal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".58" stopColor="#d5e7ed"/><stop offset="1" stopColor="#91b3c4"/></linearGradient>
        <clipPath id="earthClip"><circle r="360"/></clipPath>
      </defs>
      {scene1 && <>
        <Starfield frame={frame}/>
        <g transform={`translate(${lerp(frame,0,74,870,760)} ${lerp(frame,0,74,790,810)})`}><Earth x={0} y={0} r={360} frame={frame}/></g>
        <g opacity=".65" stroke="#58bfff" strokeWidth="5">{[0,1,2,3,4].map(i=><path key={i} d={`M0 ${650+i*75+Math.sin(frame*.08+i)*20} H250`} opacity={.5-i*.06}/>)}</g>
        <Robot x={320+Math.sin(frame*.05)*30} y={robotY} scale={1.05} frame={frame} wonder/>
      </>}
      {scene2 && <>
        <circle cx="870" cy="280" r="220" fill="#ffe6a7" opacity=".4"/>
        {[0,1,2].map(i=><g key={i} transform={`translate(${Math.sin(frame*.025+i)*70} ${i*280+260+((frame-75)*1.4)%180})`}><Cloud x={240+i*300} y={0} s={1.25+i*.12} opacity={.8-i*.1}/></g>)}
        <path d="M340 950 Q540 1180 740 950 L900 1520 H180Z" fill="#ffb46c" opacity=".28"/>
        <Robot x={robotX} y={robotY} scale={1.15} frame={frame} wonder/>
      </>}
      {scene3 && <>
        <circle cx="540" cy="650" r="250" fill="#ffe3a9" opacity=".6"/>
        <Ground frame={frame}/>
        <Robot x={540} y={robotY} scale={1.18} frame={frame} wonder/>
        {Array.from({length:16},(_,i)=><circle key={i} cx={540+Math.sin(i*2.7+frame*.08)*(120+i*8)} cy={1450+Math.cos(i*3+frame*.1)*(30+i*4)} r={5+(i%3)*2} fill="#fff0b5" opacity=".8"/>)}
      </>}
      {scene4 && <>
        <circle cx="540" cy="830" r="300" fill="#ffdca0" opacity=".82"/>
        <Ground frame={frame}/>
        <path d="M0 1510 Q220 1320 450 1470 T1080 1420 L1080 1920 L0 1920Z" fill="#1d6d65" opacity=".8"/>
        <Robot x={540} y={1060} scale={1.2} frame={frame} wonder arms/>
        {Array.from({length:24},(_,i)=><circle key={i} cx={(i*173+frame*1.4)%1080} cy={1180+(i*91)%540} r={4+(i%3)*2} fill="#fff2bb" opacity={.6+.3*Math.sin(frame*.1+i)}/>)}
      </>}
    </svg>
    {scene1&&<Caption frame={frame} start={4} headline="A TINY BOT." sub="A universe of firsts."/>}
    {scene2&&<Caption frame={frame} start={79} headline="HELLO, BLUE PLANET." sub="Incoming wonder detected."/>}
    {scene3&&<Caption frame={frame} start={164} headline="ONE SMALL STEP..." sub="Sensors: grass, wind, wonder."/>}
    {scene4&&<Caption frame={frame} start={239} headline="HELLO, EARTH!" sub="The biggest discovery is home."/>}
    <div style={{position:'absolute',bottom:54,left:60,right:60,height:8,borderRadius:8,background:'rgba(255,255,255,.25)'}}><div style={{width:`${frame/299*100}%`,height:'100%',background:'#76eee7',borderRadius:8}}/></div>
  </AbsoluteFill>;
};