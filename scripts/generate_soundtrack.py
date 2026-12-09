"""Generate an original evolving 119.34-second score and frame-locked SFX for Episode 01."""
import math, os, struct, wave
RATE=44100
DURATION=119.34
os.makedirs("public",exist_ok=True)

# Timed to the 30 fps visual sequence. All sounds are synthesized locally.
CUES=[
 (2.2,"ping"),(8.5,"ui"),(16.0,"whoosh"),(25.0,"ping"),
 (34.0,"pulse"),(45.0,"footstep"),(57.0,"whoosh"),
 (66.0,"rumble"),(70.0,"riser"),(74.0,"impact"),
 (78.0,"debris"),(84.0,"voicebed"),(99.0,"sting"),(112.0,"chime")
]

def env(t,d,attack=.01,decay=3.0):
    if t<0 or t>=d:return 0.0
    return min(1.0,t/max(attack,.0001))*math.exp(-decay*t)*max(0.0,1-t/d)**.25

def fx(kind,t):
    if kind=="ping":
        e=env(t,.65,.002,3.5)
        return (math.sin(2*math.pi*1046*t)+.42*math.sin(2*math.pi*1568*t))* .10*e
    if kind=="ui":
        e=env(t,.22,.001,10)
        return (math.sin(2*math.pi*1320*t)+.2*math.sin(2*math.pi*1980*t))*.08*e
    if kind=="whoosh":
        e=env(t,1.25,.18,1.2)
        noise=(math.sin(2*math.pi*73*t)*math.sin(2*math.pi*119*t)+.35*math.sin(2*math.pi*211*t))
        return noise*.12*e
    if kind=="pulse":
        e=env(t,.85,.01,2.6)
        return math.sin(2*math.pi*(58+12*math.sin(t*7))*t)*.15*e
    if kind=="footstep":
        e=env(t,.24,.002,12)
        return (math.sin(2*math.pi*72*t)+.25*math.sin(2*math.pi*145*t))*.13*e
    if kind=="rumble":
        e=env(t,2.8,.4,.35)
        return (math.sin(2*math.pi*37*t)+.35*math.sin(2*math.pi*54*t)+.15*math.sin(2*math.pi*83*t))*.13*e
    if kind=="riser":
        e=env(t,3.2,.65,.12)
        return (math.sin(2*math.pi*(105+190*t)*t)+.25*math.sin(2*math.pi*52*t))*.085*e
    if kind=="impact":
        e=env(t,.72,.001,6.5)
        return (math.sin(2*math.pi*43*t)+.45*math.sin(2*math.pi*91*t)+.15*math.sin(2*math.pi*170*t))*.25*e
    if kind=="debris":
        e=env(t,1.0,.002,4.0)
        return (math.sin(2*math.pi*740*t)+.4*math.sin(2*math.pi*1110*t))*.055*e
    if kind=="voicebed":
        e=env(t,1.7,.15,1.2)
        return (math.sin(2*math.pi*293.66*t)+.5*math.sin(2*math.pi*440*t))*.045*e
    if kind=="sting":
        e=env(t,.9,.002,2.7)
        return (math.sin(2*math.pi*587.33*t)+.55*math.sin(2*math.pi*880*t))*.11*e
    if kind=="chime":
        e=env(t,1.4,.002,1.9)
        return (math.sin(2*math.pi*1046.5*t)+.45*math.sin(2*math.pi*1568*t))*.085*e
    return 0.0

# Harmonic color evolves by story section: curious -> mysterious -> tense -> warm -> playful.
SECTIONS=[
    (0,25, [261.63,329.63,392.00,493.88]),
    (25,52,[220.00,261.63,329.63,392.00]),
    (52,70,[196.00,246.94,293.66,369.99]),
    (70,84,[174.61,207.65,261.63,311.13]),
    (84,105,[293.66,349.23,440.00,523.25]),
    (105,119.34,[261.63,329.63,392.00,523.25]),
]

def score(t):
    section=SECTIONS[-1]
    for item in SECTIONS:
        if item[0] <= t < item[1]:
            section=item;break
    start,end,chord=section
    local=t-start
    beat=local*.82
    idx=int(beat)%4
    freq=chord[idx]
    beat_phase=beat%1.0
    pluck=math.sin(2*math.pi*freq*t)*.052*math.exp(-4.2*beat_phase)
    shimmer=math.sin(2*math.pi*(freq*2.01)*t)*.012*math.exp(-6.0*beat_phase)
    pad=sum(math.sin(2*math.pi*(n/2)*t + i*.22) for i,n in enumerate(chord))*.010
    bass=math.sin(2*math.pi*(chord[0]/2)*t)*.025*(.5+.5*math.sin(2*math.pi*.41*t))
    if 52<=t<70:
        tension=math.sin(2*math.pi*(chord[0]*1.5 + (t-52)*1.8)*t)*.018
    elif 70<=t<84:
        rise=(t-70)/14
        tension=math.sin(2*math.pi*(110+rise*210)*t)*(.018+.026*rise)
    else:
        tension=0.0
    if 84<=t<105:
        pad += math.sin(2*math.pi*chord[2]*.5*t)*.012
    if 105<=t:
        pluck*=1.18
    return pluck+shimmer+pad+bass+tension

with wave.open("public/episode01-soundtrack.wav","wb") as out:
    out.setnchannels(2);out.setsampwidth(2);out.setframerate(RATE)
    block=bytearray()
    for n in range(int(RATE*DURATION)):
        t=n/RATE
        music=score(t)
        effect=0.0
        for start,kind in CUES:
            age=t-start
            if 0<=age<3.3:effect+=fx(kind,age)
        # Leave a deliberate pocket around the eye-opening hit.
        duck=.30 if 73.85<=t<74.65 else (.55 if 83.7<=t<85.0 else 1.0)
        left=max(-.82,min(.82,music*duck+effect))
        right=max(-.82,min(.82,music*duck+effect*.94))
        block.extend(struct.pack("<hh",int(left*32767),int(right*32767)))
        if len(block)>=65536:
            out.writeframesraw(block);block.clear()
    if block:out.writeframesraw(block)
