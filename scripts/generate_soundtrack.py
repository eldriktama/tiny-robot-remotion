"""Generate a 119.34-second original score and synced sound effects for Episode 01."""
import math, os, struct, wave
RATE=44100
DURATION=119.34
os.makedirs("public",exist_ok=True)
# All cue positions are frame-locked to the 30 fps Remotion timeline.
CUES=[
 (3.0,"ping"),(12.0,"whoosh"),(24.0,"pulse"),(39.0,"ping"),
 (55.0,"whoosh"),(70.0,"pulse"),(74.0,"riser"),(77.0,"impact"),
 (84.0,"voicebed"),(98.0,"sting"),(112.0,"chime")
]
def envelope(t,d,a=.01,decay=3):
 if t<0 or t>=d:return 0.0
 return min(1,t/max(a,.0001))*math.exp(-decay*t)*max(0,1-t/d)**.3
def fx(k,t):
 if k=="ping":
  e=envelope(t,.5,.002,4);return (math.sin(2*math.pi*980*t)+.35*math.sin(2*math.pi*1470*t))*.11*e
 if k=="whoosh":
  e=envelope(t,1.1,.12,1.5);return (math.sin(2*math.pi*51*t)*math.sin(2*math.pi*91*t)+.4*math.sin(2*math.pi*180*t))*.12*e
 if k=="pulse":
  e=envelope(t,.7,.01,3);return math.sin(2*math.pi*(65+10*math.sin(t*8))*t)*.16*e
 if k=="riser":
  e=envelope(t,2.4,.5,.3);return (math.sin(2*math.pi*(120+240*t)*t)+.3*math.sin(2*math.pi*55*t))*.09*e
 if k=="impact":
  e=envelope(t,.65,.001,7);return (math.sin(2*math.pi*48*t)+.3*math.sin(2*math.pi*130*t))*.24*e
 if k=="voicebed":
  e=envelope(t,1.5,.1,1.7);return (math.sin(2*math.pi*330*t)+.4*math.sin(2*math.pi*495*t))*.035*e
 if k=="sting":
  e=envelope(t,.8,.002,3);return (math.sin(2*math.pi*660*t)+.6*math.sin(2*math.pi*990*t))*.12*e
 if k=="chime":
  e=envelope(t,1.1,.002,2);return (math.sin(2*math.pi*1046.5*t)+.5*math.sin(2*math.pi*1568*t))*.09*e
 return 0
with wave.open("public/episode01-soundtrack.wav","wb") as out:
 out.setnchannels(2);out.setsampwidth(2);out.setframerate(RATE)
 block=bytearray()
 for n in range(int(RATE*DURATION)):
  t=n/RATE
  # Curious, lightly comic synth motif; tension grows around the eye reveal.
  beat=int(t*1.8); notes=[523.25,659.25,783.99,659.25,587.33,698.46,880.0,783.99]
  freq=notes[beat%len(notes)]
  phase=(t*1.8)%1
  motif=math.sin(2*math.pi*freq*t)*.065*min(1,phase*9)*max(0,1-phase)**.35
  pad=math.sin(2*math.pi*(freq/2)*t)*.035
  tension=.0
  if 72.0<t<84.0:tension=math.sin(2*math.pi*(90+(t-15)*35)*t)*.035
  music=motif+pad+tension
  effect=0.0
  for start,kind in CUES:
   age=t-start
   if 0<=age<2.5:effect+=fx(kind,age)
  # Duck score briefly at the reveal impact and final sting.
  duck=.38 if 76.8<=t<77.4 or 83.5<=t<85.0 else 1.0
  left=max(-.85,min(.85,music*duck+effect))
  right=max(-.85,min(.85,music*duck+effect*.94))
  block.extend(struct.pack("<hh",int(left*32767),int(right*32767)))
  if len(block)>=65536:out.writeframesraw(block);block.clear()
 if block:out.writeframesraw(block)
