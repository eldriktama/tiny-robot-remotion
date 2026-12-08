import math, wave, struct, os

os.makedirs("public", exist_ok=True)
rate = 44100
duration = 10
notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 698.46, 880, 1046.5, 880, 698.46]
with wave.open("public/soundtrack.wav", "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(rate)
    frames = []
    for n in range(rate * duration):
        t = n / rate
        beat = int(t * 2.4)
        freq = notes[beat % len(notes)]
        local = (t * 2.4) % 1
        env = min(1, local * 12) * max(0, 1 - local) ** 0.4
        melody = math.sin(2 * math.pi * freq * t) * 0.12 * env
        bass = math.sin(2 * math.pi * (freq / 4) * t) * 0.055
        pad = math.sin(2 * math.pi * (freq * 1.5) * t) * 0.025
        accent = 0.0
        for mark in (0.1, 2.5, 5.3, 7.8):
            d = t - mark
            if 0 <= d < 0.22:
                accent += math.sin(2 * math.pi * (1100 - 2500 * d) * d) * 0.12 * math.exp(-d * 15)
        sample = max(-0.95, min(0.95, melody + bass + pad + accent))
        value = int(sample * 32767)
        frames.append(struct.pack("<hh", value, value))
    w.writeframes(b"".join(frames))
