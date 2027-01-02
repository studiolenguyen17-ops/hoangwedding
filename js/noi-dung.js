// ============================================================
//  NỘI DUNG WEBSITE HOÀNG WEDDING: chỉ cần sửa file này
//  - Chữ nằm giữa hai dấu nháy "..." thì sửa thoải mái.
//  - Mục nào để trống "" hoặc [] thì trang web tự hiện chỗ chờ hoặc tự ẩn.
//  - Ảnh: chép vào thư mục "anh" rồi ghi tên, ví dụ "anh/bien-01.jpg".
//    Nếu khung cắt mất mặt, thêm # và một số từ 0 (lấy phần trên) đến 100
//    (lấy phần dưới), ví dụ "anh/bien-01.jpg#40".
//    Thư mục "anh/nho" chứa bản nhỏ cùng tên cho máy tải nhanh, không bắt buộc.
// ============================================================
window.NOI_DUNG = {
  banNhap: true, // Đổi thành false khi đăng chính thức (ẩn dòng "bản thô", cho Google tìm thấy)

  lienHe: {
    dienThoai: "0979 013 273",   // ví dụ "0912 345 678"
    zalo: "0979 013 273",        // số Zalo, ví dụ "0912345678"
    facebook: "https://www.facebook.com/Hoangstudiobencat/",    // ví dụ "https://www.facebook.com/hoangwedding"
    diaChi: "Số 79, đường D1, Mỹ Phước, Bến Cát, Bình Dương",      // ví dụ "Số 1 đường A, phường B, tỉnh/thành C"
    banDo: "https://maps.app.goo.gl/Dmx9visKMfbXwhKy7", // link Google Maps của tiệm, để trống thì tự tìm theo địa chỉ
    gioMoCua: "Mở cửa cả ngày",    // ví dụ "8:30 - 21:00, tất cả các ngày"
    email: "studiolenguyen17@gmail.com"
  },

  // Banner đầu trang: mỗi trang hai ảnh đứng. Điện thoại chỉ hiện ảnh đầu tiên.
  banner: [
    { viet: "Hoàng Wedding", dong: "Chụp ảnh cưới trọn gói", phu: "Váy cưới, trang điểm, ngoại cảnh và album", anh: ["anh/dai-phun-nuoc-01.webp", "anh/gian-cay-02.webp"] },
    { viet: "Khu vườn trắng", dong: "Chụp ngoại cảnh sân vườn", phu: "Hoa tươi, dây đèn và cánh hoa bay", anh: ["anh/vuon-trang-02.webp", "anh/vuon-trang-01.webp"] },
    { viet: "Ngọt ngào bên nhau", dong: "Vest trắng và váy xẻ tà", phu: "Một buổi chụp, nhiều bộ trang phục", anh: ["anh/vuon-hong-01.webp", "anh/vuon-hong-02.webp"] }
  ],

  // Ảnh trang trí ở các mục khác
  trangTri: {
    dichVu1: "anh/gian-cay-03.webp", dichVu2: "anh/vuon-trang-04.webp", dichVu3: "anh/vuon-hong-04.webp#0",
    quyTrinh: "anh/vuon-trang-14.webp#20", album: "anh/vuon-trang-10.webp#7",
    khachHang: "anh/vuon-trang-17.webp#0", datLich: "anh/vuon-trang-16.webp#6"
  },

  // Mỗi concept ghi được nhiều ảnh, ảnh đầu tiên là ảnh bìa.
  concept: [
    { ten: "Khu vườn trắng", loai: "Vest đen, váy đuôi cá", moTa: "Hoa hồng trắng, dây đèn và cánh hoa bay giữa vườn cây xanh.", anh: ["anh/vuon-trang-03.webp", "anh/vuon-trang-05.webp", "anh/vuon-trang-06.webp", "anh/vuon-trang-12.webp", "anh/vuon-trang-13.webp"] },
    { ten: "Vườn hồng ngọt ngào", loai: "Vest trắng, váy xẻ tà", moTa: "Hoa hồng phấn và trắng, băng đô hoa, cả hai cùng mặc trắng.", anh: ["anh/vuon-hong-03.webp", "anh/vuon-hong-01.webp", "anh/vuon-hong-02.webp", "anh/vuon-hong-04.webp", "anh/vuon-hong-07.webp"] },
    { ten: "Tường đá cổ", loai: "Vest trắng, váy xẻ tà", moTa: "Tường đá, cửa vòm và nắng tự nhiên. Hợp kiểu ảnh vừa đi vừa cười nói.", anh: ["anh/tuong-da-01.webp", "anh/tuong-da-02.webp"] },
    { ten: "Giàn cây xanh", loai: "Vest đen, váy công chúa", moTa: "Nắng lọt qua giàn cây, ánh sáng dịu. Hợp chụp cận và chân dung cô dâu.", anh: ["anh/gian-cay-01.webp", "anh/gian-cay-02.webp", "anh/gian-cay-03.webp", "anh/gian-cay-04.webp", "anh/gian-cay-05.webp"] },
    { ten: "Đài phun nước", loai: "Vest đen, váy công chúa", moTa: "Màn nước phía sau và lan can cong, làm nổi chân váy bồng.", anh: ["anh/dai-phun-nuoc-02.webp", "anh/dai-phun-nuoc-01.webp"] },
    { ten: "Nhà vòm châu Âu", loai: "Vest đen, váy công chúa", moTa: "Cột cổ điển, đèn sừng nai và dây leo. Không khí trầm và sang.", anh: ["anh/nha-vom-01.webp", "anh/nha-vom-02.webp"] }
  ],

  // Album khách hàng: mỗi album một thẻ, bấm vào hiện hết ảnh. Số ảnh đẹp nhất để kín khung: 4, 5, 9, 10, 14, 15.
  album: [
    { ten: "Vườn hoa trắng", moTa: "Vest đen cài nơ, váy đuôi cá và khăn voan mỏng giữa vườn hoa trắng.", anh: ["anh/vuon-trang-08.webp", "anh/vuon-trang-03.webp", "anh/vuon-trang-04.webp", "anh/vuon-trang-11.webp", "anh/vuon-trang-06.webp", "anh/vuon-trang-02.webp", "anh/vuon-trang-10.webp", "anh/vuon-trang-07.webp", "anh/vuon-trang-17.webp", "anh/vuon-trang-09.webp", "anh/vuon-trang-14.webp", "anh/vuon-trang-01.webp", "anh/vuon-trang-16.webp", "anh/vuon-trang-12.webp", "anh/vuon-trang-15.webp"] },
    { ten: "Vest trắng", moTa: "Cả hai cùng mặc trắng, váy xẻ tà đính hoa nổi, hoa hồng phấn và tường đá.", anh: ["anh/vuon-hong-02.webp", "anh/vuon-hong-05.webp", "anh/tuong-da-01.webp", "anh/vuon-hong-04.webp", "anh/vuon-hong-01.webp", "anh/vuon-hong-03.webp", "anh/vuon-hong-06.webp", "anh/tuong-da-02.webp", "anh/vuon-hong-07.webp"] },
    { ten: "Váy công chúa", moTa: "Váy bồng đính ngọc trai dưới giàn cây, bên đài phun nước và nhà vòm.", anh: ["anh/gian-cay-03.webp", "anh/dai-phun-nuoc-01.webp", "anh/nha-vom-01.webp", "anh/gian-cay-05.webp", "anh/gian-cay-01.webp", "anh/gian-cay-02.webp", "anh/dai-phun-nuoc-02.webp", "anh/nha-vom-02.webp", "anh/gian-cay-04.webp"] }
  ],

  vay: [
    { ten: "Dáng công chúa", kieu: "cong", moTa: "Chân váy bồng, thân đính ngọc trai. Hợp sảnh lớn và cô dâu vai nhỏ.", anh: "anh/gian-cay-04.webp" },
    { ten: "Dáng đuôi cá", kieu: "ca", moTa: "Ôm tới gối rồi loe. Tôn đường cong, hợp cô dâu cao.", anh: "anh/vuon-trang-11.webp" },
    { ten: "Dáng ôm xẻ tà", kieu: "a", moTa: "Lụa xếp ly, tà đính hoa nổi, kèm găng tay ren. Nhẹ, dễ di chuyển.", anh: "anh/vuon-hong-05.webp" },
    { ten: "Vest chú rể", kieu: "a", moTa: "Vest đen hoặc vest trắng, chọn cùng tông với váy của cô dâu.", anh: "anh/vest-01.webp" }
  ],

  // GIÁ MẪU: thay bằng giá thật của bạn. Giá chỉ ghi số, không ghi dấu chấm.
  goi: [
    { ten: "Gói cơ bản", gia: 5900000, anh: "anh/vuon-trang-06.webp#40", gom: ["1 concept sân vườn", "2 váy cưới, 1 vest", "Trang điểm, làm tóc cô dâu và chú rể", "1 album, 1 ảnh phóng lớn"] },
    { ten: "Gói hoa tươi", gia: 7900000, anh: "anh/vuon-hong-06.webp#6", gom: ["2 concept, có hoa tươi", "3 váy cưới, 2 vest", "Trang điểm, làm tóc, đổi kiểu một lần", "1 album, 2 ảnh phóng lớn"] },
    { ten: "Gói hai phong cách", gia: 9900000, anh: "anh/tuong-da-02.webp#22", gom: ["2 phong cách: vest đen và vest trắng", "3 váy cưới, 2 vest", "Trang điểm đi theo cả ngày", "1 album, 2 ảnh phóng lớn, ảnh để bàn"] },
    { ten: "Gói trọn ngày sân vườn", gia: 12900000, anh: "anh/vuon-trang-05.webp#45", gom: ["Trọn ngày, 3 concept", "3 váy cưới, 2 vest", "Trang điểm và trợ lý đi theo", "1 album lớn, 2 ảnh phóng lớn"] },
    { ten: "Gói cao cấp", gia: 18900000, anh: "anh/nha-vom-02.webp#10", gom: ["Chụp hai ngày, hai địa điểm", "4 váy cưới, 2 vest", "Trang điểm và trợ lý đi theo", "1 album lớn, 3 ảnh phóng lớn, video ngắn"] },
    { ten: "Gói trọn ngày cưới", gia: 24900000, anh: "anh/vuon-trang-12.webp#15", gom: ["Chụp ảnh cưới trước", "Chụp và quay phóng sự lễ, tiệc", "Trang điểm cô dâu ngày cưới", "Thuê váy cưới và vest ngày cưới"] }
  ],

  // Lời khách hàng THẬT. Khi đăng chính thức mà vẫn trống thì mục này tự ẩn.
  // Ví dụ: { ten: "Lan và Minh", loi: "..." }
  camNhan: [],

  // Đội ngũ. Để trống thì mục này tự ẩn khi đăng chính thức.
  // Ví dụ: { ten: "Nguyễn A", vai: "Trang điểm", anh: "anh/nguyen-a.jpg" }
  doiNgu: [],

  baiViet: [
    { hoi: "Nên chụp ảnh cưới trước ngày cưới bao lâu?", muc: "Lên lịch", anh: "anh/vuon-trang-08.webp#0", dap: "Khoảng 2 đến 3 tháng là thoải mái: đủ thời gian chọn ảnh, chỉnh sửa, in album và làm thiệp có ảnh. Mùa cưới cuối năm nên đặt lịch sớm hơn." },
    { hoi: "Trước ngày chụp cần chuẩn bị gì?", muc: "Chuẩn bị", anh: "anh/gian-cay-05.webp#5", dap: "Ngủ đủ giấc, uống đủ nước, không thử mỹ phẩm mới trong tuần đó. Mang nội y màu da, miếng dán ngực, giày bệt để di chuyển và vài món đồ có ý nghĩa với hai bạn." },
    { hoi: "Hai đứa không quen tạo dáng thì sao?", muc: "Tạo dáng", anh: "anh/vuon-trang-13.webp#60", dap: "Hãy nói với người chụp ngay từ đầu. Thay vì đứng tạo dáng, hai bạn sẽ được gợi ý việc để làm như đi bộ, nói chuyện, chỉnh khăn cho nhau, và ảnh sẽ tự nhiên hơn." },
    { hoi: "Nên chọn studio hay ngoại cảnh?", muc: "Chọn concept", anh: "anh/vuon-trang-09.webp#8", dap: "Studio nhanh gọn, chủ động thời tiết và dễ kiểm soát ánh sáng. Ngoại cảnh có không gian và cảm xúc hơn nhưng tốn sức và phụ thuộc trời. Nếu phân vân, chọn gói kết hợp cả hai." }
  ]
};
