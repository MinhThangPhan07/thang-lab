// Nội dung biên tập của trang. Mỗi id trong items cần duy nhất.
// Dán một object mới vào đầu mảng items, giữ dấu phẩy giữa hai object.
const profile = {
  name: "Phan Minh Thắng",
  nameLines: ["Phan Minh", "Thắng"],
  brand: "thang.lab",
  portrait: {src: "assets/phan-minh-thang.jpg", alt: "Chân dung Phan Minh Thắng"},
  role: "Engineering Portfolio",
  intro: "Mình học tại Đại học Cần Thơ. Đây là nơi mình ghi lại những lần làm mạch, viết code và gỡ lỗi trên phần cứng thực tế.",
  focus: ["Hệ thống nhúng", "Python", "Phân tích dữ liệu", "Vật lí"],
  about: "Mình học tự động hóa tại Cần Thơ và trợ giảng Vật lí THPT trực tuyến. Mình thích giải thích một ý tưởng bằng hình vẽ, rồi thử nó trên phần cứng. Đây là nơi mình lưu những lần thử, những lỗi đã gặp và cách mình gỡ từng lỗi.",
  contacts: [
    {label:"LinkedIn", icon:"fa-brands fa-linkedin", url:"https://www.linkedin.com/in/th%E1%BA%AFng-phan-b96840348/en/"},
    {label:"Email", icon:"fa-regular fa-envelope", url:"mailto:phanminhthang30072007@gmail.com"},
    {label:"Facebook", secondary:true, icon:"fa-brands fa-facebook", url:"https://www.facebook.com/minh.thang.63804/"},
    {label:"Instagram", secondary:true, icon:"fa-brands fa-instagram", url:"https://www.instagram.com/hn.mi_tag/"},
    {label:"0763 714 207", secondary:true, icon:"fa-solid fa-phone", url:"tel:+84763714207"}
  ]
};
const experiences = [
  {
    type: "Giấy khen", group: "highlights", code: "15.09.2026",
    title: "Thành tích Xuất sắc năm học 2025–2026",
    detail: "Kết thúc năm nhất, mình đạt điểm cao nhất lớp ngành Kỹ thuật Điều khiển và Tự động hóa khóa 51 và nhận giấy khen của Giám đốc Đại học Cần Thơ.",
    proof: "assets/chung-nhan/giay-khen-xuat-sac.jpg"
  },
  {
    type: "Học bổng doanh nghiệp", group: "highlights", code: "25.10.2026",
    title: "Học bổng Phân bón Cà Mau – Hạt Ngọc Mùa Vàng",
    detail: "PVCFC trao học bổng trị giá 7.000.000 đồng trong chương trình năm 2026.",
    proof: "assets/chung-nhan/hat-ngoc-mua-vang.jpg"
  },
  {
    type: "Tuyên dương", group: "extracurricular", code: "2025–2026",
    title: "Sinh viên 5 tốt cấp Trường Bách khoa",
    detail: "Đoàn Trường Bách khoa tuyên dương trong năm học 2025–2026.",
    proof: "assets/chung-nhan/sinh-vien-5-tot.jpg"
  },
  {
    type: "Tình nguyện", group: "extracurricular", code: "26.03.2026",
    title: "Ngày Chủ nhật xanh",
    detail: "Đoàn Trường Bách khoa ghi nhận thành tích trong hoạt động Ngày Chủ nhật xanh năm 2026.",
    proof: "assets/chung-nhan/chu-nhat-xanh.png"
  },
  {
    type: "Cuộc thi", group: "extracurricular", code: "26.03.2026",
    title: "Rung chuông vàng",
    detail: "Đạt thành tích cao trong cuộc thi năm học 2025–2026 do Đoàn Trường Bách khoa chứng nhận.",
    proof: "assets/chung-nhan/rung-chuong-vang.png"
  },
  {
    type: "Tập huấn", group: "extracurricular", code: "23.01.2026",
    title: "Tập huấn cán bộ Đoàn",
    detail: "Hoàn thành lớp tập huấn cán bộ Đoàn Trường Bách khoa năm học 2025–2026.",
    proof: "assets/chung-nhan/tap-huan-can-bo-doan.pdf"
  },
  {
    type: "Thể thao", group: "extracurricular", code: "21.09.2025",
    title: "Sinh viên khỏe",
    detail: "Hội Sinh viên Trường Đại học Cần Thơ chứng nhận danh hiệu Sinh viên khỏe năm học 2025–2026.",
    proof: "assets/chung-nhan/sinh-vien-khoe.pdf"
  },
  {type:"Học vấn", title:"Kỹ thuật Điều khiển & Tự động hóa", detail:"Đại học Cần Thơ · Chương trình đại học", code:"09.2025 – nay"},
  {type:"Kinh nghiệm", title:"Trợ giảng Vật lí THPT trực tuyến", detail:"Lớp Vật lí Thầy Khôi · Hướng dẫn giải bài, theo dõi tiến độ học viên và hỗ trợ vận hành lớp học trên ClassIn.", code:"11.2024 – nay"},
  {type:"Chứng chỉ", title:"GCI World April 2026", detail:"Hoàn thành khóa khoa học dữ liệu và vượt qua đánh giá cuối khóa của Matsuo-Iwasawa Laboratory, Đại học Tokyo.", code:"2026"},
  {type:"Chứng chỉ", title:"Gemini Certified Educator", detail:"Google for Education · Ứng dụng AI trong giáo dục.", code:"2026"},
  {type:"Chứng chỉ", title:"Tiếng Anh B1 VSTEP", detail:"Đại học Cần Thơ · Bậc 3 theo Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam.", code:"2022"},
  {type:"Thành tích", title:"Hai giải Khuyến khích Học sinh giỏi Vật lí", detail:"Kỳ thi cấp thành phố Cần Thơ, hai năm học 2023–2024 và 2024–2025.", code:"2024 · 2025"}
];
// Trong mỗi nhóm, priority nhỏ được xếp trước. Bài chưa đặt priority được xếp theo ngày.
const items = [
  {
    id: "edulocker", priority: 1,
    category: "project",
    title: "EduLocker · Tủ đồ thông minh kết nối đám mây",
    date: "2026-11-28",
    summary: "Từ lệnh trên web đến chuyển động của chốt cửa. Mình phụ trách phần cứng ESP32-S3 và firmware đồng bộ trạng thái qua Supabase.",
    tags: ["ESP32-S3", "Supabase", "PlatformIO", "GPIO", "ST7789"],
    githubUrl: "",
    demoUrl: "https://edu-locker.vercel.app/",
    content: `
      <h3>Phần việc của mình</h3>
      <p>EduLocker là dự án Khởi nghiệp &amp; Đổi mới sáng tạo của nhóm 8 thành viên do Kiến Quốc làm nhóm trưởng. Mình phát triển phần cứng và firmware nhúng bằng C/C++ trên PlatformIO với Arduino Framework.</p>
      <h3>Sơ đồ chân của nguyên mẫu</h3>
      <p>Bo điều khiển ESP32-S3 DevKitC-1 bản N16R8 giao tiếp với màn hình TFT ST7789 qua SPI. Bảng dưới đây ghi tên tín hiệu phía thiết bị và số GPIO phía ESP32-S3.</p>
      <table><caption>Kết nối tín hiệu EduLocker</caption>
        <thead><tr><th scope="col">Thiết bị</th><th scope="col">Tín hiệu</th><th scope="col">Chân ESP32-S3</th></tr></thead>
        <tbody>
          <tr><td>ST7789</td><td>CS · chọn màn hình</td><td>GPIO 8</td></tr>
          <tr><td>ST7789</td><td>DC · dữ liệu/lệnh</td><td>GPIO 9</td></tr>
          <tr><td>ST7789</td><td>RST · đặt lại</td><td>GPIO 10</td></tr>
          <tr><td>ST7789</td><td>MOSI · dữ liệu đến TFT</td><td>GPIO 11</td></tr>
          <tr><td>ST7789</td><td>SCLK · xung SPI</td><td>GPIO 12</td></tr>
          <tr><td>Servo MG90S</td><td>Tín hiệu điều khiển chốt</td><td>GPIO 5</td></tr>
        </tbody>
      </table>
      <h3>Hiển thị, chốt cửa và chiếu sáng</h3>
      <p>Màn hình dùng <code>rotation = 1</code>. Servo mở ở <strong>95°</strong>. Nhật ký ghi vị trí đóng <strong>&lt; 0°</strong> theo mốc cơ khí của nguyên mẫu để chốt ép sát gioăng. Khi lắp lại, cần hiệu chỉnh vị trí đóng theo hành trình thực của cơ cấu.</p>
      <p>Firmware chờ <strong>15 ms giữa hai bước</strong> dịch chuyển của servo để chốt đi êm và hạn chế dòng đỉnh. Khi cửa mở, LED trắng tự bật ở mức công suất tối đa để chiếu sáng khoang tủ.</p>
      <h3>Một chu kỳ đồng bộ với Supabase</h3>
      <ol>
        <li>Thiết bị mang mã <code>EDULOCKER-A01</code> kết nối Wi-Fi 2,4 GHz. Phần cầu nối phần cứng dùng migration <code>phase5_esp32_hardware_bridge</code>.</li>
        <li>Firmware định kỳ gọi RPC <code>rpc_locker_device_poll</code> để nhận lệnh mở hoặc đóng.</li>
        <li>Sau khi thực hiện lệnh điều khiển chốt, firmware gọi <code>rpc_locker_device_ack</code> để báo hoàn tất và đồng bộ trạng thái với web app.</li>
      </ol>
      <h3>Nhật ký gỡ lỗi</h3>
      <ul>
        <li><strong>Cổng nạp trên Windows.</strong> Khi nạp firmware, mình gặp xung đột quyền truy cập <code>COM3</code>. Mình xử lý xung đột để PlatformIO có thể sử dụng lại cổng nạp.</li>
        <li><strong>Treo lúc khởi động.</strong> Nhật ký của mình ghi bo khởi động lại được sau khi ép <code>qio_qspi</code> trong <code>platformio.ini</code>. Kết quả quan sát được là bo đã boot. Để xác nhận PSRAM hoạt động cần kiểm tra dung lượng mà firmware nhận lúc chạy.</li>
      </ul>
      <p>Đối chiếu phần cứng: Espressif liệt kê module ESP32-S3-WROOM-1-N16R8 với flash Quad SPI 16 MB và PSRAM Octal SPI 8 MB. <a href="https://documentation.espressif.com/esp32-s3-wroom-1_wroom-1u_datasheet_en.pdf" target="_blank" rel="noopener noreferrer">Datasheet chính thức, bảng 1-1</a>.</p>
    `
  },
  {
    id: "smart-weather-station", priority: 2,
    category: "project",
    title: "Smart Weather Station · Trạm cảnh báo nông nghiệp",
    date: "2026-11-28",
    summary: "Đồ án nhóm năm nhất dùng ESP32 và DHT22 để theo dõi nhiệt độ, độ ẩm. Trạm tiếp tục cập nhật màn hình khi mất Wi-Fi.",
    tags: ["ESP32", "DHT22", "LVGL", "ST7789", "OLED", "Hệ thống nhúng"],
    githubUrl: "",
    demoUrl: "",
    content: `
      <h3>Nhóm thực hiện</h3>
      <p>Mình thực hiện đồ án môn Hệ thống nhúng cùng Lý Nhựt Khang và Châu Ngọc Truyền trong năm nhất. Đồ án đạt điểm cao nhất lớp.</p>
      <h3>Đường đi của dữ liệu</h3>
      <p>ESP32 đọc nhiệt độ và độ ẩm từ cảm biến DHT22. Trên màn hình màu ST7789, giao diện đa nhiệm dùng LVGL để hiển thị các thông số theo thời gian thực. Nhóm còn thử màn hình OLED 0,96 inch ở các phiên bản thử nghiệm.</p>
      <h3>Nhật ký gỡ lỗi</h3>
      <ol>
        <li><strong>Tràn RAM khi vẽ.</strong> Nhóm tối ưu dung lượng bộ đệm hiển thị để LVGL có đủ bộ nhớ dựng giao diện.</li>
        <li><strong>Giật và xé hình.</strong> Khi chuyển giữa các màn hình chức năng, hình ảnh có lúc hiển thị dở một khung. Nhóm xử lý phần chuyển màn hình trên LVGL để khắc phục hiện tượng này.</li>
        <li><strong>Mất Wi-Fi.</strong> Nhóm tách phần chờ kết nối thành vòng lặp không chặn. Nhờ vậy, ESP32 vẫn đọc DHT22 và cập nhật màn hình trong lúc chờ mạng trở lại.</li>
      </ol>
    `
  },
  {
    id: "cn563e-thiet-ke-thi-nghiem",
    category: "coursework",
    title: "CN563E · Thiết kế & phân tích thí nghiệm",
    date: "2026-11-28",
    summary: "Dùng Minitab 17 phân tích 18 lượt thử để tìm lượng bột và đường cho rau câu đạt điểm cảm quan cao nhất.",
    tags: ["CN563E", "Minitab 17", "DOE", "ANOVA", "Rau câu"],
    githubUrl: "",
    demoUrl: "",
    content: `
      <h3>Rau câu · Thiết kế giai thừa đầy đủ 3<sup>2</sup></h3>
      <p>Mình khảo sát ảnh hưởng của lượng bột và đường đến <strong>điểm cảm quan trên thang 10</strong>. Mỗi mẫu giữ cố định 75 g nước và 25 g sữa.</p>
      <table><caption>Khối lượng thay đổi cho mỗi mẫu</caption>
        <thead><tr><th scope="col">Yếu tố</th><th scope="col">Mức 1</th><th scope="col">Mức 2</th><th scope="col">Mức 3</th></tr></thead>
        <tbody><tr><th scope="row">Bột rau câu</th><td>1,0 g</td><td>1,5 g</td><td>2,0 g</td></tr>
        <tr><th scope="row">Đường</th><td>10 g</td><td>15 g</td><td>20 g</td></tr></tbody>
      </table>
      <p>Ba mức bột kết hợp với ba mức đường cho <strong>9 tổ hợp</strong>. Mỗi tổ hợp được chạy hai lần, tổng cộng <strong>18 lượt chạy theo thứ tự ngẫu nhiên</strong>.</p>
      <h3>Từ điểm cảm quan đến tỷ lệ phối trộn</h3>
      <ol>
        <li>Dùng ANOVA trong Minitab 17 để đánh giá ảnh hưởng của các yếu tố lên điểm cảm quan.</li>
        <li>Khớp hồi quy bậc hai với lượng bột <var>x</var> và lượng đường <var>y</var>. Dạng mô hình: Ŷ = β₀ + β₁x + β₂y + β₁₁x² + β₂₂y² + β₁₂xy.</li>
        <li>Đọc biểu đồ phần dư (Residual Plots) để kiểm tra tính gần chuẩn của phần dư và giả định phương sai đồng nhất.</li>
        <li>Trong <strong>Response Optimizer</strong>, đặt mục tiêu cực đại hóa điểm dự đoán và tìm tổ hợp bột/đường trong miền khảo sát.</li>
      </ol>
    `
  },
  {
    id: "onshape-pcb-hai-lop",
    category: "note",
    title: "Từ vỏ CAD 3D đến PCB hai lớp",
    date: "2026-11-28",
    summary: "Quy trình thiết kế vỏ thiết bị nhúng trên Onshape và chuẩn bị bộ file sản xuất cho PCB hai lớp trên JLCPCB.",
    tags: ["Onshape", "CAD 3D", "PCB 2 lớp", "JLCPCB"],
    githubUrl: "",
    demoUrl: "",
    content: `
      <h3>Vỏ bảo vệ trên Onshape</h3>
      <p>Mình dùng nền tảng CAD đám mây Onshape để thiết kế vỏ 3D cho thiết bị nhúng. Điểm cần đối chiếu giữa vỏ và bo là đường bao PCB, tâm lỗ gá và khoảng hở tại các cổng kết nối.</p>
      <h3>File sản xuất cho PCB hai lớp</h3>
      <p>Phần điện dùng bố trí mạch in hai lớp. Quy trình chuyển giao sang JLCPCB bắt đầu từ việc xuất bộ file sản xuất của bản layout. Khi kiểm tra bản xuất, cần đối chiếu hai lớp đồng, biên dạng bo và dữ liệu khoan với kích thước dùng trong bản CAD.</p>
    `
  },
  {
    id:"esp32-monitor", priority: 3, category:"project", title:"Trạm giám sát đa nhiệm ESP32", date:"2026-11-28",
    summary:"Một bộ phần cứng, ba giao diện giám sát với ESP32, màn hình TFT và LVGL.",
    tags:["ESP32","LVGL","IoT"], githubUrl:"", demoUrl:"",
    art:"monitor",
    content: `
      <p>Mình thử ghép ba màn hình Smart Agri, Parking và Healthcare vào cùng một thiết bị ESP32 dùng LVGL và màn hình TFT ST7789. Nhiệt độ và độ ẩm lấy từ cảm biến DHT22. Những chỉ số còn lại, kể cả độ ẩm đất trong ảnh, dùng dữ liệu mô phỏng.</p>
      <figure class="article-photo"><img src="assets/esp32-display.webp" alt="Màn hình TFT của nguyên mẫu đặt trên bàn phím, đang hiển thị giao diện Agri Sensor"><figcaption>Ảnh nguyên mẫu của mình khi chạy giao diện Smart Agri.</figcaption></figure>
      <h3>Ba giờ debug trên phần cứng</h3>
      <ol><li><strong>Bộ đệm hiển thị.</strong> Khi mình khai báo mảng đệm quá lớn, trình liên kết báo vượt khoảng 24 KB DRAM tĩnh. Mình giảm kích thước đệm và dùng <code>heap_caps_malloc</code> để cấp phát lúc chạy.</li>
      <li><strong>Chuyển màn hình.</strong> Khi chuyển từ Adafruit_GFX sang LVGL, mình phải kiểm tra thứ tự tạo đối tượng, nạp màn hình và khởi tạo các style dùng chung.</li>
      <li><strong>Chờ Wi-Fi.</strong> Vòng lặp chờ kết nối làm giao diện đứng hình. Gọi <code>lv_timer_handler()</code> đều đặn trong thời gian chờ giúp màn hình tiếp tục vẽ và cập nhật trạng thái.</li>
      </ol>
      <p>AI hỗ trợ mình phát triển ý tưởng và viết code. Phần mình học được nhiều nhất là lần theo lỗi ngay trên thiết bị, từ bộ nhớ đến vòng lặp giao diện.</p>
    `

  },
  {
    id:"tua-bin-gio", category:"coursework", title:"Từ gió đến công suất điện", date:"2026-11-27",
    summary:"Theo dòng năng lượng qua rô-to, hộp số và máy phát của một tua-bin gió.",
    tags:["Cơ khí","Năng lượng"], githubUrl:"", demoUrl:"",
    art:"turbine",
    content: `
      <p><em>Bài mẫu đồ án môn học · Kỹ thuật cơ khí đại cương.</em></p>
      <h3>Đặt bài toán</h3>
      <p>Với bán kính cánh R = 40 m và vận tốc gió v = 10 m/s, ta muốn ước lượng công suất điện ở một điểm vận hành. Chọn khối lượng riêng của không khí ρ = 1,225 kg/m³ và hệ số công suất của rô-to Cₚ = 0,40.</p>
      <h3>Tính theo từng tầng</h3>
      <ol><li>Diện tích quét A = πR² ≈ 5.027 m².</li>
      <li>Công suất của gió qua diện tích quét P = ½ρAv³ ≈ 3,079 MW.</li>
      <li>Công suất cơ trên rô-to bằng CₚP ≈ 1,232 MW.</li>
      <li>Với hiệu suất hộp số 0,95 và hiệu suất máy phát 0,94, công suất điện xấp xỉ 1,100 MW.</li>
      </ol>
      <h3>Điều rút ra</h3>
      <p>Hộp số tăng tốc độ quay từ 15 lên 1.500 vòng/phút với tỷ số tăng tốc 100. Tổn hao trong hộp số làm công suất cơ truyền tới máy phát giảm xuống.</p>
    `
  },
  {
    id:"ollama-local-ai", category:"note", title:"Chạy và tối ưu Local LLM với Ollama trên Windows 11", date:"2026-11-28",
    summary:"Thử Qwen3 4B và 8B trên RTX 3050 6 GB, theo dõi tốc độ sinh token và VRAM. Kèm bài chạy nhanh Gemma 3 cho lần đầu dùng Ollama.",
    tags:["Local AI","Ollama","Qwen3","Windows 11","CUDA","RTX 3050"], githubUrl:"", demoUrl:"",
    art:"wave",
    content: `
      <h3>Bàn thử Windows 11</h3>
      <p>Mình chạy Ollama trên laptop Acer Nitro V 15 ProPanel, CPU Intel Core i5-13420H, GPU NVIDIA RTX 3050 với 6 GB VRAM và 16 GB RAM DDR5. Hai mô hình thử nghiệm là <code>qwen3:8b</code> và <code>qwen3:4b</code>.</p>
      <h3>Hai cấu hình mô hình, ba phiên bản driver</h3>
      <p>Nhật ký hệ thống ghi các phiên bản NVIDIA Driver <code>546.18</code>, <code>566.36</code> và <code>621.40</code> khi theo dõi độ ổn định của CUDA. Hai chỉ số mình quan tâm là tốc độ sinh token (token/s) và mức chiếm dụng VRAM lúc suy luận.</p>
      <p>Để chạy lại phép so sánh, mở từng mô hình trong một phiên riêng, bật thống kê bằng <code>/set verbose</code> và dùng cùng một prompt với cùng độ dài ngữ cảnh. Kết thúc phiên bằng <code>/bye</code> và dỡ mô hình trước khi đổi bản.</p>
      <pre><code>ollama run qwen3:4b</code></pre>
      <pre><code>ollama stop qwen3:4b
ollama run qwen3:8b</code></pre>
      <p>Trong phần thống kê, đọc <code>eval rate</code> cho tốc độ sinh câu trả lời. Mở terminal thứ hai và chạy lệnh sau để xem phiên bản driver cùng bộ nhớ GPU đang dùng mỗi giây. Giá trị bộ nhớ này tính cho toàn GPU, nên ghi thêm mức nền trước khi chạy.</p>
      <pre><code>nvidia-smi --query-gpu=driver_version,memory.used,memory.total --format=csv -l 1</code></pre>
      <h3>Bài thực hành ban đầu với Gemma 3</h3>
      <p><em>Ghi chú thực hành mẫu.</em> Dùng Gemma 3 bản 1B để thử toàn bộ quy trình với một mô hình nhỏ.</p>
      <h3>1. Chuẩn bị môi trường</h3>
      <p>Chọn bản cài đặt phù hợp tại <a href="https://ollama.com/download" target="_blank" rel="noopener noreferrer">trang tải Ollama</a>, mở ứng dụng rồi mở Terminal hoặc PowerShell. Kiểm tra lệnh đã sẵn sàng.</p>
      <pre><code>ollama --version</code></pre>
      <h3>2. Chạy mô hình</h3>
      <pre><code>ollama run gemma3:1b</code></pre>
      <p>Lần đầu cần kết nối mạng để tải mô hình. Khi dấu nhắc xuất hiện, thử nhập “Hãy giải thích mô-men xoắn bằng hai câu”. Gõ <code>/bye</code> để kết thúc phiên chat.</p>
      <h3>3. Kiểm tra bản tải về</h3>
      <pre><code>ollama list</code></pre>
      <p>Khi mô hình đã có trên máy, bạn có thể chạy lại cùng lệnh ở bước 2 để chat cục bộ. Nếu terminal báo không kết nối được, hãy kiểm tra ứng dụng Ollama đang chạy.</p>
      <p><a href="https://ollama.com/library/gemma3:1b" target="_blank" rel="noopener noreferrer">Thông tin mô hình Gemma 3 1B</a></p>
    `
  }
];
const ui = {
  highlights: "Thành tích & học bổng", extracurricular: "Hoạt động Đoàn & ngoại khóa", proof: "Xem minh chứng",
  flightTitle:"Thắng Lab", flightSkip:"Bỏ qua",
  bioLine:"Điều khiển & Tự động hóa", location:"Cần Thơ, Việt Nam", modelName:"ESPRESSIF", modelChip:"ESP32", rev:"DEVKIT V1", noteCommand:"ollama run qwen3:4b", noteResponse:"Model ready.", credentials:"Chứng chỉ & thành tích", dateLabel:"Cập nhật", result:"bài viết",
  sensorReadings:["AGRI SENSOR","31.1°C","76.1%"], download:"Mã nguồn",
  title:"Phan Minh Thắng · Engineering Logbook", skip:"Đến logbook", nav:["Tổng quan","Logbook","Hồ sơ"],
  browse:"Khám phá Logbook", bio:"Hồ sơ của mình", theme:"Đổi giao diện", dark:"Tối", light:"Sáng",
  model:"ESP32 / HARDWARE VIEW", live:"LIVE MODEL", paused:"PAUSED", rotate:"Kéo để xoay", axis:"X / Y / Z", pause:"Dừng xoay mô hình", play:"Tiếp tục xoay mô hình",
  modelAria:"Mô hình minh họa bo mạch ESP32. Dùng các phím mũi tên trái hoặc phải để xoay.",
  modelLabels:["ESP32","GPIO","USB"], section:"Nhật ký kỹ thuật", archive:"Logbook",
  all:"Tất cả", categories:{project:"Dự án",coursework:"Đồ án môn học",note:"Tech Notes"},
  artLabels:{project:"ESP32 / MONITOR",coursework:"WIND / TURBINE",note:"LOCAL / INFERENCE"}, search:"Tìm bài viết…", tags:"Chủ đề", allTags:"Mọi chủ đề",
  empty:"Chưa có bài viết phù hợp.", reset:"Xóa bộ lọc", open:"Đọc bài", close:"Đóng", copy:"Sao chép", copied:"Đã chép", copyError:"Hãy chọn và sao chép mã", source:"GitHub", demo:"Mở demo",
  aboutLabel:"Thông tin cá nhân", aboutTitle:"Hồ sơ", topics:"Lĩnh vực quan tâm", activity:"Học vấn & kinh nghiệm", back:"Về đầu trang", codeLabel:"TERMINAL", menu:"Điều hướng"
};

/* MẪU JSON: sao chép object dưới đây vào mảng items ở trên.
   Ngăn cách các object bằng dấu phẩy. date là ngày cập nhật mục.
{
  "id": "thu-nghiem-moi",
  "category": "note",
  "title": "Tên ghi chú",
  "date": "2026-11-28",
  "summary": "Một câu mô tả điều đã thử.",
  "tags": ["ESP32"],
  "githubUrl": "",
  "demoUrl": "",
  "content": "<p>Điều mình học được.</p><pre><code>ollama list</code></pre>"
}
*/
