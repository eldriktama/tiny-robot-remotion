import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';

const W = 1080;
const H = 1920;
const clamp = (v:number,a=0,b=1) => Math.max(a,Math.min(b,v));
const ease = (f:number,a:number,b:number) => Easing.out(Easing.cubic)(clamp((f-a)/(b-a)));
const move = (f:number,a:number,b:number,x:number,y:number) => interpolate(ease(f,a,b),[0,1],[x,y]);
const pulse = (f:number,period=30) => Math.sin((f/period)*Math.PI*2);
const grass = Array.from({length:42},(_,i)=>({x:(i*257+53)%1120-20,h:55+(i*43)%130,w:8+(i*7)%10,phase:i*1.7}));

const Grass:React.FC<{f:number;start:number;end:number;cut:boolean}> = ({f,start,end,cut}) => {
  const progress = ease(f,start,end);
  return <g>
    {grass.map((g,i)=>{
      const fallen = cut && progress>0.03 && g.x<180+progress*760;
      const bend = Math.sin(f*.08+g.phase)*8;
      const height = fallen ? g.h*.12 : g.h;
      return <g key={i} transform={`translate(${g.x} 1510) rotate(${fallen?72: bend} 0 0)`} opacity={fallen?.28:1}>
        <path d={`M0 0 Q${g.w*.5} -${height*.55} ${bend} -${height}`} fill="none" stroke={i%3===0?'#a8ef70':i%2===0?'#62c95c':'#37a85e'} strokeWidth={g.w} strokeLinecap="round"/>
        <path d={`M0 0 Q${-g.w} -${height*.45} ${-g.w*.7} -${height*.75}`} fill="none" stroke="#238c55" strokeWidth={g.w*.55} strokeLinecap="round"/>
      </g>;
    })}
  </g>;
};

const Robot:React.FC<{f:number;x:number;y:number;scale?:number;chomp?:boolean;happy?:boolean}> = ({f,x,y,scale=1,chomp=false,happy=false}) => {
  const bob = Math.sin(f*.16)*7;
  const wheel = f*5;
  const mouth = chomp ? 14+Math.abs(Math.sin(f*.8))*20 : happy ? 5 : 11;
  return <g transform={`translate(${x} ${y+bob}) scale(${scale})`}>
    <ellipse cx="0" cy="245" rx="190" ry="30" fill="#082a32" opacity=".2"/>
    {/* caterpillar tracks */}
    <rect x="-174" y="145" width="348" height="108" rx="48" fill="url(#trackMetal)" stroke="#9bb6ad" strokeWidth="9"/>
    <rect x="-157" y="159" width="314" height="79" rx="35" fill="#172b33"/>
    {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${-126+i*31} 198)`}>
      <circle r="21" fill="#718a83" stroke="#c6d9c8" strokeWidth="5"/>
      <circle r="8" fill="#263e42"/>
      <path d={`M0 -15 L0 15 M-15 0 H15`} stroke="#9bb7a9" strokeWidth="3" transform={`rotate(${wheel+i*20})`}/>
    </g>)}
    {/* mower deck */}
    <path d="M-190 130 Q-188 95 -150 91 H150 Q188 95 190 130 L176 170 H-176Z" fill="#f1f6e8" stroke="#a6bcae" strokeWidth="8"/>
    <path d="M-165 128 H165" stroke="#ffb64d" strokeWidth="12" strokeLinecap="round"/>
    <circle cx="0" cy="143" r="25" fill="#f5a33d" stroke="#fff0c9" strokeWidth="7"/>
    <path d={`M-13 143 Q0 ${143+(chomp?25:13)} 13 143`} stroke="#6d431f" strokeWidth="5" fill="none"/>
    {/* body */}
    <path d="M-145 105 Q-155 45 -112 5 Q-75 -28 0 -25 Q75 -28 112 5 Q155 45 145 105 L120 145 H-120Z" fill="url(#robotBody)" stroke="#9fb7ac" strokeWidth="9"/>
    <path d="M-103 13 Q-65 -15 0 -12 Q65 -15 103 13" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round"/>
    <rect x="-105" y="20" width="210" height="82" rx="36" fill="#15323a" stroke="#3b7770" strokeWidth="7"/>
    <ellipse cx="-46" cy="58" rx="34" ry="36" fill="url(#sensorGlow)"/><ellipse cx="-46" cy="58" rx="22" ry="24" fill="#80f1dd"/>
    <ellipse cx="46" cy="58" rx="34" ry="36" fill="url(#sensorGlow)"/><ellipse cx="46" cy="58" rx="22" ry="24" fill="#80f1dd"/>
    <circle cx="-53" cy="48" r="7" fill="#fff"/><circle cx="39" cy="48" r="7" fill="#fff"/>
    <path d={happy?'M-28 82 Q0 103 28 82':`M-25 82 Q0 ${82+mouth} 25 82`} stroke="#80f1dd" strokeWidth="6" fill="none" strokeLinecap="round"/>
    {/* side arms / sensors */}
    <path d="M-138 65 Q-190 82 -188 125" stroke="#9eb8ac" strokeWidth="24" fill="none" strokeLinecap="round"/>
    <circle cx="-188" cy="126" r="18" fill="#ffb54d" stroke="#fff0d2" strokeWidth="5"/>
    <path d="M138 65 Q190 82 188 125" stroke="#9eb8ac" strokeWidth="24" fill="none" strokeLinecap="round"/>
    <circle cx="188" cy="126" r="18" fill="#ffb54d" stroke="#fff0d2" strokeWidth="5"/>
    {/* top sensor */}
    <path d="M0 -25 V-70" stroke="#9db7aa" strokeWidth="11" strokeLinecap="round"/>
    <circle cx="0" cy="-80" r="18" fill="#ffb54d" stroke="#fff0d2" strokeWidth="6"/>
    <path d="M-90 113 H90" stroke="#67b978" strokeWidth="7" strokeLinecap="round"/>
    <text x="0" y="-1" textAnchor="middle" fontSize="17" fontWeight="900" fill="#254a45" letterSpacing="3">MOW-BOT 01</text>
  </g>;
};

const Sparkles:React.FC<{f:number}> = ({f}) => <g>
  {Array.from({length:24},(_,i)=>{
    const x=(i*173+f*(.8+i%3*.25))%1080;
    const y=(i*239+Math.sin(f*.04+i)*28)%1700;
    const r=2+(i%4)*1.5;
    return <g key={i} transform={`translate(${x} ${y})`} opacity={.25+.5*(.5+.5*pulse(f+i,38))}>
      <path d={`M0 -${r*2} V${r*2} M-${r*2} 0 H${r*2}`} stroke="#fff4c6" strokeWidth="3" strokeLinecap="round"/>
    </g>;
  })}
</g>;

const SceneTitle:React.FC<{f:number;from:number;to:number;eyebrow:string;title:string;sub:string}> = ({f,from,to,eyebrow,title,sub}) => {
  const opacity=ease(f,from,from+16)*(1-ease(f,to-18,to));
  const y=interpolate(ease(f,from,from+22),[0,1],[45,0]);
  return <g opacity={opacity} transform={`translate(0 ${y})`}>
    <text x="540" y="235" textAnchor="middle" fontSize="27" fontWeight="800" letterSpacing="9" fill="#a9edcf">{eyebrow}</text>
    <text x="540" y="330" textAnchor="middle" fontSize={title.length>15?54:title.length>11?62:70} fontWeight="1000" letterSpacing="-1.5" fill="#f8ffe9" textLength={title.length>15?850:undefined} lengthAdjust="spacingAndGlyphs">{title}</text>
    <text x="540" y="390" textAnchor="middle" fontSize={sub.length>32?23:26} fontWeight="600" fill="#b9d9c8" textLength={sub.length>32?850:undefined} lengthAdjust="spacingAndGlyphs">{sub}</text>
  </g>;
};

export const GrassEaterRobot:React.FC = () => {
  const f=useCurrentFrame();
  const scene=f<150?0:f<300?1:f<510?2:f<690?3:f<810?4:5;
  const intro=1-ease(f,0,35);
  const robotX=scene===0?move(f,30,130,1320,540):scene===1?move(f,150,250,540,540):scene===2?540:scene===3?move(f,510,675,540,860):scene===4?540:540;
  const robotScale=scene===0?1:scene===1?.92:scene===2?1.08:scene===3?1.05:scene===4?.95:1;
  const robotY=scene<2?1190:scene===2?1150:scene===3?1190:scene===4?1210:1150;
  // Cinematic virtual camera: dolly-in, low-angle hero framing, tracking and overhead reveal.
  const camZoom=scene===0?interpolate(f,[0,145],[1.02,1.12]):scene===1?interpolate(f,[150,295],[1.16,1.34]):scene===2?interpolate(f,[300,505],[1.30,1.12]):scene===3?interpolate(f,[510,690],[1.08,1.20]):scene===4?interpolate(f,[690,810],[1.05,1.14]):interpolate(f,[810,899],[1.10,1.02]);
  const camX=scene===0?interpolate(f,[0,145],[-35,25]):scene===1?interpolate(f,[150,295],[20,-15]):scene===2?interpolate(f,[300,505],[-28,18]):scene===3?interpolate(f,[510,690],[35,-35]):scene===4?interpolate(f,[690,810],[-10,10]):0;
  const camY=scene===1?interpolate(f,[150,295],[18,-20]):scene===2?interpolate(f,[300,505],[-20,35]):scene===3?interpolate(f,[510,690],[15,-18]):0;
  const camRoll=scene===1?interpolate(f,[150,220,295],[-1.4,0,1.1]):scene===2?interpolate(f,[300,400,505],[1.2,0,-1.0]):0;
  const cameraTransform=`translate(${540+camX} ${960+camY}) rotate(${camRoll}) scale(${camZoom}) translate(-540 -960)`;
  const chomp=scene===2 || (scene===3 && f<640);
  const cut=scene>=2;
  const lawnProgress=ease(f,510,690);
  const bgShift=interpolate(f,[0,899],[0,80]);
  const vignette=scene===5?ease(f,810,860):0;
  return <AbsoluteFill style={{background:'#102f35',fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position:'absolute'}}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#153c46"/><stop offset=".55" stopColor="#36775f"/><stop offset="1" stopColor="#a7c77c"/></linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#80bf62"/><stop offset="1" stopColor="#2b8756"/></linearGradient>
        <radialGradient id="sun"><stop stopColor="#fff3b4" stopOpacity=".9"/><stop offset="1" stopColor="#fff3b4" stopOpacity="0"/></radialGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="24"/></filter>
        <filter id="robotShadow" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="18" result="blur"/><feOffset dy="22" result="offset"/><feComponentTransfer><feFuncA type="linear" slope=".34"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <linearGradient id="lensShade" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#071c26" stopOpacity=".24"/><stop offset=".35" stopColor="#071c26" stopOpacity="0"/><stop offset="1" stopColor="#071c26" stopOpacity=".2"/></linearGradient><linearGradient id="robotBody" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffffff"/><stop offset=".38" stopColor="#e8f4e9"/><stop offset="1" stopColor="#9fb9ad"/></linearGradient><linearGradient id="trackMetal" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#526d70"/><stop offset=".5" stopColor="#1b3037"/><stop offset="1" stopColor="#101f27"/></linearGradient><radialGradient id="sensorGlow"><stop stopColor="#bafff1" stopOpacity=".9"/><stop offset="1" stopColor="#6cebd2" stopOpacity="0"/></radialGradient>
      </defs>
      <g transform={cameraTransform}>
      <rect width="1080" height="1920" fill="url(#sky)"/>
      <circle cx="850" cy="540" r="300" fill="url(#sun)"/>
      <circle cx="850" cy="540" r="88" fill="#ffe8a1" opacity=".75"/>
      {/* distant garden */}
      <path d="M0 900 Q200 800 400 900 T800 870 T1080 900 V1920 H0Z" fill="#4d9666"/>
      {Array.from({length:8},(_,i)=><g key={i} transform={`translate(${i*160-30} 890)`}>
        <rect x="-12" y="-110" width="24" height="160" rx="12" fill="#785a43"/>
        <circle cx="0" cy="-150" r="88" fill={i%2?'#397c59':'#438b5d'}/>
        <circle cx="-35" cy="-170" r="38" fill="#6fa66b" opacity=".55"/>
      </g>)}
      <path d="M0 1100 Q300 1000 550 1090 T1080 1050 V1920 H0Z" fill="url(#ground)"/>
      {/* lawn mowing stripes */}
      {Array.from({length:7},(_,i)=><path key={i} d={`M${-220+i*220} 1090 L${-70+i*220} 1920 H${70+i*220} L${-80+i*220} 1090Z`} fill="#b7df81" opacity={scene>=3?(.06+lawnProgress*.18):.04}/>)}
      <Grass f={f} start={500} end={690} cut={cut}/>
      {/* floating grass being eaten */}
      {scene===2&&Array.from({length:18},(_,i)=>{
        const p=clamp((f-300)/200);
        const x=interpolate(p,[0,1],[100+(i*79)%880,540]);
        const y=interpolate(p,[0,1],[980+(i*37)%450,1300]);
        return <path key={i} d="M0 0 Q12 -18 5 -36" transform={`translate(${x} ${y}) rotate(${i*37+f*4}) scale(${1-p*.65})`} stroke="#b6ef72" strokeWidth="9" strokeLinecap="round" fill="none" opacity={1-p*.75}/>;
      })}
      <Sparkles f={f}/>
      {/* scene-specific robot spotlight */}
      {scene===2&&<g opacity={.5}><circle cx="540" cy="1170" r={300+Math.sin(f*.12)*14} fill="none" stroke="#e8ffc1" strokeWidth="5" strokeDasharray="12 22"/><path d={`M220 ${1110+Math.sin(f*.1)*20} H860`} stroke="#fff4c6" strokeWidth="5"/></g>}
      <g filter="url(#robotShadow)"><Robot f={f} x={robotX} y={robotY} scale={robotScale} chomp={chomp} happy={scene>=4}/></g>
      {scene===1&&<g opacity={ease(f,175,200)}><circle cx="540" cy="1190" r="290" fill="none" stroke="#d7ff9e" strokeWidth="5" strokeDasharray="16 18"/><path d={`M250 ${930+((f-175)*18)%520} H830`} stroke="#baffed" strokeWidth="8" opacity=".9"/><path d="M250 1190 H830 M540 900 V1470" stroke="#d7ff9e" strokeWidth="4" opacity=".45"/><circle cx="540" cy="1190" r="330" fill="none" stroke="#8cebd2" strokeWidth="2" opacity=".4"/></g>}
      {scene===3&&<g opacity={ease(f,520,540)}><path d="M130 1460 Q540 1380 950 1460" fill="none" stroke="#f3ffd4" strokeWidth="8" strokeDasharray="18 18"/><text x="540" y="1570" textAnchor="middle" fill="#fff6ce" fontSize="28" fontWeight="800" letterSpacing="6">AUTO-MOW MODE</text></g>}
      {scene===4&&<g opacity={ease(f,690,720)}><path d="M140 1500 Q540 1430 940 1500" stroke="#e9ffd1" strokeWidth="7" fill="none"/><path d="M170 1570 H910" stroke="#e9ffd1" strokeWidth="4" strokeDasharray="12 16" opacity=".6"/></g>}
      </g>
      <rect width="1080" height="1920" fill="#092d31" opacity={vignette*.22}/>
      {/* framing */}
      <rect width="1080" height="1920" fill="url(#lensShade)" pointerEvents="none"/>
      <path d="M44 80 H155 M44 80 V190 M1036 80 H925 M1036 80 V190" stroke="#e9f5cf" strokeWidth="5" opacity=".38" fill="none"/>
    </svg>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}>
      <SceneTitle f={f} from={0} to={145} eyebrow="KENALAN DULU" title="RUMPUT LIAR?" sub="Tenang. Ada yang siap melahapnya."/>
      <SceneTitle f={f} from={150} to={295} eyebrow="INI DIA" title="MOW-BOT 01" sub="Robot pemakan rumput otomatis."/>
      <SceneTitle f={f} from={300} to={505} eyebrow="SENSOR AKTIF" title="DETEKSI… KUNYAH!" sub="Rumput masuk. Halaman jadi lega."/>
      <SceneTitle f={f} from={510} to={685} eyebrow="MODE OTOMATIS" title="POTONG RAPI" sub="Jalan sendiri, hasilnya presisi."/>
      <SceneTitle f={f} from={690} to={805} eyebrow="HASILNYA" title="HALAMAN AUTO CAKEP" sub="Rumput rapi, waktumu kembali."/>
      <g opacity={ease(f,810,840)*(1-ease(f,895,899))}>
        <text x="540" y="235" textAnchor="middle" fill="#bdf0c8" fontSize="28" fontWeight="900" letterSpacing="10">MOW-BOT PRESENTS</text>
        <text x="540" y="365" textAnchor="middle" fill="#f7ffe7" fontSize="82" fontWeight="1000" textLength="850" lengthAdjust="spacingAndGlyphs">MAKAN RUMPUT.</text>
        <text x="540" y="455" textAnchor="middle" fill="#f7ffe7" fontSize="82" fontWeight="1000" textLength="850" lengthAdjust="spacingAndGlyphs">BUKAN WAKTU.</text>
        <rect x="290" y="525" width="500" height="70" rx="35" fill="#ffbd57"/>
        <text x="540" y="571" textAnchor="middle" fill="#28483e" fontSize="25" fontWeight="1000" letterSpacing="2">MOW-BOT 01 • SMART LAWN</text>
        <text x="540" y="1650" textAnchor="middle" fill="#f7ffe7" fontSize="22" fontWeight="700" letterSpacing="1.5" textLength="900" lengthAdjust="spacingAndGlyphs">LEBIH BANYAK SANTAI. LEBIH SEDIKIT POTONG RUMPUT.</text>
      </g>
      <g opacity={ease(f,0,25)}><text x="540" y="1710" textAnchor="middle" fill="#e8f4d7" fontSize="22" fontWeight="800" letterSpacing="6">ROBOTIC LAWN CARE • 2026</text></g>
    </svg>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position:"absolute",pointerEvents:"none",filter:"blur(10px)",opacity:.32}}><g transform={"translate("+(-((f*2.2)%180))+" 0)"}>{Array.from({length:9},(_,i)=><path key={i} d={"M"+(i*150-40)+" 1920 Q"+(i*150+15)+" 1780 "+(i*150+65)+" 1690 Q"+(i*150+95)+" 1840 "+(i*150+130)+" 1920Z"} fill={i%2?"#1b7048":"#73bd54"}/>)}</g></svg>\n    <Audio src={staticFile("mowbot-soundtrack.wav")} volume={0.82}/>\n    <AbsoluteFill style={{pointerEvents:'none',opacity:.15,backgroundImage:'radial-gradient(rgba(255,255,255,.4) .8px, transparent .8px)',backgroundSize:'9px 9px',mixBlendMode:'soft-light'}}/>
    <div style={{position:'absolute',left:64,right:64,bottom:110,height:7,background:'rgba(245,255,225,.25)',borderRadius:8}}>
      <div style={{height:'100%',width:`${f/899*100}%`,background:'#ffe29b',borderRadius:8}}/>
    </div>
  </AbsoluteFill>;
};
