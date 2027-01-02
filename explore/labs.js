(function () {
  "use strict";
  const STORAGE_KEY = "audio-explore-lang";
  const GROUPS = [
{
  "title": {
    "vi": "Phòng thí nghiệm tích hợp (13)",
    "en": "Built-in Interactive Labs (13)"
  },
  "items": [
    {
      "vi": "Số phức trong Âm thanh: Biên độ & Pha",
      "en": "Complex Numbers in Audio: Basics",
      "url": "./labs/complex-numbers-audio-fundamentals.html"
    },
    {
      "vi": "Phổ phức, Bộ lọc & Xử lý Âm thanh nâng cao",
      "en": "Advanced Complex Audio Processing",
      "url": "./labs/complex-numbers-audio-advanced.html"
    },
    {
      "vi": "Phòng thí nghiệm Tín hiệu Âm thanh Phức",
      "en": "Complex Audio Signal Lab",
      "url": "./labs/complex-numbers-audio-processing.html"
    },
    {
      "vi": "Chuỗi Fourier cơ bản & Vòng tròn Epicycle",
      "en": "Fourier Series Basics",
      "url": "./labs/fourier-series-basics.html"
    },
    {
      "vi": "Chuỗi Fourier nâng cao & Phổ điều hòa",
      "en": "Enhanced Fourier Series Lab",
      "url": "./labs/fourier-series-enhanced.html"
    },
    {
      "vi": "Nền tảng Toán học Biến đổi Fourier",
      "en": "Fourier Mathematical Foundation",
      "url": "./labs/fourier-math-foundation.html"
    },
    {
      "vi": "Chuỗi Fourier vs Biến đổi Fourier",
      "en": "Fourier Series vs Transform",
      "url": "./labs/fourier-series-vs-transform.html"
    },
    {
      "vi": "Bài giảng tương tác Biến đổi Fourier",
      "en": "Interactive Fourier Transform Lesson",
      "url": "./labs/fourier-transform-lesson.html"
    },
    {
      "vi": "Thuật toán Biến đổi Fourier nhanh (FFT)",
      "en": "Fast Fourier Transform (FFT)",
      "url": "./labs/fast-fourier-transform.html"
    },
    {
      "vi": "Sóng vuông & Hiện tượng Gibbs",
      "en": "Square Wave & Gibbs Phenomenon",
      "url": "./labs/fourier-square-wave.html"
    },
    {
      "vi": "Sóng răng cưa (Sawtooth Wave)",
      "en": "Sawtooth Wave Synthesis",
      "url": "./labs/fourier-sawtooth.html"
    },
    {
      "vi": "Sóng tam giác (Triangle Wave)",
      "en": "Triangle Wave Synthesis",
      "url": "./labs/fourier-triangle-wave.html"
    },
    {
      "vi": "Khử nhiễu bằng Trừ phổ (Spectral Subtraction)",
      "en": "Spectral Subtraction Noise Cancellation",
      "url": "./labs/spectral-subtraction-noise-cancellation.html"
    }
  ]
},

  {
    "title": {
      "vi": "iDSP & Fourier Labs",
      "en": "iDSP & Fourier Labs"
    },
    "items": [
      {
        "vi": "iDSP — Interactive DSP Lab",
        "en": "iDSP — Interactive DSP Lab",
        "url": "https://thierrydutoit.github.io/iDSP/"
      },
      {
        "vi": "Interactive Math — Fourier Analysis",
        "en": "Interactive Math — Fourier Analysis",
        "url": "https://github.com/nglelinh/interactive_math/tree/main/fourier-analysis"
      }
    ]
  }
];
  const btn = document.getElementById("btn-labs");
  const dialog = document.getElementById("labs-dialog");
  const closeBtn = document.getElementById("labs-close");
  const search = document.getElementById("labs-search");
  const tree = document.getElementById("labs-tree");
  const titleEl = document.getElementById("labs-title");
  const subEl = document.getElementById("labs-sub");
  const btnLang = document.getElementById("btn-lang");
  if (!btn || !dialog || !tree) return;

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "vi") return saved;
    } catch (_) {}
    if (btnLang && btnLang.textContent.trim() === "VI") return "en";
    return "vi";
  }

  function render() {
    const lang = getLang();
    const q = (search && search.value || "").trim().toLowerCase();
    if (titleEl) titleEl.textContent = lang === "en" ? "Interactive Labs & Visualizers" : "Phòng thí nghiệm & Mô phỏng tương tác";
    if (subEl) subEl.textContent = lang === "en" ? "Reactive DSP tools (iDSP) and Fourier analysis demos." : "C\u00f4ng c\u1ee5 th\u1ef1c h\u00e0nh DSP t\u01b0\u01a1ng t\u00e1c (iDSP) v\u00e0 ph\u00e2n t\u00edch Fourier.";
    if (closeBtn) {
      closeBtn.textContent = lang === "en" ? "✕ Close" : "✕ Đóng";
      closeBtn.setAttribute("aria-label", lang === "en" ? "Close" : "Đóng");
    }
    if (search) search.placeholder = lang === "en" ? "Filter simulations..." : "Tìm nhanh mô phỏng...";

    let html = "";
    let count = 0;
    for (const g of GROUPS) {
      const filtered = g.items.filter((it) => {
        if (!q) return true;
        return it.vi.toLowerCase().includes(q) || it.en.toLowerCase().includes(q) || it.url.toLowerCase().includes(q);
      });
      if (!filtered.length) continue;
      count += filtered.length;
      html += '<div class="ov-group"><h3 class="ov-group-title">' + g.title[lang] + '</h3><div class="csvis-grid">';
      for (const it of filtered) {
        html += '<a class="csvis-card" href="' + it.url + '" target="_blank" rel="noopener noreferrer">' +
          '<span>' + it[lang] + '</span><span class="csvis-card-arrow" aria-hidden="true">↗</span></a>';
      }
      html += "</div></div>";
    }
    tree.innerHTML = count ? html : '<p class="csvis-empty">' + (lang === "en" ? "No matching labs." : "Không tìm thấy mô phỏng phù hợp.") + "</p>";
  }

  btn.addEventListener("click", () => {
    render();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "open");
    if (search) search.focus();
  });
  if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  if (search) search.addEventListener("input", render);
  if (btnLang) btnLang.addEventListener("click", () => setTimeout(render, 0));
})();
