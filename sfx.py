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

def boom(dur=1.2, f0=110, f1=28):
    t = np.linspace(0, dur, int(dur * R))
    freq = f0 * (f1 / f0) ** (t / dur)
    sub = np.sin(2 * np.pi * np.cumsum(freq) / R) * np.exp(-3.5 * t)
    return sub + np.random.randn(len(t)) * np.exp(-25 * t) * 0.6

def clang(dur=0.85, f=420):
    t = np.linspace(0, dur, int(dur * R))
    return (np.sin(2*np.pi*f*t) + 0.6*np.sin(2*np.pi*f*2.37*t) + 0.4*np.sin(2*np.pi*f*3.91*t)) * np.exp(-5 * t)

def horn(dur=0.45):
    t = np.linspace(0, dur, int(dur * R))
    env = np.minimum(1, t/0.03) * np.minimum(1, (dur-t)/0.04)
    return (np.sin(2*np.pi*220*t) + 0.7*np.sin(2*np.pi*277*t) + 0.4*np.sin(2*np.pi*440*t)) * env

def skid(dur=2.2):
    t = np.linspace(0, dur, int(dur * R))
    n = np.random.randn(len(t))
    screech = np.sin(2*np.pi*(950 - 250*t/dur)*t) * 0.25
    return (n * 0.6 + screech) * np.sin(np.pi * t / dur)

def pop(dur=0.15):
    t = np.linspace(0, dur, int(dur * R))
    return np.sin(2*np.pi*(600*np.exp(-18*t)+90)*t) * np.exp(-20*t)

def beep(dur=0.14, f=1500):
    t = np.linspace(0, dur, int(dur * R))
    return np.sin(2*np.pi*f*t) * np.minimum(1, t/0.01) * np.minimum(1, (dur-t)/0.01)

save_wav("whoosh.wav", whoosh())
save_wav("boom.wav", boom())
save_wav("clang.wav", clang())
save_wav("horn.wav", horn())
save_wav("skid.wav", skid())
save_wav("pop.wav", pop())
save_wav("beep.wav", beep())

CUES = [
    [22.8,  "sfx/pop.wav",    -18, 0.15], # backpack drop
    [34.6,  "sfx/whoosh.wav", -18, 0.6],  # grabs heavy trash bag
    [47.5,  "sfx/pop.wav",    -14, 0.15], # sneakers pop off
    [60.2,  "sfx/clang.wav",  -16, 0.85], # iron weight plates
    [100.1, "sfx/horn.wav",   -16, 0.4],  # Leo honks twice
    [100.6, "sfx/horn.wav",   -16, 0.4],
    [118.3, "sfx/whoosh.wav", -20, 0.6],  # pushing heavy blanket
    [149.3, "sfx/boom.wav",   -15, 0.6],  # fridge snaps shut
    [182.3, "sfx/skid.wav",   -20, 1.4],  # bike rear brake rubber streak
    [204.4, "sfx/whoosh.wav", -16, 0.6],  # supermarket sprint
    [206.2, "sfx/skid.wav",   -18, 1.0],  # floor slide
    [211.4, "sfx/boom.wav",   -15, 0.6],  # slams groceries
    [214.2, "sfx/beep.wav",   -15, 0.14], # final checkout beep
    [234.9, "sfx/boom.wav",   -11, 0.9],  # rips fridge door off hinges
    [242.0, "sfx/clang.wav",  -18, 0.6],  # magnet hits floor
    [252.5, "sfx/clang.wav",  -14, 0.85], # gym iron stack lifted
    [270.0, "sfx/clang.wav",  -13, 0.85], # 800kg metal mountain spills
    [271.1, "sfx/clang.wav",  -14, 0.85],
    [272.2, "sfx/boom.wav",   -14, 0.8],
    [301.4, "sfx/horn.wav",   -12, 0.45], # two frantic horn blasts!
    [302.0, "sfx/horn.wav",   -12, 0.45],
    [318.2, "sfx/whoosh.wav", -15, 0.6],  # sprint chase
    [321.0, "sfx/whoosh.wav", -14, 0.6],  # vault over sedan
    [326.7, "sfx/clang.wav",  -13, 0.7],  # grabs rear steel bar
    [332.1, "sfx/boom.wav",   -11, 0.9],  # slams heels into asphalt
    [337.7, "sfx/skid.wav",   -13, 2.2],  # sparks & tire/shoe skid
    [340.5, "sfx/skid.wav",   -14, 2.2],
    [348.5, "sfx/boom.wav",   -16, 0.8],  # truck shudders to stop
    [389.5, "sfx/pop.wav",    -16, 0.15], # jaw hits floor
    [407.1, "sfx/boom.wav",   -12, 0.7],  # heavy footsteps at front door
    [408.0, "sfx/boom.wav",   -11, 0.7],
    [408.9, "sfx/boom.wav",   -10, 0.9],
]

with open(os.path.join(sound_dir, "cues.json"), "w") as f:
    json.dump(CUES, f, indent=2)
