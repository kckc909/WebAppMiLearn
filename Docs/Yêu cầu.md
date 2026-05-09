tôi đã đọc đánh giá, hãy cùng tôi xử lý từng phần.

---  dưới đây là về nghiệp vụ của khóa học
1. Theo ý tưởng của tôi là khi tạo course thì các phần nội dung được chia các khối ra để người dùng có thể chọn vị trí hiển thị nữa nên mới có nhiều khối, bạn có thể đề xuất cho tôi về cách lư cấu trúc khóa hojctrong db. Đảm bảo (
- Người dùng (ở đây là phân hệ instructor) có thể tạo ra các khối nội dung khác nhau như video, text, quiz, code, ... và sắp xếp vị trí hiển thị của chúng trong bài học. Tôi còn có ý định cho người dùng tự thiết kế layout cho bài học của mình nữa (cái này có thể sẽ khó và có thể bỏ qua -> bạn thử đánh giá xem có nên làm không). Ví dụ: Với 1 bài học, instructor có thể chia thành 2 cột, cột trái chứa video, cột phải chứa text và code để người dùng có thể vừa xem video vừa code theo. Hoặc dạng trên dưới, trên là video, dưới là text, quiz, code,... tùy instructor thiết kế (mặc định là trên dưới tuần tự - nghĩa là khi thêm 1 khối là sẽ thêm xuống dưới cùng, có thể kéo thả vị trí).người dùng có thể chọn layout khác - ví dụ layout dạng 2 cột, 3 cột, ... hoặc hỗn hợp các layout với nhau. Kiểu như bạn nhìn vào ngay VSC và bạn sẽ thấy là có các thanh ngang chia các khu vực với nhau, người dùng có thể chọn chỗ cho các thanh layout đó. nhưng chúng ta nâng cấp lên 1 chút là nó nhiều khối hơn. => Theo tôi thì nên làm preset layout + drag-drop
- Khi người dùng tạo 1 khóa học, họ có thể up lên hệ thống 1 / nhiều tài liệu (có thể là file/website/link/drive/youtube...), người dùng có thể chọn sinh ra cả 1 khóa học hoặc chỉ sinh 1 bài học, AI sẽ đọc các tài liệu đó và sinh ra nội dung cho khóa học hoặc bài học. (đương nhiên là AI sẽ đọc tài và xem xét là lượng tài liệu đò phù hợp tạo khóa học hay bài học và đề xuất cho người dùng). => Luồng là: Người dùng up tài liệu và chọn tạo bài học -> AI đọc tài liệu -> AI hiển thị dialog xác nhận đề xuất tạo khóa học hoặc bài học -> Người dùng xác nhận hoặc hủy -> AI đề xuất cấu trúc khóa học (bao gồm các section, lesson, quiz, code, ...), đánh dấu những phần nào chưa được duyệt -> Người dùng xem xét, chỉnh sửa thủ công hoặc yêu cầu AI chỉnh sửa (ví dụ: thêm quiz, thêm code, thêm video, ... hoặc yêu cầu AI chỉnh sửa lại nội dung các bài học) -> Lưu vào DB dưới dạng bản nháp -> Người dùng quay lại trang thông tin chi tiết để điều chỉnh thông tin kiểu mô tả, ảnh đại diện, ... và yêu cầu duyệt -> Khóa học được đưa vào trạng thái chờ duyệt -> Admin duyệt -> Khóa học được chuyển sang trạng thái được duyệt và học viên có thể mua/ học. ; 
- Khi giảng viên muốn chỉnh sửa lại khóa học thì có các trường hợp:
+ Khóa học chưa được duyệt hoặc đã bị từ chối duyệt -> Người dùng có thể mở chính khóa học đó lên và chỉnh sửa, khóa học chuyển về trạng thái chờ duyệt. 
+ Khóa học đã được duyệt -> Khi người dùng chọn chỉnh sửa thì hệ thống sẽ tạo 1 phiên bản mới cho khóa học đó, mặc định là tên khóa học gốc + mã phiên bản. Khi người dùng chỉnh sửa sẽ sửa trên phiên bản nháp đó, phiên bản nháp này được coi như 1 khóa học mới bình thường. Điểm khác duy nhất là nó có thêm 1 trường là phiên bản gốc (chứa id của khóa học gốc) và khi người dùng yêu cầu duyệt thì nó sẽ thay thế phiên bản gốc (nếu được duyệt) hoặc bị từ chối thì về trạng thái bị từ chối (khóa học gốc vẫn giữ nguyên).
- Người dùng có thể chọn copy khóa học của bản thân để chỉnh sửa lại thành 1 khóa học mới (không phải phiên bản mới của khóa học gốc). Ví dụ: Tôi có khóa học A, tôi muốn tạo khóa học B giống khóa học A nhưng chỉnh sửa lại 1 chút thì tôi chọn copy khóa học A -> Hệ thống tạo ra khóa học B giống hệt khóa học A -> Tôi chỉnh sửa khóa học B -> Khóa học B được duyệt -> Khóa học B được bán bình thường. Khóa học B khi này độc lập với khóa học A và không bị coi là phiên bản chỉnh sửa của A.

- Tiếp theo là phần mô tả về bài tập. tôi muốn hệ thống có sự đa dạng về thể loại bài tập (quiz trắc nghiệm, code, dạng viết text xong gửi, hoặc upload file ,... đa dạng về bài tập, câu hỏi (đề bài có thể là file nghe, video ,... hoặc kết hợp với text, code, ...)) -> do người dùng thiết kế,  trong nền tảng có sẵn cho người dùng hoặc AI chọn (khi sinh bài tập tự động).

- Khi giảng viên yêu cầu duyệt thì sẽ có thông báo gửi đến cho admin
)

Tiếp theo là quy trình phía admin : 
- Admin có thể xem danh sách các khóa học đang chờ duyệt -> Admin có thể duyệt hoặc từ chối khóa học.
- Admin có thể sửu dụng AI để duyệt khóa học, AI không có quyền chuyển trạng thái mà chỉ có thể đưa ra nhận xét, đánh giá các điểm chưa hợp lý, các điểm cần chỉnh sửa, các điểm chưa được duyệt, ... cho admin xem xét khâu cuối cùng. Khi AI duyệt xong thì nó sẽ đánh dấu là có phát hiện điểm bất thường nào không, nếu có thì đánh dấu vào các điểm bất thường đó, nếu không thì đánh dấu là không phát hiện điểm bất thường nào. 
- Khi admin duyệt thì sẽ có thông báo gửi cho giảng viên; khi từ chối thì admin cần viết lý do từ chối (Admin có thể yêu cầu AI viết lý do từ chối dựa trên các điểm bất thường mà AI phát hiện được).

--- 

## Các dạng bài học (Lesson Types)

Hệ thống hỗ trợ 3 dạng bài học chính, tất cả tự động chấm điểm theo đáp án có sẵn, không cần tương tác với giảng viên:

### 1. **Bài học Lý thuyết (THEORY)** 📚
- **Ý nghĩa**: Bài học lý thuyết với nội dung đọc/xem, có thể có phần chạy thử code (optional)
- **Icon**: 📚 (Book)
- **Màu sắc**: Blue
- **Mô tả**: Bài học thông thường với nội dung lý thuyết, có thể bao gồm:
  - Video giảng dạy
  - Văn bản/Text content (Markdown/Rich text)
  - Hình ảnh minh họa
  - Code examples (read-only)
  - **Phần chạy thử** (optional - chỉ với bài có code):
    - Code editor (editable)
    - Run button
    - Console output
    - Không chấm điểm, chỉ để thử nghiệm
- **Điều kiện hoàn thành**: 
  - Đọc/xem hết nội dung (scroll to bottom hoặc watch video)
  - Nhấn nút "Đánh dấu hoàn thành"
- **Đặc điểm**: 
  - ✅ Có thể nhấn "Tiếp tục" bất cứ lúc nào
  - ✅ Không bị chặn
  - Có thể cho phép học thử (preview)
  - Hỗ trợ nhiều layout (1 cột, 2 cột, 3 cột, custom)
  - Hỗ trợ drag-drop để sắp xếp các khối nội dung

### 2. **Bài thực hành (PRACTICE)** 💻
- **Ý nghĩa**: Bài học lý thuyết + bài tập thực hành, phải đạt yêu cầu mới được tiếp tục
- **Icon**: 💻 (Laptop)
- **Màu sắc**: Green
- **Mô tả**: Bài học kết hợp lý thuyết và thực hành coding
- **Cấu trúc**:
  - **Phần 1: Nội dung lý thuyết** (bắt buộc)
    - Giống THEORY lesson
    - Hướng dẫn làm bài tập
  - **Phần 2: Bài tập thực hành** (bắt buộc)
    - Problem description
    - Code editor với starter code
    - Test cases (hidden + visible)
    - Submit button
    - Results panel
- **Điều kiện hoàn thành**:
  - ✅ Đọc hết phần lý thuyết
  - ✅ **Submit code và pass tất cả test cases**
  - ❌ Không pass = không thể tiếp tục
- **Chấm điểm tự động**:
  - Run test cases với user code
  - So sánh output với expected output
  - Tính điểm: (passedTests / totalTests) * 100
  - Pass nếu đạt minimumScore (default: 100%)
- **Đặc điểm**:
  - ❌ Bị chặn cho đến khi pass test cases
  - ✅ Sau khi pass: có thể tiếp tục
  - Cho phép làm lại không giới hạn (default)
  - Có thể xem solution sau khi pass (optional)
  - **Lưu kết quả**: Tất cả submissions được lưu trong database

### 3. **Bài kiểm tra (EXAM)** ✅
- **Ý nghĩa**: Bài kiểm tra với câu hỏi trắc nghiệm/tự luận/code, phải đạt điểm tối thiểu mới được tiếp tục
- **Icon**: ✅ (Check mark)
- **Màu sắc**: Red
- **Mô tả**: Bài kiểm tra đánh giá kiến thức với nhiều dạng câu hỏi
- **Cấu trúc**:
  - **Phần 1: Hướng dẫn** (optional)
    - Exam instructions
    - Time limit
    - Passing score
    - Number of questions
  - **Phần 2: Câu hỏi kiểm tra** (bắt buộc)
    - Multiple choice questions
    - True/False questions
    - Fill in the blank
    - Code challenges (với test cases)
    - Short answer (auto-graded by keywords)
- **Các dạng câu hỏi hỗ trợ** (tất cả tự động chấm):
  - **Trắc nghiệm (Multiple Choice)**: Chọn 1 hoặc nhiều đáp án đúng
  - **Đúng/Sai (True/False)**: Câu hỏi đúng sai
  - **Điền vào chỗ trống (Fill in the blank)**: Điền từ/cụm từ vào chỗ trống
  - **Trả lời ngắn (Short Answer)**: Viết câu trả lời ngắn, chấm theo keywords
  - **Code (Coding Challenge)**: Viết code để giải quyết bài toán, chấm theo test cases
- **Điều kiện hoàn thành**:
  - ✅ Trả lời tất cả câu hỏi
  - ✅ **Submit và đạt điểm tối thiểu** (VD: 70%)
  - ❌ Không đạt = không thể tiếp tục (có thể làm lại nếu cho phép)
- **Chấm điểm tự động**:
  - Multiple choice: So sánh với đáp án đúng
  - True/False: So sánh boolean
  - Fill blank: Check if answer matches any correct answer
  - Code: Run test cases
  - Short answer: Check keywords + word count
- **Đặc điểm**:
  - ❌ Bị chặn cho đến khi đạt điểm tối thiểu
  - ✅ Sau khi đạt: có thể tiếp tục
  - Có thời gian làm bài (optional)
  - Có điểm tối đa
  - Có thể cho phép làm lại nhiều lần hoặc giới hạn
  - Hiển thị kết quả ngay sau khi nộp bài (optional)
  - Có thể xem đáp án đúng sau khi pass (optional)
  - **Lưu kết quả**: Tất cả attempts được lưu trong database

---

## Logic điều hướng bài học

### Quy tắc mở khóa bài học:
1. **Bài đầu tiên**: Luôn mở khóa
2. **Các bài tiếp theo**: Chỉ mở khóa khi bài trước đã hoàn thành
3. **Bài học thử (preview)**: Có thể truy cập mà không cần đăng ký

### Điều kiện hoàn thành theo loại:
- **THEORY**: Đánh dấu hoàn thành → OK, có thể tiếp tục
- **PRACTICE**: Pass tất cả test cases → OK, có thể tiếp tục
- **EXAM**: Đạt điểm tối thiểu → OK, có thể tiếp tục

### Navigation flow:
```
User nhấn "Tiếp tục"
  ↓
Kiểm tra điều kiện hoàn thành
  ↓
Nếu chưa đủ điều kiện:
  - Hiển thị toast thông báo
  - Giải thích điều kiện cần đạt
  - Không cho phép chuyển bài
  ↓
Nếu đủ điều kiện:
  - Navigate sang bài tiếp theo
  - Update progress
  - Award XP (nếu có)
```

---

## Cấu trúc Layout cho Bài học

Hệ thống hỗ trợ nhiều layout preset để instructor có thể tùy chỉnh cách hiển thị nội dung:

### Layout Presets:
1. **Single Column (default)** - 1 cột, nội dung xếp dọc
2. **Two Columns** - 2 cột (50-50 hoặc 60-40 hoặc 70-30)
3. **Three Columns** - 3 cột
4. **Sidebar Left** - Sidebar trái + nội dung chính
5. **Sidebar Right** - Nội dung chính + sidebar phải
6. **Video Focus** - Video lớn + sidebar nội dung
7. **Split View** - Chia đôi màn hình (video + code editor)
8. **Custom Grid** - Tự do chia lưới theo ý muốn

### Các khối nội dung (Content Blocks):
- **Video Block**: Embed video
- **Text Block**: Rich text editor
- **Code Block**: Code với syntax highlighting
- **Image Block**: Hình ảnh
- **Quiz Block**: Câu hỏi quiz
- **File Block**: File đính kèm
- **Embed Block**: Embed external content
- **Divider Block**: Đường phân cách
- **Callout Block**: Highlight box (info, warning, tip)
- **Table Block**: Bảng dữ liệu

### Tính năng Drag & Drop:
- Kéo thả để sắp xếp thứ tự blocks
- Kéo thả để di chuyển blocks giữa các cột
- Resize blocks
- Duplicate blocks
- Delete blocks

---

* Logic bài học:
Người dùng vào trang LB -> useCourseDataManager lấy lên dữ liệu của khóa học và gán vào 1 state khóa học
Người dùng thực hiện thay đổi thông tin với khóa học -> Cập nhật vào state khóa học 
AutoSave / Người dùng nhấn Lưu -> useCourseDataManager thực hiện gọi api để lưu state khóa học vào database + load lại state khóa học từ database

* Logic học thử
Trang detail course tab tổng quan có phần học thử, mở detail thì phần học thử đó sẽ nhận biết được là khóa học có học thử không ? nếu có thì những bài học nào cho phép học thử ? Người dùng có thể setup học thử ngay trên trang này hoặc khi người dùng ở trang Lesson Builder thì có thể chọn vào bài học và chọn cho phép học thử bên Lesson Settings Panel. 

* Logic duyệt khóa học
Khi Instructor làm xong nội dung khóa học, họ gửi duyệt khóa học 
-> Khi nhấn xuất bản khóa học, trạng thái khóa học thay đổi sang PENDING, header sẽ thay đổi không còn là bản nháp nữa, chuyển sang hiển thị chờ duyệt. 
-> phía admin có trang phê duyệt trong nhóm Quản lý khóa học chuyên để duyệt các khóa học. Trang sẽ hiển thị danh sách khóa học có trạng thái PENDING.
-> Admin nhấn vào để xem nội dung khóa học sau đó quyết định duyệt hoặc để cho AI kiểm tra khóa học (AI chỉ có quyền đọc và đề xuất duyệt hoặc không duyệt, khi tiến hành kiếm tra AI sẽ đánh dấu các điểm không đúng/không hợp lý/ không được cho phép/... ) sau đó Admin sẽ xem qua bản đánh giá và quyết định có duyệt không. - Tạm thời chưa làm việc được với AI -
-> Sau khi admin chọn duyệt khóa học sẽ chuyển sang trạng thái PUBLISHED hoặc là trạng thái REJECTED nếu không được duyệt
-> Khi này bắt đầu mới set version cho khóa học, khóa học sẽ được hiển thị ở phía student, người dùng bắt đầu có thể đăng ký khóa học.
(Trong khi khóa học chưa được duyệt, người dùng vẫn có thể thay đổi khóa học)
(
Khi khóa học đã được duyệt, nếu người dùng muốn thay đổi khóa học thì sẽ tạo ra 1 bản con của khóa học đó và sẽ có parent_course_id là khóa học ban đầu, người dùng sẽ tiến hành chỉnh sửa, yêu cầu duyệt như 1 khóa học bình thường nhưng khi duyệt thành công => 
+ Khóa học cũ chuyển sang trạng thái ARCHIVED - không hiển thị trên khu bán khóa học nữa mà chỉ những ai đã đăng ký khóa học mới có thể nhìn thấy trong danh sách khóa học của họ, và bản thân người tạo ra khóa học cũng sẽ nhìn thấy trong danh sách khóa học đã tạo của họ
+ Khóa học mới chuyển sang trạng thái PUBLISHED, hiển thị trên danh sách bán khóa học ở phía student
+ Các khóa học đều có thể được học tiếp như bình thường
)
-> Đối với giảng viên, việc mở danh sách khóa học sẽ hiển thị những khóa học có chung nguồn gốc thành nhóm


===
