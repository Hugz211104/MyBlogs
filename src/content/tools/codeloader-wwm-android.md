---
title: 'CodeLoader WWM (Android) — App Tự Động Nhập Giftcode'
date: 2026-12-02
version: 'v1.3.0'
os: ['Android 7.0+', 'LDPlayer 9 / Giả lập Android']
cover: '/images/posts/tools-codeloader-wwm-android.webp'
badge: 'Mới'
drive_url: 'https://github.com/Hugz211104/codeloader_apk/releases/download/v1.3.0/CodeLoaderWWM.apk'
github_release_url: 'https://github.com/Hugz211104/codeloader_apk/releases/tag/v1.3.0'
sha256: '3732a2810e912ab8a7c40c5b9d29c90c1cdd5901094716ec6430eeb5ef39ff6a'
filename: 'CodeLoaderWWM.apk'
tags: ['Tool', 'Where Winds Meet', 'Android', 'Auto', 'Open Source']
summary: 'App Android mã nguồn mở tự đồng bộ API Giftcode Where Winds Meet trực tiếp, nổi khung điều khiển đè lên game, tùy chỉnh 1–6 tọa độ chấm nhỏ 26dp và tự động dán + xác nhận hàng loạt.'
---

**CodeLoader WWM (Android)** là phiên bản di động (và giả lập Android như **LDPlayer 9**) của bộ công cụ nhập giftcode tự động cho **Where Winds Meet**, phát triển theo hướng **mã nguồn mở & phi lợi nhuận**. App kết nối trực tiếp Live API từ trang [Giftcode WWM](/codes) nên không cần tự chép tay file `codes.txt`.

### Tính năng nổi bật

- **Đồng bộ Live API trực tiếp:** Tự động tải danh sách toàn bộ giftcode còn hạn từ `myblogs.vhug.workers.dev/api/wwm-codes`, lưu cục bộ và ghi nhớ chính xác những mã bạn đã nhập.
- **Quản lý danh sách code trực quan trong app:** Có 3 tab lọc **Tất cả / Chưa dùng / Đã dùng**, ô tìm kiếm nhanh, gạch ngang mã đã dùng kèm nút **Đã dùng / Bỏ dấu** và **Copy** ngay từng dòng.
- **Khung nổi (Floating Overlay) nhỏ gọn:** Kéo thả tự do ở góc màn hình game, thu gọn thành nút tròn `WWM` khi không cần, tích hợp song song cả chế độ **▶ Chạy Auto** lẫn **Copy & Tiếp →** thủ công.
- **Linh hoạt `1` – `6` điểm chạm & chọn điểm tự dán (`*`):** Chấm tọa độ kích thước siêu gọn `26dp` bán trong suốt giúp nhìn xuyên thấy đúng nút bên dưới. Tự động dán mã vào ô nhập qua dịch vụ Trợ năng (`ACTION_SET_TEXT` + fallback `ACTION_PASTE`), dùng tốt cho cả *Where Winds Meet* lẫn các game di động khác.
- **Tự kiểm tra bản cập nhật từ GitHub:** Tự báo khi có phiên bản mới trên [GitHub Releases](https://github.com/Hugz211104/codeloader_apk/releases) và tự tắt Khung Nổi trước khi mở bộ cài để không bị Android khóa nút Cài đặt.

### Hướng dẫn cài đặt & cấp quyền

1. **Tải và cài đặt `CodeLoaderWWM.apk`:**
   - Bấm nút tải phía trên (có thể đối chiếu mã **SHA-256** nếu cần).
   - **Trên điện thoại Android:** Mở file `.apk` vừa tải → cho phép cài ứng dụng từ nguồn này → bấm **Cài đặt**.
   - **Trên giả lập LDPlayer 9:** Kéo thả thẳng file `CodeLoaderWWM.apk` vào cửa sổ giả lập.
2. **Cấp 2 quyền bắt buộc trong màn hình chính của app:**
   - Bấm **1. Cấp quyền Hiển thị trên ứng dụng khác** → bật cho phép **CodeLoader WWM**.
   - Bấm **2. Bật Trợ năng (CodeLoader WWM)** → vào mục *Các dịch vụ đã tải xuống* → bật **CodeLoader WWM — Tự động nhập code**.
   - *(Trên Android 13/14 nếu mục Trợ năng bị mờ không bật được: vào **Cài đặt → Ứng dụng → CodeLoader WWM → bấm dấu `⋮` góc trên phải → Cho phép cài đặt bị hạn chế**, rồi quay lại bật Trợ năng.)*
3. **Cấu hình số điểm chạm & điểm dán:**
   - **Số điểm chạm (`1–6`):** Dùng nút `− / +` để chọn số bước (với Where Winds Meet khuyến nghị chọn **`4 điểm`**).
   - **Điểm tự dán code (`0–N`):** Chọn bước sẽ tự động dán mã code (mặc định **Điểm 2**, hiển thị ký hiệu `2*` trên chấm tọa độ; chọn `0` nếu chỉ muốn tự tap).
   - **Độ trễ giữa mỗi code:** Kéo thanh trượt từ `500 ms` đến `2700 ms` (khuyến nghị `700 – 1200 ms` tùy tốc độ mạng).
   - **Nhấn giữ điểm dán (`550 ms`):** Chỉ bật nếu bàn phím/game của bạn cần nhấn giữ ô nhập mới hiện nút Dán.

### Hướng dẫn đặt tọa độ và chạy Auto trong game

1. Mở app **CodeLoader WWM**, bấm **Cập nhật API** (nếu muốn làm mới danh sách code), sau đó bấm **Bật Khung Nổi (Overlay)**.
2. Vào **Where Winds Meet** → mở màn hình **Thông Tin Tài Khoản → Mã đổi thưởng**.
3. Trên Khung Nổi, bấm **Đặt 4 điểm** → kéo 4 chấm nhỏ bán trong suốt vào đúng tâm từng nút:
   - **Điểm `1`:** Nút mũi tên mở hộp **Mã đổi thưởng (`>>`)**.
   - **Điểm `2*`:** Ô **nhập mã code** (app sẽ tự chạm và dán code tại đây).
   - **Điểm `3`:** Nút **Xác nhận / Đổi**.
   - **Điểm `4`:** Vị trí **đóng hộp thoại / xác nhận nhận quà** (hoặc vùng trống để thoát popup).
4. Bấm **Lưu 4 điểm** trên Khung Nổi để lưu cố định (lần sau không cần đặt lại).
5. Bấm **▶ Chạy Auto** để app tự chạy lần lượt toàn bộ mã chưa dùng — cần dừng giữa chừng chỉ việc bấm **⏸ Dừng**.

### Xử lý nhanh các lỗi thường gặp

- **Nút `CÀI ĐẶT` bị mờ khi cập nhật bản mới:** Do Khung Nổi đang bật nên cơ chế bảo mật của Android tạm khóa nút cài. Từ bản `v1.2.1`, app đã tự tắt Khung Nổi khi bấm tải bản mới; nếu tải thủ công ngoài trình duyệt, bạn chỉ cần bấm `✕` tắt Khung Nổi trước khi cài.
- **Sau khi cập nhật đè app không tự bấm được:** Vào lại **Cài đặt → Hỗ trợ tiếp cận (Trợ năng)**, **Tắt → Bật lại** mục `CodeLoader WWM` 1 lần để Android kết nối lại dịch vụ.
- **Chơi trên PC thuần (không dùng giả lập):** Bạn có thể dùng bản [CodeLoader WWM cho Windows](/tools/codeloader-wwm) hoặc chế độ nổi **PiP** trực tiếp trên trang [Giftcode WWM](/codes).

### Mã nguồn & Nhật ký phiên bản

Mã nguồn công khai tại: [github.com/Hugz211104/codeloader_apk](https://github.com/Hugz211104/codeloader_apk)

#### `v1.3.0` (02/12/2026)
- Cho phép tùy chỉnh linh hoạt từ **`1` đến `6` điểm chạm** và chọn **điểm tự dán code (`0–N`)** phù hợp với nhiều game khác nhau.
- Thu nhỏ chấm tọa độ xuống **`26dp` bán trong suốt** có viền trắng và thu gọn khung HUD nổi (`236dp`) để căn chuẩn nút nhỏ.

#### `v1.2.3` (02/12/2026)
- Bổ sung cơ chế tự dán mã trực tiếp vào ô đang focus (`ACTION_SET_TEXT` kèm fallback `ACTION_PASTE`) và bật `canRetrieveWindowContent` cho Trợ năng.

#### `v1.2.1 – v1.2.2` (02/12/2026)
- Sửa lỗi binding `AccessibilityService` (`android:exported="true"`), cố định keystore ký APK cho phép cập nhật đè không mất dữ liệu, và tự tắt Khung Nổi trước khi cài bản mới.

#### `v1.0.0 – v1.2.0` (02/12/2026)
- Phát hành bản Android đầu tiên kết nối Live API, thêm icon avatar app, tính năng tự kiểm tra cập nhật GitHub Releases và màn hình quản lý danh sách Giftcode (lọc `Tất cả / Chưa dùng / Đã dùng` + tìm kiếm).
