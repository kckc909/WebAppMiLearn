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