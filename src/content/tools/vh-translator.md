---
title: 'VH Translator — Tool Dịch Màn Hình Game Thời Gian Thực'
date: 2026-11-29
version: 'v1.2.0'
os: ['Windows 10 (2004+)', 'Windows 11 (64-bit)']
cover: '/images/posts/tools-vh-translator.webp'
badge: 'Mới'
drive_url: 'https://github.com/Hugz211104/VH-trans-screen/releases/download/v1.2.0/VHGameTranslator.exe'
sha256: 'a643fc63c889282d8895eb0d3ecd59be060a978c11e67a3bf80f5b51cd967241'
filename: 'VHGameTranslator.exe'
github_release_url: 'https://github.com/Hugz211104/VH-trans-screen/releases/tag/v1.2.0'
tags: ['Tool', 'Dịch màn hình', 'OCR', 'AI', 'Windows']
summary: 'Ứng dụng dịch màn hình game thời gian thực theo phong cách WindowTranslator cho Windows 10/11: mặt nạ chữ SIMD/AVX2 tăng tốc 3–5×, OCR GRAY8/PP-OCRv5 nhanh hơn 1.26–1.79×, Hybrid song song AI, tái sử dụng phiên, cache rapidfuzz Indel và chế độ máy yếu.'
---

> Kho mã nguồn mở: [GitHub — Hugz211104/VH-trans-screen](https://github.com/Hugz211104/VH-trans-screen)
>
> Tác giả: **Hưng** · Ngôn ngữ & nền tảng: **Python 3.11+ / PyQt6** · Dung lượng bản đóng gói độc lập (`VHGameTranslator.exe`): **`~88.28 MiB` (`92,570,702` bytes)**

**VH Translator** là công cụ dịch màn hình game thời gian thực (*real-time screen translator*) được xây dựng theo phong cách **WindowTranslator** dành riêng cho **Windows 10 (2004+) / Windows 11 64-bit**. Thay vì đẩy text sang một cửa sổ phụ rời rạc, ứng dụng chụp trực tiếp vùng phụ đề game bằng bộ đệm BGRA độ trễ cực thấp, nhận diện chữ ngay trên máy bằng **OCR cục bộ**, chia luồng dịch qua **HTTP/2 hoặc AI SSE Streaming song song Hybrid** rồi vẽ hộp chữ tiếng Việt đè gọn gàng đúng lên vị trí câu gốc — **click chuột xuyên qua hoàn toàn**, tự ẩn khỏi ảnh chụp màn hình để không tự đọc lại chữ vừa dịch.

---

## 1. Kiến Trúc Xử Lý Độ Trễ Thấp (Real-Time Pipeline)

Từ bản **v1.2.0**, toàn bộ pipeline **Producer – Consumer (`_LatestFrameSlot` Drop-Oldest)** trong `TranslationWorker` (`PyQt6 QThread` + `asyncio`) được tối ưu sâu từ khâu chụp, OCR đến tái sử dụng phiên theo từng khối thoại:

1. **Chụp vùng cắt ROI & Hàng đợi Drop-Oldest (`ScreenCapturer` + `_LatestFrameSlot`):** dùng `mss` chụp trực tiếp vùng chữ nhật vật lý đã khoanh (không bao giờ chụp thừa toàn màn hình), đẩy vào slot 1 phần tử luôn ghi đè khung cũ (`Drop-Oldest`) để bộ máy dịch luôn xử lý khung hình mới nhất mà không bao giờ dồn lag.
2. **Mặt nạ chữ SIMD/AVX2 chống nền 3D động (nhanh hơn `3–5×`):** dồn kênh xanh lục vào bộ đệm liên tục không cấp phát thừa để chạy trích xuất mặt nạ 1/4-scale (~`0.06–0.10 ms`, nhanh hơn **`4.89×`**) kèm cắt nhanh khung tĩnh (`3.17–3.68×` nhanh hơn). Bộ lọc bắt chuẩn cả phụ đề sáng lẫn chữ mực tối trên nền giấy da, đồng thời giãn `3×3` để bỏ qua sóng biển, mây và ánh sáng 3D chuyển động.
3. **Tái sử dụng phiên (`session_reuse`) & Trigger chữ chạy chống nháy:** khử rung OCR bằng C++ `rapidfuzz` (`_is_same_scene`, ngưỡng `91%` kèm cắt tỉa theo biên độ dài). Các cụm chữ đã xuất hiện trong phiên được điền ngay lên lớp phủ trong lúc chỉ gửi mạng các dòng mới; chữ chạy (*typewriter*) kết thúc `. ? ! … 。 ？ ！` bắn dịch ngay (`0 ms`), đang gõ dở debounce linh hoạt `85–150 ms` (trần tối đa `360 ms`) và **hủy ngang (`Preemptive Cancel`)** request AI cũ khi qua thoại mới.
4. **Chế độ máy yếu (`low_spec_mode`) & Tự giãn nhịp quét (`adaptive_idle_poll`):** tự động giãn chu kỳ quét lên `220 ms` (hoặc `320 ms` ở máy yếu) sau `1.5–2.5` giây màn hình đứng yên để giảm tải CPU/GPU/pin; đồng thời hiển thị trực tiếp **4 khâu đo độ trễ** (**Chụp / So**, **OCR**, **Dịch `TTFT / tổng`**, **Bộ nhớ đệm**) trên thanh bên.
5. **Vẽ lớp phủ chống đè 2 chiều (`TranslationOverlay`):** định vị theo tọa độ chuẩn hóa độc lập DPI (tự xử lý đa màn hình Scaling), tìm giới hạn mở rộng an toàn với các hộp lân cận và tự co cỡ chữ mượt mà.

---

## 2. Ba Chế Độ OCR Cục Bộ & Tối Ưu Máy Yếu

Tùy theo phong cách font chữ của từng tựa game và cấu hình máy, tab **Điều khiển và tốc độ** hỗ trợ 3 bộ nhận diện chạy **100% offline trên máy** (tăng tốc **`1.26× – 1.79×`** ở bản `v1.2.0`):

| Chế độ OCR | Công nghệ lõi | Độ trễ / Đặc điểm | Khi nào nên chọn? |
| :--- | :--- | :--- | :--- |
| **PP-OCRv5 Đa font** *(Mặc định)* | `RapidOCR` + `ONNX Runtime` (`ch_PP-OCRv5_det_mobile.onnx`, `latin_PP-OCRv5_rec_mobile.onnx`) | Nhanh hơn **`1.26×`** nhờ nạp ấm model lúc khởi động, `rec_batch_num=1` & `cv2.dnn.blobFromImage` (`640 / 960 / 1280 px`) | Game dùng **font nghệ thuật, font hải tặc, chữ viết tay, chữ trên nền giấy da hoặc có viền bóng** |
| **Windows + Tăng nét** | `WinRT Windows.Media.Ocr` truyền thẳng bộ đệm `GRAY8` vào `SoftwareBitmap` | Nhanh hơn **`1.79×`** nhờ bỏ bước chuyển màu trung gian `RGBA`/`BGRA` | Game font serif mảnh, hơi mờ hoặc nền tương phản trung bình |
| **Windows Nhanh** | `WinRT Windows.Media.Ocr` nạp thẳng `GRAY8` `SoftwareBitmap` | Nhanh hơn **`1.35×`**, cực nhẹ CPU/RAM | Game có font sans-serif rõ ràng hoặc laptop / máy cấu hình yếu |

### Khoanh vùng thông minh, Preset tốc độ & Chế độ máy yếu / Laptop

- **Hai chế độ lấy khung hình:**
  - **Theo cửa sổ game:** tự bám theo `HWND` cửa sổ game kể cả khi bạn kéo di chuyển cửa sổ; có tùy chọn **Chỉ hiện lớp phủ khi cửa sổ game đang được chọn** (`only_when_focused`) để khi `Alt+Tab` ra ngoài không bị chữ dịch che trình duyệt. Kèm 3 vùng cắt dựng sẵn ngay trong cửa sổ: **`Toàn cửa sổ`**, **`Phụ đề dưới (38%)`** và **`Hội thoại giữa-dưới (44% chiều cao × 76% rộng)`**.
  - **Vùng cố định:** dùng công cụ kéo chọn trực tiếp bất kỳ khu vực nào trên màn hình (`RegionSelector`) — rất tiện khi chỉ cần dịch khung chat, thẻ vật phẩm hoặc video/visual novel.
- **Ba mức thiết lập nhanh (chu kỳ quét `50–1200 ms`, mặc định `80 ms / 960 px`):**
  - `Siêu tốc — 60 ms / 640 px` *(tối ưu cho vùng phụ đề cắt gọn)*
  - `Cân bằng — 80 ms / 960 px` *(mặc định cân bằng tốc độ và độ nét)*
  - `Chữ nhỏ — 120 ms / 1280 px` *(nét hơn cho toàn cửa sổ 1080p–2K hoặc chữ bé)*
- **Chế độ máy yếu / Laptop (`low_spec_mode`):** tự nhận diện số luồng CPU và dung lượng RAM, cho phép giới hạn luồng xử lý, giảm giới hạn cache xuống `6.000` mục và cung cấp nút một chạm **Áp dụng cấu hình siêu nhẹ** (`Windows Nhanh · 640 px · 140 ms · tắt bóng chữ · bật tự giãn nhịp quét`).
- **Lọc nhiễu cảnh 3D & chống nháy hội thoại:** bật mặc định cả **Lọc mặt nạ chữ khi so khung hình (`text_mask_diff`)** lẫn bộ lọc theo tỷ lệ cho **chỉ số FPS, ping, la bàn (`N/NW/°`), đơn vị đo khoảng cách (`m/km/ft/yd`), HP/MP/Lv** (`filter_hud_noise`); gộp đoạn chuẩn thứ tự đọc, kiểm tra trùng cảnh bằng C++ `rapidfuzz` (`91%`) và yêu cầu **2 lần quét rỗng liên tiếp** mới xóa phụ đề đang hiển thị.

---

## 3. Bộ Máy Dịch Đa Kênh, Tiered Routing & Cache Bất Đồng Bộ

Ở tab **API và mô hình**, **VH Translator** kết hợp đồng thời tốc độ của HTTP/2, AI SSE Streaming chạy song song Hybrid và cơ chế cache không chặn luồng:

1. **Google Translate miễn phí (HTTP/2 Keep-Alive):** không cần API key, phản hồi trung bình **`~45 ms`**, tự động đóng gói tối ưu theo chiều dài byte URL-encoded (tối đa `28` cụm / `1.800` byte mỗi lượt `dict-chrome-ex`) và tách dự phòng từng cụm nếu gặp giới hạn.
2. **Google Gemini API (AI Studio & Vertex AI Express):**
   - Hỗ trợ trực tiếp cả khóa AI Studio (`AIza...`) lẫn khóa Vertex AI Express (`AQ....`), tích hợp **SSE Streaming** (`streamGenerateContent?alt=sse`) đổ chữ trực tiếp lên lớp phủ (~`45 ms` mỗi nhịp cập nhật) và tự lọc bỏ phần suy luận `thought`.
   - Dùng `systemInstruction` cố định với **prompt gọn (`< 75` token)** tối ưu *prefix/KV-cache*, tính động `maxOutputTokens` (`384–2048`), tự động thử danh sách dự phòng (`gemini-flash-lite-latest`, `gemini-3.1-flash-lite`, `gemini-3.8-flash`) khi gặp `429`/`503`/`404` và tránh khóa cứng lỗi `401/403/404`.
3. **Groq / Cerebras / DeepSeek / OpenAI / OpenRouter / Ollama & llama.cpp nội bộ:** dùng bộ phân tích streaming **`_IncrementalStreamParser`** tốc độ `O(N)` loại bỏ thẻ `<think>...</think>` ngay khi đang đổ chữ (kèm `/no_think` cho Qwen3), giữ `keep_alive: 15m` cho máy chủ cục bộ (`localhost`), tích hợp **6 cấu hình mẫu** và tự định tuyến Base URL khi nhập khóa `gsk_` (Groq) hoặc `csk-` (Cerebras).
4. **Chia 2 luồng (`tiered_routing`), Hybrid song song AI & Gộp request trùng (`in-flight coalescing`):**
   - **Tiered Routing:** tự phát hiện nhãn UI/nút bấm ngắn `1–4` từ (`<= 7` ký tự CJK/Hàn không dấu ngắt câu) để đẩy qua Google HTTP/2 (~`45 ms`), chỉ đưa hội thoại dài lên LLM.
   - **Hybrid Fast Preview chạy song song AI:** kích hoạt đồng thời bản xem nhanh HTTP/2 và luồng AI SSE Streaming để vừa có chữ đọc ngay vừa cập nhật văn phong chuẩn xác với đo **TTFT** thực tế; gộp yêu cầu trùng đang chạy (**in-flight coalescing**) để không gọi lặp API khi các khung quét sát nhau.
5. **Bộ nhớ đệm 2 tầng LRU (`translation_cache.json`, ghi nền bất đồng bộ):** mặc định `12.000` mục (`6.000` mục ở chế độ máy yếu), ghi đĩa nền không chặn luồng dịch (debounce `2.5s` với lock I/O riêng và ghi nguyên tử). **Tầng 1** tra hash `O(1)` và **Tầng 2** dùng phân vùng theo độ dài chính xác kết hợp C++ **`rapidfuzz` `Indel.distance`** (`>= 93%`) cùng *negative miss cache* (`256` mục) — khớp nhanh hơn **`2.75×`** và nhanh hơn **`74×`** khi gặp lại câu miss.

---

## 4. Lớp Phủ Click-Through Thông Minh & Mini HUD

Tab **Giao diện lớp phủ** được chăm chút để hộp dịch hòa vào giao diện game tự nhiên nhất:

- **Click xuyên & không cướp tiêu điểm:** cửa sổ overlay dùng tập cờ Win32 `WS_EX_LAYERED | WS_EX_TRANSPARENT | WS_EX_TOOLWINDOW | WS_EX_NOACTIVATE` — mọi thao tác chuột, ngắm bắn, bấm kỹ năng đều đi thẳng vào game và không hiện rác trên `Alt + Tab`.
- **Chống lặp chữ nhờ `WDA_EXCLUDEFROMCAPTURE`:** tự động loại bỏ lớp phủ và thanh Mini HUD khỏi dữ liệu chụp màn hình (trên Windows 10 2004 trở lên), đảm bảo OCR luôn chỉ nhìn thấy chữ gốc của game.
- **Tự lấy màu nền thích ứng (`adaptive_bg`):** tính trung vị màu viền quanh hộp chữ gốc bằng NumPy rồi chọn màu nền/chữ tối ưu độ tương phản (hoặc cho phép người dùng tự cố định màu nền, màu chữ, độ đậm `bg_opacity`, đệm lề, bo góc, đổ bóng và phông chữ).
- **Chống đè hộp 2 chiều & Xem thử trực tiếp:** thuật toán `_compute_neighbor_limits` + `_resolve_remaining_overlaps` tự tính khoảng an toàn và thu nhỏ font tự động (`min_font_size` đến `max_font_size`, có thể co xuống `6–7pt` ở ô hẹp) để các nút menu sát nhau không bao giờ chồng đè; hỗ trợ khung **Xem thử ngay trong tab** và nút **Xem thử toàn màn hình (4 giây)**.
- **Thanh Mini HUD & Single-Instance Mutex:** thanh nổi nhỏ gọn ở góc màn hình giúp theo dõi độ trễ (`OCR / Dịch / Bộ nhớ đệm`) và bật/tắt nhanh mà không chiếm màn hình; ứng dụng cũng khóa đơn tiến trình (`acquire_single_instance`) để bấm mở lại sẽ gọi đúng cửa sổ đang chạy thay vì nhân bản nhiều instance.

---

## 5. Phím Tắt Toàn Cục & Hướng Dẫn Sử Dụng

Toàn bộ phím tắt được đăng ký qua Windows API **`RegisterHotKey`** thay vì dùng hook bàn phím toàn cục, nhờ vậy **không gây độ trễ hay khựng phím** khi đang combat trong game.

| Phím tắt | Chức năng |
| :--- | :--- |
| **`Alt + T`** | Bắt đầu hoặc Dừng dịch tự động |
| **`Alt + S`** | Quét và dịch nhanh một lần (hoặc ép quét lại khung hiện tại ngay) |
| **`Alt + H`** | Ẩn hoặc Hiện nhanh lớp phủ tiếng Việt |

### Cách 1: Dùng bản `.exe` đóng gói sẵn (Khuyên dùng)

1. Tải trực tiếp file **`VHGameTranslator.exe`** từ nút tải phía trên (hoặc qua trang [GitHub Releases](https://github.com/Hugz211104/VH-trans-screen/releases/tag/v1.2.0)) và kiểm tra khớp mã **SHA-256**.
2. Đặt **`VHGameTranslator.exe`** vào một thư mục riêng gọn gàng và mở chạy trực tiếp — **không cần cài Python hay tải thêm model** (đã đóng gói sẵn Python, Visual C++ runtime, `rapidfuzz` và 2 model đa font `PP-OCRv5`). File `settings.json` và `translation_cache.json` sẽ tự lưu ngay cạnh file `.exe`.
3. Chuyển game sang chế độ **`Borderless Windowed`** (Không viền) hoặc **`Windowed`** (với *Exclusive Fullscreen*, Windows không cho phép vẽ lớp phủ đè lên trên).
4. Trong tab **Điều khiển và tốc độ**, chọn đúng cửa sổ game, khoanh vùng cắt phụ đề *(nên chọn `Phụ đề dưới (38%)` hoặc `Hội thoại giữa-dưới (44%)` để tăng tốc OCR lên nhiều lần)* rồi nhấn **`Bắt đầu dịch`** hoặc bấm **`Alt + T`**.

### Cách 2: Chạy hoặc tự đóng gói từ mã nguồn

Yêu cầu: **Windows 10 (2004+) / Windows 11 (64-bit)** và **Python 3.11+**.

```powershell
git clone https://github.com/Hugz211104/VH-trans-screen.git
cd VH-trans-screen
```

- **Chạy nhanh:** nháy đúp vào `run.bat` để tự tạo `.venv`, cài gói từ `requirements.txt` và mở ứng dụng.
- **Hoặc tự chạy & đóng gói `.exe` bằng PowerShell:**

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe main.py

# Nếu muốn tự build lại file dist\VHGameTranslator.exe
.\.venv\Scripts\python.exe -m pip install pyinstaller
.\.venv\Scripts\python.exe build_exe.py
```

> **Mẹo & Lưu ý bảo mật:**
> - Với game tiếng Nhật, Trung hoặc Hàn khi dùng chế độ **Windows OCR**, nhớ cài gói ngôn ngữ tương ứng trong **Windows Settings -> Time & Language -> Language & Region** (hoặc chuyển sang **PP-OCRv5 Đa font** và chọn đúng ngôn ngữ nguồn trong app).
> - Nếu bạn nhập API Key cá nhân (Gemini, Groq, OpenAI, DeepSeek...), **tuyệt đối không chia sẻ hoặc commit file `settings.json`** đang lưu khóa của bạn lên kho lưu trữ công khai.

---

## 6. Changelog

### `v1.2.0` (29/11/2026)
- Phát hành bản tối ưu **`VHGameTranslator.exe`** (64-bit, `92,570,702` bytes, `~88.28 MiB`), tinh gọn hơn nhờ loại bỏ các plugin/DLL thừa của `rapidocr` (`pytorch`, `paddle`, `openvino`, `tensorrt`, `mnn`).
- **Tăng tốc phát hiện đổi khung hình `3–5×`:** tối ưu mặt nạ chữ chống nền 3D động bằng **SIMD/AVX2** (`~0.06–0.10 ms`, tách mặt nạ nhanh **`4.89×`**, so sánh khung tĩnh nhanh **`3.17–3.68×`**) kèm cắt nhanh khung không đổi.
- **Tăng tốc OCR cục bộ `1.26× – 1.79×`:** truyền thẳng **`GRAY8` `SoftwareBitmap`** vào Windows OCR giúp **Windows Nhanh** tăng **`1.35×`** và **Windows + Tăng nét** tăng **`1.79×`**; **PP-OCRv5 Đa font** tăng **`1.26×`** nhờ nạp ấm model lúc khởi động, `rec_batch_num=1` và tiền xử lý `cv2.dnn.blobFromImage`.
- **Cache bất đồng bộ, so mờ nhanh hơn & gộp request trùng:** ghi `translation_cache.json` chạy nền hoàn toàn (debounce `2.5s`, `12.000` mục mặc định / `6.000` mục máy yếu); Tầng 2 phân vùng theo độ dài chính xác với `rapidfuzz` `Indel.distance` + negative miss cache nhanh hơn **`2.75×`** khi khớp và **`74×`** khi gặp lại miss; bổ sung **in-flight coalescing** và đóng gói Google Translate tối đa `28` cụm / `1.800` byte.
- **Pipeline mượt hơn & Chế độ máy yếu:** thêm **tái sử dụng phiên (`session_reuse`)**, chạy **Hybrid Fast Preview song song AI** kèm parser SSE `O(N)` lọc `<think>`/`thought`, bổ sung **Chế độ máy yếu / Laptop** (nút cấu hình siêu nhẹ `640 px / 140 ms / Windows OCR`) và **Tự giãn nhịp quét** (`220–320 ms` khi khung hình đứng yên).
- **Sửa lỗi ổn định:** khắc phục quét OCR kép khi khởi động/ép quét, lỗi mất lớp phủ lúc chữ chạy, lỗi ghi nhớ sai chuỗi chưa dịch, lỗi cache rỗng, lỗi khóa cứng HTTP `401/403/404` và cô lập handle `WinDLL` cho `RegisterHotKey`.

### `v1.1.0` (26/11/2026)
- Phát hành bản cập nhật **`VHGameTranslator.exe`** (64-bit, `95,996,413` bytes, `~91.55 MiB`) kèm `rapidfuzz` C++ được đóng gói sẵn trong file `.exe`.
- **Chia 2 luồng dịch (Tiered Routing):** nút bấm và nhãn UI ngắn `1–4` từ đi thẳng luồng HTTP/2 nhanh (`~45 ms`) song song với hội thoại dài đẩy lên AI.
- **SSE Streaming & Prompt gọn (`< 75` token):** đổ chữ trực tiếp lên lớp phủ cho cả **Gemini** (`streamGenerateContent?alt=sse` + `systemInstruction`) và **OpenAI / Groq / Cerebras / DeepSeek / OpenRouter / Ollama / llama.cpp** (`stream: true`, tự lọc `<think>`), đồng thời sửa lỗi cắt cụt câu trên Gemini (`maxOutputTokens` linh hoạt `384–2048`).
- **Cache 2 tầng với `rapidfuzz`:** Tầng 1 hash chính xác `O(1)` (`~0.01 ms`) + Tầng 2 so mờ C++ (`≥ 93%`, `~0.3 ms`) bắt gọn lỗi OCR lệch 1–2 ký tự.
- **Mặt nạ chữ chống nền 3D động (`< 0.4 ms`):** lọc nét chữ 1/4-scale (`< 0.2 ms`) + giãn `3×3` để loại bỏ lượt OCR thừa khi sóng, mây, ánh sáng chuyển động phía sau phụ đề.
- **Pipeline Drop-Oldest + Trigger chữ chạy + Hủy ngang (Preemptive Cancel):** dùng slot 1 phần tử chống dồn lag, bắn dịch ngay ở dấu kết câu (`0 ms`) hoặc đợi `130 ms` khi đang gõ dở, cập nhật preset mặc định **`80 ms / 960 px`** và hiển thị đo độ trễ **4 khâu trực tiếp** (`Chụp / So`, `OCR`, `Dịch TTFT / tổng`, `Bộ nhớ đệm`).

### `v1.0.0` (25/11/2026)
- Phát hành bản chính thức đầu tiên **`VHGameTranslator.exe`** (64-bit, `94,426,832` bytes) qua GitHub Actions Windows runner.
- Đóng gói sẵn mô hình **PP-OCRv5 Đa font (`rapidocr` + `onnxruntime`)** chạy offline bên cạnh **Windows OCR + Tăng nét** và **Windows Nhanh**.
- Hỗ trợ dịch **Google Translate HTTP/2 Keep-Alive**, **Google Gemini (AI Studio / Vertex Express)**, **Groq / Cerebras / DeepSeek / OpenAI / OpenRouter / Ollama** cùng chế độ **Hybrid**, cache LRU `15.000` mục và lớp phủ **`WDA_EXCLUDEFROMCAPTURE`** chống lặp hình.
