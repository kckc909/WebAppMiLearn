BỘ GIÁO DỤC VÀ ĐÀO TẠO
TRƯỜNG ĐẠI HỌC SƯ PHẠM KỸ THUẬT HƯNG YÊN
<HỌ VÀ TÊN TÁC GIẢ>
<TÊN ĐỀ TÀI CÓ THỂ TRÌNH BÀY 
TRÊN NHIỀU DÒNG>
ĐỒ ÁN TỐT NGHIỆP ĐẠI HỌC












HƯNG YÊN - 2022
BỘ GIÁO DỤC VÀ ĐÀO TẠO
TRƯỜNG ĐẠI HỌC SƯ PHẠM KỸ THUẬT HƯNG YÊN
<HỌ VÀ TÊN TÁC GIẢ>
<TÊN ĐỀ TÀI CÓ THỂ TRÌNH BÀY 
TRÊN NHIỀU DÒNG>
NGÀNH: CÔNG NGHỆ THÔNG TIN
CHUYÊN NGÀNH: MẠNG MÁY TÍNH VÀ TRUYỀN THÔNG
ĐỒ ÁN TỐT NGHIỆP ĐẠI HỌC
NGƯỜI HƯỚNG DẪN
PHẠM QUỐC HÙNG
HƯNG YÊN - 2022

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
GIẢNG VIÊN HƯỚNG DẪN
                                                                            (Ký và ghi rõ họ tên)    

LỜI CAM ĐOAN

Em xin cam đoan đồ án tốt nghiệp “…….” là công trình nghiên cứu của bản thân. Những phần sử dụng tài liệu tham khảo trong đồ án đã được nêu rõ trong phần tài liệu tham khảo. Các số liệu, kết quả trình bày trong đồ án là hoàn toàn trung thực, nếu sai em xin chịu hoàn toàn trách nhiệm và chịu mọi kỷ luật của bộ môn và nhà trường đề ra.
		Hưng Yên, ngày … tháng … năm…..
		Sinh viên

		                                                     …………………………………..
MỤC LỤC
MỤC LỤC	5
DANH SÁCH CÁC THUẬT NGỮ	7
DANH SÁCH BẢNG BIỂU	8
DANH SÁCH HÌNH VẼ	9
CHƯƠNG 1:	MỞ ĐẦU	10
1.1 Lý do chọn đồ án	10
1.2 Mục tiêu của đồ án	10
1.2.1 Mục tiêu tổng quát	10
1.2.2 Mục tiêu cụ thể	10
1.3 Giới hạn và phạm vi của đồ án	10
1.3.1 Đối tượng nghiên cứu	10
1.3.2 Phạm vi nghiên cứu	11
1.4 Nội dung thực hiện	11
1.5 Phương pháp tiếp cận	11
CHƯƠNG 2:	CƠ SỞ LÝ THUYẾT	12
2.1 Phương pháp phát triển phần mềm hướng đối tượng	12
2.2 Công nghệ áp dụng	12
CHƯƠNG 3:	PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG	13
3.1	Đặc tả yêu cầu phần mềm	13
3.1.1	Các yêu cầu chức năng	13
3.1.2	Biểu đồ lớp thực thể	13
3.1.3	Các yêu cầu phi chức năng	13
3.2	Thiết kế hệ thống	13
3.2.1	Thiết kế kiến trúc	13
3.2.2	Thiết kê cơ sở dữ liệu	13
3.2.3	Thiết kế lớp đối tượng	14
3.2.4	Thiết kế giao diện	14
CHƯƠNG 4:	TRIỂN KHAI WEBSITE	15
4.1	Xây dựng Web API	15
4.2	Xây dựng các chức năng	15
4.2.1	Các chức năng nghiệp vụ phân hệ người dùng	15
4.2.2	Các chức hệ thống	15
4.3	Kiểm thử và triển khai ứng dụng	15
KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN	16
Kết quả đạt được	16
Hạn chế của đề tài	16
Hướng phát triển của đề tài	16
TÀI LIỆU THAM KHẢO	17
PHỤ LỤC	18



DANH SÁCH CÁC THUẬT NGỮ
Từ viết tắt
Từ đầy đủ
Giải thích
UML
Unifited Modeling Language
Ngôn ngữ mô hình hóa mục đích chung
…………
………………………………
…………………………………














































DANH SÁCH BẢNG BIỂU
Bảng  1-1 Danh mục ví dụ phạm vi nghiên cứu	11

DANH SÁCH HÌNH VẼ
Hình 3-1 Hình ví dụ 1	13



MỞ ĐẦU
1.1 Lý do chọn đồ án
<Trong phần lý do chọn đề tài, người học có thể tự mình khai triển nội dung cho phần lý do chọn đề tài đồ án mà không phải tuân thủ theo một logic hay cấu trúc khắt khe nào cả. Tuy nhiên, để đảm bảo cho phần lý do chọn đề tài đồ án đủ để thuyết phục người đọc, người học nên trình bày dựa trên những nội dung sau: 
Tầm quan trọng, vai trò của đề tài 
Tính cấp thiết của đề tài
Những bất cập, hạn chế của hệ thống cũ>
1.2 Mục tiêu của đồ án
1.2.1 Mục tiêu tổng quát
<Còn được gọi là mục đích của đề tài, nêu được mục tiêu cuối cùng, chung nhất của vấn đề thiết kế và triển khai là nhằm giải quyết vấn đề gì trong lĩnh vực nào. Mục tiêu chung này thường gắn liền với tên đề tài.>
1.2.2 Mục tiêu cụ thể
<Trên cơ sở mục đích của đề tài, phần này nêu các mục tiêu cụ thể mà đề tài  mong muốn đạt được. Mục tiêu của đề tài thường là điều gì đó hoặc hoạt động nào đó cụ thể, rõ ràng mà người học sẽ hoàn thành theo kế hoạch đã đề ra. Mục tiêu có thể đo lường hay định lượng được và là cơ sở cho việc đánh giá kế hoạch thực hiện đã đưa ra. Xác định các mục tiêu cụ thể đề tài cần đạt được để nêu bật mục đích tổng quát. Mục tiêu của đề tài cụ thể chỉ ra một cách hệ thống các khía cạnh khác nhau của vấn đề thiết kế và triển khai, là những mục tiêu mà ta phải đạt được khi kết thúc quá trình thực hiện đề tài.>
1.3 Giới hạn và phạm vi của đồ án
1.3.1 Đối tượng nghiên cứu
<Đối tượng nghiên cứu: Đối tượng nghiên cứu của đề tài là gì? Thường là chủ đề nghiên cứu
Khách thể nghiên cứu: Các chuyên gia đầu ngành, lãnh đạo đơn vị, CB quản lý, NV tác nghiệp, giám đốc các doanh nghiệp, khách hàng, nhà cung cấp.>
1.3.2 Phạm vi nghiên cứu
<Phạm vi không gian: tại đâu?
Phạm vi thời gian: Số liệu thứ cấp thu thập trong thời gian nào? Sơ cấp?
Ý nghĩa khoa học và thực tiễn của đề tài>
Bảng  1-1 Danh mục ví dụ phạm vi nghiên cứu
Tiêu đề 1
Tiêu đề 2
Tiêu đề 3
Tiêu đề 4


























1.4 Nội dung thực hiện
<Viết chi tiết nội dung các công việc mà đề tài sẽ thực hiện>
1.5 Phương pháp tiếp cận
<Đưa ra phương pháp để thực hiện đề tài>
TÊN CHƯƠNG 2
(Đặt tên Chương 2 theo nội dung lý thuyết mà sinh viên đã thực hiện, nghiên cứu. Ví dụ: " Công nghệ ảo hóa máy phục vụ", “Tổng quan về tường lửa PFSen”,...) 
2.1. Tổng quan về công nghệ mạng dự kiến triển khai
Tên đề mục này mang tính tổng quan về công nghệ sẽ triển khai. Ví dụ: 
“2.1. Công nghệ ảo hóa máy phục vụ”.
Nội dung phần này trình bày đơn giản, ngắn gọn đầy đủ theo ý hiểu của mình sau khi đã sử dụng tài liệu tham khảo: Không copy nguyên bản từ 1 tài liệu nào đó.
Dưới đây là một số gợi ý về nội dung trình bày:
Giới thiệu tổng quan, thật ngắn gọn về mạng máy tính, thiết bị mạng và các vấn đề liên quan.;
Giới thiệu ngắn gọn về hệ điều hành mạng, một số dịch vụ mạng;
Giới thiệu một số công nghệ mạng mới: công nghệ ảo hóa máy phục vụ, công nghệ mạng WAN, mạng WLAN, MANET, kiểm thử xâm nhập mạng, bảo mật mạng;
Nhận định, đánh giá chung về tình hình triển khai/áp dụng của công nghệ mạng mà đề tài thực hiện (trên thế giới, Việt Nam, doanh nghiệp,…).
2.2. Giới thiệu về công nghệ mạng mà đề tài sẽ triển khai 
Tên đề mục này thể hiện rõ công nghệ mạng sẽ triển khai trong đề tài. Ví dụ: “2.2. Công nghệ ảo hóa máy phục vụ với Vmware Esx Server”;
Nội dung phần này trình bày chi tiết, đầy đủ về công nghệ mạng sẽ triển khai cho doanh nghiệp. Trong đó lưu ý:
Giới thiệu, phân tích chi tiết về công nghệ mạng mà đề tài sẽ triển khai: khái niệm, nguyên lý hoạt động, mô hình kiến trúc tổng thể;
Trình bày mô hình triển khai công nghệ mạng mới;
Các vấn đề liên quan khi triển khai công nghệ này. 
Một số chủ đề/nội dung (nhưng không giới hạn) về công nghệ mạng mới triển khai:
Công nghệ ảo hóa với Vmware esx server, HyperV, Container Docker;
Firewall, TMG, Pfsense, Fortigate, Cisco ASA;
Bảo mật thiết bị IoT;
Zero Trust;
Network automation, Aws cloud computing, Penetration test;
Sharepoint, VPN;
Mạng Wifi 6, 5G, MANET.


CHƯƠNG 3: TÊN CHƯƠNG 3
(Đặt tên Chương 3 theo yêu cầu triển khai của đề tài. 
Ví dụ: “Triển khai công nghệ ảo hóa máy phục vụ cho công ty ABC”)
“Triển khai công nghệ hệ thống tường lửa PFsense cho công ty ABC”), ...
3.1. Khảo sát hệ thống  
3.1.1 Tổng quan về đơn vị /doanh nghiệp 
Thông tin cơ bản về doanh nghiệp (Tên công ty, địa chỉ, lĩnh vực hoạt động, quá trình phát triển cơ bản); 
Cơ cấu tổ chức của công ty (Các phòng /ban); 
Các phòng / ban và nhiệm vụ tương ứng (Trình bày ngắn gọn). 
3.1.2 Khảo sát yêu cầu của doanh nghiệp 
Sử dụng các câu hỏi, phương pháp phù hợp để thu thập những thông tin sau: 
Hiện trạng hệ thống mạng hiện tại đang có: Danh sách các thiết bị và cấu hình hiện tại, danh sách phần mềm, ứng dụng sử dụng, các dịch vụ mạng đang triển khai;
Các yêu cầu tường minh của khách hàng đối với hệ thống khi triển khai công nghệ mạng mới mà đề tài đăng ký thực hiện: 
Đối với người dùng bình thường: Khảo sát các phòng/ban về yêu cầu sử dụng hệ thống mạng như: Phần mềm sử dụng, các ứng dụng chuyên biệt, các yêu cầu khác đối với hệ thống (sử dụng Internet, bảo mật dữ liệu cá nhân);
Đối với người quản lý: Các nhu cầu về quản lý người dùng sử dụng hệ thống, yêu cầu kiểm soát việc truy cập Internet của người dùng;
Các yêu cầu của doanh nghiệp để dẫn tới sự cần thiết phải triển khai công nghệ đang tìm hiểu;
Các yêu cầu không tường minh đối với hệ thống và công nghệ mạng mới: 
Chi phí cho dự án: Có thể đề cập luôn hoặc đề cập sau khi lên báo giá; 
Các công nghệ mạng phổ biến hiện nay: hiện nay các công nghệ nào đang phổ biến, các thiết bị/ hãng sản xuất nào được đánh giá cao;
Tính sẵn sàng của hệ thống: hệ thống cần phải đáp ứng được nhu cầu sử dụng của người dùng như thế nào? (Đối với việc sử dụng bình thường, sử dụng các dịch vụ bên trong của công ty, các dịch vụ/kết nối Internet); 
Tính bảo mật của hệ thống: tính an toàn với dữ liệu người dùng, khả năng ngăn chặn và cảnh báo đối với các nguy cơ tấn công mạng, phần mềm mã độc;
Nhu cầu mở rộng của hệ thống: Hệ thống sẽ đáp ứng được nhu cầu mở rộng trong thời gian là bao lâu với số lượng mở rộng như thế nào. 
3.2. Phân tích yêu cầu và thiết kế giải pháp 
Phân tích yêu cầu của doanh nghiệp, của hệ thống mạng cần triển khai để xác định được những yêu cầu mà hệ thống cần phải đáp ứng hay các thiết lập của công nghệ sẽ triển khai;
Thiết kế giải pháp triển khai cho hệ thống; 
Danh mục các thiết bị (nếu cần bổ sung – xem bảng dưới). 

Bảng 3.2: Danh mục phần cứng của hệ thống mạng 
TT 
Tên sản phẩm 
Số lượng  
Thông số kỹ thuật yêu cầu 
1 
Switch Access 
02 
8  port 10/100/1000 Mbps 
Support VLAN 


… 
… 
… 

 
3.3. Triển khai, cài đặt và cấu hình hệ thống
3.3.1. Triển khai lắp đặt hệ thống phần cứng
		- Mô tả các bước triển khai lắp đặt;
- Dựng video quá trình lắp đặt.
3.3.2. Cài đặt hệ điều hành /phần mềm mô phỏng
		- Mô tả các bước cài đặt;
- Dựng video quá trình cài đặt hệ điều hành.
3.3.3. Cài đặt và cấu hình dịch vụ/công nghệ mạng mới
		- Mô tả các bước cài đặt và cấu hình;
- Dựng video quá trình cài đặt và cấu hình dịch vụ.
3.4. Vận hành và xử lý sự cố hệ thống
Vận hành hệ thống; 
Kiểm tra lại hoạt động của hệ thống xem đã phù hợp với các yêu cầu ở phần phân tích, hay khảo sát chưa; 
Phân tích, đánh giá một số sự cố có thể phát sinh và hướng xử lý sự cố.
KẾT LUẬN
(Tối thiểu một trang)
Kết quả đạt được của đề tài 
Trình bày các kết quả đạt được về lý thuyết và thực nghiệm (lưu ý trình bày ngắn gọn nhưng đủ ý, tránh viết lan man, chung chung). 
Hạn chế của đề tài 
Trình bày các mặt hạn chế của đề tài. 
Hướng phát triển của đề tài 
- Trình bày hướng phát triển tiếp theo của đề tài, khắc phục các hạn chế. 


TÀI LIỆU THAM KHẢO
[1]
Tên tác giả (năm XB), Tên sách, NXB, Nơi XB
[2]
………..




PHỤ LỤC
<Tiêu đề phụ lục 1 (nếu có) >

<Tiêu đề phụ lục 1 (nếu có) >
…..


