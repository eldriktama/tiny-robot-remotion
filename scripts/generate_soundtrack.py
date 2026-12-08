"""Create a 10-second stereo score with frame-locked synthetic Foley cues.
No external samples or paid assets are required.
"""
import math
import os
import struct
import wave

RATE = 44100
DURATION = 10.0
TOTAL = int(RATE * DURATION)
os.makedirs("public", exist_ok=True)

# Cue times are locked to the Remotion master timeline at 30 fps:
# power_on f=10, button f=84, descent f=112, landing f=168,
# hatch f=184, first_step f=211, butterfly f=252, final_chime f=282.
CUES = [
    (10 / 30, "power"),
    (84 / 30, "click"),
    (112 / 30, "whoosh"),
    (168 / 30, "impact"),
    (184 / 30, "hiss"),
    (211 / 30, "step"),
    (252 / 30, "chime"),
    (282 / 30, "chime"),
]

def env(t, length, attack=0.01, decay=0.0):
    if t < 0 or t >= length:
        return 0.0
    a = min(1.0, t / max(attack, 1e-4))
    d = math.exp(-decay * t) if decay else 1.0
    return a * d * max(0.0, 1.0 - t / length) ** 0.35

def cue_sample(kind, t):
    if kind == "power":
        e = env(t, 0.75, 0.03, 2.1)
        return (math.sin(2*math.pi*(360 + 620*t)*t) * 0.12
                + math.sin(2*math.pi*880*t) * 0.045) * e
    if kind == "click":
        e = env(t, 0.12, 0.001, 16)
        return (math.sin(2*math.pi*(1500 - 600*t)*t) * 0.16
                + math.sin(2*math.pi*90*t) * 0.035) * e
    if kind == "whoosh":
        e = env(t, 1.15, 0.15, 1.2)
        noise = math.sin(2*math.pi*37*t) * math.sin(2*math.pi*83*t)
        return (noise * 0.10 + math.sin(2*math.pi*(180+120*t)*t)*0.05) * e
    if kind == "impact":
        e = env(t, 0.55, 0.001, 8)
        low = math.sin(2*math.pi*58*t) * 0.27
        grit = math.sin(2*math.pi*137*t) * 0.07
        return (low + grit) * e
    if kind == "hiss":
        e = env(t, 0.62, 0.03, 2.8)
        noise = math.sin(2*math.pi*113*t) * math.sin(2*math.pi*257*t)
        return noise * 0.095 * e
    if kind == "step":
        e = env(t, 0.20, 0.001, 14)
        return (math.sin(2*math.pi*82*t) * 0.14
                + math.sin(2*math.pi*165*t) * 0.045) * e
    if kind == "chime":
        e = env(t, 1.0, 0.003, 2.0)
        return (math.sin(2*math.pi*1046.5*t) * 0.095
                + math.sin(2*math.pi*1568*t) * 0.035
                + math.sin(2*math.pi*2093*t) * 0.018) * e
    return 0.0

notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25,
         587.33, 698.46, 880.0, 1046.5, 880.0, 698.46]

with wave.open("public/soundtrack.wav", "wb") as out:
    out.setnchannels(2)
    out.setsampwidth(2)
    out.setframerate(RATE)
    block = bytearray()
    for n in range(TOTAL):
        t = n / RATE
        beat = int(t * 2.4)
        freq = notes[beat % len(notes)]
        local = (t * 2.4) % 1.0
        note_env = min(1.0, local * 12) * max(0.0, 1.0 - local) ** 0.4
        melody = math.sin(2*math.pi*freq*t) * 0.105 * note_env
        bass = math.sin(2*math.pi*(freq/4)*t) * 0.045
        pad = math.sin(2*math.pi*(freq*1.5)*t) * 0.022
        music = melody + bass + pad
        fx = 0.0
        pan = 0.0
        for start, kind in CUES:
            age = t - start
            if 0 <= age < 1.2:
                value = cue_sample(kind, age)
                fx += value
                if kind in ("click", "step"):
                    pan += 0.22
                elif kind == "chime":
                    pan -= 0.18
        # Gentle sidechain-style score dip around transient Foley cues.
        duck = 1.0
        for start, kind in CUES:
            age = t - start
            if 0 <= age < 0.28 and kind in ("impact", "click", "step"):
                duck = min(duck, 0.72 + 0.28 * (age / 0.28))
        left = max(-0.92, min(0.92, music * duck + fx * (1.0 - pan * 0.25)))
        right = max(-0.92, min(0.92, music * duck + fx * (1.0 + pan * 0.25)))
        block.extend(struct.pack("<hh", int(left * 32767), int(right * 32767)))
        if len(block) >= 65536:
            out.writeframesraw(block)
            block.clear()
    if block:
        out.writeframesraw(block)
