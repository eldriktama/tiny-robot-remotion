import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const ease = (f:number, a:number, b:number, x:number, y:number) =>
  interpolate(f,[a,b],[x,y],{...clamp,easing:Easing.inOut(Easing.cubic)});
const smooth = (f:number,a:number,b:number) => interpolate(f,[a,b],[0,1],{...clamp,easing:Easing.out(Easing.quad)});
const pulse = (f:number, period:number, phase=0) => Math.sin((f+phase)*Math.PI*2/period);

const Stars:React.FC<{frame:number}> = ({frame}) => <g>
  {Array.from({length:90},(_,i)=>{
    const x=(i*197+Math.floor(frame*(0.25+(i%5)*.12)))%1080;
    const y=(i*313)%1920;
    const r=1.5+(i%4)*.7;
    return <circle key={i} cx={x} cy={y} r={r} fill="#e5faff" opacity={.28+.65*(.5+.5*pulse(frame,70,i*3))}/>;
  })}
</g>;

const Robot:React.FC<{frame:number;x:number;y:number;scale:number;mode:'float'|'reach'|'land'|'walk'|'wave';}> = ({frame,x,y,scale,mode}) => {
  const local=mode==='float'?frame:mode==='reach'?frame-72:mode==='land'?frame-150:mode==='walk'?frame-190:frame-225;
  const bob=mode==='float'?Math.sin(local*.11)*11:mode==='land'?Math.sin(local*.32)*3:Math.sin(local*.16)*5;
  const bodyTilt=mode==='reach'?-8+Math.sin(local*.08)*2:mode==='land'?ease(local,0,32,-12,0):mode==='walk'?Math.sin(local*.38)*5:mode==='wave'?Math.sin(local*.09)*2:Math.sin(local*.07)*2;
  const armL=mode==='reach'?-42:mode==='land'?22:mode==='walk'?-18+Math.sin(local*.38)*24:-10;
  const armR=mode==='reach'?-92:mode==='land'?28:mode==='walk'?18-Math.sin(local*.38)*24:mode==='wave'?-118+Math.sin(local*.22)*12:-6;
  const legL=mode==='walk'?Math.sin(local*.38)*28:mode==='land'?ease(local,0,18,-24,0):0;
  const legR=mode==='walk'?-Math.sin(local*.38)*28:mode==='land'?ease(local,0,18,18,0):0;
  const blink=(Math.sin(frame*.055)>0.985 || Math.abs((frame%103)-2)<2);
  const eyeH=blink?5:mode==='wave'?26:34;
  const look=mode==='reach'?12:mode==='wave'?4:0;
  const rightHandY=mode==='reach'?-130:mode==='wave'?-155+Math.sin(local*.22)*10:armR*.55;
  return <g transform={`translate(${x} ${y+bob}) scale(${scale})`}>
    <ellipse cx="0" cy="150" rx="88" ry="19" fill="#031a35" opacity=".3"/>
    <g transform={`rotate(${bodyTilt} 0 5)`}>
      <path d="M-49 92 L-53 128" stroke="#63869a" strokeWidth="24" strokeLinecap="round"/>
      <path d="M49 92 L53 128" stroke="#63869a" strokeWidth="24" strokeLinecap="round"/>
      <g transform={`rotate(${legL} -36 125)`}>
        <rect x="-58" y="111" width="48" height="58" rx="18" fill="url(#metalDark)" stroke="#52768d" strokeWidth="5"/>
        <ellipse cx="-34" cy="164" rx="35" ry="15" fill="#263f59"/>
        <path d="M-53 158 Q-34 169 -14 158" stroke="#9cc2d3" strokeWidth="5" fill="none"/>
      </g>
      <g transform={`rotate(${legR} 36 125)`}>
        <rect x="10" y="111" width="48" height="58" rx="18" fill="url(#metalDark)" stroke="#52768d" strokeWidth="5"/>
        <ellipse cx="34" cy="164" rx="35" ry="15" fill="#263f59"/>
        <path d="M15 158 Q34 169 54 158" stroke="#9cc2d3" strokeWidth="5" fill="none"/>
      </g>
      <rect x="-75" y="-6" width="150" height="128" rx="42" fill="url(#bodyMetal)" stroke="#668ca1" strokeWidth="7"/>
      <path d="M-58 12 Q-34 -1 0 8 Q36 -1 58 12" stroke="#fff" strokeWidth="8" opacity=".55" fill="none"/>
      <rect x="-43" y="27" width="86" height="55" rx="18" fill="#143957" stroke="#8ee9e5" strokeWidth="5"/>
      <circle cx="0" cy="54" r="18" fill="#56e7dc" opacity=".95"/>
      <circle cx="-6" cy="48" r="6" fill="#fff" opacity=".8"/>
      <path d="M-30 96 Q0 109 30 96" stroke="#678da4" strokeWidth="5" fill="none"/>
      <g transform="rotate(${armL} -65 18)">
        <path d="M-65 18 L-104 70" stroke="#7e9fb0" strokeWidth="23" strokeLinecap="round"/>
        <circle cx="-105" cy="73" r="17" fill="#efb56e" stroke="#ffe1a9" strokeWidth="5"/>
        <path d="M-113 73 l-9 8" stroke="#fff0c7" strokeWidth="4" strokeLinecap="round"/>
      </g>
      <g transform={`rotate(${armR} 65 18)`}>
        <path d={`M65 18 L104 ${rightHandY}`} stroke="#7e9fb0" strokeWidth="23" strokeLinecap="round"/>
        <circle cx="105" cy={rightHandY+3} r="18" fill="#efb56e" stroke="#ffe1a9" strokeWidth="5"/>
        <path d={`M105 ${rightHandY-5} l13 -7`} stroke="#fff0c7" strokeWidth="4" strokeLinecap="round"/>
      </g>
      <rect x="-86" y="-184" width="172" height="144" rx="54" fill="url(#headMetal)" stroke="#668ca1" strokeWidth="8"/>
      <path d="M-58 -176 Q-25 -198 18 -184" stroke="#fff" strokeWidth="9" opacity=".65" fill="none" strokeLinecap="round"/>
      <rect x="-67" y="-158" width="134" height="87" rx="31" fill="#102d4a" stroke="#8ce8e4" strokeWidth="5"/>
      <g fill="#6df5e9">
        <ellipse cx={-31+look} cy="-116" rx="15" ry={eyeH}/>
        <ellipse cx={31+look} cy="-116" rx="15" ry={eyeH}/>
      </g>
      <g fill="#fff" opacity=".85"><circle cx={-36+look} cy="-125" r="5"/><circle cx={26+look} cy="-125" r="5"/></g>
      <path d="M-23 -88 Q0 -76 23 -88" stroke="#72e6df" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M0 -184 L7 -221" stroke="#7596a8" strokeWidth="9" strokeLinecap="round"/>
      <circle cx="9" cy="-229" r="12" fill="#ffd36e" stroke="#fff0bd" strokeWidth="4"/>
      <path d="M-72 -35 Q-90 -23 -83 -4" stroke="#fff" strokeWidth="5" opacity=".45" fill="none"/>
    </g>
  </g>;
};

const Butterfly:React.FC<{frame:number}> = ({frame}) => {
  const x=ease(frame,225,299,640,470);
  const y=1110+Math.sin(frame*.28)*23;
  const flap=Math.sin(frame*.7)*24;
  return <g transform={`translate(${x} ${y}) rotate(-12)`}>
    <path d="M0 0 Q-32 -43 -56 -18 Q-65 8 -8 13Z" fill="#ffbd69" stroke="#fff0c5" strokeWidth="3" transform={`rotate(${flap} 0 0)`}/>
    <path d="M0 0 Q32 -43 56 -18 Q65 8 8 13Z" fill="#79e5db" stroke="#e6fffb" strokeWidth="3" transform={`rotate(${-flap} 0 0)`}/>
    <ellipse cx="0" cy="5" rx="6" ry="20" fill="#344b65"/>
    <path d="M-3 -10 Q-15 -31 -18 -34 M3 -10 Q15 -31 18 -34" stroke="#344b65" strokeWidth="2" fill="none"/>
  </g>;
};

const Cloud:React.FC<{x:number;y:number;s:number}> = ({x,y,s}) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity=".72">
  <ellipse cx="0" cy="25" rx="105" ry="40"/><circle cx="-45" cy="3" r="48"/><circle cx="20" cy="-12" r="66"/><circle cx="78" cy="10" r="43"/>
</g>;

const Meadow:React.FC<{frame:number}> = ({frame}) => <g>
  <path d="M0 1410 Q190 1260 400 1400 T1080 1350 L1080 1920 L0 1920Z" fill="#286d68"/>
  <path d="M0 1550 Q250 1370 510 1530 T1080 1460 L1080 1920 L0 1920Z" fill="#319b72"/>
  {Array.from({length:100},(_,i)=>{
    const x=(i*137)%1080,y=1570+(i*71)%300,s=10+(i%5)*3;
    return <path key={i} d={`M${x} ${y} q-12 -${s} -8 -${s*1.7} M${x} ${y} q10 -${s} 13 -${s*1.5}`} stroke="#a2e59a" strokeWidth="4" opacity=".7" fill="none"/>;
  })}
  {Array.from({length:18},(_,i)=>{
    const x=(i*193+frame*.15)%1080,y=1300+(i*83)%430;
    return <g key={i}><path d={`M${x} ${y} v-26`} stroke="#7bcf86" strokeWidth="4"/><circle cx={x} cy={y-30} r="8" fill={i%2?'#ffe5a0':'#f6b8c8'}/></g>;
  })}
</g>;

const Dust:React.FC<{frame:number;impact:number}> = ({frame,impact}) => <g>
  {Array.from({length:22},(_,i)=>{
    const age=frame-impact,angle=i*2.399,r=age*2.2+(i%4)*5;
    const x=540+Math.cos(angle)*r,y=1485+Math.sin(angle)*r*.38-age*1.2;
    const op=Math.max(0,1-age/30);
    return <circle key={i} cx={x} cy={y} r={3+(i%4)*2} fill="#fff0ce" opacity={op*.7}/>;
  })}
</g>;

const Title:React.FC<{frame:number;start:number;title:string;sub:string}> = ({frame,start,title,sub}) => {
  const opacity=smooth(frame,start,start+9);
  const lift=interpolate(frame,[start,start+12],[28,0],clamp);
  return <div style={{position:'absolute',top:125,left:55,right:55,textAlign:'center',opacity,transform:`translateY(${lift}px)`,padding:'24px 20px',borderRadius:30,background:'linear-gradient(135deg,rgba(5,25,48,.72),rgba(9,55,78,.42))',border:'1px solid rgba(172,244,245,.55)',boxShadow:'0 18px 60px rgba(0,0,0,.24)'}}>
    <div style={{fontFamily:'Arial,sans-serif',fontSize:52,fontWeight:900,letterSpacing:1,color:'#fff',textShadow:'0 4px 15px rgba(0,0,0,.55)'}}>{title}</div>
    <div style={{fontFamily:'Arial,sans-serif',fontSize:25,fontWeight:700,letterSpacing:2,color:'#9af4e8',marginTop:9}}>{sub}</div>
  </div>;
};

export const TinyRobotEarth:React.FC = () => {
  const f=useCurrentFrame();
  const s1=f<72,s2=f>=72&&f<150,s3=f>=150&&f<225,s4=f>=225;
  const fade=interpolate(f,[0,8,292,299],[0,1,1,0],clamp);
  const cam=s1?ease(f,0,71,1,1.07):s2?ease(f,72,149,1.08,1.16):s3?ease(f,150,224,1.12,1.02):ease(f,225,299,1,1.08);
  const robotMode=s1?'float':s2?'reach':s3?'land':f<260?'walk':'wave';
  const robotX=s1?ease(f,0,71,330,410):s2?540:540;
  const robotY=s1?1120:s2?ease(f,72,149,930,1110):s3?ease(f,150,190,1120,1030):1080;
  const robotScale=s1?1.02:s2?1.08:1.13;
  return <AbsoluteFill style={{background:'#081b38',overflow:'hidden',opacity:fade}}>
    <Audio src={staticFile('soundtrack.wav')} volume={0.95}/>
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',inset:0,transform:`scale(${cam})`}}>
      <defs>
        <linearGradient id="space" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#07142f"/><stop offset=".7" stopColor="#17436b"/><stop offset="1" stopColor="#3c7c98"/></linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#438dbb"/><stop offset=".55" stopColor="#b4dce4"/><stop offset="1" stopColor="#f5c99e"/></linearGradient>
        <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e58f78"/><stop offset=".6" stopColor="#f4c99a"/><stop offset="1" stopColor="#7ab99c"/></linearGradient>
        <linearGradient id="bodyMetal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".45" stopColor="#d9eaf0"/><stop offset="1" stopColor="#8daabd"/></linearGradient>
        <linearGradient id="headMetal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".55" stopColor="#d9eaf0"/><stop offset="1" stopColor="#86a9bd"/></linearGradient>
        <linearGradient id="metalDark" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b7d1dd"/><stop offset="1" stopColor="#56778f"/></linearGradient>
        <radialGradient id="planet"><stop stopColor="#69d5ee"/><stop offset=".72" stopColor="#1872bc"/><stop offset="1" stopColor="#092b61"/></radialGradient>
        <radialGradient id="halo"><stop stopColor="#8ceeff" stopOpacity=".5"/><stop offset="1" stopColor="#8ceeff" stopOpacity="0"/></radialGradient>
        <clipPath id="planetClip"><circle cx="0" cy="0" r="310"/></clipPath>
        <filter id="softGlow"><feGaussianBlur stdDeviation="18"/></filter>
      </defs>
      {s1&&<g>
        <rect width="1080" height="1920" fill="url(#space)"/>
        <Stars frame={f}/>
        <circle cx="825" cy="790" r="475" fill="url(#halo)"/>
        <g transform={`translate(${ease(f,0,71,830,760)} 790) scale(${ease(f,0,71,.78,1)})`}>
          <circle r="350" fill="url(#halo)" filter="url(#softGlow)"/>
          <circle r="310" fill="url(#planet)" stroke="#9aeaff" strokeWidth="8"/>
          <g clipPath="url(#planetClip)">
            <path d="M-270 -130 l80 -90 100 18 44 75 -48 64 -95 5 -40 68 -85 -34Z M30 -260 l130 40 50 90 -60 75 -70 -10 -40 -80Z M-20 20 l110 -65 105 50 30 110 -90 100 -95 -40 -40 -80Z" fill="#58c98c"/>
            <path d="M-300 130 Q-100 20 70 90 T340 130" fill="none" stroke="#d4fff0" strokeWidth="18" opacity=".35"/>
            <ellipse cx="120" cy="0" rx="180" ry="350" fill="#061d50" opacity=".28"/>
          </g>
          <path d="M-210 -200 Q-70 -290 60 -235" stroke="#fff" strokeWidth="18" opacity=".3" fill="none" strokeLinecap="round"/>
        </g>
        <g opacity=".65" stroke="#6ec9ff" strokeWidth="5">{[0,1,2,3].map(i=><path key={i} d={`M0 ${710+i*76} H230`} opacity={.6-i*.1}/>)}</g>
        <Robot frame={f} x={robotX} y={robotY} scale={robotScale} mode="float"/>
      </g>}
      {s2&&<g>
        <rect width="1080" height="1920" fill="url(#sky)"/>
        <circle cx="865" cy="320" r="230" fill="#ffe7ad" opacity=".6"/>
        <Cloud x={220-f*.5} y={550} s={1.25}/><Cloud x={900-f*.35} y={770} s={.9}/><Cloud x={280-f*.25} y={1050} s={1.5}/>
        <path d="M160 1920 L360 950 Q540 800 720 950 L920 1920Z" fill="#5c8291" opacity=".28"/>
        <path d="M0 1680 Q220 1530 430 1640 T1080 1600 L1080 1920H0Z" fill="#3f8b82" opacity=".35"/>
        <g transform="translate(540 1280)">
          <circle r="120" fill="#ffd78e" opacity=".16"/>
          <path d="M-210 -210 L-165 120 M210 -210 L165 120" stroke="#e4fbff" strokeWidth="12" opacity=".35"/>
        </g>
        <Robot frame={f} x={robotX} y={robotY} scale={robotScale} mode="reach"/>
        <g opacity={smooth(f,72,90)}><circle cx="540" cy="1270" r={18+smooth(f,72,149)*40} fill="none" stroke="#fff3be" strokeWidth="5" opacity=".6"/></g>
      </g>}
      {s3&&<g>
        <rect width="1080" height="1920" fill="url(#sunset)"/>
        <circle cx="540" cy="630" r="285" fill="#ffe3a8" opacity=".68"/>
        <Cloud x={150} y={870} s={1.0}/><Cloud x={910} y={970} s={.85}/>
        <path d="M0 1310 Q240 1180 470 1320 T1080 1260 L1080 1920H0Z" fill="#658f78"/>
        <Meadow frame={f}/>
        <Robot frame={f} x={540} y={robotY} scale={robotScale} mode="land"/>
        {f>=168&&f<204&&<Dust frame={f} impact={168}/>}
        {f>173&&<g opacity={smooth(f,173,195)}><path d="M350 1460 Q540 1430 730 1460" stroke="#fff4d6" strokeWidth="5" fill="none" opacity=".6"/></g>}
      </g>}
      {s4&&<g>
        <rect width="1080" height="1920" fill="url(#sunset)"/>
        <circle cx="540" cy="720" r="340" fill="#ffe6b5" opacity=".6"/>
        <path d="M0 1360 Q220 1190 470 1350 T1080 1300 L1080 1920H0Z" fill="#467f73"/>
        <Meadow frame={f}/>
        <Robot frame={f} x={540} y={1080} scale={1.14} mode={f<260?'walk':'wave'}/>
        <Butterfly frame={f}/>
        {Array.from({length:22},(_,i)=>{
          const x=(i*177+f*.65)%1080,y=1000+(i*91)%650;
          return <circle key={i} cx={x} cy={y} r={3+(i%3)*2} fill="#fff5ce" opacity={.3+.45*(.5+.5*pulse(f,55,i))}/>;
        })}
        <path d="M540 920 Q540 870 540 830" stroke="#fff5d8" strokeWidth="5" opacity=".18"/>
      </g>}
    </svg>
    {s1&&<Title frame={f} start={4} title="A TINY ROBOT." sub="A universe of firsts."/>}
    {s2&&<Title frame={f} start={77} title="HELLO, BLUE PLANET." sub="Curiosity: fully charged."/>}
    {s3&&<Title frame={f} start={155} title="ONE SMALL STEP..." sub="Landing confirmed. Wonder detected."/>}
    {s4&&<Title frame={f} start={231} title="HELLO, EARTH!" sub="The greatest discovery is a new beginning."/>}
    <div style={{position:'absolute',bottom:48,left:60,right:60,height:7,borderRadius:8,background:'rgba(255,255,255,.25)'}}>
      <div style={{width:`${f/299*100}%`,height:'100%',background:'#9af4e8',borderRadius:8,boxShadow:'0 0 14px #9af4e8'}}/>
    </div>
  </AbsoluteFill>;
};
