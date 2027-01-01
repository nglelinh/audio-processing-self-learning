window.EXPLORE_CHAPTERS = {
  "01": {
    "vi": "Lấy mẫu & Lượng tử hóa",
    "en": "Sampling & Quantization"
  },
  "02": {
    "vi": "Fourier, FFT & Spectrogram",
    "en": "Fourier, FFT & Spectrogram"
  },
  "03": {
    "vi": "Bộ lọc số & AI Âm thanh",
    "en": "Digital Filters & Audio AI"
  }
};

window.EXPLORE_NODES = {
  "overview": {
    "id": "overview",
    "level": 1,
    "parent": null,
    "scene": "overview",
    "children": [
      "sampling-adc",
      "fourier-stft",
      "filters-ai"
    ],
    "rel": [],
    "chapters": [
      "01",
      "02",
      "03"
    ],
    "title": {
      "vi": "Bản đồ Xử lý Tín hiệu Âm thanh (DSP)",
      "en": "Audio Signal Processing Map"
    },
    "lead": {
      "vi": "Từ sóng âm liên tục qua định lý Nyquist–Shannon, FFT/STFT đến lọc số và mô hình giọng nói AI.",
      "en": "From analog sound waves via Nyquist–Shannon sampling and FFT/STFT to digital filters and speech AI."
    },
    "what": {
      "vi": "Audio DSP chuyển đổi dao động áp suất không khí thành dãy mẫu số để nén, lọc nhiễu và nhận dạng.",
      "en": "Audio DSP digitizes air-pressure waves for compression, denoising, synthesis, and recognition."
    },
    "how": {
      "vi": "Định lý lấy mẫu Nyquist–Shannon đòi hỏi: $$f_s > 2 f_{\\max},\\quad X[k] = \\sum_{n=0}^{N-1} x[n] e^{-j2\\pi kn/N}$$",
      "en": "Nyquist–Shannon sampling and DFT: $$f_s > 2 f_{\\max},\\quad X[k] = \\sum_{n=0}^{N-1} x[n] e^{-j2\\pi kn/N}$$"
    },
    "why": {
      "vi": "Ứng dụng trực tiếp trong codec (MP3/Opus), khử ồn, tổng hợp nhạc và nhận dạng giọng nói Whisper.",
      "en": "Powers codecs (MP3/Opus), noise cancellation, synthesis, and speech AI (Whisper)."
    },
    "specs": [
      [
        {
          "vi": "Chuẩn CD",
          "en": "CD Audio"
        },
        "44.1 kHz, 16-bit PCM"
      ],
      [
        {
          "vi": "Phổ thời gian–tần số",
          "en": "Time-freq"
        },
        "STFT, Mel-Spectrogram, MFCC"
      ]
    ],
    "fact": {
      "vi": "Mở ↗ Interactive Labs để tương tác trực tiếp với lấy mẫu, aliasing và tích chập trên iDSP.",
      "en": "Open ↗ Interactive Labs to experiment live with sampling, aliasing, and convolution on iDSP."
    }
  },
  "sampling-adc": {
    "id": "sampling-adc",
    "level": 2,
    "parent": "overview",
    "scene": "sampling-adc",
    "children": [],
    "rel": [
      "fourier-stft",
      "filters-ai"
    ],
    "chapters": [
      "01"
    ],
    "title": {
      "vi": "Lấy mẫu, Aliasing & Lượng tử",
      "en": "Sampling, Aliasing & Quantization"
    },
    "lead": {
      "vi": "Lấy mẫu quá thưa gây hiện tượng gập phổ (aliasing) làm méo không thể khôi phục.",
      "en": "Undersampling causes spectral aliasing that permanently corrupts the audio signal."
    },
    "what": {
      "vi": "Quá trình ADC gồm lọc chống aliasing, lấy mẫu chu kỳ $T_s = 1/f_s$ và lượng tử hóa về $B$ bit.",
      "en": "ADC combines anti-alias filtering, periodic sampling ($T_s=1/f_s$), and $B$-bit quantization."
    },
    "how": {
      "vi": "Tỷ số tín hiệu trên nhiễu lượng tử (SQNR): $$\\mathrm{SQNR} \\approx 6.02\\, B + 1.76\\ \\text{dB}$$",
      "en": "Quantization SNR: $$\\mathrm{SQNR} \\approx 6.02\\, B + 1.76\\ \\text{dB}$$"
    },
    "why": {
      "vi": "Quyết định trực tiếp dải tần, độ động (dynamic range) và kích thước tệp âm thanh.",
      "en": "Sets frequency bandwidth, dynamic range, and raw storage size."
    },
    "specs": [
      [
        {
          "vi": "16-bit PCM",
          "en": "16-bit PCM"
        },
        "$\\approx 96$ dB dynamic range"
      ],
      [
        {
          "vi": "Thoại / Speech",
          "en": "Speech"
        },
        "16 kHz (đủ cho AI STT/TTS)"
      ]
    ],
    "fact": {
      "vi": "Mỗi 1 bit lượng tử hóa thêm vào giúp tăng tỷ số SNR khoảng 6 dB.",
      "en": "Every extra quantization bit adds roughly 6 dB of signal-to-noise ratio."
    }
  },
  "fourier-stft": {
    "id": "fourier-stft",
    "level": 2,
    "parent": "overview",
    "scene": "fourier-stft",
    "children": [],
    "rel": [
      "sampling-adc",
      "filters-ai"
    ],
    "chapters": [
      "02"
    ],
    "title": {
      "vi": "FFT, STFT & Mel-Spectrogram",
      "en": "FFT, STFT & Mel-Spectrogram"
    },
    "lead": {
      "vi": "STFT chia tín hiệu thành các khung chồng lấn để thấy tần số biến thiên theo thời gian.",
      "en": "STFT slices audio into overlapping windowed frames to track frequencies over time."
    },
    "what": {
      "vi": "Biến đổi FFT nhanh giảm độ phức tạp từ $O(N^2)$ xuống $O(N\\log N)$; thang Mel mô phỏng cảm nhận tai người.",
      "en": "FFT drops DFT cost from $O(N^2)$ to $O(N\\log N)$; the Mel scale mirrors human pitch perception."
    },
    "how": {
      "vi": "Công thức đổi Hz sang thang Mel: $$m = 2595 \\log_{10}\\!\\left(1 + \\frac{f}{700}\\right)$$",
      "en": "Hz-to-Mel perceptual mapping: $$m = 2595 \\log_{10}\\!\\left(1 + \\frac{f}{700}\\right)$$"
    },
    "why": {
      "vi": "Biểu diễn đầu vào chuẩn cho hầu hết mô hình nhận dạng giọng nói và phân loại nhạc.",
      "en": "Standard input representation for speech recognition and audio tagging."
    },
    "specs": [
      [
        {
          "vi": "Cửa sổ phổ biến",
          "en": "Windows"
        },
        "Hann, Hamming (giảm rò phổ)"
      ],
      [
        {
          "vi": "Hệ số bất định",
          "en": "Uncertainty"
        },
        "Cửa sổ dài ⇒ rõ tần số, mờ thời gian"
      ]
    ],
    "fact": {
      "vi": "Tai người nhạy phân biệt sự khác nhau ở tần số thấp hơn nhiều so với tần số cao — lý do dùng thang Mel.",
      "en": "Human ears resolve low frequencies far more finely than high ones — motivating the Mel scale."
    }
  },
  "filters-ai": {
    "id": "filters-ai",
    "level": 2,
    "parent": "overview",
    "scene": "filters-ai",
    "children": [],
    "rel": [
      "sampling-adc",
      "fourier-stft"
    ],
    "chapters": [
      "03"
    ],
    "title": {
      "vi": "Bộ lọc số & AI Âm thanh",
      "en": "Digital Filters & Audio AI"
    },
    "lead": {
      "vi": "Phép tích chập trong miền thời gian tương đương phép nhân đơn giản trong miền tần số.",
      "en": "Convolution in time equals pointwise multiplication in frequency."
    },
    "what": {
      "vi": "Bộ lọc FIR luôn ổn định và pha tuyến tính; IIR dùng phản hồi giúp bậc lọc thấp hơn. AI hiện đại học trực tiếp trên Log-Mel.",
      "en": "FIR filters are always stable with linear phase; IIR uses feedback for efficiency. Speech AI runs directly on Log-Mel."
    },
    "how": {
      "vi": "Đáp ứng bộ lọc FIR: $$y[n] = \\sum_{k=0}^{M-1} h[k]\\, x[n-k]$$",
      "en": "FIR filter equation: $$y[n] = \\sum_{k=0}^{M-1} h[k]\\, x[n-k]$$"
    },
    "why": {
      "vi": "Từ equalizer phòng thu đến chống ồn chủ động (ANC) và chuyển giọng thành văn bản.",
      "en": "Drives studio EQ, active noise cancellation, and speech-to-text."
    },
    "specs": [
      [
        {
          "vi": "FIR vs IIR",
          "en": "FIR vs IIR"
        },
        "FIR ổn định tuyệt đối · IIR gọn hơn"
      ],
      [
        {
          "vi": "Speech AI",
          "en": "Speech AI"
        },
        "Whisper, Conformer, Neural Codecs"
      ]
    ],
    "fact": {
      "vi": "Tích chập nhanh bằng FFT đặc biệt hiệu quả khi giả lập tiếng vang phòng lớn (reverb IR dài).",
      "en": "FFT-based overlap-add convolution excels for long room-reverb impulse responses."
    }
  }
};
