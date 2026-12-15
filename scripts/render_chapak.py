"""Chapak (olqish): VCSL (CC0) haqiqiy qarsak yozuvlaridan ~26 kishilik sinf olqishi yig'iladi."""
import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import lfilter, resample_poly, fftconvolve
SR = 44100; V, OUT = sys.argv[1], sys.argv[2]
rng = np.random.default_rng(11)
def load(rel):
    sr, d = wavfile.read(f"{V}/{rel}"); d = d.astype(np.float64)
    if d.ndim > 1: d = d.mean(1)
    d /= np.abs(d).max() + 1e-9
    if sr != SR: d = resample_poly(d, SR, sr)
    d = d[:int(0.25 * SR)].copy(); f = int(0.04 * SR); d[-f:] *= np.linspace(1, 0, f); return d
C = "Idiophones/Struck Idiophones/Claps/"
claps = [load(C + f"Clap_rr{k}.wav") for k in range(1, 7)] + [load(C + f"SoloClap_vl{k}.wav") for k in range(1, 5)]
def lp(x, f0):
    w = 2*np.pi*f0/SR; al = np.sin(w)/1.4; c = np.cos(w)
    b = np.array([(1-c)/2, 1-c, (1-c)/2]); a = np.array([1+al, -2*c, 1-al]); return lfilter(b/a[0], a/a[0], x)
def hp(x, f0):
    w = 2*np.pi*f0/SR; al = np.sin(w)/1.4; c = np.cos(w)
    b = np.array([(1+c)/2, -(1+c), (1+c)/2]); a = np.array([1+al, -2*c, 1-al]); return lfilter(b/a[0], a/a[0], x)
DUR = 3.8; mix = np.zeros(int(SR * DUR))
def env(t):  # olqish asta boshlanib, kuchayib, so'nadi
    return np.clip(t / 0.45, 0, 1) * np.clip((3.3 - t) / 1.4, 0, 1)
for p in range(26):
    rate = rng.uniform(3.6, 6.2); start = rng.uniform(0.0, 0.5); dist = rng.uniform(0.3, 1.0)
    cutoff = 2500 + 7000 * dist; pitch = rng.uniform(0.88, 1.15); t = start
    while t < 3.3:
        e = env(t)
        if e > 0 and rng.random() < 0.97:
            s = claps[rng.integers(len(claps))]
            s = resample_poly(s, 100, int(round(100 * pitch)))
            s = lp(s, cutoff) * dist * e * rng.uniform(0.55, 1.0)
            i = int(t * SR); j = min(len(mix), i + len(s)); mix[i:j] += s[:j-i]
        t += (1 / rate) * rng.uniform(0.85, 1.15)
irn = int(0.7 * SR); ir = rng.standard_normal(irn) * np.exp(-np.arange(irn) / SR / 0.2); ir = lp(ir, 4000); ir /= np.sqrt((ir**2).sum())
y = mix + 0.25 * fftconvolve(mix, ir)[:len(mix)]
y = hp(y, 120); y /= np.percentile(np.abs(y), 99.5); y = np.tanh(y * 0.9); y /= np.abs(y).max() * 1.12
f = int(0.4 * SR); y[-f:] *= np.linspace(1, 0, f)
wavfile.write(OUT, SR, (y * 32767).astype(np.int16)); print("ok")
