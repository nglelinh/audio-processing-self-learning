---
layout: post
title: introduction
order: 1
chapter: home
---

# Xử lý Âm thanh Thời gian thực: Từ Giải tích Fourier đến Lọc nhiễu Neural trên Web

Trong một cuộc gọi trực tuyến, tiếng gõ phím, tiếng quạt hay tiếng xe ngoài phố trộn vào giọng nói theo thời gian thực. Làm thế nào một trình duyệt web hay ứng dụng di động tách sạch giọng nói **chỉ trong vài mili-giây cho mỗi khung âm thanh**, mà không méo tiếng và không làm nghẽn CPU?

Khóa học song ngữ Việt – Anh (**11 chương, 53 bài giảng cho mỗi ngôn ngữ**) đưa kỹ sư phần mềm đi từ nguyên lý **Giải tích Fourier (FT, DFT, FFT, STFT/ISTFT)** và xử lý tín hiệu số cổ điển (**Wiener, Kalman, WebRTC APM, beamforming**) tới lọc nhiễu bằng mạng nơ-ron (**DeepFilterNet**) và triển khai thực chiến trên **AudioWorklet, WebAssembly SIMD, WebRTC / LiveKit** — gắn trực tiếp với hệ thống `mezonai/mezon-noise-suppression` (npm `deepfilternet3-noise-filter` 1.3.0).

<div class="content-box insight-box textbook-block" markdown="1">

**Bốn chặng hành trình từ toán tín hiệu đến sản phẩm thực tế:**

1. **Fourier & Pipeline Âm thanh (Chương 00–02):** Lấy mẫu Nyquist, DFT như phép đổi cơ sở trực giao, thuật toán FFT, cửa sổ hóa, chồng lắp–cộng (OLA) và đọc ảnh phổ (*spectrogram*).
2. **Lọc nhiễu Cổ điển & Neural SE (Chương 03–04):** Trừ phổ, lọc Wiener, trực giác Kalman, khử vọng AEC, beamforming và bước nhảy từ mặt nạ biên độ sang **lọc sâu phức (deep filtering)**.
3. **Kỹ thuật Thời gian thực & Triển khai Web (Chương 05–07):** Ngân sách độ trễ (*RTF*), vòng đệm (*ring buffer*), `AudioWorklet`, lượng tử hóa ONNX / `tract` / `simd128` WASM và tích hợp LiveKit `TrackProcessor`.
4. **Đánh giá & Đồ án Mezon (Chương 08–10):** Đo lường trung thực bằng **SI-SDR**, **DNSMOS**, kiểm thử thính giác và giải phẫu kiến trúc `deepfilternet3-noise-filter` (kèm phần mở rộng Rust `df-core`).

</div>

## Điều kiện đầu vào và lộ trình học

- **Đối tượng:** Kỹ sư phần mềm và sinh viên CNTT thành thạo TypeScript/JavaScript hoặc Python/Rust; **không yêu cầu học trước môn Xử lý tín hiệu số (DSP)**. Nên dùng tai nghe khi đối chiếu mẫu âm thanh.
- **Lộ trình đề xuất:** Bắt đầu từ [Chương 00 (Tiếng Việt)]({{ site.baseurl }}/contents/vi/chapter00/) hoặc [Chapter 00 (English)]({{ site.baseurl }}/contents/en/chapter00/), học liền mạch Chương 01–04 để nắm nền tảng Fourier và mô hình, Chương 05–07 cho kỹ thuật triển khai thời gian thực, Chương 08 để đánh giá khách quan và Chương 09 cho đồ án Mezon.

---

*English overview: This bilingual course (**11 chapters, 53 lessons per language**) guides software engineers from first-principles Fourier analysis (FT/DFT/FFT/STFT) and classical speech enhancement (Wiener, Kalman, WebRTC APM) to **DeepFilterNet**, real-time browser constraints (`AudioWorklet`, WASM SIMD, ONNX/`tract`), LiveKit `TrackProcessor` integration, rigorous evaluation (SI-SDR, DNSMOS), and the **Mezon** noise-suppression capstone (`deepfilternet3-noise-filter`).*
