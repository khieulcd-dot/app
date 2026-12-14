# PhotoAI: app chỉnh sửa ảnh có AI (iPhone + Android)

Một bộ code chạy được trên cả iOS lẫn Android (Expo SDK 58 / React Native 0.88 / Skia).

## Tính năng
| Mục | Chi tiết |
|---|---|
| 🎞 Bộ lọc | 16 bộ lọc (Rực rỡ, Kodak, Điện ảnh, Pastel, Cổ điển, Trắng đen, Noir, Cyber...), chỉnh được cường độ |
| 🎚 Chỉnh màu | Độ sáng, phơi sáng, tương phản, bão hoà, nhiệt độ, tông màu, xoay màu, phai màu, làm mờ |
| ✨ Hiệu ứng | Lóa sáng, nắng vàng, hoàng hôn, neon, cầu vồng, mơ màng, phim cũ, viền tối, hạt phim |
| 🙂 Khuôn mặt | 35 sticker: tóc (mái, dài, xoăn, búi, dựng, bob), mắt, mũi, miệng, kính, râu, tai mèo/thỏ, vương miện... Đổi màu, kéo, 2 ngón phóng to/xoay, lật, nhân bản |
| 🔤 Chữ | Thêm chữ tiếng Việt, đổi màu, viền chữ |
| 🖼 Ghép ảnh | Chồng ảnh/PNG lên ảnh với 9 chế độ hoà trộn + độ đậm |
| 🧩 Collage | 9 bố cục, 5 tỉ lệ, khoảng cách, bo góc, màu nền, kéo căn ảnh trong ô |
| ✂️ Cắt/Xoay | Cắt 1:1, 4:5, 3:4, 9:16, 16:9, 3:2 · xoay · lật |
| 🤖 AI | **Sửa ảnh bằng lời** (đổi tóc, makeup, đổi nền, anime...), **AI tự chỉnh màu**, **AI nhận xét ảnh**, **Chat** (gửi kèm ảnh), **Tạo ảnh từ mô tả** |
| Kết nối AI | ChatGPT/OpenAI · Google Gemini · Claude · bất kỳ máy chủ tương thích OpenAI (Ollama, LM Studio, DeepSeek, Groq...) |
| Khác | Hoàn tác 40 bước, lưu vào thư viện ảnh, chia sẻ, xuất ảnh tới 2048px |

## Chạy thử ngay (không cần Mac, không cần build)
1. Cài **Node.js 22 LTS trở lên** trên máy tính: https://nodejs.org
2. Trên điện thoại, cài app **Expo Go** (App Store / Google Play).
3. Mở terminal trong thư mục này:
   ```bash
   npm install
   npx expo start
   ```
4. **iPhone:** mở Camera, quét mã QR. **Android:** mở Expo Go, chọn "Scan QR code".
   (Điện thoại và máy tính phải cùng Wi-Fi. Nếu khác mạng thì chạy `npx expo start --tunnel`.)

> Nếu Expo Go báo phiên bản SDK không khớp, chạy `npx expo install --fix` rồi `npx expo start` lại.

## Build file cài đặt bằng GitHub (miễn phí, không cần cài gì)
Project đã có sẵn `.github/workflows/build.yml`. Mỗi lần đưa code lên GitHub sẽ tự build:
- **PhotoAI.apk**: cài thẳng lên Android.
- **PhotoAI-unsigned.ipa**: cho iPhone, cài bằng Sideloadly (sideloadly.io) với Apple ID miễn phí, 7 ngày phải cài lại 1 lần.

Các bước:
1. Tạo repo mới trên github.com (để Public thì build không giới hạn phút).
2. Đưa toàn bộ thư mục lên (cả thư mục ẩn `.github`), bằng GitHub Desktop hoặc:
   ```bash
   git init && git add . && git commit -m "PhotoAI"
   git branch -M main
   git remote add origin https://github.com/<tên-bạn>/<tên-repo>.git
   git push -u origin main
   ```
3. Vào tab **Actions** để xem quá trình build (Android khoảng 15–25 phút, iOS 25–40 phút).
4. Xong thì vào **Releases** (cột phải trang repo), mở bằng điện thoại và tải `PhotoAI.apk` về cài.
   Android sẽ hỏi "Cho phép cài ứng dụng không rõ nguồn", hãy chọn Cho phép.

## Build bằng EAS (dịch vụ của Expo)
```bash
npm install -g eas-cli
eas login                                   # tài khoản expo.dev miễn phí
eas build -p android --profile preview      # ra file .apk, tải về cài thẳng lên Android
eas build -p ios                            # cần tài khoản Apple Developer (99 USD/năm)
```
Build trên máy của bạn: `npx expo run:android` (cần Android Studio) hoặc `npx expo run:ios` (cần Mac + Xcode).

## Kết nối AI
Vào **Cài đặt AI** trong app rồi dán API key:
- **ChatGPT / OpenAI:** key lấy ở platform.openai.com. Dùng được cả chat lẫn sửa/tạo ảnh (`gpt-image-1`). Lưu ý: gói ChatGPT Plus **không** kèm API, API tính phí riêng theo lượt dùng.
- **Gemini:** key lấy ở aistudio.google.com (có hạn mức miễn phí). Dùng được cả chat lẫn sửa/tạo ảnh.
- **Claude:** key lấy ở console.anthropic.com. Dùng cho chat và phân tích ảnh.
- **Ollama trên máy tính (miễn phí, chạy offline):** chạy `OLLAMA_HOST=0.0.0.0 ollama serve`, rồi trong app chọn "Tuỳ chỉnh" và nhập `http://<IP máy tính>:11434/v1`, model `llava` hoặc `qwen2.5vl`.

Tên model có thể sửa trong Cài đặt khi nhà cung cấp ra model mới. API key chỉ lưu trong Keychain/Keystore của máy.

## Cấu trúc code
```
App.tsx                      điều hướng giữa các màn hình
src/screens/HomeScreen.tsx   màn hình chính
src/screens/EditorScreen.tsx trình chỉnh sửa (tabs, cử chỉ, AI)
src/screens/CollageScreen.tsx ghép ảnh
src/screens/ChatScreen.tsx   chat AI + tạo ảnh
src/screens/SettingsScreen.tsx cài đặt API key
src/editor/Scene.tsx         vẽ ảnh bằng Skia (GPU) + xuất file
src/lib/colorMatrix.ts       bộ lọc & chỉnh màu
src/lib/stickers.ts          sticker tóc/mắt/mũi... (thêm mẫu mới ở đây)
src/lib/ai.ts                gọi OpenAI / Gemini / Claude / Ollama
src/lib/files.ts             chọn ảnh, lưu, chia sẻ
```
