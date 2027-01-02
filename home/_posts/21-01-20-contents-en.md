---
layout: post
title: "Course Contents"
chapter: home
order: 2
lang: en
---

Real-time audio noise suppression for software engineers: **deep Fourier & audio DSP**, through DeepFilterNet and Mezon product integration. Each required lesson is a full EN/VI article with a labeled figure, a mini-lab, and exercises with hints. The public integration target is npm `deepfilternet3-noise-filter` 1.3.0 (`DeepFilterNoiseFilterProcessor` on a LiveKit track).

## Course Objectives

- Build strong Fourier / DFT / FFT intuition and a full framed-audio pipeline (STFT/ISTFT, windows, OLA).
- Connect classical NS / AEC / beamforming front-ends to modern neural SE.
- Understand the DeepFilterNet family and when ultra-light streaming models fit.
- Master production constraints: RTF, `AudioWorklet`, on-device ORT/`tract`/WASM, WebRTC / LiveKit.
- Evaluate objectively with SI-SDR, DNSMOS, listening tests, and DNS Challenge-style suites.
- Capstone: techniques behind `mezonai/mezon-noise-suppression` (`deepfilternet3-noise-filter`).

## Course Outline

### [Chapter 00 — Introduction & Problem Framing]({{ site.baseurl }}/contents/en/chapter00/)
Noise types, real-time vs offline processing, course map, and Mezon context.

### [Chapter 01 — Fourier & Discrete Transforms (Deep Dive)]({{ site.baseurl }}/contents/en/chapter01/)
Continuous FT intuition → sampling, aliasing, Nyquist → DTFT / DFS / DFT → DFT as basis → FFT (radix-2, complexity) → FFT in real-time frames → engineer pitfalls checklist.

### [Chapter 02 — Audio Processing Pipeline]({{ site.baseurl }}/contents/en/chapter02/)
PCM & sample rates → frames / hop / OLA → windowing & spectral leakage → STFT/ISTFT for speech (DeepFilterNet tie-in) → time vs frequency filtering → reading spectrograms → latency–quality tradeoffs.

### [Chapter 03 — Classical NS, AEC & Beamforming]({{ site.baseurl }}/contents/en/chapter03/)
Spectral subtraction, Wiener filtering, Kalman intuition, WebRTC APM, and GSC/IVA front-ends.

### [Chapter 04 — Neural SE & DeepFilterNet Family]({{ site.baseurl }}/contents/en/chapter04/)
Complex spectrograms, deep filtering, survey pointers to successors and ultra-light streaming models, and the RNNoise bridge.

### [Chapter 05 — Real-Time Constraints]({{ site.baseurl }}/contents/en/chapter05/)
RTF, `AudioWorklet` / audio callbacks, ring buffers, underruns, and streaming state.

### [Chapter 06 — On-Device Inference]({{ site.baseurl }}/contents/en/chapter06/)
ONNX / `tract` / ORT, quantization, SIMD/WASM, and web packaging.

### [Chapter 07 — Product Integration]({{ site.baseurl }}/contents/en/chapter07/)
WebRTC / LiveKit `TrackProcessor`, CDN model loading, and Mezon npm API surface.

### [Chapter 08 — Evaluation]({{ site.baseurl }}/contents/en/chapter08/)
SI-SDR, DNSMOS, listening tests, and DNS Challenge-style metrics.

### [Chapter 09 — Capstone]({{ site.baseurl }}/contents/en/chapter09/)
Mezon NS architecture, techniques beyond the wrapper, optional Rust `df-core`, and project brief.

### [Chapter 10 — References & Further Paths]({{ site.baseurl }}/contents/en/chapter10/)
Curated reading list and maintenance notes.

## Primary References

- DeepFilterNet / DeepFilterNet2 / DeepFilterNet3 papers and official code.
- DNS Challenge (datasets, DNSMOS, baselines).
- WebRTC APM, SpeexDSP, RNNoise.
- SI-SDR literature; ONNX Runtime / `tract` documentation.
- Standard DSP references for FT / DFT / FFT / STFT.
