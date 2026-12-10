#!/usr/bin/env python3
"""Generate an original, deterministic 30-second MOW-BOT sound bed (no external assets)."""
import math, os, random, wave
from array import array

SR = 44100
DURATION = 30.0
N = int(SR * DURATION)
mix = array('f', [0.0]) * N
rng = random.Random(20261210)

def add_tone(start, dur, freq, amp, wave_type="sine", end_freq=None, attack=0.02, release=0.18, vibrato=0.0):
    a = max(0, int(start * SR)); b = min(N, int((start + dur) * SR))
    if b <= a: return
    for i in range(a, b):
        t = (i-a)/SR
        env = min(1.0, t/max(attack, 0.001), (dur-t)/max(release, 0.001))
        env = max(0.0, env)
        p = t/dur
        hz = freq + ((end_freq-freq)*p if end_freq is not None else 0)
        hz *= 1 + vibrato*math.sin(2*math.pi*5.1*t)
        phase = 2*math.pi*hz*t
        if wave_type == "square":
            v = 1.0 if math.sin(phase) >= 0 else -1.0
        elif wave_type == "triangle":
            v = 2/math.pi*math.asin(math.sin(phase))
        else:
            v = math.sin(phase)
        mix[i] += amp * env * v

def add_noise(start, dur, amp, attack=0.01, release=0.2, color="white"):
    a=max(0,int(start*SR)); b=min(N,int((start+dur)*SR))
    prev=0.0
    for i in range(a,b):
        t=(i-a)/SR
        env=min(1.0,t/max(attack,.001),(dur-t)/max(release,.001))
        raw=rng.uniform(-1,1)
        if color=="soft":
            prev=prev*.94+raw*.06
            raw=prev*3
        mix[i]+=amp*max(0,env)*raw

# Soft outdoor ambience and an original warm, minimal musical bed.
add_noise(0,30,0.012,0.8,1.5,"soft")
for t in (2.4, 8.8, 19.1, 25.7):
    add_tone(t,0.24,1850,0.035,"sine",end_freq=1250,attack=.01,release=.18)
# Four gentle chord pads: C, Am, F, G.
chords=[(0.0,(261.63,329.63,392.00)),(7.5,(220.00,261.63,329.63)),(15.0,(174.61,220.00,261.63)),(22.5,(196.00,246.94,293.66))]
for start, notes in chords:
    for hz in notes:
        add_tone(start,7.8,hz,0.018,"sine",attack=1.0,release=1.2,vibrato=.002)
# Servo wake-up and sensor sweep.
add_tone(4.9,.75,190,.12,"triangle",end_freq=620,attack=.03,release=.22)
add_tone(5.55,.45,740,.07,"sine",end_freq=1080,attack=.02,release=.2)
for t in (9.6,10.25,10.9):
    add_tone(t,.32,1180,.065,"sine",end_freq=680,attack=.01,release=.12)
# Grass ingestion: airy suction + soft crunchy transients.
add_noise(11.7,4.6,.045,.12,.35,"white")
for t in (12.0,12.55,13.1,13.7,14.25,14.85,15.4,16.0):
    add_noise(t,.18,.10,.008,.12,"white")
    add_tone(t,.19,125,.045,"triangle",end_freq=75,attack=.005,release=.11)
# Mower motor spools up, holds, then powers down.
add_tone(17.0,6.4,78,.075,"triangle",end_freq=105,attack=.6,release=.8,vibrato=.018)
add_tone(17.0,6.4,156,.035,"sine",end_freq=210,attack=.8,release=.9,vibrato=.012)
add_noise(17.3,5.7,.022,.5,.8,"soft")
# Whoosh accents at editorial transitions.
for t in (0.0,4.7,9.4,16.7,23.0,27.0):
    add_noise(t,.65,.055,.03,.48,"white")
    add_tone(t,.55,520,.025,"sine",end_freq=150,attack=.02,release=.4)
# End-card sparkle and resolving chime.
for hz, delay in ((659.25,27.15),(783.99,27.38),(987.77,27.62),(1318.5,27.88)):
    add_tone(delay,1.05,hz,.045,"sine",attack=.01,release=.85)
# Normalize with headroom and encode stereo 16-bit PCM.
peak=max(abs(x) for x in mix) or 1.0
gain=min(.88,.88/peak)
os.makedirs("public",exist_ok=True)
out=array('h')
for x in mix:
    s=int(max(-1,min(1,x*gain))*32767)
    out.append(s); out.append(s)
with wave.open("public/mowbot-soundtrack.wav","wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print(f"Generated public/mowbot-soundtrack.wav ({DURATION:.1f}s, stereo, {SR} Hz)")
