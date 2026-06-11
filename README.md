# Freex - Convert Font Việt Hóa

<p align="center">
  <img src="https://img.shields.io/badge/Space-Grotesk-ff2d95?style=flat-square&logo=google-fonts&logoColor=white" alt="Space Grotesk">
  <img src="https://img.shields.io/badge/Inter-Body-00f0ff?style=flat-square&logo=google-fonts&logoColor=white" alt="Inter">
  <img src="https://img.shields.io/badge/JetBrains-Mono-b829f7?style=flat-square&logo=jetbrains&logoColor=white" alt="JetBrains Mono">
  <br>
  <img src="https://img.shields.io/badge/Vietnamese-Font%20Converter-00ff88?style=flat-square&logo= vietnam&logoColor=white" alt="Vietnamese">
  <img src="https://img.shields.io/badge/AI-Scan-ff9500?style=flat-square&logo=artificial-intelligence&logoColor=white" alt="AI Scan">
  <img src="https://img.shields.io/badge/Batch-Processing-a0a0b8?style=flat-square&logo=cachet&logoColor=white" alt="Batch Processing">
</p>

<p align="center">
  <b>Công cụ tự động Việt hóa, phân tích và kiểm định phông chữ tiếng Việt</b>
  <br>
  <i>Thiết kế dành cho Designer & Web Developer</i>
</p>

---

## 🚀 Giới thiệu

**Freex Convert Font Việt Hóa** là ứng dụng web toàn diện hỗ trợ các nhà thiết kế và nhà phát triển web tự động xử lý, tối ưu hóa và kiểm định phông chữ tiếng Việt. Ứng dụng mang đến trải nghiệm trực quan, hiện đại với giao diện **Cosmic Slate Theme** - lấy cảm hứng từ không gian vũ trụ huyền ảo kết hợp hiệu ứng Neon Glow đặc trưng.

---

## ✨ Tính năng chính

### 1️⃣ Tự động Việt hóa Phông chữ (Auto-Vietnamese Localization)
- Thu thập và phân tích cấu trúc tập tin phông chữ (TTF, OTF, WOFF, WOFF2)
- Kiểm tra các glyph tiếng Việt bị thiếu hụt: `â, ă, đ, ê, ô, ơ, ư` và các tổ hợp dấu thanh
- Tự động sửa lỗi hiển thị ô vuông hoặc mất ký tự

### 2️⃣ Preview Trực quan & Đối chiếu Song song (Original vs. Converted)
- So sánh trực tiếp giữa phông chữ gốc và bản đã Việt hóa
- Điều chỉnh kích thước chữ (12px - 120px), màu nền, màu chữ, kiểu chữ real-time
- Bàn phím gõ thử với 80+ ký tự tiếng Việt, đánh dấu xanh (có) / đỏ (thiếu)

### 3️⃣ Phân tích & Quản lý Glyph Chi tiết (Glyph Analysis)
- Thống kê số lượng ký tự tiếng Việt được hỗ trợ
- Tỷ lệ % hoàn thiện với biểu đồ trực quan
- Danh sách cụ thể từng ký tự lỗi thiếu cùng mã Unicode

### 4️⃣ Chuyển đổi Hàng loạt (Batch Converting)
- Xếp hàng đợi xử lý đồng thời nhiều tập tin phông chữ
- Tiết kiệm thời gian tối đa khi Việt hóa cả bộ sưu tập (font family)

### 5️⃣ Quét Nhận diện Phông chữ bằng AI (AI Font Scan & OCR)
- Tải hình ảnh chứa văn bản để AI phân tích đặc tính phông chữ
- Đề xuất các phông chữ tương thích hàng đầu từ thư viện Google Fonts
- Hiển thị % độ tương đồng và khả năng hỗ trợ tiếng Việt

### 6️⃣ Phông mẫu Demo
- Thử nhanh với Roboto, Open Sans, Montserrat, Lato từ Google Fonts
- Không cần chuẩn bị sẵn file phông chữ cá nhân

---

## 🎨 Ngôn ngữ Thiết kế & Thẩm mỹ

### Chủ đề Không gian Đậm nét (Cosmic Slate Theme)
| Token | Mã màu | Vai trò |
|-------|--------|---------|
| `--bg-primary` | `#0b0b14` | Nền chính - Đen xám vũ trụ |
| `--bg-secondary` | `#111122` | Nền phụ |
| `--bg-card` | `#16162a` | Nền card |
| `--neon-pink` | `#ff2d95` | Glow hồng cánh sen |
| `--neon-cyan` | `#00f0ff` | Glow xanh ngọc |
| `--neon-purple` | `#b829f7` | Glow tím |
| `--neon-green` | `#00ff88` | Thành công |
| `--neon-orange` | `#ff9500` | Cảnh báo |

### Typography Đẳng cấp
- **Space Grotesk** → Tiêu đề lớn, cứng cáp, phá cách, chuyên nghiệp
- **Inter** → Font chữ hệ thống, tối giản, độ đọc cực tốt
- **JetBrains Mono** → Thông số kỹ thuật, tỷ lệ %, mã ký tự

### Hiệu ứng & Chuyển động
- ✨ 50 hạt lấp lánh (sparkles) trên nền vũ trụ
- 💫 Glow borders viền tiêu điểm Cyan & Pink
- 🌊 Hover transitions mượt mà 0.15s - 0.5s
- 📊 Progress bar gradient animation
- 🎹 Keyboard key press feedback

---

## 📁 Cấu trúc dự án

```
fontscv/
├── index.html              # Giao diện chính (5 tab: Upload, Preview, Glyph, AI Scan, Batch)
├── css/
│   └── style.css           # Cosmic Slate Theme, Neon Accents, Responsive
├── js/
│   ├── fontProcessor.js    # Phân tích glyph tiếng Việt, load font (opentype.js)
│   ├── aiScanner.js        # Mô phỏng AI nhận diện & đề xuất Google Fonts
│   └── app.js              # Logic chính, UI interactions, state management
└── fonts/                  # Thư mục chứa font tải lên (khởi tạo trống)
```

---

## 🛠️ Cách sử dụng

### 1. Chạy trực tiếp (Local)
```bash
# Clone repository
git clone https://github.com/huyzpka-commits/fontscv.git

# Mở bằng Live Server (VS Code) hoặc
cd fontscv
npx serve .
# Hoặc
cd fontscv
python -m http.server 8000
```

### 2. Sử dụng tính năng
1. **Tab Tải lên** → Kéo thả file TTF/OTF/WOFF hoặc thử phông mẫu
2. **Tab Preview** → Nhập văn bản tiếng Việt, điều chỉnh cỡ chữ/màu sắc
3. **Tab Glyph** → Kiểm tra thống kê ký tự Việt, danh sách thiếu
4. **Tab AI Scan** → Tải ảnh chứa văn bản, nhận đề xuất font từ Google Fonts
5. **Tab Batch** → Xếp hàng loạt file, xử lý đồng loạt

---

## 🧰 Công nghệ sử dụng

- **HTML5** - Semantic structure
- **CSS3** - Custom properties, Grid, Flexbox, Animations, Backdrop-filter
- **Vanilla JavaScript** - ES6+ modules, FileReader API, Canvas API
- **OpenType.js** - Parse & phân tích cấu trúc font (TTF/OTF)
- **Google Fonts API** - Demo fonts & AI suggestions

---

## 🌐 Trình duyệt hỗ trợ

| Trình duyệt | Phiên bản | Hỗ trợ |
|-------------|-----------|--------|
| Chrome      | 90+       | ✅ Full |
| Firefox     | 88+       | ✅ Full |
| Edge        | 90+       | ✅ Full |
| Safari      | 14+       | ✅ Full |
| Opera       | 76+       | ✅ Full |

> **Lưu ý**: Cần bật JavaScript và kết nối internet để tải OpenType.js và Google Fonts.

---

## 📝 Vietnamese Character Set

Ứng dụng kiểm tra đầy đủ bộ ký tự tiếng Việt gồm:

**Nguyên âm cơ bản:** a, ă, â, e, ê, i, o, ô, ơ, u, ư, y  
**Phụ âm đặc biệt:** đ  
**Dấu thanh:** sắc (́), huyền (̀), hỏi (̉), ngã (̃), nặng (̣)  
**Tổ hợp đầy đủ:** à, á, ả, ã, ạ, ằ, ắ, ẳ, ẵ, ặ, ầ, ấ, ẩ, ẫ, ậ, è, é, ẻ, ẽ, ẹ, ề, ế, ể, ễ, ệ, ì, í, ỉ, ĩ, ị, ò, ó, ỏ, õ, ọ, ồ, ố, ổ, ỗ, ộ, ờ, ớ, ở, ỡ, ợ, ù, ú, ủ, ũ, ụ, ừ, ứ, ử, ữ, ự, ỳ, ý, ỷ, ỹ, ỵ (và chữ hoa tương ứng)

---

## 🤝 Đóng góp

Mọi đóng góp đều được hoan nghênh! Nếu bạn muốn:
- Báo lỗi (Bug report)
- Đề xuất tính năng mới (Feature request)
- Gửi Pull Request

Vui lòng tuân thủ quy tắc commit rõ ràng và giữ nguyên coding style hiện tại.

---

## 📜 License

MIT License - Xem file [LICENSE](LICENSE) để biết thêm chi tiết.

---

<p align="center">
  <b>Freex</b> - Convert Font Việt Hóa Pro
  <br>
  <sub>Designed with 💜 & 🩵 in the Cosmic Space</sub>
</p>
