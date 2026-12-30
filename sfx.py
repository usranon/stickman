import os, json, numpy as np, soundfile as sf

here = os.path.dirname(os.path.abspath(__file__))
sfx_dir = os.path.join(here, "sfx")
os.makedirs(sfx_dir, exist_ok=True)
R = 48000

def save_wav(name, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    sf.write(os.path.join(sfx_dir, name), x.astype(np.float32), R)

def whoosh(dur=0.8):
    t = np.linspace(0, dur, int(dur * R))
    noise = np.random.randn(len(t))
    env = np.sin(np.pi * t / dur) ** 1.5
    # simple moving average sweep
    k = max(3, int(R * 0.002))
    smooth = np.convolve(noise, np.ones(k) / k, mode="same")
    return (smooth * 0.7 + noise * 0.3) * env

def boom(dur=1.4, f0=110, f1=28):
    t = np.linspace(0, dur, int(dur * R))
    freq = f0 * (f1 / f0) ** (t / dur)
    phase = 2 * np.pi * np.cumsum(freq) / R
    sub = np.sin(phase) * np.exp(-3.2 * t)
    hit = np.random.randn(len(t)) * np.exp(-25 * t) * 0.6
    return sub + hit

def riser(dur=2.0, f0=120, f1=680):
    t = np.linspace(0, dur, int(dur * R))
    freq = f0 * (f1 / f0) ** (t / dur)
    phase = 2 * np.pi * np.cumsum(freq) / R
    env = (t / dur) ** 2
    return (np.sin(phase) + 0.3 * np.random.randn(len(t))) * env

def zap(dur=0.35):
    t = np.linspace(0, dur, int(dur * R))
    freq = 1400 * np.exp(-12 * t) + 120
    phase = 2 * np.pi * np.cumsum(freq) / R
    return np.sin(phase) * np.exp(-9 * t)

def chime(dur=1.2, freq=880):
    t = np.linspace(0, dur, int(dur * R))
    return (np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 1.5 * t)) * np.exp(-4.0 * t)

def tick(dur=0.06):
    t = np.linspace(0, dur, int(dur * R))
    return np.sin(2 * np.pi * 1800 * t) * np.exp(-80 * t)

# Generate reusable SFX wav files
save_wav("whoosh.wav", whoosh(0.8))
save_wav("boom.wav", boom(1.5))
save_wav("riser.wav", riser(2.0))
save_wav("zap.wav", zap(0.35))
save_wav("chime.wav", chime(1.2))
save_wav("tick.wav", tick(0.06))

# Format for sound/mix.py: [start_sec, "sfx/file.wav", volume_dB, max_len_sec]
CUES = [
    [0.2, "sfx/whoosh.wav", -18, 0.8],
    [2.5, "sfx/boom.wav",   -12, 1.5],
]

with open(os.path.join(here, "cues.json"), "w") as f:
    json.dump(CUES, f, indent=2)

print(f"Generated {len(CUES)} SFX cues in sound/cues.json")
