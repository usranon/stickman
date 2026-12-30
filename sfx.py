import os, json, numpy as np, soundfile as sf

here = os.path.dirname(os.path.abspath(__file__))
sound_dir = os.path.join(here, "sound")
sfx_dir = os.path.join(sound_dir, "sfx")
os.makedirs(sfx_dir, exist_ok=True)
R = 48000

def save_wav(name, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    sf.write(os.path.join(sfx_dir, name), x.astype(np.float32), R)

def whoosh(dur=0.6):
    t = np.linspace(0, dur, int(dur * R))
    n = np.random.randn(len(t))
    k = max(3, int(R * 0.002))
    return (np.convolve(n, np.ones(k)/k, "same") * 0.7 + n * 0.3) * (np.sin(np.pi * t / dur) ** 1.5)

def boom(dur=1.4, f0=110, f1=28):
    t = np.linspace(0, dur, int(dur * R))
    freq = f0 * (f1 / f0) ** (t / dur)
    sub = np.sin(2 * np.pi * np.cumsum(freq) / R) * np.exp(-3.2 * t)
    return sub + np.random.randn(len(t)) * np.exp(-25 * t) * 0.6

def clang(dur=0.9, f=420):
    t = np.linspace(0, dur, int(dur * R))
    return (np.sin(2*np.pi*f*t) + 0.6*np.sin(2*np.pi*f*2.37*t) + 0.4*np.sin(2*np.pi*f*3.91*t)) * np.exp(-5 * t)

def horn(dur=0.55):
    t = np.linspace(0, dur, int(dur * R))
    env = np.minimum(1, t/0.03) * np.minimum(1, (dur-t)/0.04)
    return (np.sin(2*np.pi*220*t) + 0.7*np.sin(2*np.pi*277*t) + 0.4*np.sin(2*np.pi*440*t)) * env

def skid(dur=1.6):
    t = np.linspace(0, dur, int(dur * R))
    n = np.random.randn(len(t))
    screech = np.sin(2*np.pi*(950 - 250*t/dur)*t) * 0.25
    return (n * 0.6 + screech) * np.sin(np.pi * t / dur)

def pop(dur=0.15):
    t = np.linspace(0, dur, int(dur * R))
    return np.sin(2*np.pi*(600*np.exp(-18*t)+90)*t) * np.exp(-20*t)

def beep(dur=0.12, f=1400):
    t = np.linspace(0, dur, int(dur * R))
    return np.sin(2*np.pi*f*t) * np.minimum(1, t/0.01) * np.minimum(1, (dur-t)/0.01)

save_wav("whoosh.wav", whoosh())
save_wav("boom.wav", boom())
save_wav("clang.wav", clang())
save_wav("horn.wav", horn())
save_wav("skid.wav", skid())
save_wav("pop.wav", pop())
save_wav("beep.wav", beep())

# Will be synced precisely once data.js is generated
CUES = []

with open(os.path.join(sound_dir, "cues.json"), "w") as f:
    json.dump(CUES, f, indent=2)
