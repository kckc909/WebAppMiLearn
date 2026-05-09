BỘ GIÁO DỤC VÀ ĐÀO TẠO
TRƯỜNG ĐẠI HỌC SƯ PHẠM KỸ THUẬT HƯNG YÊN





CHU ĐỨC MINH





XÂY DỰNG HỆ THỐNG BÁN KHÓA HỌC TRỰC TUYẾN






ĐỒ ÁN TỐT NGHIỆP ĐẠI HỌC









HƯNG YÊN 2026
BỘ GIÁO DỤC VÀ ĐÀO TẠO
TRƯỜNG ĐẠI HỌC SƯ PHẠM KỸ THUẬT HƯNG YÊN



CHU ĐỨC MINH



XÂY DỰNG HỆ THỐNG BÁN KHÓA HỌC TRỰC TUYẾN



NGÀNH: KỸ THUẬT PHẦN MỀM
CHUYÊN NGÀNH: CÔNG NGHỆ WEB


ĐỒ ÁN TỐT NGHIỆP ĐẠI HỌC


NGƯỜI HƯỚNG DẪN
THS. VŨ XUÂN THẮNG







HƯNG YÊN 2026



NHẬN XÉT

Nhận xét của giảng viên hướng dẫn:
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
.......................................................................................................................................
GIẢNG VIÊN HƯỚNG DẪN                                  	(Ký và ghi rõ họ tên)    




LỜI CAM ĐOAN

	Em xin cam đoan đồ án tốt nghiệp “Xây dựng hệ thống bán khóa học trực tuyến” là công trình nghiên cứu của bản thân. Những phần sử dụng tài liệu tham khảo trong đồ án đã được nêu rõ trong phần tài liệu tham khảo. Các số liệu, kết quả trình bày trong đồ án là hoàn toàn trung thực, nếu sai em xin chịu hoàn toàn trách nhiệm và chịu mọi kỷ luật của bộ môn và nhà trường đề ra.		
	Hưng Yên, ngày … tháng … năm 2026 
		SINH VIÊN
		(Ký, ghi rõ họ tên)


		Chu Đức Minh



MỤC LỤC
MỤC LỤC	iv
DANH MỤC CÁC THUẬT NGỮ	vi
DANH MỤC CÁC BẢNG	vii
DANH MỤC CÁC HÌNH VẼ, ĐỒ THỊ	viii
CHƯƠNG 1: MỞ ĐẦU	9
1.1. Lý do chọn đồ án	9
1.2. Mục tiêu của đồ án	10
1.2.1. Mục tiêu tổng quát	10
1.2.2. Mục tiêu cụ thể	10
1.3. Giới hạn và phạm vi của đồ án	11
1.3.1. Đối tượng nghiên cứu	11
1.3.2. Phạm vi nghiên cứu	12
1.4. Nội dung thực hiện	12
1.5. Phương pháp tiếp cận	12
CHƯƠNG 2: CƠ SỞ LÝ THUYẾT	13
2.1. Phương pháp phát triển phần mềm hướng đối tượng	13
2.2. Công nghệ áp dụng	13
2.2.1. ReactJS	13
2.2.2. NextJS	15
2.2.3. Node.js	17
2.2.4. NestJS	19
2.2.5. MySQL	21
2.2.6. Phạm vi nghiên cứu	23
CHƯƠNG 3: PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG	24
3.1. Đặc tả yêu cầu phần mềm	24
3.1.1. Yêu cầu chức năng	24
3.1.2. Biều đồ lớp thực thể	42
3.1.3. Yêu cầu phi chức năng	42
3.2. Thiết kế hệ thống	42
3.2.1. Thiết kế kiến trúc	42
3.2.2. Thiết kế cơ sở dữ liệu	42
3.2.3. Thiết kế lớp đối tượng	42
3.3. Thiết kế giao diện	43
CHƯƠNG 4: TRIỂN KHAI WEBSITE	44
4.1. Xây dựng Web API	44
4.2. Xây dựng các chức năng	44
4.2.1. Xây dựng các chức năng nghiệp vụ phân hệ Student	44
4.2.2. Xây dựng các chức năng nghiệp vụ phân hệ Instructor	44
4.2.3. Xây dựng các chức năng nghiệp vụ phân hệ Administrator	44
4.3. Kiểm thử và triển khai ứng dụng	44
KẾT LUẬN	45
TÀI LIỆU THAM KHẢO	46



DANH MỤC CÁC THUẬT NGỮ
STT	Từ viết tắt	Cụm từ tiếng anh	Diễn giải
1	HTML	Hypertext Markup Language	Ngôn ngữ đánh dấu siêu văn bản
2	CSS	Cascading Style Sheets	Ngôn ngữ định dạng trang web
3	JS	JavaScript	Ngôn ngữ lập trình web
4	LMS	Learning Management System	Hệ thống quản lý học tập
5	API	Application Programming Interface	Giao diện lập trình ứng dụng
6	REST	Representational State Transfer	Kiến trúc API phổ biến
7	CRUD	Create, Read, Update, Delete	Các thao tác cơ bản với dữ liệu
8	ORM	Object-Relational Mapping	Công cụ ánh xạ đối tượng với CSDL
9	JWT	JSON Web Token	Chuẩn xác thực người dùng
10	UI	User Interface	Giao diện người dùng
11	UX	User Experience	Trải nghiệm người dùng
12	IDE	Integrated Development Environment	Môi trường phát triển tích hợp
13	CDN	Content Delivery Network	Mạng phân phối nội dung
14	SSR	Server-Side Rendering	Render phía máy chủ
15	SPA	Single Page Application	Ứng dụng trang đơn
16	SDLC	Software Development Life Cycle	Vòng đời phát triển phần mềm
17	RDBMS	Relational Database Management System	Hệ quản trị CSDL quan hệ
18	CMS	Content Management System	Hệ thống quản lý nội dung

DANH MỤC CÁC BẢNG



DANH MỤC CÁC HÌNH VẼ, ĐỒ THỊ




CHƯƠNG 1:MỞ ĐẦU
1.1.Lý do chọn đồ án
a)Bối cảnh đề tài
Trong bối cảnh nền kinh tế số phát triển và nhu cầu học tập suốt đời ngày càng gia tăng, E-learning đã trở thành xu hướng tất yếu. Thị trường này đang trên đà tăng trưởng mạnh mẽ, tạo ra cơ hội lớn cho việc phát triển các nền tảng đa năng. Tuy nhiên, nhiều hệ thống hiện tại vẫn gặp phải hạn chế nhất định, ảnh hưởng trực tiếp đến hiệu quả kinh doanh của nền tảng và trải nghiệm của người dùng.
b)Hạn chế của các nền tảng hiện tại:
̶Mô hình cung cấp nội dung còn đơn điệu, chủ yếu tập trung vào các khóa học On-demand, thiếu sự linh hoạt và đa dạng phương thức phân phối nội dung.
̶Cơ chế chia sẻ doanh thu chưa tối ưu, rào cản này khiến các giảng viên và chuyên gia có chuyên môn e ngại trong việc tham gia phát triển và đóng góp nội dung.
̶Tỷ lệ hoàn thành khóa học chưa cao, dễ dẫn đến tình trạng bỏ dở giữa chừng, ảnh hưởng trực tiếp đến hiệu quả đào tạo và uy tín nền tảng.
̶Thiếu tính cá nhân hóa trong việc định hướng, người học gặp khó khăn khi tìm kiếm các khóa học phù hợp với nhu cầu phát triển bản thân.
̶Môi trường tiếp thu kiến thức thiếu vắng sự khích lệ và tính gắn kết cộng đồng, làm giảm động lực duy trì việc học một cách bền vững.
c)Cơ hội và định hướng giải quyết:
Đề tài hướng đến việc nghiên cứu và xây dựng một nền tảng trực tuyến theo mô hình LMS kết hợp Marketplace thế hệ mới. Hệ thống được thiết kế theo hướng mở, linh hoạt cho phép phân phối và kinh doanh nội dung thuộc bất kỳ lĩnh vực kiến thức nào, giải quyết các vấn đề trên thông qua:
̶Đa dạng hóa hình thức học tập: Hệ thống hỗ trợ nhiều phương thức tiếp cận nội dung như học theo khóa, học theo lộ trình, hoặc các hình thức học linh hoạt khác, đáp ứng nhu cầu và mục tiêu học tập đa dạng của người dùng.
̶Tối ưu hóa chia sẻ doanh thu: Xây dựng cơ chế kinh doanh minh bạch, tạo động lực kinh tế công bằng để thu hút chuyên gia sáng tạo nội dung từ mọi ngành nghề.
̶Gamification: Áp dụng các kỹ thuật cấu trúc điểm thưởng, thành tựu nhằm gia tăng tỷ lệ hoàn thành lộ trình đào tạo, tạo ra một trải nghiệm học tập lôi cuốn.
̶AI Personalization: Ứng dụng trí tuệ nhân tạo để mô hình hóa hành vi, từ đó đưa ra gợi ý khóa học cũng như định hướng lộ trình thăng tiến cá nhân hóa một cách tự nhiên.
̶Hệ sinh thái mở rộng toàn diện: Thiết lập bộ quản trị Dynamic Categories, có khả năng thích nghi theo từng giai đoạn giúp nền tảng dễ dàng mở rộng hướng tới các xu thế tri thức mới trong tương lai.

1.2.Mục tiêu của đồ án
1.2.1.Mục tiêu tổng quát 
Nghiên cứu và xây dựng một nền tảng E-learning ứng dụng công nghệ hiện đại, kết hợp hài hòa mô hình LMS và cấu trúc Marketplace. Hệ thống chú trọng tính đa chiều và độc lập miền dữ liệu, có khả năng phân phối mọi học liệu từ các cấp độ và ngành học. Mục tiêu cốt lõi là thiết lập không gian giao thương hiệu quả cho giảng viên, cùng lúc mang lại trải nghiệm học tập số ưu việt, thúc đẩy sự tự học cho cộng đồng thông qua AI Personalization và Gamification.

1.2.2.Mục tiêu cụ thể 
Nhóm chức năng tạo lập khóa học: Đây là môi trường tổng quát cho phép giảng viên từ bất kỳ lĩnh vực nào thiết lập, quản trị bài giảng và xuất bản khóa học On-demand. Hệ thống tích hợp công cụ định cấu hình giá bán động, tổ chức khuyến mãi Flash sale, Coupons cũng như tính năng Bundle. Các luồng xử lý giao dịch điện tử được tự động hóa an toàn, đi kèm giải thuật chia sẻ doanh thu và hoàn trả hoa hồng minh bạch cho nhà cung cấp nội dung.
+Cung cấp công cụ xuất bản tài nguyên video, tài liệu và bài đánh giá năng lực.
+Quản lý giá bán linh động, tạo mã giảm giá và gộp khuyến mãi.
+Tự động hóa cổng thanh toán và chia sẻ doanh thu cho giảng viên.
+Trang bị Dashboard báo cáo phân tích tương tác trực quan cho cấp quản lý.
Vận hành hệ thống Membership Plans: Thiết lập một chuỗi cấp bậc cung cấp dịch vụ người dùng phân mảnh thành Free, Premium và Enterprise. Tính năng này đáp ứng đa dạng tệp khách hàng, từ học viên cá nhân đến doanh nghiệp, thông qua các đặc quyền tiếp cận tài nguyên khóa học linh hoạt.
+Cấu hình cấp bậc thành viên với các đặc quyền truy cập tương ứng.
+Tích hợp mạng lưới thanh toán gia hạn tự động định kỳ cho các gói hội viên cao cấp.
Xác nhận kiến thức Certificates: Trình tạo chứng chỉ kỹ thuật số nhằm nhận diện tư cách và nỗ lực học thuật của cá nhân sau khi hoàn thành khóa học. Giải pháp này cho phép định hình trực quan trên nhiều mẫu chứng chỉ với khả năng tra cứu nguồn gốc số dễ dàng.
+Tự động cấp phát chứng chỉ thiết kế chuẩn khi hoàn thành lộ trình.
+Liên kết mã định danh chứng chỉ để hỗ trợ tra cứu trực tuyến.
Nâng cao trải nghiệm học tập qua Gamification: Số hóa quy trình tham gia của người dùng bằng cách tính toán chuỗi duy trì Daily Streaks, cấp phát điểm cống hiến XP và trao giải thưởng huy hiệu Badges đa tầng. Tính năng giúp gia tăng tinh thần học tập lành mạnh qua hệ thống bảng xếp hạng Leaderboard tự động định kỳ.
+Ghi nhận chuyên cần và tự động cấp phát điểm kinh nghiệm.
+Quản trị hệ thống huy hiệu thành tựu và thiết lập bảng xếp hạng thành viên.
Cá nhân hóa theo định hướng AI Personalization: Kết xuất dữ liệu lịch sử tương tác của học viên kết nối cùng hệ thống học máy để dự đoán định hướng người học. Mục tiêu là phân phát nội dung đề xuất hướng tới các trải nghiệm đa chuyên môn phù hợp nhất cho từng cá nhân cụ thể.
+Phân tích tương tác lịch sử và khởi tạo bộ từ khóa đề xuất.
+Đóng gói nội dung khóa học liên quan để định hình lộ trình thăng tiến.
Tương tác cộng đồng Social và Notifications: Cung cấp cấu trúc mạng lưới hỏi đáp thảo luận đa cấp, khuyến khích tranh luận chia sẻ mở rộng vòng đời học viên. Hệ thống đồng thời duy trì luồng luân chuyển báo cáo lộ trình và tỷ lệ tương tác qua các tiến trình nhắc nhở tự động.
+Khởi tạo diễn đàn trao đổi chuyên môn trực tiếp trong nội dung khóa học.
+Thiết lập kịch bản thông báo tự động hóa lộ trình và các sự kiện hệ thống.

1.3.Giới hạn và phạm vi của đồ án
1.3.1.Đối tượng nghiên cứu 
Đối tượng nghiên cứu: Đồ án tập trung nghiên cứu chuyên sâu về mô hình hệ thống học trực tuyến (E-learning System) và đặc biệt là cơ chế vận hành của mô hình Sàn giao dịch khóa học (Course Marketplace). Nghiên cứu bao gồm các khía cạnh về nghiệp vụ giáo dục, tương tác người dùng, kiến trúc phần mềm, và công nghệ lưu trữ dữ liệu.
Đối tượng áp dụng: Hệ thống được thiết kế để phục vụ 4 nhóm đối tượng người dùng chính:
Học viên (Students): Cá nhân có nhu cầu tự học, học thêm kỹ năng, hoặc tìm kiếm kiến thức chuyên môn thông qua các khóa học trực tuyến.
Giảng viên (Instructors): Các chuyên gia, giáo viên, hoặc người có kinh nghiệm muốn tạo, quản lý, và kiếm tiền từ việc cung cấp nội dung khóa học của họ.
Quản trị viên (Administrators): Người vận hành, giám sát, và quản lý toàn bộ nội dung, và các giao dịch trên nền tảng.
Siêu quản trị viên (Super Administrators): Người quản trị cấu hình hệ thống và  người dùng.

1.3.2.Phạm vi nghiên cứu 
Phạm vi nghiên cứu của đề tài được giới hạn để đảm bảo khả năng triển khai thực tế và tính tập trung của nền tảng:
̶Phạm vi chức năng: Xây dựng nền tảng E-learning tích hợp mô hình Marketplace (cho phép giảng viên tự do đăng bán khóa học) và LMS (số hóa quá trình học tập). Tích hợp Gamification (hệ thống điểm thưởng) và AI Personalization (gợi ý lộ trình hóa học).
̶Phạm vi dữ liệu: Phát triển cấu trúc danh mục động, hỗ trợ phân loại và mở rộng số lượng khóa học không giới hạn ở nhiều lĩnh vực khác nhau.
̶Phạm vi đối tượng: Phục vụ học viên ở mọi trình độ, các chuyên gia/nhà sáng tạo nội dung đóng vai trò giảng viên và đội ngũ quản trị viên hệ thống.

1.4.Nội dung thực hiện
Để đạt được mục tiêu tổng quát, dự án sẽ thực hiện lần lượt các nhóm công việc sau, đảm bảo phần mềm hoạt động trơn tru:
̶Phân tích và thiết kế: Khảo sát yêu cầu, mô hình hóa cơ sở dữ liệu (ERD) và đặc tả các ca sử dụng (Use case) bao quát toàn bộ tác vụ.
̶Thiết kế giao diện (UI/UX): Xây dựng mẫu Prototype với giao diện Web linh hoạt (Responsive), thẩm mỹ, ưu tiên tối đa hóa trải nghiệm điều hướng của người học.
̶Phát triển phân hệ người dùng: Lập trình không gian học thuật, tra cứu khóa học, tích hợp cổng thanh toán an toàn và triển khai biểu đồ cấp tiến điểm thưởng (Gamification).
̶Phát triển phân hệ quản trị: Xây dựng Dashboard kiểm duyệt khóa học, quản lý các khóa thành viên (Membership Plans) và chia sẻ doanh thu cho đội ngũ giảng viên.
̶Kiểm thử và vận hành: Tiến hành chạy sửa lỗi kịch bản, giả lập và đánh giá độ chịu tải, sau đó thực hiện đóng gói đưa phần mềm lên hạ tầng phát sóng thực tế.

1.5.Phương pháp tiếp cận
Dự án áp dụng nhiều phương pháp khoa học máy tính và công nghệ phần mềm thực dụng nhất, hỗ trợ định hình từ lúc phôi thai đến khi bảo hành hệ thống:
̶Phương pháp thu thập, phân tích: Đánh giá điểm mạnh/yếu của các nền tảng LMS và Marketplace phân mảnh trên thị trường để chọn lọc công nghệ thích hợp nhất.
̶Phương pháp kế thừa và hướng đối tượng: Tổ chức các module theo mô hình RESTful API và lập trình hướng tới thành phần tách rời phân lớp, dễ dàng nâng cấp hoặc mở rộng sang di động về sau.
̶Quy trình phát triển linh hoạt: Nắm bắt tinh thần Agile, liên tục rà soát phản hồi từ các nhóm người dùng thử để tối ưu hoá dần từng tính năng từ gốc (MVP) lên đến mở rộng (Scaling).

CHƯƠNG 2:CƠ SỞ LÝ THUYẾT
2.1.Phương pháp phát triển phần mềm hướng đối tượng
Phương pháp phát triển phần mềm hướng đối tượng (Object-Oriented Software Development - OOSD) là một cách tiếp cận tập trung vào việc tổ chức hệ thống phần mềm xung quanh các "đối tượng" (objects) – thực thể kết hợp giữa dữ liệu (thuộc tính) và hành vi (phương thức). Thay vì chia phần mềm thành các hàm chức năng xử lý dữ liệu truyền thống, OOSD mô phỏng chặt chẽ các khái niệm từ thế giới thực, giúp thiết kế hệ thống trở nên trực quan, dễ hiểu, dễ quản lý, và có tính linh hoạt cao. 
Các đặc điểm và thành phần chính của phương pháp:
̶Phân tích hướng đối tượng (OOA): Giai đoạn tìm hiểu yêu cầu và mô hình hóa bài toán thực tế thành các đối tượng, bỏ qua các chi tiết kỹ thuật hệ thống.
̶Thiết kế hướng đối tượng (OOD): Thiết kế cấu trúc hệ thống dựa trên kết quả phân tích, xây dựng các lớp (classes), giao diện, và xác định mối quan hệ tương tác lẫn nhau giữa các đối tượng.
̶Lập trình hướng đối tượng (OOP): Triển khai viết mã nguồn (code) bằng các ngôn ngữ hướng đối tượng như Java, C#, Python hay C++ dựa trên các thiết kế từ giai đoạn OOD.
̶Tính đóng gói (Encapsulation): Bảo vệ dữ liệu nội tại của đối tượng, chỉ cho phép truy cập và thay đổi qua các phương thức công khai, giúp tăng tính an toàn và hạn chế lỗi.
̶Tính kế thừa (Inheritance): Cho phép các lớp (class) mới tận dụng, tái sử dụng và mở rộng các thuộc tính cũng như phương thức của lớp đã có sẵn.
̶Tính đa hình (Polymorphism): Cho phép một giao diện chức năng duy nhất được thể hiện và xử lý theo nhiều cách khác nhau tùy thuộc vào loại đối tượng gọi nó.
̶Lợi ích cốt lõi: Dễ dàng bảo trì, chia nhỏ dự án lớn để làm việc nhóm, khả năng tái sử dụng code mạnh mẽ và linh hoạt mở rộng hệ thống trong tương lai.

2.2.Công nghệ áp dụng
2.2.1.ReactJS
ReactJS là một thư viện JavaScript mã nguồn mở, được phát triển bởi Facebook vào năm 2013. ReactJS ra đời với mục tiêu giúp cho việc xây dựng giao diện người dùng (UI) trên các ứng dụng web trở nên dễ dàng, hiệu quả và tối ưu hơn. Thay vì xây dựng giao diện theo cách truyền thống, ReactJS áp dụng cách tiếp cận mới bằng cách chia nhỏ giao diện thành các thành phần (component) độc lập. Mỗi component đóng vai trò như một khối giao diện nhỏ, có thể tái sử dụng và dễ dàng quản lý trong suốt quá trình phát triển phần mềm.
Một trong những đặc điểm nổi bật nhất của ReactJS là cơ chế Virtual DOM (DOM ảo). Thay vì thao tác và cập nhật trực tiếp với DOM thật của trình duyệt vốn tiêu tốn nhiều thời gian và tài nguyên, ReactJS sử dụng Virtual DOM để so sánh sự thay đổi giữa trạng thái cũ và mới của giao diện. Sau khi xác định được sự khác biệt, ReactJS sẽ chỉ cập nhật những phần tử thực sự thay đổi trên DOM thật. Nhờ vậy, hiệu năng và tốc độ xử lý của ứng dụng được cải thiện rõ rệt, đặc biệt là đối với những hệ thống có giao diện phức tạp hoặc dữ liệu thay đổi liên tục.
Ngoài ra, ReactJS còn sử dụng cú pháp JSX (JavaScript XML) – một sự kết hợp giữa JavaScript và HTML. JSX cho phép lập trình viên viết code giao diện ngay bên trong JavaScript, giúp cho mã nguồn trở nên dễ đọc, trực quan và gần gũi với cách thiết kế giao diện web truyền thống. Tuy nhiên, đối với những người mới làm quen, JSX có thể là một điểm khó tiếp cận trong giai đoạn đầu học ReactJS.
Một điểm đặc biệt trong cách ReactJS hoạt động là cơ chế quản lý dữ liệu theo mô hình One-way Data Binding (ràng buộc dữ liệu một chiều). Theo mô hình này, dữ liệu trong ứng dụng sẽ chỉ chảy từ component cha xuống component con. Nhờ vậy, luồng dữ liệu trong ứng dụng luôn rõ ràng, giúp hạn chế được những lỗi phát sinh khó kiểm soát khi dữ liệu thay đổi.
ReactJS cũng sở hữu một hệ sinh thái phong phú với rất nhiều thư viện bổ trợ mạnh mẽ như: React Router (quản lý định tuyến), Redux hoặc Context API (quản lý state), Axios (gọi API),... Ngoài ra, với cộng đồng lập trình viên lớn mạnh trên toàn thế giới, việc học tập và tìm kiếm tài nguyên, giải pháp khi gặp vấn đề trong quá trình phát triển với ReactJS cũng trở nên dễ dàng hơn.
Tuy nhiên, ReactJS cũng tồn tại một số hạn chế nhất định. Vì chỉ tập trung vào phần View (giao diện) trong mô hình MVC, khi xây dựng những hệ thống lớn, phức tạp, lập trình viên bắt buộc phải tích hợp thêm nhiều thư viện khác để hoàn thiện đầy đủ các chức năng cho ứng dụng. Bên cạnh đó, JSX – mặc dù tiện lợi – nhưng có thể gây khó khăn ban đầu cho những lập trình viên chưa quen với việc kết hợp JavaScript và HTML trong cùng một đoạn mã.
2.2.2.NextJS
a)Tổng quan về Next.js Framework
Khái niệm Next.js: Next.js là một framework React mã nguồn mở mạnh mẽ, cung cấp các giải pháp tối ưu để xây dựng các ứng dụng web có hiệu suất cao và thân thiện với SEO. Nó cung cấp các tính năng như render phía máy chủ (Server-Side Rendering) và tạo trang tĩnh (Static Site Generation) ngay từ đầu.
Lịch sử phát triển: Được phát triển bởi Vercel (trước đây là Zeit) và ra mắt lần đầu vào năm 2016. Qua nhiều phiên bản (hiện tại là phiên bản 14/15 với App Router), Next.js đã trở thành tiêu chuẩn vàng cho các ứng dụng React hiện đại.
Mối quan hệ giữa Next.js và React: React là một thư viện UI (Library), trong khi Next.js là một Framework xây dựng dựa trên React. Next.js cung cấp "bộ khung" và các công cụ (routing, tối ưu ảnh, rendering) mà React thuần túy không có sẵn, giúp nhà phát triển tập trung vào việc viết logic thay vì cấu hình hệ thống.
Mục đích sử dụng: Next.js được sử dụng để khắc phục các nhược điểm của Single Page Application (SPA) truyền thống, đặc biệt là về tốc độ tải trang đầu tiên và khả năng lập chỉ mục của các công cụ tìm kiếm.
b)Kiến trúc và nguyên lý hoạt động của Next.js
Kiến trúc framework: Next.js sử dụng kiến trúc phân tầng rõ rệt giữa Client và Server. Với App Router hiện đại, Next.js mặc định sử dụng React Server Components (RSC), giúp giảm lượng JavaScript gửi đến trình duyệt và tăng tốc độ hiển thị.
Cơ chế routing dựa trên file (File-based Routing): Không cần cấu hình router phức tạp, Next.js tự động tạo ra các đường dẫn dựa trên cấu trúc thư mục trong folder app hoặc pages.
Ví dụ: app/courses/page.tsx sẽ tương ứng với đường dẫn /courses.
Rendering trong Next.js:
̶Server-Side Rendering (SSR): Trang web được tạo ra trên server cho mỗi yêu cầu. Phù hợp cho dữ liệu thay đổi liên tục.
̶Static Site Generation (SSG): Trang web được tạo ra một lần tại thời điểm build. Tốc độ tải cực nhanh, phù hợp cho danh sách khóa học hoặc bài viết blog.
̶Client-Side Rendering (CSR): Dữ liệu được fetch và render tại trình duyệt người dùng, phù hợp cho các dashboard yêu cầu tương tác cao.
c)Các tính năng nổi bật của Next.js
Routing tự động: Hỗ trợ lồng các layout (nested layouts) và xử lý các trang động (dynamic routes) như /course/[id] một cách dễ dàng.
Tối ưu hóa SEO: Tự động tối ưu các thẻ Meta, tiêu đề và hỗ trợ tốt cho các công cụ tìm kiếm nhờ nội dung được render sẵn từ server.
Code Splitting: Tự động chia nhỏ mã nguồn, chỉ tải những gì cần thiết cho trang hiện tại, giúp giảm thời gian chờ đợi của người dùng.
Hỗ trợ API routes: Cho phép viết các hàm serverless trực tiếp trong thư mục dự án để xử lý logic đơn giản mà không cần backend riêng biệt (tuy nhiên trong hệ thống này, nó đóng vai trò cầu nối tới NestJS).
Hỗ trợ TypeScript: Tích hợp sâu với TypeScript, cung cấp khả năng kiểm tra kiểu dữ liệu chặt chẽ ngay khi phát triển.
d)Quản lý giao diện trong Next.js
Component-based architecture: Thừa hưởng từ React, giao diện được chia thành các component nhỏ, độc lập và có thể tái sử dụng cao (Header, Footer, CourseCard...).
Layout và page structure: Cho phép định nghĩa các Layout chung (như Sidebar cho giảng viên) để tránh việc phải render lại các thành phần không đổi khi chuyển trang.
Quản lý state: Sử dụng linh hoạt các React Hooks (useState, useContext) hoặc các thư viện quản lý trạng thái như Zustand hay Redux để đồng bộ dữ liệu giữa các thành phần giao diện.
e)Ưu điểm của Next.js trong phát triển ứng dụng web
̶Hiệu năng cao: Nhờ tối ưu hóa hình ảnh (next/image) và cơ chế pre-fetching các trang liên quan.
̶Hỗ trợ SEO tốt: Giúp ứng dụng dễ dàng đạt thứ hạng cao trên Google, điều này cực kỳ quan trọng đối với một nền tảng bán khóa học (Marketplace).
̶Dễ mở rộng: Dễ dàng triển khai (deploy) lên Vercel với khả năng tự động mở rộng theo lượng truy cập.

2.2.3.Node.js
a)Giới thiệu về Node.js
Khái niệm: Node.js là một môi trường thực thi (runtime environment) mã nguồn mở, đa nền tảng, cho phép thực thi mã JavaScript ngoài trình duyệt web. Được xây dựng trên V8 JavaScript engine của Google Chrome, Node.js cho phép các nhà phát triển sử dụng JavaScript để viết các công cụ dòng lệnh và các kịch bản phía máy chủ (server-side), tạo ra các nội dung trang web động trước khi gửi đến trình duyệt của người dùng.
Lịch sử phát triển: Node.js được tạo ra bởi Ryan Dahl vào năm 2009. Ban đầu, nó chỉ hỗ trợ Linux và Mac OS X. Sự ra đời của Node.js đã tạo nên một cuộc cách mạng vì nó cho phép hợp nhất việc phát triển web quanh một ngôn ngữ lập trình duy nhất (JavaScript), thay vì phải sử dụng các ngôn ngữ khác nhau cho phía client và server. Qua nhiều năm phát triển và sự quản lý của OpenJS Foundation, Node.js đã trở thành một trong những công nghệ phổ biến nhất thế giới.
b)Mô hình hoạt động
Điểm khác biệt lớn nhất của Node.js so với các ngôn ngữ server-side truyền thống (như PHP hay Java) nằm ở mô hình xử lý:
Event-driven (Hướng sự kiện): Node.js hoạt động dựa trên các sự kiện. Khi một tác vụ bắt đầu (như đọc file), Node.js sẽ chuyển sang tác vụ khác và chờ đợi một "thông báo" khi tác vụ trước đó hoàn thành để thực thi hàm callback tương ứng.
Non-blocking I/O (I/O không chặn): Trong mô hình này, một luồng (thread) duy nhất có thể xử lý nhiều yêu cầu cùng lúc. Thay vì dừng lại đợi một truy vấn cơ sở dữ liệu hoặc đọc tệp hoàn tất, hệ thống sẽ tiếp tục thực hiện các dòng lệnh tiếp theo, giúp tối ưu hóa tài nguyên hệ thống.
c)Kiến trúc runtime của Node.js
Kiến trúc của Node.js bao gồm 3 thành phần chính:
̶V8 Engine: Chuyển đổi mã JavaScript thành mã máy (machine code) cực nhanh.
̶Libuv: Một thư viện hỗ trợ C++ đa nền tảng, tập trung vào I/O không chặn. Đây là "trái tim" quản lý Event Loop (vòng lặp sự kiện) và các thread pool.
̶Node.js Bindings: Các cầu nối giúp JavaScript có thể giao tiếp với các thư viện hệ thống viết bằng C/C++.
d)Đặc điểm và ưu điểm của Node.js
̶Xử lý bất đồng bộ (Asynchronous Programming)
Tất cả các API của thư viện Node.js đều là bất đồng bộ. Điều này có nghĩa là máy chủ dựa trên Node.js không bao giờ đợi API trả về dữ liệu. Server sẽ chuyển sang API tiếp theo sau khi gọi nó, và cơ chế thông báo của các sự kiện trong Node.js sẽ giúp máy chủ nhận được phản hồi từ cuộc gọi API trước đó.
̶Hiệu năng cao nhờ Event Loop
Nhờ cơ chế Event Loop, Node.js có thể xử lý hàng nghìn kết nối đồng thời trên một luồng duy nhất mà không gặp phải độ trễ lớn như cơ chế tạo luồng mới cho mỗi kết nối (multi-threading) của các công nghệ cũ. Điều này giúp giảm thiểu chi phí bộ nhớ và tăng tốc độ xử lý đáng kể.
̶Khả năng mở rộng tốt cho hệ thống web
Node.js rất dễ dàng mở rộng theo cả chiều dọc (tăng thêm tài nguyên cho máy chủ) và chiều ngang (thêm các nút/máy chủ mới). Tính năng Cluster module cho phép tận dụng tối đa các CPU đa nhân để chia sẻ tải trọng công việc.
̶Hệ sinh thái npm phong phú
npm (Node Package Manager) là kho lưu trữ phần mềm lớn nhất thế giới với hàng triệu thư viện có sẵn. Điều này giúp các nhà phát triển có thể tái sử dụng mã nguồn, tích hợp các tính năng phức tạp (như xác thực, xử lý ảnh, kết nối DB) một cách nhanh chóng mà không cần viết lại từ đầu.
e)Ứng dụng của Node.js trong phát triển hệ thống
̶Xây dựng RESTful API
Node.js là lựa chọn hàng đầu để xây dựng các API tốc độ cao, đặc biệt là khi kết hợp với các framework như Express.js hoặc NestJS. Khả năng xử lý dữ liệu định dạng JSON một cách tự nhiên giúp việc giao tiếp giữa front-end và back-end trở nên mượt mà.
̶Ứng dụng thời gian thực (Real-time Application)
Nhờ khả năng xử lý đồng thời tốt, Node.js cực kỳ phù hợp cho các ứng dụng đòi hỏi tương tác tức thì như:
+Ứng dụng trò chuyện (Chat apps).
+Thông báo đẩy (Push notifications).
+Công cụ cộng tác trực tuyến (như Google Docs).
+Trò chơi trực tuyến nhiều người chơi.
̶Microservices
Node.js rất nhẹ, khởi động nhanh và tiêu tốn ít tài nguyên, làm cho nó trở thành ứng cử viên hoàn hảo cho kiến trúc Microservices. Các dịch vụ nhỏ có thể giao tiếp với nhau qua HTTP hoặc Message Broker một cách hiệu quả.
̶Ứng dụng web và backend cho hệ thống lớn
Nhiều tập đoàn lớn như Netflix, PayPal, Uber và LinkedIn đã chuyển đổi hệ thống của họ sang Node.js để tận dụng khả năng xử lý lưu lượng truy cập khổng lồ (High Traffic) và tối ưu hóa trải nghiệm người dùng trên quy mô toàn cầu.
2.2.4.NestJS
a)Giới thiệu về NestJS
̶Khái niệm
NestJS là một framework Node.js tiến bộ (progressive) dùng để xây dựng các ứng dụng phía máy chủ (server-side) hiệu quả, đáng tin cậy và dễ dàng mở rộng. NestJS được xây dựng hoàn toàn bằng TypeScript (nhưng vẫn cho phép viết bằng JavaScript thuần) và sử dụng các tính năng mạnh mẽ của lập trình hướng đối tượng (OOP), lập trình chức năng (FP) và lập trình phản ứng chức năng (FRP).
̶Mục tiêu thiết kế của NestJS
Mục tiêu chính của NestJS là cung cấp một kiến trúc ứng dụng sẵn có (out-of-the-box architecture). Trong khi Node.js và các framework như Express rất linh hoạt nhưng lại thiếu cấu trúc chặt chẽ, NestJS giúp các nhà phát triển và đội ngũ tạo ra các ứng dụng có tính tổ chức cao, dễ bảo trì và dễ kiểm thử. Nó lấy cảm hứng mạnh mẽ từ kiến trúc của Angular, mang lại sự đồng nhất cho các lập trình viên Fullstack.
̶Kiến trúc framework
NestJS được xây dựng dựa trên các module mạnh mẽ. Nó mặc định sử dụng Express làm HTTP server nhưng cũng có thể cấu hình để sử dụng Fastify nhằm tối ưu hóa hiệu năng cực cao. Kiến trúc của nó dựa trên các tầng (layers) tách biệt, giúp tách bạch logic nghiệp vụ với tầng giao diện API.
b)Kiến trúc của NestJS
̶Module
Module là đơn vị cơ bản dùng để đóng gói các thành phần liên quan. Mỗi ứng dụng NestJS có ít nhất một Root Module. Việc chia nhỏ hệ thống thành các module (như UserModule, AuthModule, ProductModule) giúp quản lý mã nguồn dễ dàng và thúc đẩy khả năng tái sử dụng.
̶Controller
Controller chịu trách nhiệm xử lý các yêu cầu (Requests) đến và trả về phản hồi (Responses) cho client. Nó đóng vai trò là tầng giao tiếp, điều hướng các lộ trình (routing) và gọi đến các dịch vụ xử lý tương ứng.
̶Service
Service (hay Provider) là nơi chứa các logic nghiệp vụ (Business Logic) chính của hệ thống. Ví dụ: xử lý dữ liệu, tính toán, hoặc truy vấn cơ sở dữ liệu qua Repository. Services được thiết kế để có thể dùng chung giữa nhiều Controller hoặc Module khác nhau.
̶Dependency Injection (DI)
Đây là một mẫu thiết kế (design pattern) cốt lõi trong NestJS. Thay vì khởi tạo các đối tượng thủ công, NestJS sẽ tự động quản lý việc khởi tạo và "tiêm" (inject) các phụ thuộc vào nơi cần thiết. Điều này giúp mã nguồn trở nên lỏng lẻo (loose coupling), dễ dàng thay đổi và viết Unit Test.
̶Middleware, Guard, Interceptor
Đây là các thành phần bổ trợ trong vòng đời của một Request:
+Middleware: Thực thi mã trước khi request đến Controller (ví dụ: log dữ liệu).
+Guard: Xác thực và phân quyền (ví dụ: kiểm tra JWT để xem người dùng có được truy cập không).
+Interceptor: Biến đổi dữ liệu đầu vào hoặc đầu ra của request/response.
c)Ưu điểm của NestJS trong phát triển backend
̶Kiến trúc rõ ràng, dễ mở rộng
Nhờ cấu trúc module hóa và các tiêu chuẩn thiết kế chặt chẽ, NestJS giúp các dự án lớn tránh được tình trạng "spaghetti code". Khi hệ thống phình to, việc thêm tính năng mới trở nên an toàn và có kiểm soát hơn.
̶Hỗ trợ TypeScript mạnh mẽ
Việc sử dụng TypeScript giúp phát hiện lỗi ngay trong quá trình viết code (compile-time), cung cấp tính năng gợi ý (IntelliSense) tuyệt vời, giúp tăng năng suất lập trình và giảm thiểu lỗi logic tiềm ẩn.
̶Phù hợp với hệ thống enterprise
NestJS hỗ trợ sẵn các mô hình như Microservices, WebSockets, và tích hợp sâu với các công cụ như Swagger (tự động tạo tài liệu API), giúp nó trở thành lựa chọn ưu tiên cho các dự án cấp doanh nghiệp (Enterprise-level).
̶Tích hợp dễ dàng với database và các thư viện Node.js
NestJS có khả năng tương thích tuyệt vời với các thư viện ORM/Query Builder phổ biến như TypeORM, Prisma, hay Mongoose. Nó cũng tận dụng được toàn bộ hệ sinh thái khổng lồ của npm mà không gặp bất kỳ rào cản nào.
2.2.5.MySQL
a)Giới thiệu về MySQL
Khái niệm MySQL: MySQL là một hệ quản trị cơ sở dữ liệu quan hệ (Relational Database Management System RDBMS) mã nguồn mở phổ biến nhất thế giới. Nó sử dụng ngôn ngữ truy vấn có cấu trúc (SQL) để quản lý, truy xuất và thao tác dữ liệu. MySQL được đánh giá cao nhờ sự kết hợp giữa hiệu năng, độ tin cậy và tính dễ sử dụng.
Lịch sử phát triển: MySQL được phát triển bởi MySQL AB (một công ty Thụy Điển) vào năm 1995 bởi Michael Widenius, David Axmark và Allan Larsson. Sau đó, nó được Sun Microsystems mua lại vào năm 2008 và hiện nay thuộc sở hữu của tập đoàn Oracle sau thương vụ thâu tóm năm 2010.
Vai trò của MySQL trong các hệ thống web: MySQL đóng vai trò là "nhà kho" lưu trữ toàn bộ dữ liệu của ứng dụng, từ thông tin người dùng, nội dung bài viết đến các bản ghi giao dịch. Trong hệ thống LMS, MySQL chịu trách nhiệm đảm bảo tính toàn vẹn của dữ liệu khóa học, lộ trình học tập và điểm số của học viên.
MySQL trong hệ sinh thái LAMP/LEMP: MySQL là chữ "M" quan trọng trong hai ngăn xếp công nghệ phổ biến nhất cho phát triển web:
+LAMP: Linux (Hệ điều hành), Apache (Web Server), MySQL (Database), PHP/Python/Perl (Ngôn ngữ lập trình).
+LEMP: Linux, Nginx (Engine-X), MySQL, PHP/Node.js.
b)Đặc điểm của MySQL
Hệ quản trị cơ sở dữ liệu quan hệ (RDBMS): MySQL tổ chức dữ liệu dưới dạng các bảng (tables) có mối liên hệ với nhau. Cách tiếp cận này giúp giảm thiểu dư thừa dữ liệu và đảm bảo tính nhất quán thông qua các ràng buộc (constraints).
Sử dụng ngôn ngữ truy vấn SQL: MySQL tuân thủ các tiêu chuẩn của ANSI SQL, cho phép lập trình viên dễ dàng thực hiện các thao tác CRUD (Create, Read, Update, Delete) một cách hiệu quả.
Khả năng xử lý dữ liệu lớn: MySQL có khả năng quản lý các cơ sở dữ liệu cực lớn, từ vài chục bản ghi đến hàng tỷ bản ghi mà vẫn duy trì được tốc độ phản hồi nhanh chóng.
Hỗ trợ nhiều người dùng đồng thời: Nhờ cơ chế khóa (locking) ở cấp độ bảng hoặc hàng và kiến trúc đa luồng, MySQL cho phép hàng ngàn người dùng truy cập và thao tác dữ liệu cùng một lúc mà không gây xung đột hệ thống.
c)Cấu trúc dữ liệu trong MySQL
Để quản lý dữ liệu một cách logic, MySQL sử dụng cấu trúc phân cấp:
̶Database (Cơ sở dữ liệu): Là đơn vị chứa cao nhất, bao gồm tập hợp các bảng và các đối tượng liên quan (view, trigger, procedure).
̶Table (Bảng): Là tập hợp các dữ liệu có cùng chủ đề, được tổ chức theo định dạng cột và hàng.
̶Record/Row (Bản ghi): Một hàng trong bảng, đại diện cho một đối tượng dữ liệu cụ thể (ví dụ: thông tin của một học viên cụ thể).
̶Field/Column (Trường/Cột): Các thuộc tính của dữ liệu trong bảng (ví dụ: Tên, Email, Ngày sinh).
̶Primary Key (Khóa chính): Một hoặc một nhóm các trường có giá trị duy nhất trong bảng, dùng để định danh duy nhất cho một bản ghi.
̶Foreign Key (Khóa ngoại): Một trường trong một bảng liên kết với khóa chính của một bảng khác, dùng để thiết lập mối quan hệ giữa các bảng.
d)Ưu điểm của MySQL
Hiệu năng cao: MySQL được tối ưu hóa cho các thao tác đọc dữ liệu nhanh, giúp các trang web tải dữ liệu gần như tức thì.
Dễ sử dụng: Quy trình cài đặt đơn giản, hỗ trợ nhiều công cụ quản lý trực quan (như MySQL Workbench, phpMyAdmin) giúp nhà phát triển dễ dàng thao tác với DB.
Cộng đồng lớn: Là hệ quản trị cơ sở dữ liệu phổ biến nhất, MySQL có tài liệu hướng dẫn cực kỳ phong phú và một cộng đồng hỗ trợ khổng lồ trên toàn thế giới.
Hỗ trợ nhiều nền tảng: MySQL có thể chạy trên hầu hết các hệ điều hành phổ biến như Windows, Linux, macOS, Unix, giúp việc triển khai ứng dụng trở nên linh hoạt.
CHƯƠNG 3:PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG
3.1.Đặc tả yêu cầu phần mềm
3.1.1.Yêu cầu chức năng
Dựa trên các bài toán và quy trình nghiệp vụ đã phân tích, hệ thống bao gồm các yêu cầu chức năng chính được phân chia theo từng tác nhân.
Tác nhân chính	Tên chức năng	Mô tả

Student	Browse Platform	Tìm kiếm, lọc và xem thông tin chi tiết các khóa học, danh mục giảng viên trên hệ thống.
	Register / Login	Tạo tài khoản mới, xác thực thông tin và đăng nhập vào hệ thống một cách an toàn.

Student	Update Personal Profile	Cập nhật thông tin cá nhân, ảnh đại diện và thiết lập tài khoản.
	Apply to become Instructor	Gửi hồ sơ để yêu cầu xét duyệt trở thành giảng viên trên nền tảng.
	Shopping Cart & Checkout	Thêm, xóa các khóa học vào giỏ hàng và tiến hành các bước thanh toán.
	Top-up Wallet	Nạp tiền vào ví hệ thống để quản lý số dư và sử dụng vào các giao dịch nội bộ.
	View Order History	Xem lại danh sách lịch sử mua khóa học, hóa đơn và các thanh toán khác.
	Access Course Materials & Learn	Xem video bài giảng trực tuyến, theo dõi tiến độ học tập và tải xuống tài liệu.
	Participate in Q&A	Khởi tạo hoặc tham gia trả lời câu hỏi, trao đổi trực tiếp với giảng viên trong chi tiết bài học.
	Review Course	Đưa ra nhận xét và chấm điểm chất lượng khóa học sau khi đã tham gia trải nghiệm.
	Gamification	Tham gia hệ thống thi đua, tích lũy điểm kinh nghiệm, nhận huy hiệu và dùng điểm để đổi thưởng.
	Receive Course Certificate	Nhận chứng chỉ số có thể xác thực dạng PDF hoặc hình ảnh khi đã hoàn thành đầy đủ yêu cầu khóa.
	AI Personalized Learning Path	Nhận sự hỗ trợ và đề xuất lộ trình môn học tối ưu từ công cụ AI dựa trên khả năng từng người.

Instructor	Manage Course Content	Biên soạn từ thông tin chung đến cấu trúc khóa học bao gồm các Mục và Bài học.
	Upload Course Media	Nhanh chóng tải lên và quản lý video bài giảng, hình ảnh hoặc các file tài nguyên đính kèm.
	Manage Quizzes	Tạo và sửa đổi danh sách các bài đánh giá câu hỏi trắc nghiệm năng lực của học viên.
	Auto-generate Course via AI	Tích hợp bộ công cụ trí tuệ nhân tạo để sinh ra outline, dàn ý làm nền tảng chuẩn bị nội dung.
	Interact with Students	Tích cực giải đáp bộ câu hỏi  cũng như ghi nhận và phản hồi trên các đánh giá.
	Issue Promo Coupons	Tạo, cấu hình giới hạn và độ lớn của các mã khuyến mãi, voucher do cá nhân phát hành.
	View Course Performance	Phân tích thông qua biểu đồ tổng kết mức độ tham gia biểu hiện của học viên trong khóa.
	Manage Revenue & Payouts	Thống kê thu nhập bán khóa, các số liệu chia sẻ lợi nhuận, và thực hiện gửi yêu cầu đối soát rút tiền.

Administrator	View Platform Dashboard & Export Reports	Xem các thống kê kinh doanh, trích xuất báo cáo tổng quan nền tảng theo định kỳ.
	Moderate Course Submissions	Xem xét tính tuân thủ pháp lý và nội dung trước khi phê duyệt đưa khóa học mới ra thị trường.
	Verify Instructor Applications	Kiểm tra, đánh giá hồ sơ và kích hoạt phân quyền vai trò đối với người nộp.
	Inspect Transactions & Process Refunds	Truy xuất dòng giao dịch, duyệt yêu cầu rút tiền của giảng viên và xử lý yêu cầu hoàn tiền.
	Manage Course Categories	Tổ chức, phân cấp và cấu hình cấu trúc tất cả thể loại và danh mục khóa học chuẩn.
	Configure System Settings	Thiết lập các thông số về thành phần tĩnh UI, Gamification rules, Subscription hoặc các mẫu Gửi Email.
	Manage User Lifecycle & Audit Logs	Quản lý vòng đời thay đổi người dùng (Mở/ Khóa/ Xóa), giám sát trên toàn hệ thống các thay đổi hành vi.

a)Biểu đồ Usecase Tổng quan

Hình 3.1: Biểu đồ Usecase Online Course Marketplace


b)Các Usecase của phân hệ Student
̶Brows Platform

Hình 3.2: Biểu đồ Usecase Browse Platform
Mục	Nội dung
Use Case ID	UC-G-01
Use Case Name	Browse Platform
Actor	Student
Description	Tìm kiếm, lọc khóa học, xem chi tiết và học thử bài học mà không tốn phí.
Preconditions	 Người dùng truy cập trình duyệt mở trang chủ hệ thống. 
Postconditions	Hệ thống trả về đúng trang nội dung phục vụ tìm kiếm của người dùng.
Main Flow
Actor	System
1. Người dùng có thể xem các thông tin trên nền tảng, chọn chức năng tìm kiếm hoặc chọn 1 danh mục khóa học trên thanh điều hướng.	2. Hệ thống hiển thị thanh công cụ tìm kiếm và các bộ lọc đi kèm.
3. Người dùng nhập từ khóa tìm kiếm và Nhấn Tìm kiếm.	4. Hệ thống truy xuất cơ sở dữ liệu và hiển thị danh sách khóa học khớp điều kiện.
5. Người dùng click chọn vào một khóa học bất kỳ.	6. Hệ thống điều hướng và tải đầy đủ thông tin chi tiết: Tiêu đề, mô tả, giá bán, người dạy, danh sách mục lục, đánh giá, thảo luận.
7. Người dùng chọn một bài học có gắn nhãn "Free Preview".	8. Hệ thống cho phép người dùng vào học các bài học đó như bài học bình thường. Sau khi học hết các bài học 
Alternative Flow
3A. Người dùng để trống từ khóa và nhấn Tìm kiếm:
3A.1. Hệ thống bỏ qua bước truy xuất và giữ nguyên danh mục gợi ý cũ trên màn hình.
4A. Không tìm thấy khóa học nào khớp với từ khóa:
4A.1. Hệ thống trả về rỗng và tự động render giao diện "Không tìm thấy kết quả".
4A.2. Hệ thống đề xuất các khóa học đang thịnh hành thay thế ở bên dưới.
Business Rules	Chỉ các khóa học đã được duyệt mới xuất hiện trên thanh tìm kiếm.

̶Register

Hình 3.3: Biểu đồ Usecase Register
Mục	Nội dung
Use Case ID	UC-G-02
Use Case Name	Register
Actor	Student
Description	Đăng ký tài khoản thành viên mới trên nền tảng. 
Preconditions	Người dùng có kết nối mạng ổn định và chưa đăng nhập.
Postconditions	Record người dùng mới được khởi tạo ở DB, gửi ra Email xác thực mã OTP.
Main Flow
Actor	System
1. Khách truy cập nhấn nút "Đăng ký" góc phải màn hình trang chủ.	2. Hệ thống điều hướng sang trang form Đăng ký.
3. Người dùng điền Form: Họ và Tên, Tên người dùng, Email, Mật khẩu.	5. Hệ thống Validate Data từ frontend xuống backend. 
	6.Backend nhận Submit, gọi truy vấn kiểm tra tính duy nhất của Email ở hệ thống.
	7.Hệ thống tạo sinh mã OTP ngẫu nhiên, gửi thẳng vào Mail của người dùng nhập, chuyển hướng giao diện màn hình nhập mã OTP.
8.Người dùng nhập OTP nhận từ Mail và xác nhận	9.Hệ thống kiểm tra OTP, mã hóa mật khẩu người dùng và lưu thông tin về cơ sở dữ liệu.
	10.Hệ thống thông báo đăng ký thành công, thực hiện đăng nhập cho người dùng.
Alternative Flow
3A. Người dùng bỏ trống hoặc nhập sai định dạng các thông tin:
3A.1. Hệ thống chặn nút Đăng ký, bôi đỏ viền Input đi kèm Text thông báo bên dưới.
6A. Tên người dùng đăng ký đã tồn tại trong DB:
6A.1. Hệ thống thông báo 
Business Rules	Mật khẩu phải > 6 character, chứa đủ chữ ký tự đặc biệt, hoa, thường, số (đảm bảo Chính sách Tăng cường bảo mật). 

̶Login

Hình 3.4: Biểu đồ Usecase Login
Mục	Nội dung
Use Case ID	UC-G-03
Use Case Name	Login
Actor	Student
Description	Đăng nhập an toàn để lấy tín chỉ phiên làm việc.
Preconditions	Tài khoản đã được đăng ký và tồn tại trên hệ thống.
Postconditions	Người dùng đăng nhập thành công
Main Flow
Actor	System
1. Người dùng truy cập chức năng đăng nhập.	2. Hệ thống hiển thị giao diện Login điền biểu mẫu Đăng nhập.
3. Người dùng nhập Tên tài khoản và Mật khẩu, ấn Nút Đăng nhập.	4. Hệ thống thực hiện kiểm tra các thông tin đăng nhập, đối chiếu với thông tin trong DB.
	5. Hệ thống Update log thời điểm đăng nhập cuối, phát hành chuẩn JWT Tokens gồm.
	6. Hệ thống thực hiện đăng nhập cho người dùng và thông báo đăng nhập thành công, chuyển người dùng về trang trước đó.
Alternative Flow
3A. Người dùng bấm vào "Quên mật khẩu":
3A.1. Hệ thống chuyển hướng sang giao diện nhập thông tin lấy lại mật khẩu.
3A.2. Người dùng nhập thông tin để lấy lại mật khẩu (Email và Tên tài khoản).
3A.3. Hệ thống gửi mật khẩu mới 
3A.4. Quay lại bước 3.
4A. Input sai định dạng rỗng hoặc sai cú pháp email:
4A.1. Hệ thống hiển thị thông báo chỗ sai thiếu, yêu cầu người dùng nhập lại
4A.2. Quay lại bước 3.
4B. Sai tên tài khoản hoặc mật khẩu:
4B.1. Hệ thống hiển thị thông báo Sai tài khoản hoặc mật khẩu
4B.2. Quay lại bước 3.
4C. Tài khoản đang bị khóa:
4C.1. Hệ thống thông báo tài khoản bị khóa, không thể đăng nhập.
4C.2. Xóa trắng 2 Input Tên tài khoản và Mật khẩu.

̶Manage Personal Account

Hình 3.5: Usecase Manage Personal Account
Mục	Nội dung
Use Case ID	UC-STU-01
Use Case Name	Update Personal Profile
Actor	Student
Description	Người dùng cập nhật thông tin cá nhân, đổi mật khẩu
Preconditions	Người dùng đăng nhập thành công
Postconditions	Người dùng cập nhật thông tin thành công
Main Flow
Actor	System
1. Người dùng truy cập trang profile cá nhân	2. Hệ thống hiển thị giao diện profile cá nhân với thông tin cá nhân người dùng.
3. Người dùng sửa thông tin cá nhân, chọn avatar và chọn cập nhật	4. Hệ thống kiểm tra thông tin đã thay đổi, thực hiện lưu thay đổi và thông báo lưu thông tin thành công.
5.Người dùng chọn thay đổi mật khẩu 	6. Hệ thống hiển thị giao diện thay đổi mật khẩu, yêu cầu người dùng nhập mật khẩu cũ và mật khẩu mới.
7. Người dùng nhập mật khẩu cũ, mật khẩu mới, và chọn cập nhật mật khẩu	8. Hệ thống kiểm tra và cập nhật mật khẩu mới
Alternative Flow
4A. Người dùng bỏ trống trường thông tin không được để trống
4A.1. Hệ thống thông báo tạo trường thông tin đó, yêu cầu người dùng nhập lại.
4A.2. Quay lại bước 3
4B. Người dùng sử dụng Email đã tồn tại:
4B.1. Hệ thống kiểm tra phát hiện Email đã được sử dụng, thông báo yêu cầu người dùng thay đổi Email.
4B.2. Quay lại bước 3.
8B. Người dùng nhập mật khẩu chưa đạt tiêu chuẩn của Chính sách Tăng cường Bảo mật
8B.1. Hệ thống yêu cầu người dùng đổi mật khẩu khác
8B.2. Quay lại bước 7.

Mục	Nội dung
Use Case ID	UC-STU-02
Use Case Name	Logout
Actor	Student, Instructor, Administrator
Description	Người dùng đăng xuất khỏi hệ thống
Preconditions	Người dùng đã đăng nhập  thành công
Postconditions	Người dùng đăng xuất thành công
Main Flow
Actor	System
1.Người dùng chọn đăng xuất	2.Hệ thống thực hiện đăng xuất và quay lại trang chủ

̶Apply to Become Instructor

Hình 3.6: Biểu đồ Usecase Apply to Become Instructor
Mục	Nội dung
Use Case ID	UC-STU-03
Use Case Name	Apply to become Instructor
Actor	Student
Description	Người dùng đăng ký trở thành Instructor
Preconditions	Người dùng đã đăng nhập thành công, người dùng chưa phải Instructor
Postconditions	Thông tin đăng ký được gửi vào hệ thống
Main Flow
Actor	System
1. Người dùng chọn Trở thành Giảng viên Nền tảng	2. Hệ thống hiển thị giao diện Chính sách khi trở thành Giảng viên
3. Người dùng lướt xuống và chọn Tiếp tục đăng ký	4. Hệ thống chuyển sang giao diện cho người dùng điền thông tin đăng ký gồm: Lý lịch, CCCD, Link Bio cá nhân hoặc Portfolio cá nhân, ảnh minh chức các bằng cấp chứng chỉ,…
5. Người dùng cập nhật thông tin cá nhân, gửi các tài liệu liên quan và xác nhận đăng ký	6. Hệ thống lưu lại thông tin, và đẩy lên cho Admin duyệt

̶Buy Courses

Hình 3.7: Usecase Buy Courses 
Mục	Nội dung
Use Case ID	UC-STU-04
Use Case Name	Process Shopping Cart
Actor	Student
Description	Người dùng thêm các khóa học vào giỏ hàng hoặc bỏ các khóa học ra khỏi giỏ hàng
Preconditions	Người dùng đã đăng nhập thành công
Postconditions	Giỏ hàng của người dùng được lưu lại
Main Flow
Actor	System
1. Người dùng chọn thêm khóa học vào giỏ	2. Hệ thống thêm khóa học vào giỏ hàng của người dùng
3. Người dùng chọn vào giỏ hàng 	4. Hệ thống hiển thị giỏ hàng của người dùng
5. Người dùng có thể chọn bỏ khóa học khỏi giỏ hàng	6. Hệ thống cập nhật giỏ hàng của người dùng
Alternative Flow
1A. Người dùng ấn thẳng cờ "Mua ngay":
1A.1. Hệ thống đưa thẳng khóa học vào giỏ, và điều chuyển qua màn Checkout ngay.

Mục	Nội dung
Use Case ID	UC-STU-05
Use Case Name	Checkout Courses
Actor	Stiudent
Description	Người dùng thực hiện thanh toán toán cho các khóa học đã chọn
Preconditions	Người dùng đã đăng nhập thành công
Người dùng chưa thanh toán các khóa học đó
Postconditions	Người dùng thanh toán khóa học thành công
Main Flow
Actor	System
1. Người dùng chọn Mua ngay khi chọn khóa học hoặc chọn các khóa học và chọn thanh toán trong Giỏ hàng.	2. Hệ thống chuyển thông tin sang giao diện thanh toán với các khóa học đó.
3.Người dùng chọn thanh toán bằng điểm trong tài khoản.	4.Hệ thống kiểm tra điểm của người dùng và tiến hành thanh toán. Hệ thống hiển thị thông báo thanh toán thành công và đưa người dùng về trang danh sách khóa học.
Alternative Flow
3A. Người dùng thanh toán bằng ví điện tử
3A.1. Hệ thống hiển thị giao diện mã QR để người dùng chuyển khoản
3A.2. Người dùng tiến hành thanh toán
3A.3. Chuyển sang bước 4.

Mục	Nội dung
Use Case ID	UC-STU-06
Use Case Name	Top-up Wallet
Actor	Student
Description	Người dùng nạp tiền mua điểm nền tảng
Preconditions	Người dùng đăng nhập thành công
Người dùng có tài khoản ngân hàng hoặc ví điện tử
Postconditions	Hệ thống ghi nhận người dùng nạp tiền, cập nhật điểm người dùng
Main Flow
Actor	System
1. Người dùng chọn nạp điểm trên giao diện	2.Hệ thống hiển thị giao diện nạp điểm
3.Người dùng chọn số điểm muốn nạp hoặc nhập số điểm muốn nạp	4.Hệ thống hiển thị mã thanh toán tương ứng với số điểm để người dùng thanh toán
5.Người dùng sử dụng các ví điện tử, ngân hàng để thanh toán	6.Hệ thống ghi nhận, cập nhật điểm cho người dùng và thông báo nạp ví thành công

Mục	Nội dung
Use Case ID	UC-STU-07
Use Case Name	View Order History
Actor	Student 
Description	Người dùng truy xét lại danh sách lịch sử giao dịch của bản thân, thực hiện yêu cầu hoàn tiền
Preconditions	Người dùng đăng nhập thành công
Postconditions	Hệ thống hiển thị được lịch sử giao dịch của người dùng
Main Flow
Actor	System
1.Người dùng chọn truy xét lịch sử giao dịch	2.Hệ thống hiển thị lịch sử giao dịch của người dùng
3.Người dùng có thể chọn vào Yêu cầu hoàn tiền để thực hiện hoàn tiền đối với các giao dịch đã thực hiện trong vòng 3 ngày	4.Hệ thống thực hiện yêu cầu hoàn tiền cho người dùng, xử lý điểm và hóa đơn sau đó lưu lại thông tin cho người dùng
Alternative Flow
3A. Trường hợp không đáp ứng được yêu cầu khi hoàn tiền
3A.1. Hệ thống hiển thị thông báo người dùng không thể hoàn tiền trong trường hợp tương ứng.
Business Rules	Hóa đơn được thực hiện trong vòng 3 ngày
Người dùng đủ điểm để hoàn tả

̶Learn & Personalization:

Hình 3.8: Usecase Learning & Personalization
Mục	Nội dung
Use Case ID	UC-STU-08
Use Case Name	Access Course Materials
Actor	Student
Description	Người dùng học bài từ video, tài liệu
Preconditions	Người dùng đăng nhập thành công
Người dùng đã mua khóa học
Postconditions	Tài liệu hiển thị thành công
Main Flow
Actor	System
1. Tại thư mục học tập, học viên nhấn Tiếp tục Học một khóa học.	2. Hệ thống điều hướng đến không gian học tập
3. Học viên chọn bài giảng cần xem từ cây mục lục.	4.Hệ thống hiển thị bài học của khóa học
5. Người dùng học tập từ nội dung bài học	6.Hệ thống ghi nhận tiến trình học tập của người học

Mục	Nội dung
Use Case ID	
Use Case Name	Complete Lesson Activities
Actor	
Description	
Preconditions	
Postconditions	
Main Flow
Actor	System
	
	
	
Alternative Flow


Mục	Nội dung
Use Case ID	
Use Case Name	Generate AI Personalized Learning Path
Actor	
Description	
Preconditions	
Postconditions	
Main Flow
Actor	System
	
	
	
Alternative Flow


̶Interact

Hình 3.9: Uescase Interact
Mục	Nội dung
Use Case ID	UC-STU-10
Use Case Name	Participate in Q&A
Actor	Student
Description	Đăng câu hỏi hoặc tương tác với câu hỏi trong các bài học.
Preconditions	Học viên đang mở bài học.
Postconditions	Câu hỏi được công khai và đính kèm thời gian cụ thể (Timestamp) để tiện hỗ trợ.
Main Flow
Actor	System
1.Học viên chuyển tab Hỏi Nhóm	2.Hệ thống hiển thị giao diện soạn thảo văn bản.
3.Nhập câu hỏi hoặc chọn trả lời câu hỏi trong khung chat.	4.Hệ thống lưu câu hỏi đính kèm mốc thời gian xem video hiện tại và thông báo cho giảng viên.

Mục	Nội dung
Use Case ID	UC-STU-11
Use Case Name	Review Course
Actor	Student
Description	Học viên viết nhận xét và chấm điểm sao cho khóa học.
Preconditions	Học viên đã đăng ký khóa học
Postconditions	Đánh giá được công khai và cập nhật xếp hạng tín nhiệm cho môn học.
Main Flow
Actor	System
1.Học viên nhấn nút Viết Đánh Giá của khóa. 	2. Hệ thống hiển thị biểu mẫu chọn số sao và nhập khung chú giải.
3.Học viên chọn sao và ghi bình luận rồi đăng.	4. Hệ thống lưu lại bảng đánh giá và tính toán lại điểm đánh giá trung bình của toàn khóa đăng lên kệ kinh doanh.
Alternative Flow
1A. Người dùng đã bình luận
1A.1.Hệ thống thông báo người dùng không thế đánh giá khóa học đã đánh giá

̶Gamification

Hình 3.10: Usecase Gamification
Mục	Nội dung
Use Case ID	UC-STU-12
Use Case Name	Track Achievements
Actor	Student
Description	Học viên theo dõi chức năng điểm trò chơi hóa (Gamification), số ngày đăng nhập chuỗi và bảng xếp hạng.
Preconditions	Học viên đang mở trang điều hướng trung tâm.
Postconditions	Widget Gamification trên bảng điều khiển được gọi thành công từ máy chủ.
Main Flow
Actor	System
1.Học viên truy cập biểu đồ điều khiển khu học tập.	2. Hệ thống lấy dữ liệu tổng quan XP và ngày rèn luyện liên tục (Streak).
3. Người dùng mở mục Achivements	4. Hệ thống hiển thị điểm kinh nghiệm tích lũy của người dùng

Mục	Nội dung
Use Case ID	UC-STU-13
Use Case Name	Claim Rewards
Actor	Student
Description	Học viên tiếp nhận các phần thưởng khi đạt đủ giới hạn cấp độ học viên
Preconditions	Đạt được ngưỡng cấp độ nhất quán cần thiết.
Postconditions	Điểm tích lũy hoặc hiện vật (Item) được đưa trực tiếp vào kho đồ người sử dụng.
Main Flow
Actor	System
1. Học viên mở tính năng Nhận rương báu phần thưởng ở màn hình Gamification.	2. Hệ thống hiển thị hộp tương tác do đạt tới một mốc Điểm kinh nghiệm mới
3. Học viên thao tác chọn nhận Nhận Quà Thưởng	4. Hệ thống cập nhật xóa trạng thái của điểm rơi.
5. Học viên kiểm tra thông tin cá nhân	6. Hệ thống tích lũy tính năng phần mềm cho hồ sơ của học sinh.

Mục	Nội dung
Use Case ID	UC-STU-14
Use Case Name	Redeem Points
Actor	Student
Description	Sử dụng mức xu nền tảng / Điểm tích luỹ trò chơi để trao đổi lại lấy những phần quà mã giảm giá (Vouchers) thực tiễn.
Preconditions	Người dùng đủ xu nền tảng / Điểm tích lũy để trao đổi
Postconditions	Người dùng nhận được phần quà
Main Flow
Actor	System
1. Học viên truy cập "Cửa hàng vật phẩm điểm thưởng".	2. Hệ thống hiển thị danh sách các tiện ích hoặc phiếu giảm giá tùy chọn kèm giá đổi Điểm.
3. Học viên thao tác đổi điểm với phần quà	4. Hệ thống xác nhận và lưu lại phần quà cho người dùng

̶Buy Membership

Hình 3.11: Usecase Buy Membership
Mục	Nội dung
Use Case ID	UC-STU-16
Use Case Name	Buy Membership
Actor	Student
Description	Học viên mua gói thuê bao VIP, hưởng quyền lợi thuê bao VIP
Preconditions	Tài khoản có đủ ngân sách trong ví nền tảng.
Postconditions	Cấp nhãn thành viên VIP cho chu kỳ thời gian tương ứng.
Main Flow
Actor	System
1. Mở trang các gói thuê bao.	2. Hệ thống hiển thị bảng giá gói Dịch vụ
3. Học viên chọn mua, nhấn thanh toán.	4. Hệ thống tiến hành cấn trừ ngân sách.
5. Học viên xác nhận mua thành công.	6. Hệ thống thêm người dùng thành thuê bao VIP, người dùng hưởn quyền lợi giảm giá các khóa học sẽ mua trong thời gian, định kỳ nhận 1 lượng xu nền tảng nhất định,…

̶Receive Annoucement

Hình 3.12: Usecase Receive Announcement
Mục	Nội dung
Use Case ID	UC-STU-17
Use Case Name	Receive Annoucement
Actor	Student, Instructor, Admin
Description	Người dùng xem các thông báo được gửi trực tiếp đến hộp thư cá nhân.
Preconditions	Người dùng đăng nhập thành công.
Postconditions	Hệ thống ghi nhận trạng thái thông báo thành "Đã Đọc".
Main Flow
Actor	System
1. Người dùng ấn vào trình đơn thông báo. 	2. Hệ thống liệt kê nhóm hội thoại cập nhật mới chưa đọc
3. Người dùng trỏ chuột xem dòng thông điệp chi tiết.	4. Hệ thống tải văn bản và giảm đi một chấm đỏ thông báo trong bộ nhớ CSDL.

c)Các Usecase của phân hệ Instructor

Hình 3.13: Usecase Manage Courses
Mục	Nội dung
Use Case ID	UC-INS-01
Use Case Name	Manage Course Details
Actor	Instructor
Description	Giảng viên tạo và lưu lại thông tin khung nền tảng của khóa học mới.
Preconditions	Người dùng sở hữu quyền hạng Instructor.
Postconditions	Cấu trúc bao quát của một phiên bản Khóa học trống được ghi vào hệ thống dưới trạng thái Bản nháp (Draft).
Main Flow
Actor	System
1. Giảng viên truy cập khu vực làm việc (Studio Dashboard) và nhấn Tạo khóa học mới.	2. Hệ thống cung cấp biểu mẫu gồm các thuộc tính định danh (tiêu đề, độ khó, giá cả, mô tả).
3. Giảng viên nhập văn bản mô tả và đăng một hình ảnh thu nhỏ đại diện (Thumbnail).	4. Hệ thống lưu giữ hình ảnh và phát sinh khóa chính định danh quản lý khóa.

Mục	Nội dung
Use Case ID	UC-INS-02
Use Case Name	Manage Sections
Actor	Instructor
Description	Thiết lập kết cấu nhóm Chương Học lớn trong công cụ quản lý giáo án bằng hình thức kéo thả.
Preconditions	Giảng viên đã khởi tạo Khóa học.
Postconditions	Bố cục Chương được phân vùng và lưu trữ.
Main Flow
Actor	System
1. Giảng viên chọn thêm Phần mục Cấp Chương (Section). 	2. Hệ thống hiển thị hộp tạo lập tiêu đề.
3. Nhập tiêu đề chương (VD: Chương 1) và lưu lại.	4. Hệ thống tạo thêm thành phần phân mảnh Chương theo thứ tự nối tiếp trong giao diện giáo án.
5. Giảng viên thao tác kéo-thả để đảo vị trí các Chương lớn	 6. Hệ thống âm thầm cập nhật các tuyến cơ sở dữ liệu theo trạng thái kéo thả mới nhất

Mục	Nội dung
Use Case ID	UC-INS-03
Use Case Name	Manage Lessons
Actor	Instructor
Description	Thêm mới bài học thành phần vào trong một Phân Vùng Chương chỉ định.
Preconditions	Có ít nhất một Chương được khai báo nền.
Postconditions	Một bài học rỗng chưa chứa thông tin tệp đa phương tiện được phát sinh.
Main Flow
Actor	System
1. Giảng viên chọn Thêm Bài Học cho nhánh Chương có sẵn.	2. Hệ thống hiển thị bảng phân loại tùy chọn (Bài Video, Bài Trắc Nghiệm hay Văn Bản).
3. Giảng viên chọn phân loại, nhập văn bản Tiêu đề tên bài, cài đặt mở chế độ Xem thử.	4. Hệ thống lưu lại bản ghi bài học 

Mục	Nội dung
Use Case ID	UC-INS-04
Use Case Name	Upload Course Media
Actor	Instructor
Description	Đăng tải hoặc thay màn hình nội dung tệp tin đa phương tiện có định dạng Video MP4 dành cho bài giảng.
Preconditions	Đã tạo Bài học trống.
Postconditions	Tập tin Video được lưu trữ vào hạ tầng dữ liệu và bài học khả dụng chiếu phim.
Main Flow
Actor	System
1. Giảng viên truy cập tab Upload video của một bài học video rỗng. 	2. Hệ thống tải phân vùng thả tệp tài liệu.
3. Dùng chức năng thả tệp phim MP4 của cá nhân vào vùng kéo thả	4. Hệ thống upload file lên nơi lưu trữ, đường dẫn được lưu trong database

Mục	Nội dung
Use Case ID	UC-INS-05
Use Case Name	Manage Quizzes
Actor	Instructor
Description	Giảng viên lập đề Trắc nghiệm kiểm tra lý thuyết học tập.
Preconditions	Khung bài giảng hiện là dạng Quiz.
Postconditions	Hệ thống lưu lại dữ liệu bảng câu hỏi liên quan đến bài học.
Main Flow
Actor	System
1. Chọn biên tập bài khảo sát điểm.	2. Hệ thống cấp khung Nhập Văn bản Câu Hỏ và Lựa chọn.
3. Giảng viên nhập câu hỏi, gõ 4 đáp án và tích chọn một đáp án đúng, ấn Lưu.	4. Hệ thống lưu nội dung lên Ngân Hàng Đề Trắc Nghiệm.


Hình 3.14: Usecase Communicate with Students
Mục	Nội dung
Use Case ID	UC-INS-07
Use Case Name	Answer Student Q&A
Actor	Instructor
Description	Giải đáp câu hỏi do các học sinh để lại trong diễn đàn bài học.
Preconditions	Giảng viên đăng nhập mở diễn đàn.
Postconditions	Cấp nhật dữ liệu Câu trả lời bình luận thành hiện thực.
Main Flow
Actor	System
1. Nhấn trả lời thắc mắc của học sinh trong bài học, giải đáp thắc mắc và đăng câu trả lời	2. Hệ thống lưu lại và hiển thị câu trả lời 

Mục	Nội dung
Use Case ID	UC-INS-08
Use Case Name	Broadcast Announcements
Actor	Instructor
Description	Khuếch tán diện rộng các tin nhắn truyền tải số lượng lớn tới nhóm học viên khóa học.
Preconditions	Học viên đăng ký khóa học
Postconditions	Một nhóm đối tượng nhận được tin nhắn về email hoặc thông báo
Main Flow
Actor	System
1. Giảng viên kích hoạt hệ thống phát loa Thông cáo.	2. Mở hộp Trình biên tập nội dung Email tin nhắn.
3. Giảng viên soạn thảo thư mời sự kiện trực tuyến, nhấn Gửi lệnh.	4.Hệ thống phán tán tin nhắn đến nhóm người dùng chỉ định


Hình 3.15: Usecase Promote Courses
Mục	Nội dung
Use Case ID	UC-INS-10
Use Case Name	Issue Promo Coupons
Actor	Instructor
Description	Giảng viên cấp mã giảm giá nhằm điều chỉnh giá thúc đẩy mua sắm.
Preconditions	Khóa thuộc định danh Giảng viên.
Postconditions	Nhận Mã (VOUCHER) có số lần dùng cấp chuẩn.
Main Flow
Actor	System
1. Chọn tạo lập mã giảm giá mới 	2. Hiệu Khung Form Điền Các Thao tác Khấu Lệnh Code.
3. Thiết Lập tên (e.g., WINTER50), Giá trị quy đối cắt % khấu phí khóa học, gắn giới hạn mức nhập. Lưu Lệnh.	4. Hệ thống nộp xác lập Database bảo vệ Thẻ, khởi chạy hiệu lực áp dụng lúc người đến mua hóa đơn nếu điền đúng trùng mã.


Hình 3.16: Usecase View Course Performance
Mục	Nội dung
Use Case ID	UC-INS-11
Use Case Name	View Course Performance
Actor	Instructor
Description	Thống kê các thông số của khóa học
Preconditions	Người dùng đăng nhập với quyền Instrcutor
Postconditions	Hệ thống hiển thị thống kê dạng các biểu đồ, số liệu
Main Flow
Actor	System
1. Người dùng chọn vào khóa học và chọn phần thống kê.	2. Hệ thống thực hiện truy xuất dữ liệu, tổng hợp lại và hiển thị thành biểu đồ số liệu


Hình 3.17: Usecase View Revenue & Payouts
Mục	Nội dung
Use Case ID	UC-INS-12
Use Case Name	Manage Revenue & Payouts
Actor	Instructor
Description	Người dùng kiểm tra doanh số, tài khoản, thực hiện rút tiền từ ví
Preconditions	Người dùng đăng nhập thành công
Postconditions	Hệ thống hiển thị số liệu, biểu đồ
Main Flow
Actor	System
1.Người dùng truy cập chức năng	2.Hệ thống hiển thị số liệu, thống kê biểu đồ cơ bản, lịch sử giao dịch,…
3.Người dùng chọn rút tiền từ ví, tài khoản rút về, số lượng rút,…	4.Hệ thống tính toán và thực hiện rút ví cho người dùng, lưu lại lịch sử giao dịch

d)Các Usecase của phân hệ Administrator

Hình 3.18: Usecase View Platform Analytics
Mục	Nội dung
Use Case ID	UC-ADM-01
Use Case Name	View Platform Dashboard
Actor	Admin
Description	Người dùng quan sát lượng dữ liệu tăng trưởng quy mô số thành viên, và thông lượng thanh toán doanh nhu Hệ thống tổng.
Preconditions	Người dùng đăng nhập với quyền Admin
Postconditions	Lấy biểu đồ bảng chỉ số đo lường hiệu suất hiện tại
Main Flow
Actor	System
1. Bấm Trang Trụ của khu Admin Dashboard.	2. Hệ Thống hiển thị số liệu, biều đồ thống kê.
3. Tra cứu tùy chọn mốc thời gian từ các widget.	4. Tải và tạo trực quan các biểu đồ, các giao dịch hiện thành công.

Mục	Nội dung
Use Case ID	UC-ADM-02
Use Case Name	Export Periodic Reports
Actor	Admin
Description	Tải và xuất chứng từ sổ cái kế toán tháng với tài sản Mềm (Xuẩn File Excel/CSV).
Preconditions	Đăng nhập với quyền Admin
Postconditions	Tải về thành công file mềm
Main Flow
Actor	System
1. Admin Nhấn chọn Rút Thông Số Báo Cáo, lập mốc giới hạn Ngày Lọc cần xuất. 	2. Hệ thống chuyển đồ dữ liệu sang file có thể tải về.
3. Nhấn Nút Tải Trữ.	4. Hệ thống tải xuống file


Hình 3.19: Usecase Approve Instructor
Mục	Nội dung
Use Case ID	UC-ADM-03
Use Case Name	Approve Instructor
Actor	Admin
Description	Xác thực hồ sơ người dạy, cấp quyền Instructor cho người được duyệt
Preconditions	Nền tảng ghi nhận yêu cầu duyệt của đối tượng 
Postconditions	Hệ thống lưu lại thông tin xét duyệt
Main Flow
Actor	System
1. Người dùng mở phần phê duyệt	2. Hệ thống hiển thị danh sách các yêu cầu phê duyệt
4.Người dùng xem chi tiết hồ sơ được gửi trong yêu cầu và duyệt	5.Hệ thống xác nhận đã duyệt, cập nhật thông tin yêu cầu và thông tin người gửi yêu cầu
Alternative Flow
4A. Người dùng quyết định từ chối
4A.1 Người dùng nhập lý do từ chối và xác nhận từ chối
4A.2 Hệ thống gửi thông báo về cho Student gửi yêu cầu qua email và thông báo nền tảng
4A.3 Hệ thống cập nhật lại thông tin yêu cầu duyệt



3.1.2.Biểu đồ VOPC

3.1.3.Yêu cầu phi chức năng
̶Performance:
+Thời gian phản hồi tác vụ dưới 2 giây.
+Hỗ trợ hàng ngàn kết nối đồng thời, tối ưu hóa băng thông cho truyển phát video bài giảng.
̶Security:
+Mật khẩu và thông tin cá nhân được mã hóa chuẩn an toàn.
+Giao dịch thanh toán an toàn, mã hóa đầu cuối.
+Xác thực và phân quyền truy cập nghiêm ngặt đối với Học viên, Giảng viên và Quản trị viên.
̶Availability & Reliability:
+Đảm bảo thời gian sẵn sàng đạt trên 99.9% 24/7.
+Tự động sao lưu dữ liệu nền tảng định kỳ, có phương án phục hồi khi xảy ra rủi ro.
̶UI/UX & Compatibility:
+Giao diện hiện đại, rõ ràng, thân thiện ngay cả với người dùng ít rành công nghệ.
+Tương thích đa thiết bị cho PC, Tablet, và Mobile.
̶Scalability & Maintainability:
+Mã nguồn linh hoạt, cấu trúc dạng module hóa dễ bảo trì, dễ đóng gói triển khai và mở rộng tính năng mới (AI, Gamification).

3.2.Thiết kế hệ thống
3.2.1.Thiết kế kiến trúc

3.2.2.Thiết kế cơ sở dữ liệu

Hình 3.20: 
3.3.Thiết kế giao diện

CHƯƠNG 4:TRIỂN KHAI WEBSITE
4.1.Xây dựng Web API

4.2.Xây dựng các chức năng

4.2.1.Xây dựng các chức năng nghiệp vụ phân hệ Student 

4.2.2.Xây dựng các chức năng nghiệp vụ phân hệ Instructor

4.2.3.Xây dựng các chức năng nghiệp vụ phân hệ Administrator

4.3.Kiểm thử và triển khai ứng dụng


KẾT LUẬN
Kết quả đạt được

Hạn chế của đồ án

Hướng phát triển của đồ án

TÀI LIỆU THAM KHẢO
[1] 	Bài giảng thiết kế web cơ bản, Hưng Yên: Khoa CNTT, Trường Đại học Sư Phạm Kỹ thuật Hưng Yên, 2024. 
[2] 	Giáo trình môn Công nghệ phần mềm, Hưng Yên: Trường đại học Sư phạm Kỹ thuật Hưng Yên, 2023-2024. 
[3]	Giáo trình cơ sở dữ liệu quan hệ Lý thuyết và áp dụng. NXB Khoa học & Kỹ thuật, 2023
[4]	Codelearn, codelearn.io
[5]	React Documentation. (2024). React – A JavaScript library for building user interfaces. https://react.dev/
[6]	NestJS Documentation. (2024). A progressive Node.js framework. https://docs.nestjs.com/
[7]	Prisma Documentation. (2024). Next-generation Node.js and TypeScript ORM. https://www.prisma.io/docs
[8]	 TailwindCSS Documentation. (2024). A utility-first CSS framework. https://tailwindcss.com/docs
[9]	Ionic Framework Documentation. (2024). Cross-platform mobile development. https://ionicframework.com/docs
[10]	MySQL Documentation. (2024). MySQL 8.0 Reference Manual. https://dev.mysql.com/doc/
[11]	dnd-kit Documentation. (2024). A modern drag and drop toolkit for React. https://dndkit.com/


