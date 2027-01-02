---
layout: post
title: "Nội dung khóa học"
chapter: home
order: 2
lang: vi
---

Lọc nhiễu âm thanh thời gian thực cho kỹ sư phần mềm: từ **Giải tích Fourier & DSP âm thanh chuyên sâu** đến DeepFilterNet và tích hợp sản phẩm Mezon. Mỗi bài học bắt buộc đều có đầy đủ bản Việt–Anh, hình minh họa, mini-lab và bài tập kèm gợi ý. Mục tiêu tích hợp công khai là gói npm `deepfilternet3-noise-filter` 1.3.0 (`DeepFilterNoiseFilterProcessor` trên LiveKit track).

## Mục tiêu khóa học

- Xây dựng trực giác vững chắc về Fourier / DFT / FFT và pipeline âm thanh theo khung (STFT/ISTFT, hàm cửa sổ, OLA).
- Kết nối tiền xử lý cổ điển (NS / AEC / beamforming) với lọc nhiễu mạng nơ-ron hiện đại.
- Hiểu sâu họ mô hình DeepFilterNet và khi nào nên dùng các mô hình streaming siêu nhẹ.
- Làm chủ ràng buộc triển khai thực tế: RTF, `AudioWorklet`, suy luận tại thiết bị ORT/`tract`/WASM, WebRTC / LiveKit.
- Đánh giá khách quan bằng SI-SDR, DNSMOS, kiểm thử nghe và bộ chuẩn DNS Challenge.
- Đồ án tốt nghiệp: giải phẫu kỹ thuật phía sau `mezonai/mezon-noise-suppression` (`deepfilternet3-noise-filter`).

## Đề cương 11 chương

### [Chương 00 — Giới thiệu & Đặt bài toán]({{ site.baseurl }}/contents/vi/chapter00/)
Các loại nhiễu, xử lý thời gian thực vs ngoại tuyến, bản đồ khóa học và bối cảnh sản phẩm Mezon.

### [Chương 01 — Biến đổi Fourier & Biến đổi Rời rạc (Chuyên sâu)]({{ site.baseurl }}/contents/vi/chapter01/)
Trực giác FT liên tục → lấy mẫu, aliasing, Nyquist → DTFT / DFS / DFT → DFT như hệ cơ sở → FFT (radix-2, độ phức tạp) → FFT trên khung thời gian thực → danh sách lỗi kỹ sư hay gặp.

### [Chương 02 — Pipeline Xử lý Âm thanh]({{ site.baseurl }}/contents/vi/chapter02/)
PCM & tần số lấy mẫu → khung / hop / OLA → hàm cửa sổ & rò phổ → STFT/ISTFT cho tiếng nói → lọc miền thời gian vs tần số → đọc phổ đồ (spectrogram) → đánh đổi độ trễ – chất lượng.

### [Chương 03 — Lọc nhiễu Cổ điển, AEC & Beamforming]({{ site.baseurl }}/contents/vi/chapter03/)
Trừ phổ, lọc Wiener, trực giác Kalman, WebRTC APM và GSC/IVA làm tiền xử lý.

### [Chương 04 — Lọc nhiễu Neural & Họ DeepFilterNet]({{ site.baseurl }}/contents/vi/chapter04/)
Phổ phức, lọc sâu (deep filtering), tổng quan các mô hình kế nhiệm siêu nhẹ và cầu nối RNNoise.

### [Chương 05 — Ràng buộc Thời gian thực]({{ site.baseurl }}/contents/vi/chapter05/)
RTF, `AudioWorklet` / callback, ring buffer, underrun và trạng thái streaming.

### [Chương 06 — Suy luận Trên thiết bị (On-Device)]({{ site.baseurl }}/contents/vi/chapter06/)
ONNX / `tract` / ORT, lượng tử hóa, SIMD/WASM và đóng gói trình duyệt.

### [Chương 07 — Tích hợp Sản phẩm]({{ site.baseurl }}/contents/vi/chapter07/)
WebRTC / LiveKit `TrackProcessor`, tải mô hình từ CDN và giao diện npm Mezon.

### [Chương 08 — Đánh giá Chất lượng]({{ site.baseurl }}/contents/vi/chapter08/)
SI-SDR, DNSMOS, kiểm thử thính giác và bộ thước đo chuẩn DNS Challenge.

### [Chương 09 — Đồ án Thực chiến (Capstone)]({{ site.baseurl }}/contents/vi/chapter09/)
Kiến trúc Mezon NS, kỹ thuật vượt ngoài lớp wrapper, phần mở rộng Rust `df-core` và đề bài dự án.

### [Chương 10 — Tài liệu Tham khảo & Hướng mở rộng]({{ site.baseurl }}/contents/vi/chapter10/)
Danh mục đọc chọn lọc và ghi chú bảo trì.
