window.EXPLORE_SCENES = {};
(function () {
  const K = window.ExploreKit;

  window.EXPLORE_SCENES["overview"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "Audio DSP \u2014 From Sound Waves to Spectrograms" : "Audio DSP \u2014 T\u1eeb S\u00f3ng \u00e2m \u0111\u1ebfn Ph\u1ed5 t\u1ea7n s\u1ed1", L === "en" ? "Click each pillar (\u2197) to inspect the digital audio pipeline" : "B\u1ea5m t\u1eebng tr\u1ee5 c\u1ed9t (\u2197) \u0111\u1ec3 kh\u00e1m ph\u00e1 chu\u1ed7i x\u1eed l\u00fd \u00e2m thanh s\u1ed1");
    const c1 = K.card(svg, 42, 102, 274, 466, {
      accent: "#10b981",
      badge: L === "en" ? "PILLAR 1 \u00b7 ADC" : "TR\u1ee4 C\u1ed8T 1 \u00b7 S\u1ed0 H\u00d3A",
      title: L === "en" ? "Sampling, Aliasing & Quantization" : "L\u1ea5y m\u1eabu, Aliasing & L\u01b0\u1ee3ng t\u1eed",
      sub: "Nyquist \u00b7 PCM \u00b7 SNR (dB)",
      formula: "f_s > 2 f_max",
      targetId: "sampling-adc", go: go
    });
    K.block(svg, "mic", 66, 212, 104, 92, { label: "Microphone", targetId: "sampling-adc", go: go });
    K.block(svg, "clock-oscillator", 188, 212, 104, 92, { label: "Sampler f_s", targetId: "sampling-adc", go: go });
    K.block(svg, "ram", 94, 344, 170, 108, { label: "PCM Buffer", targetId: "sampling-adc", go: go });
    K.mathPill(svg, 179, 498, 224, "SNR \u2248 6.02\u00b7B + 1.76 dB", { accent: "#10b981" });
    const c2 = K.card(svg, 343, 102, 274, 466, {
      accent: "#2563eb",
      badge: L === "en" ? "PILLAR 2 \u00b7 SPECTRUM" : "TR\u1ee4 C\u1ed8T 2 \u00b7 PH\u1ed4 T\u1ea6N S\u1ed0",
      title: L === "en" ? "FFT, STFT & Mel-Spectrogram" : "FFT, STFT & Mel-Spectrogram",
      sub: "Windowing \u00b7 Magnitude \u00b7 dB",
      formula: "X[k] = \u2211 x[n] e^{-j2\u03c0kn/N}",
      targetId: "fourier-stft", go: go
    });
    K.block(svg, "fourier-wave", 367, 212, 104, 92, { label: "FFT Waves", targetId: "fourier-stft", go: go });
    K.block(svg, "complex-plane", 489, 212, 104, 92, { label: "Phasor", targetId: "fourier-stft", go: go });
    K.block(svg, "matrix-grid", 395, 344, 170, 108, { label: "Spectrogram", targetId: "fourier-stft", go: go });
    K.mathPill(svg, 480, 498, 224, "FFT: O(N log N)", { accent: "#2563eb" });
    const c3 = K.card(svg, 644, 102, 274, 466, {
      accent: "#7c3aed",
      badge: L === "en" ? "PILLAR 3 \u00b7 FILTERS & AI" : "TR\u1ee4 C\u1ed8T 3 \u00b7 L\u1eccC & AI",
      title: L === "en" ? "Digital Filters & Audio AI" : "B\u1ed9 l\u1ecdc s\u1ed1 & AI \u00c2m thanh",
      sub: "FIR/IIR \u00b7 Convolution \u00b7 Whisper",
      formula: "y[n] = (x * h)[n]",
      targetId: "filters-ai", go: go
    });
    K.block(svg, "speaker", 668, 212, 104, 92, { label: "Audio Out", targetId: "filters-ai", go: go });
    K.block(svg, "cnn-conv", 790, 212, 104, 92, { label: "Conv / FIR", targetId: "filters-ai", go: go });
    K.block(svg, "transformer-block", 696, 344, 170, 108, { label: "Speech AI", targetId: "filters-ai", go: go });
    K.mathPill(svg, 781, 498, 224, "Time conv \u2194 Freq multiply", { accent: "#7c3aed" });
    K.connector(svg, [[316, 330], [343, 330]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[617, 330], [644, 330]], { arrow: true, flow: true, color: "#2563eb" });
    const steps = [
      {
            "ch": "01",
            "title": {
                  "vi": "Số hóa (ADC)",
                  "en": "Digitization"
            },
            "desc": {
                  "vi": "Lấy mẫu theo Nyquist $f_s > 2f_{\\max}$ và lượng tử hóa biên độ.",
                  "en": "Samples at $f_s > 2f_{\\max}$ and quantizes amplitude."
            }
      },
      {
            "ch": "02",
            "title": {
                  "vi": "Biến đổi Fourier",
                  "en": "Fourier & STFT"
            },
            "desc": {
                  "vi": "Tách sóng phức tạp thành tổng các sóng sin bằng FFT $O(N\\log N)$.",
                  "en": "Decomposes waveforms into sinusoids via $O(N\\log N)$ FFT."
            }
      },
      {
            "ch": "03",
            "title": {
                  "vi": "Lọc & AI",
                  "en": "Filters & AI"
            },
            "desc": {
                  "vi": "Lọc FIR/IIR theo tần số và trích đặc trưng Mel cho mạng nơ-ron.",
                  "en": "Applies FIR/IIR filters and feeds Mel features to neural nets."
            }
      }
];
    const groups = [c1, c2, c3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.EXPLORE_SCENES["sampling-adc"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "Sampling, Aliasing & Quantization" : "L\u1ea5y m\u1eabu, Aliasing & L\u01b0\u1ee3ng t\u1eed", L === "en" ? "Analog-to-digital conversion into PCM samples" : "Bi\u1ebfn \u0111\u1ed5i t\u00edn hi\u1ec7u t\u01b0\u01a1ng t\u1ef1 sang d\u00e3y m\u1eabu s\u1ed1 PCM");
    const s1 = K.card(svg, 48, 134, 248, 360, {
      accent: "#10b981",
      badge: "STEP 01",
      title: L === "en" ? "Analog Wave" : "Thu \u00e2m",
      sub: "\u00c1p su\u1ea5t kh\u00f4ng kh\u00ed",
      formula: "x(t)"
    });
    K.block(svg, "mic", 102, 256, 140, 118, { label: "Mic" });
    K.mathPill(svg, 172, 428, 208, "Anti-alias LPF", { accent: "#10b981" });
    const s2 = K.card(svg, 356, 134, 248, 360, {
      accent: "#2563eb",
      badge: "STEP 02",
      title: L === "en" ? "Sampling" : "L\u1ea5y m\u1eabu",
      sub: "Chu k\u1ef3 T_s = 1/f_s",
      formula: "f_s > 2f_max"
    });
    K.block(svg, "clock-oscillator", 410, 256, 140, 118, { label: "f_s Clock" });
    K.mathPill(svg, 480, 428, 208, "Avoid aliasing", { accent: "#2563eb" });
    const s3 = K.card(svg, 664, 134, 248, 360, {
      accent: "#7c3aed",
      badge: "STEP 03",
      title: L === "en" ? "Quantization" : "L\u01b0\u1ee3ng t\u1eed h\u00f3a",
      sub: "L\u00e0m tr\u00f2n B bit",
      formula: "6.02B + 1.76 dB"
    });
    K.block(svg, "ram", 718, 256, 140, 118, { label: "PCM Bits" });
    K.mathPill(svg, 788, 428, 208, "16 / 24-bit", { accent: "#7c3aed" });
    K.connector(svg, [[296, 314], [356, 314]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[604, 314], [664, 314]], { arrow: true, flow: true, color: "#2563eb" });
    K.mathPill(svg, 480, 540, 560, "44.1 kHz captures up to 22.05 kHz human hearing", { accent: "#10b981" });
    const steps = [
      {
            "ch": "01",
            "title": {
                  "vi": "Thu & lọc",
                  "en": "Capture"
            },
            "desc": {
                  "vi": "Lọc bỏ thành phần trên $f_s/2$ trước khi lấy mẫu.",
                  "en": "Low-pass filters energy above $f_s/2$ before sampling."
            }
      },
      {
            "ch": "01",
            "title": {
                  "vi": "Lấy mẫu",
                  "en": "Sample"
            },
            "desc": {
                  "vi": "Chụp biên độ sóng tại các mốc rời rạc đều đặn $t = nT_s$.",
                  "en": "Captures wave amplitude at regular instants $t = nT_s$."
            }
      },
      {
            "ch": "01",
            "title": {
                  "vi": "Lượng tử",
                  "en": "Quantize"
            },
            "desc": {
                  "vi": "Mã hóa mỗi mẫu thành số nguyên 16/24 bit lưu trong bộ đệm PCM.",
                  "en": "Encodes each sample as 16/24-bit integers."
            }
      }
];
    const groups = [s1, s2, s3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.EXPLORE_SCENES["fourier-stft"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "FFT, STFT & Mel-Spectrogram" : "FFT, STFT & Mel-Spectrogram", L === "en" ? "Moving from time domain to time\u2013frequency spectrograms" : "Chuy\u1ec3n \u0111\u1ed5i mi\u1ec1n th\u1eddi gian sang mi\u1ec1n th\u1eddi gian\u2013t\u1ea7n s\u1ed1");
    const s1 = K.card(svg, 48, 134, 248, 360, {
      accent: "#10b981",
      badge: "STEP 01",
      title: L === "en" ? "Windowing" : "C\u1eaft khung & C\u1eeda s\u1ed5",
      sub: "Hann + hop overlap",
      formula: "x_w = x \u00b7 w[n]"
    });
    K.block(svg, "fourier-wave", 102, 256, 140, 118, { label: "Frames" });
    K.mathPill(svg, 172, 428, 208, "Reduce leakage", { accent: "#10b981" });
    const s2 = K.card(svg, 356, 134, 248, 360, {
      accent: "#2563eb",
      badge: "STEP 02",
      title: L === "en" ? "FFT / Phasor" : "Bi\u1ebfn \u0111\u1ed5i FFT",
      sub: "Ph\u00e2n r\u00e3 t\u1ea7n s\u1ed1",
      formula: "O(N log N)"
    });
    K.block(svg, "complex-plane", 410, 256, 140, 118, { label: "DFT / FFT" });
    K.mathPill(svg, 480, 428, 208, "Mag + Phase", { accent: "#2563eb" });
    const s3 = K.card(svg, 664, 134, 248, 360, {
      accent: "#7c3aed",
      badge: "STEP 03",
      title: L === "en" ? "Spectrogram" : "Mel-Spectrogram",
      sub: "L\u01b0\u1edbi \u1ea3nh 2D",
      formula: "log(Mel(|X|\u00b2))"
    });
    K.block(svg, "matrix-grid", 718, 256, 140, 118, { label: "Log-Mel" });
    K.mathPill(svg, 788, 428, 208, "Input for AI", { accent: "#7c3aed" });
    K.connector(svg, [[296, 314], [356, 314]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[604, 314], [664, 314]], { arrow: true, flow: true, color: "#2563eb" });
    K.mathPill(svg, 480, 540, 560, "Time\u2013freq tradeoff: \u0394t \u00b7 \u0394f \u2265 1 / (4\u03c0)", { accent: "#2563eb" });
    const steps = [
      {
            "ch": "02",
            "title": {
                  "vi": "Cửa sổ",
                  "en": "Window"
            },
            "desc": {
                  "vi": "Nhân cửa sổ Hann giúp mượt biên khung và hạn chế rò rỉ phổ.",
                  "en": "Hann window tapers edges to suppress spectral leakage."
            }
      },
      {
            "ch": "02",
            "title": {
                  "vi": "FFT",
                  "en": "FFT"
            },
            "desc": {
                  "vi": "Chiếu khung âm lên các dao động sin/cos trực giao.",
                  "en": "Projects each frame onto orthogonal sinusoid bases."
            }
      },
      {
            "ch": "02",
            "title": {
                  "vi": "Log-Mel",
                  "en": "Log-Mel"
            },
            "desc": {
                  "vi": "Chuyển sang decibel và nén theo thang cảm nhận Mel.",
                  "en": "Converts magnitude to dB and warps to perceptual Mel bins."
            }
      }
];
    const groups = [s1, s2, s3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.EXPLORE_SCENES["filters-ai"] = function (ctx) {
    const svg = ctx.svg, L = ctx.lang, go = ctx.go;
    K.initStage(svg);
    K.header(svg, L === "en" ? "Digital Filters & Audio AI" : "B\u1ed9 l\u1ecdc s\u1ed1 & AI \u00c2m thanh", L === "en" ? "Impulse-response filtering, denoising, and speech transformers" : "L\u1ecdc \u0111\u00e1p \u1ee9ng xung, kh\u1eed \u1ed3n v\u00e0 m\u00f4 h\u00ecnh h\u00f3a gi\u1ecdng n\u00f3i hi\u1ec7n \u0111\u1ea1i");
    const s1 = K.card(svg, 48, 134, 248, 360, {
      accent: "#10b981",
      badge: "STEP 01",
      title: L === "en" ? "FIR / IIR" : "L\u1ecdc FIR / IIR",
      sub: "T\u00edch ch\u1eadp r\u1eddi r\u1ea1c",
      formula: "Y(z) = H(z)X(z)"
    });
    K.block(svg, "cnn-conv", 102, 256, 140, 118, { label: "Filter h[n]" });
    K.mathPill(svg, 172, 428, 208, "LP / HP / BP", { accent: "#10b981" });
    const s2 = K.card(svg, 356, 134, 248, 360, {
      accent: "#2563eb",
      badge: "STEP 02",
      title: L === "en" ? "Audio AI" : "M\u00f4 h\u00ecnh AI",
      sub: "CNN / Transformer",
      formula: "Mel \u2192 Tokens"
    });
    K.block(svg, "transformer-block", 410, 256, 140, 118, { label: "Whisper" });
    K.mathPill(svg, 480, 428, 208, "STT / TTS / Denoise", { accent: "#2563eb" });
    const s3 = K.card(svg, 664, 134, 248, 360, {
      accent: "#7c3aed",
      badge: "STEP 03",
      title: L === "en" ? "Synthesis / Out" : "T\u00e1i t\u1ea1o DAC",
      sub: "iSTFT & Ph\u00e1t loa",
      formula: "X(f) \u2192 x(t)"
    });
    K.block(svg, "speaker", 718, 256, 140, 118, { label: "Speaker" });
    K.mathPill(svg, 788, 428, 208, "Overlap-add", { accent: "#7c3aed" });
    K.connector(svg, [[296, 314], [356, 314]], { arrow: true, flow: true, color: "#10b981" });
    K.connector(svg, [[604, 314], [664, 314]], { arrow: true, flow: true, color: "#2563eb" });
    K.mathPill(svg, 480, 540, 560, "FFT{x * h} = X(f) \u00b7 H(f)", { accent: "#7c3aed" });
    const steps = [
      {
            "ch": "03",
            "title": {
                  "vi": "Lọc tần số",
                  "en": "Filtering"
            },
            "desc": {
                  "vi": "Tăng hoặc triệt tiêu dải tần mong muốn bằng đáp ứng xung $h[n]$.",
                  "en": "Shapes desired frequency bands with impulse response $h[n]$."
            }
      },
      {
            "ch": "03",
            "title": {
                  "vi": "AI Âm thanh",
                  "en": "Speech AI"
            },
            "desc": {
                  "vi": "Encoder-Decoder học trực tiếp ngữ nghĩa từ spectrogram.",
                  "en": "Encoder–decoders learn semantics directly from spectrograms."
            }
      },
      {
            "ch": "03",
            "title": {
                  "vi": "Tái tạo",
                  "en": "Synthesis"
            },
            "desc": {
                  "vi": "Chuyển phổ ngược về sóng thời gian bằng iSTFT và phát ra loa.",
                  "en": "Reconstructs time waveform via iSTFT and outputs to speaker."
            }
      }
];
    const groups = [s1, s2, s3];
    return K.stepController(ctx, steps, function (i) { K.highlightGroup(groups, i); });
  };

  window.CourseExplorer.init({
    storageKey: "audio-explore-lang",
    brand: { vi: "Kh\u00e1m ph\u00e1 X\u1eed l\u00fd \u00c2m thanh", en: "Audio DSP Explorer" },
    docTitle: { vi: "Kh\u00e1m ph\u00e1 X\u1eed l\u00fd \u00c2m thanh \u2014 Interactive Explorer", en: "Audio Processing Explorer \u2014 Interactive Concept Map" },
    rootId: "overview"
  });
})();
