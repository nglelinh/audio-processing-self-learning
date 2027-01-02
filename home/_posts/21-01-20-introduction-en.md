---
layout: post
title: "Introduction"
order: 1
chapter: home
lang: en
---

# Real-Time Audio Processing: From Fourier Analysis to Neural Noise Suppression on the Web

During a live voice call, keyboard clatter, fan hum, and street traffic mix continuously into speech. How does a web browser or mobile app separate clean human voice **in just a few milliseconds per audio frame**, without distorting speech or choking the CPU?

This bilingual Vietnamese – English course (**11 chapters, 53 lessons per language**) guides software engineers from first-principles **Fourier Analysis (FT, DFT, FFT, STFT/ISTFT)** and classical digital signal processing (**Wiener, Kalman, WebRTC APM, beamforming**) to neural speech enhancement (**DeepFilterNet**) and production deployment on **AudioWorklet, WebAssembly SIMD, and WebRTC / LiveKit** — tied directly to `mezonai/mezon-noise-suppression` (npm `deepfilternet3-noise-filter` 1.3.0).

<div class="content-box insight-box textbook-block" markdown="1">

**Four stages from signal math to production deployment:**

1. **Fourier & Audio Pipeline (Chapters 00–02):** Nyquist sampling, DFT as an orthogonal change of basis, radix-2 FFT, windowing, overlap-add (OLA), and reading spectrograms.
2. **Classical & Neural Speech Enhancement (Chapters 03–04):** Spectral subtraction, Wiener filtering, Kalman intuition, acoustic echo cancellation (AEC), beamforming, and the leap from magnitude masks to **complex deep filtering**.
3. **Real-Time Engineering & Web Deployment (Chapters 05–07):** Latency budgets (*RTF*), ring buffers, `AudioWorklet`, ONNX / `tract` / `simd128` WASM quantization, and LiveKit `TrackProcessor` integration.
4. **Evaluation & Mezon Capstone (Chapters 08–10):** Rigorous measurement with **SI-SDR**, **DNSMOS**, listening tests, and dissecting the `deepfilternet3-noise-filter` architecture (including optional Rust `df-core`).

</div>

## Prerequisites & Recommended Path

- **Audience:** Software engineers and CS students comfortable with TypeScript/JavaScript or Python/Rust; **no prior DSP coursework required**. Headphones are recommended when comparing audio clips.
- **Suggested path:** Start at [Chapter 00]({{ site.baseurl }}/contents/en/chapter00/), progress through Chapters 01–04 for Fourier and model foundations, Chapters 05–07 for real-time deployment, Chapter 08 for objective evaluation, and Chapter 09 for the Mezon capstone.
