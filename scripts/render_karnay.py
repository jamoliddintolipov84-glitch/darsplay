"""Karnay-surnay: haqiqiy doira/nog'ora/qarsak yozuvlari (VCSL, CC0) + modellashtirilgan karnay va surnay.
Natija: karnay.wav (44.1 kHz, mono)."""
import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import lfilter, resample_poly, fftconvolve

SR = 44100
V = sys.argv[1]  # VCSL ildizi
OUT = sys.argv[2]
rng = np.random.default_rng(7)
DUR = 4.6
mix = np.zeros(int(SR * DUR))


def load(rel, maxdur=None, fade=0.08):
    sr, d = wavfile.read(f"{V}/{rel}")
    d = d.astype(np.float64)
    if d.ndim > 1: d = d.mean(1)
    d /= (np.abs(d).max() + 1e-9)
    if sr != SR: d = resample_poly(d, SR, sr)
    if maxdur:
        n = int(maxdur * SR); d = d[:n].copy()
        f = int(fade * SR); d[-f:] *= np.linspace(1, 0, f)
    return d


def put(sig, t, g):
    i = int(t * SR); j = min(len(mix), i + len(sig))
    mix[i:j] += sig[: j - i] * g


# --- zarbli cholg'ular (haqiqiy yozuvlar) ---
FD = "Membranophones/Struck Membranophones/Frame Drum/"
dum = [load(FD + f"HDrumL_Hit_v3_rr{k}_Sum.wav", 0.9) for k in (1, 2)]
tak = [load(FD + f"HDrumS_HitMuted_v3_rr{k}_Sum.wav", 0.35) for k in (1, 2)]
zang = [load("Idiophones/Struck Idiophones/Tambourine 1/Tamb1_Hit_v2_rr1_Mid.wav", 0.5)]
nogora = load("Membranophones/Struck Membranophones/Bass Drum 2/bassdrum_hit_f.wav", 0.8, 0.3)
clap = [load(f"Idiophones/Struck Idiophones/Claps/Clap_rr{k}.wav", 0.4) for k in range(1, 7)]

beat = 0.2
pattern = [(0, 1), (2, 0), (3, 0), (4, 1), (6, 0), (8, 1), (10, 0), (11, 0), (12, 1), (14, 0), (15, 0),
           (16, 1), (18, 0), (19, 0), (20, 1)]
for n, (b, low) in enumerate(pattern):
    t = b * beat + rng.uniform(-0.008, 0.008)
    if low:
        put(dum[n % 2], t, 0.55); put(nogora, t, 0.5)
    else:
        put(tak[n % 2], t, 0.38); put(zang[0], t, 0.18)
# qarsaklar (to'y kayfiyati) — ikkinchi yarmida
for k in range(10):
    put(clap[k % 6], 2.0 + k * 0.2 + rng.uniform(-0.01, 0.01), 0.16)
    put(clap[(k + 3) % 6], 2.0 + k * 0.2 + 0.03 + rng.uniform(-0.01, 0.01), 0.1)


# --- yordamchi filtrlar ---
def peak(x, f0, q, gain_db):
    A = 10 ** (gain_db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)


def lowpass(x, f0, q=0.7):
    w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q); c = np.cos(w)
    b = [(1 - c) / 2, 1 - c, (1 - c) / 2]; a = [1 + al, -2 * c, 1 - al]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)


def highpass(x, f0, q=0.7):
    w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q); c = np.cos(w)
    b = [(1 + c) / 2, -(1 + c), (1 + c) / 2]; a = [1 + al, -2 * c, 1 - al]
    return lfilter(np.array(b) / a[0], np.array(a) / a[0], x)


def osc(freq):  # chastota massividan faza
    return np.cumsum(2 * np.pi * freq / SR)


def additive(ph, amps):
    return sum(a * np.sin(k * ph) for k, a in enumerate(amps, 1))


# --- karnay: uzun mis truba, past va kuchli «bo'kirish» ---
def karnay(t0, dur, f=116.5, g=0.5, detune=0.0):
    n = int(dur * SR); t = np.arange(n) / SR
    scoop = f * (0.82 + 0.18 * (1 - np.exp(-t / 0.09)))  # pastdan ko'tarilib boradi
    vib = 1 + 0.006 * np.sin(2 * np.pi * 4.8 * t + rng.uniform(0, 6)) * np.clip(t / 0.5, 0, 1)
    fr = scoop * vib * (1 + detune) * (1 + 0.002 * lowpass(rng.standard_normal(n), 8))
    env = np.clip(t / 0.12, 0, 1) ** 1.5 * np.clip((dur - t) / 0.35, 0, 1)
    # yorqinlik balandlikka bog'liq: mis cholg'u kabi
    nh = 40; ph = osc(fr)
    out = np.zeros(n)
    for k in range(1, nh + 1):
        if k * f > 9000: break
        bright = env ** (0.6 + 0.35 * k)  # yuqori garmonikalar faqat kuchli puflaganda
        out += bright * np.sin(k * ph) / k ** 0.75
    out = np.tanh(out * 0.9)
    out = peak(out, 620, 1.2, 6); out = peak(out, 1250, 1.5, 4); out = lowpass(out, 3800)
    breath = highpass(lowpass(rng.standard_normal(n), 2500), 600) * env * 0.03
    put((out + breath) * env, t0, g)


# --- surnay: qo'sh tilli (qamishli) baland, burunli ovoz ---
def surnay_line(t0, notes, g=0.32):
    total = sum(d for _, d in notes) + 0.25; n = int(total * SR); t = np.arange(n) / SR
    fr = np.zeros(n); env = np.zeros(n); pos = 0.0
    for f, d in notes:
        i, j = int(pos * SR), int((pos + d) * SR)
        seg = np.arange(j - i) / SR
        fr[i:j] = f * (1 + 0.05 * np.exp(-seg / 0.018))  # forshlag — tez «sirpanib» tushish
        env[i:j] = 1.0
        pos += d
    fr[int(pos * SR):] = fr[int(pos * SR) - 1]
    env[int(pos * SR):] = np.linspace(1, 0, n - int(pos * SR))
    env = lowpass(env, 40)
    env *= np.clip(t / 0.03, 0, 1)
    fr = lowpass(fr, 60)
    vib = 1 + 0.011 * np.sin(2 * np.pi * 6.3 * t) * np.clip((t - 0.15) / 0.3, 0, 1)
    ph = osc(fr * vib)
    out = np.zeros(n)
    for k in range(1, 30):
        out += np.sin(k * ph) * (1 / k ** 0.55) * (0.6 if k % 2 == 0 else 1)
    out = np.tanh(out * 0.7)
    out = peak(out, 1500, 1.8, 9); out = peak(out, 2900, 2.5, 6); out = highpass(out, 450)
    out = lowpass(out, 6500)
    breath = highpass(rng.standard_normal(n), 3000) * 0.02
    put((out + breath) * env, t0, g)


# Ikki karnaychi (biri ozgina farqli) — ansambl ta'siri
karnay(0.0, 1.35, g=0.42); karnay(0.04, 1.3, g=0.3, detune=0.004)
karnay(1.6, 1.7, g=0.45); karnay(1.63, 1.65, g=0.32, detune=-0.004)
karnay(3.45, 1.1, f=87.3, g=0.4); karnay(3.47, 1.08, f=87.3 * 1.004, g=0.28)

D, E, F, G, A, C = 587.3, 659.3, 698.5, 784, 880, 1046.5
surnay_line(0.4, [(A, .12), (G, .12), (A, .36), (C, .18), (A, .18), (G, .18), (F, .18), (E, .36), (F, .12),
                  (E, .12), (D, .48), (E, .18), (G, .18), (A, .62)])

# Yengil fazo (hovli aks-sadosi)
ir_n = int(0.6 * SR); ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR / 0.16)
ir = lowpass(ir, 3500); ir /= np.sqrt((ir ** 2).sum())
wet = fftconvolve(mix, ir)[: len(mix)]
y = mix + 0.18 * wet
y = highpass(y, 40)
y /= np.abs(y).max() * 1.12
fade = int(0.3 * SR); y[-fade:] *= np.linspace(1, 0, fade)
wavfile.write(OUT, SR, (y * 32767).astype(np.int16))
print("ok", len(y) / SR)
