# Chemistry AR Lab

Ứng dụng Hóa học THPT (GDPT 2018) chạy hoàn toàn phía trình duyệt, không cần backend, API key, tài khoản học sinh hoặc cơ sở dữ liệu. Chủ đề chính: carbohydrate (Hóa học 12). Các tab Hóa 10 và 11 là **kiến thức liên hệ** về nguyên tử, liên kết và nhóm chức để chuẩn bị cho chủ đề Hóa 12, không giả định carbohydrate thuộc nội dung riêng của hai khối này.

## 1. Chạy trên máy tính

Giải nén ZIP. Mở Terminal/Command Prompt tại thư mục chứa index.html:

```bash
python -m http.server 8000
```

Mở http://localhost:8000/ trong trình duyệt. Không nên mở trực tiếp index.html bằng file:// vì tính năng fetch GLB có thể bị chặn. Cần Internet để tải thư viện Model Viewer 4.4.0 từ CDN của Google. Nếu CDN không khả dụng, mô hình có metadata nguyên tử và liên kết trong GLB (bao gồm glucose đi kèm) vẫn có thể xem bằng Canvas 3D dự phòng; chế độ dự phòng không cung cấp AR.

## 2. Nội dung và cấu trúc tệp

```
chemistry-ar-lab/
  index.html
  style.css
  script.js
  README.md
  .nojekyll
  models/
    beta_D_glucose.glb
    README.md
  sources/
    Conformer3D_COMPOUND_CID_5793.sdf
  tools/
    sdf_to_ball_and_stick.py
    check_app.cjs
```

- Giao diện tiếng Việt, bố cục responsive, công thức và kiến thức trọng tâm cho từng phân tử.
- Tab khối lớp, 3 phân tử, 9 câu hỏi carbohydrate và 6 câu hỏi kiến thức liên hệ; đáp án, giải thích, kết quả theo phiên.
- Tải mô hình GLB theo đường dẫn tương đối, điều khiển xoay, thu/phóng, đặt lại, tự xoay.
- Tích hợp Model Viewer với chế độ AR `webxr scene-viewer quick-look`; nút AR chỉ kích hoạt nếu Model Viewer nhận biết có hỗ trợ và mô hình được phục vụ bằng đường dẫn tĩnh.
- Nếu không có Model Viewer, bộ dự phòng đọc các tọa độ nguyên tử và liên kết có sẵn trong trường `extras` của GLB. Không tự tạo tọa độ.
- Tải tệp GLB từ thiết bị để xem trước tạm thời; không tải lên máy chủ. Tệp cục bộ chỉ được xem 3D vì Scene Viewer/Quick Look có thể cần URL tài nguyên có thể truy cập qua mạng. Tệp có thể chứa cấu trúc không giống tên phân tử; người dùng phải kiểm tra danh tính trước khi sử dụng.
- Điểm quiz chỉ lưu trong bộ nhớ của phiên trang; tải lại trang sẽ xóa tiến độ.

## 3. Tình trạng dữ liệu 3D

| Phân tử | Nguồn / ID | Đường dẫn | Trạng thái |
|---|---|---|---|
| Glucose | SDF người dùng cung cấp, PubChem CID 5793; hình học β-D-glucopyranose | models/beta_D_glucose.glb | Đi kèm |
| Fructose | β-D-fructofuranose CID 439709 | models/fructose.glb | Cần bổ sung |
| Saccharose | PubChem Sucrose CID 5988 | models/saccharose.glb | Cần bổ sung |

**Lưu ý khoa học:** CID 5793 là hồ sơ D-glucose không chỉ định cấu hình anomer trong định danh. Conformer cung cấp có OH tại C1 cùng phía với CH₂OH tại C5, tương ứng hình học β-D-glucopyranose. Không đổi tên thành α-D-glucose. Hình học từ SDF được giữ nguyên; chỉ áp dụng cùng một tỷ lệ phóng đại và dịch chuyển toàn mô hình để thuận tiện quan sát AR. Công thức mạch hở của glucose/fructose trong bài học không phải là dạng vòng cụ thể được hiển thị.

Không kèm hai GLB còn lại vì môi trường tạo app không tải được tệp cấu trúc ngoài; ứng dụng không giả lập hoặc tự bịa tọa độ. Mỗi phân tử vẫn có nội dung và quiz; khi có file đúng tên, website sẽ tự tìm và hiển thị. Có thể chọn “Nạp GLB từ thiết bị” để xem thử trên trang trước khi xuất bản.

### Bổ sung mô hình từ dữ liệu 3D có nguồn

Tải đúng cấu trúc SDF từ PubChem:
- Fructose (beta-D-fructofuranose): https://pubchem.ncbi.nlm.nih.gov/compound/439709
  - https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/439709/SDF?record_type=3d
- Saccharose: https://pubchem.ncbi.nlm.nih.gov/compound/5988
  - https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/5988/SDF?record_type=3d

Dùng ChatGPT chuyển SDF thành GLB ball-and-stick, giữ nguyên tọa độ và liên kết. Hoặc sử dụng công cụ Python đi kèm (chấp nhận SDF V2000 có toàn bộ hydrogen, liên kết đơn và cấu trúc trung hòa; cần NumPy):

```bash
python -m pip install numpy
python tools/sdf_to_ball_and_stick.py path/to/fructose.sdf models/fructose.glb
python tools/sdf_to_ball_and_stick.py path/to/saccharose.sdf models/saccharose.glb
```

Công cụ sẽ dừng nếu dữ liệu không đúng những điều kiện kiểm tra. Không đổi cấu hình lập thể bằng cách chỉnh tọa độ thủ công. Có thể dùng một GLB khoa học đã được kiểm chứng từ một nguồn khác, với tên tệp tương ứng; chế độ dự phòng chỉ khả dụng nếu GLB có metadata phù hợp. Sau khi thêm mô hình, tải lại trang và chọn phân tử. Cập nhật nguồn mẫu nếu mô hình thực tế khác với dạng dự kiến.

## 4. Xuất bản bằng GitHub Pages

1. Tạo một repository **Public** trên GitHub (ví dụ `chemistry-ar-lab`), đăng nhập tài khoản đủ điều kiện.
2. Tải toàn bộ **nội dung bên trong** thư mục chemistry-ar-lab lên repository, bảo toàn thư mục models, tools, sources. File index.html nằm ở cấp gốc.
3. Commit changes. Vào Settings → Pages.
4. Chọn **Deploy from a branch**, branch **main**, thư mục **/(root)**, rồi Save.
5. Khi hoàn tất, mở https://<ten-tai-khoan>.github.io/chemistry-ar-lab/ và đảm bảo website chạy HTTPS.
6. Chia sẻ đường dẫn hoặc tự tạo mã QR chứa đường dẫn đó. Mã QR chỉ mở website, không phải marker AR.

Không đưa danh sách học sinh, dữ liệu cá nhân hoặc điểm số vào repository công khai. Không có khóa API nào trong mã nguồn.

## 5. Kiểm thử WebAR

Trên thiết bị tương thích, mở đường dẫn HTTPS trực tiếp trên Chrome (Android) hoặc Safari (iOS), chọn phân tử có GLB, đợi Model Viewer tải. Nhấn nút Trải nghiệm AR nếu được kích hoạt. Cho phép camera theo yêu cầu của hệ điều hành/trình duyệt và hướng camera về bề mặt phẳng. Một số thiết bị cần hỗ trợ ARCore / Scene Viewer, iOS tương thích Quick Look; nếu không hỗ trợ, xem 3D bình thường. WebXR hoặc chế độ native AR còn phụ thuộc thiết bị, phiên bản hệ điều hành, trình duyệt và tài nguyên truy cập qua mạng. Chưa kiểm thử trên thiết bị AR vật lý.

## 6. Nguồn tham khảo

- PubChem D-glucose CID 5793: https://pubchem.ncbi.nlm.nih.gov/compound/5793
- PubChem beta-D-fructofuranose CID 439709: https://pubchem.ncbi.nlm.nih.gov/compound/439709
- PubChem sucrose CID 5988: https://pubchem.ncbi.nlm.nih.gov/compound/5988
- Model Viewer: https://modelviewer.dev/
- Hỗ trợ AR: https://modelviewer.dev/examples/augmentedreality/
- Cấu hình GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Thư viện Model Viewer tải từ CDN trong trình duyệt; dự án không sao chép thư viện bên thứ ba vào ZIP.

## 7. Kiểm tra mã trước khi triển khai

Nếu máy có Node.js:

```bash
node --check script.js
node tools/check_app.cjs
```

Bộ kiểm tra mô phỏng DOM và sự kiện Model Viewer bằng Node.js, kiểm tra nạp tệp thật, nội dung, khóa học, điều khiển xem 3D, quiz, lỗi thiếu tệp, tệp không hợp lệ và phản hồi khi không mở được AR. Không thay thế kiểm thử bằng trình duyệt thật. Trong môi trường tạo bản ZIP, đã kiểm tra cú pháp JavaScript, luồng tương tác mô phỏng, định dạng GLB và HTTP 200 cho các tài nguyên chính. Không thực thi được Chromium vì thiếu binary; không kiểm thử bố cục trực quan hoặc AR trên Android/iOS. Hãy thử trên cả máy tính và điện thoại sau khi xuất bản.
