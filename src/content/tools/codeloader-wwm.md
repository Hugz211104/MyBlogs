---
title: 'CodeLoader WWM (PC) — Tool Tự Động Nhập Giftcode'
date: 2026-12-05
version: 'v3.0.0'
os: ['Windows 10', 'Windows 11']
cover: '/images/posts/tools-codeloader-wwm.webp'
badge: 'Mới'
drive_url: 'https://github.com/Hugz211104/codeloader_exe/releases/download/v3.0.0/CodeLoaderWWM.exe'
github_release_url: 'https://github.com/Hugz211104/codeloader_exe/releases/tag/v3.0.0'
sha256: 'b7c41b24d7837e27f9e57f6f202c3fff84ab1f3c0dab76718f528f4f87debfa2'
filename: 'CodeLoaderWWM.exe'
tags: ['Tool', 'Where Winds Meet', 'Windows', 'Auto', 'Open Source']
summary: 'Tool Windows WPF GPU-accelerated (1 file .exe ~187 KB) tự đồng bộ Live API Giftcode Where Winds Meet, giao diện Warm Black & Gold sắc nét, chế độ Mini-HUD nổi gọn đè game, bảng 5 cột responsive kèm Copy/Đã dùng trực tiếp từng dòng và tùy chỉnh 1–6 điểm (F1–F6).'
---

**CodeLoader WWM (PC)** là phiên bản Windows 10/11 hoàn toàn mới xây dựng bằng **WPF tăng tốc phần cứng (1 file `.exe` duy nhất ~187 KB**, không cần cài thêm Python hay thư viện ngoài), phát triển theo hướng **mã nguồn mở & phi lợi nhuận**. Tool kết nối trực tiếp Live API từ trang [Giftcode WWM](/codes) để tự động tải và nhập hàng loạt mã đổi thưởng trong **Where Winds Meet** cũng như nhiều game PC khác.

### Tính năng nổi bật

- **Đồng bộ Live API trực tiếp:** Tự động tải toàn bộ danh sách giftcode còn hạn từ `myblogs.vhug.workers.dev/api/wwm-codes`, lưu trạng thái đã dùng cục bộ (`config.json`) để lần sau chỉ chạy tiếp mã mới.
- **Quản lý danh sách mã chi tiết & thông minh:** Thống kê nhanh 4 chỉ số **Còn hạn / Chưa dùng / Sắp hết hạn / Đã dùng**, hiển thị rõ badge **`MỚI`**, **thời hạn còn lại** (`Còn X ngày`, `Còn X giờ`, `Vĩnh viễn` với màu cảnh báo), **nguồn/tag** (`hutuo`, `Dài hạn`, `Thủ công`), kèm 4 tab lọc, nút **Sắp xếp** (*Mới nhất / Sắp hết hạn / Chưa dùng / A → Z*) và tự chuyển sang **bảng 5 cột đầy đủ** khi phóng to toàn màn hình.
- **Tùy chỉnh linh hoạt `1–6` điểm chạm & chọn điểm tự dán (`Ctrl+V`):** Phù hợp cho cả *Where Winds Meet* lẫn các game PC có số bước bấm khác nhau. Có tùy chọn tự bấm `Ctrl+A` xóa sạch chữ cũ trước khi dán.
- **Gán tọa độ siêu nhanh ngay trong game:** Chỉ cần rê chuột vào đúng nút trong game rồi bấm phím tắt **`F1`–`F6`** (hoặc dùng nút **`Lấy (3s)`** đếm ngược), không cần Alt-Tab qua lại.
- **Chế độ Mini-HUD nổi gọn đè game (`▣ Thu gọn HUD`):** Thu gọn toàn bộ app thành 1 thanh nổi mảnh bo góc kéo thả tự do ở góc màn hình game, hiển thị tiến trình hiện tại kèm nút `▶ F8`, `⏹ F9` và `⤢ Mở rộng`.
- **Giao diện WPF Warm Black & Gold sắc nét trên mọi DPI:** Tương phản cao chuẩn kiếm hiệp (nền obsidian `#0B0A09` + điểm nhấn vàng kim `#D9B15F`), thanh cuộn tối siêu mảnh 6px, nút Copy / Đánh dấu trực tiếp trên từng dòng code và thông báo Toast trượt mượt.
- **Tự kiểm tra bản cập nhật từ GitHub:** Nút **Cập nhật** tự đối chiếu bản mới nhất trên [GitHub Releases](https://github.com/Hugz211104/codeloader_exe/releases).

### Hướng dẫn tải & khởi chạy

1. Bấm nút **Tải trực tiếp (.exe)** hoặc **GitHub Releases** ở hộp tải phía trên để tải tệp **`CodeLoaderWWM.exe`** (có thể đối chiếu mã **SHA-256** để đảm bảo file nguyên bản build trực tiếp từ GitHub Actions).
2. Đặt `CodeLoaderWWM.exe` vào một thư mục riêng (ví dụ `D:\Tools\CodeLoaderWWM\`) để file cấu hình `config.json` được lưu gọn cùng chỗ.
3. Nhấp đúp mở **`CodeLoaderWWM.exe`**:
   - Nếu **Windows SmartScreen** hiện thông báo *"Windows protected your PC"* do tệp mã nguồn mở chưa mua chứng chỉ ký số thương mại, bấm **More info (Thông tin thêm) → Run anyway (Vẫn chạy)**.
   - **Mẹo quan trọng:** Nếu game *Where Winds Meet* đang chạy dưới quyền Quản trị viên, hãy **nhấp chuột phải vào `CodeLoaderWWM.exe` → Run as administrator** để chuột ảo và phím tắt `F1`–`F9` hoạt động ổn định trong game.

### Hướng dẫn cấu hình & lấy tọa độ (`1–6` điểm)

1. **Chọn số điểm & điểm dán ở khung *Cấu hình điểm chạm & tốc độ*:**
   - **Số điểm (`1–6`):** Bấm nút `− / +` để chọn tổng số bước click cho 1 vòng nhập mã (với *Where Winds Meet* khuyến nghị **`4 điểm`**).
   - **Điểm dán `Ctrl+V` (`0–N`):** Chọn bước sẽ tự động dán giftcode (mặc định **Điểm `2`**, hiện dấu `2* · Tự dán Ctrl+V`; chỉnh về `0` nếu chỉ muốn auto click không dán).
   - **Tốc độ (độ trễ):**
     - **Trễ điểm:** `450 ms` (thời gian nghỉ giữa mỗi cú click).
     - **Sau dán:** `250 ms` (chờ ô nhập nhận đủ chữ sau khi `Ctrl+V`).
     - **Vòng:** `1200 ms` (thời gian nghỉ sau mỗi mã để game xử lý thông báo trước khi qua mã tiếp theo — nếu mạng chậm nên tăng lên `1500–2000 ms`).
   - Giữ bật dấu tick **Tự `Ctrl+A` xóa ô trước khi dán** để tránh trường hợp mã cũ chưa xóa bị dán chồng lên mã mới.

2. **Lấy tọa độ các nút trong game:**
   - Mở game **Where Winds Meet** (khuyến nghị chế độ **Borderless / Cửa sổ không viền**), vào màn hình **Thông Tin Tài Khoản → Mã đổi thưởng**.
   - Đảm bảo nút **Ghim: Bật** trên thanh tiêu đề tool (hoặc cứ đứng trong game).
   - **Cách nhanh nhất:** Rê con trỏ chuột vào đúng từng vị trí bên dưới rồi bấm phím tắt tương ứng **`F1` → `F4`** (tool sẽ tự lưu tọa độ ngay lập tức và báo trong Nhật ký):
     - **Điểm `1` (`F1`):** Nút mũi tên mở bảng **Mã đổi thưởng (`>>`)**.
     - **Điểm `2*` (`F2`):** Ô **nhập mã code** (tool sẽ tự click, `Ctrl+A` và `Ctrl+V` mã tại đây).
     - **Điểm `3` (`F3`):** Nút **Xác nhận / Đổi**.
     - **Điểm `4` (`F4`):** Nút **Đóng thông báo / Xác nhận nhận quà** (hoặc vùng trống để đóng popup kết quả).
   - *(Ngoài phím tắt `F1`–`F6`, bạn cũng có thể bấm nút **`Lấy (3s)`** trên từng dòng rồi rê chuột sang cửa sổ game trong 3 giây đếm ngược.)*

### Hướng dẫn đồng bộ code & chạy Auto

1. Khi mở tool, danh sách giftcode còn hạn sẽ tự động tải từ **Live API** (hoặc bấm **Đồng bộ API** bất cứ lúc nào để lấy mã mới nhất). Bạn cũng có thể nạp thêm danh sách riêng bằng **Nạp `.txt`** hoặc **+ Dán tay**.
2. Kiểm tra lại số mã ở ô **CHƯA DÙNG** và xác nhận đủ tọa độ ở cột trái.
3. Nhấn phím **`F8`** (hoặc bấm **▶ BẮT ĐẦU AUTO (F8)**) để tool tự động nhập lần lượt toàn bộ mã chưa dùng.
4. Cần tạm dừng giữa chừng chỉ cần nhấn **`F9`** (hoặc bấm **⏹ DỪNG NGAY (F9)**) — các mã đã chạy qua sẽ tự động được đánh dấu **Đã dùng**.

### Phím tắt nhanh

| Phím tắt | Chức năng |
| :--- | :--- |
| **`F1` – `F6`** | Lưu nhanh tọa độ chuột hiện tại cho Điểm 1 đến Điểm 6 |
| **`F8`** | Bắt đầu chạy Auto nhập toàn bộ mã chưa dùng |
| **`F9`** | Dừng Auto ngay lập tức |
| **Nhấp đúp vào mã** | Copy nhanh mã đó vào Clipboard |

### Xử lý nhanh các lỗi thường gặp

- **Tool chạy nhưng chuột không click được vào trong game:** Tắt tool, nhấp chuột phải vào `CodeLoaderWWM.exe` chọn **Run as administrator**, đồng thời chuyển game sang chế độ **Borderless Windowed (Không viền)** thay vì Exclusive Fullscreen.
- **Mã dán ra bị lỗi font hoặc gõ thiếu ký tự:** Tắt bộ gõ tiếng Việt (UniKey/EVKey sang chế độ **E**) trước khi bấm `F8`, hoặc tăng nhẹ mục **Sau dán** lên `350–400 ms`.
- **Game lag khiến bấm trượt popup:** Tăng **Trễ điểm** lên `600 ms` và **Vòng** lên `1500–2000 ms`.
- **Chơi trên điện thoại Android hoặc giả lập LDPlayer:** Bạn có thể dùng bản [CodeLoader WWM cho Android](/tools/codeloader-wwm-android) hoặc chế độ nổi **PiP** trực tiếp trên trang [Giftcode WWM](/codes).

### Mã nguồn & Nhật ký phiên bản

Mã nguồn mở công khai & build tự động qua GitHub Actions tại: [github.com/Hugz211104/codeloader_exe](https://github.com/Hugz211104/codeloader_exe)

#### `v3.0.0` (05/12/2026)
- **Viết lại toàn bộ trên nền WPF (DirectX GPU-accelerated, 187 KB single-file `.exe`):** Chữ ClearType sắc nét ở mọi mức DPI (100%–200%), thanh cuộn tối siêu mảnh 6px, hiệu ứng hover/press và thanh tiến trình mượt 60fps.
- **Áp dụng bảng màu Warm Black & Gold tương phản cao:** Đồng bộ tinh thần *Where Winds Meet*, nâng cấp 4 thẻ KPI bấm lọc trực tiếp, nút **Copy** (đổi sang `✓` tại chỗ) và **Đã dùng** ngay trên từng dòng, thanh tìm kiếm có nút `✕` xóa nhanh và Toast thông báo trượt góc dưới.
- **Thêm chế độ `▣ Thu gọn HUD`:** Thu gọn thành thanh nổi nhỏ gọn kéo thả đè lên cửa sổ game với nút `▶ F8 / ⏹ F9` và tiến trình trực tiếp.

#### `v2.2.0` (03/12/2026)
- **Nâng cấp bảng màu tương phản cao (Obsidian Slate + Emerald):** Nút hành động chính nổi bật, phân cấp rõ viền/card, thanh cuộn Dark Mode chuẩn Windows 10/11.
- **Responsive toàn diện khi phóng to toàn màn hình:** Cột danh sách code tự chuyển sang **bảng 5 cột** (*Mã Giftcode / Phân loại & Nguồn / Ngày thêm / Thời hạn / Trạng thái*), loại bỏ hoàn toàn lỗi cắt nút đáy, vỡ chữ ô `450ms`/`1200ms` và khoảng trống thừa bên trái.
- **Chi tiết từng mã code + Lọc & Sắp xếp:** Hiển thị badge **`MỚI`**, **thời hạn còn lại** kèm màu cảnh báo (`Còn X giờ` đỏ, `Còn X ngày` vàng cam, `Vĩnh viễn` tím), thêm thẻ KPI & tab **Sắp hết hạn**, nút **Sắp xếp** theo thứ tự chạy Auto và bộ nhớ đệm `api_cache.json` giúp mở app lên mã tức thì.

#### `v2.1.1` (02/12/2026)
- Sửa lỗi crash lúc khởi động trên `v2.1.0` (`SupportsTransparentBackColor` trên `GlowProgressBar`) và bổ sung bảo vệ GDI+ khi thu nhỏ cửa sổ.
- Hoàn thiện giao diện **Dark Jade** với thanh tiêu đề tối Windows 10/11, avatar nhúng trực tiếp, nút bo góc chuyển màu mượt, bộ tăng/giảm `− / +` thay cho ô mũi tên mặc định, thanh tiến độ shimmer và 3 thẻ thống kê KPI.

#### `v2.0.0` (02/12/2026)
- Viết lại hoàn toàn bản PC thành 1 tệp `CodeLoaderWWM.exe` duy nhất, chuyển phát hành chính thức sang **GitHub Releases** kèm nút tự kiểm tra bản cập nhật.
- Tích hợp **Live API Giftcode** trực tiếp từ blog, quản lý mã **Tất cả / Chưa dùng / Đã dùng**, tìm kiếm và nhấp đúp Copy.
- Mở rộng tùy chỉnh linh hoạt **`1–6` điểm chạm (`F1–F6`)** và chọn bước tự dán `Ctrl+V` (`0–N`) giống bản Android.

#### `v1.0.0` (18/11/2026)
- Phát hành bản đầu tiên cho Windows 10/11 (`Codeloader.rar`) với 3 tọa độ cố định và nạp file `codes.txt`.
