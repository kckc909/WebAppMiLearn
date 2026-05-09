# HỆ THỐNG VÍ ĐIỆN TỬ (WALLET SYSTEM)

## 1. TỔNG QUAN

Hệ thống ví điện tử cho phép người dùng:
- Nạp tiền vào ví
- Thanh toán khóa học bằng số dư ví
- Rút tiền từ ví (đối với instructor)
- Xem lịch sử giao dịch
- Quản lý số dư và giao dịch

---

## 2. CẤU TRÚC DATABASE

### 2.1. Bảng `wallets`
```sql
- id: INT (PK)
- user_id: INT (FK -> users.id) UNIQUE
- balance: DECIMAL(10,2) DEFAULT 0
- currency: VARCHAR(10) DEFAULT 'VND'
- status: ENUM('ACTIVE', 'SUSPENDED', 'CLOSED') DEFAULT 'ACTIVE'
- created_at: DATETIME
- updated_at: DATETIME
```

### 2.2. Bảng `wallet_transactions`
```sql
- id: INT (PK)
- wallet_id: INT (FK -> wallets.id)
- transaction_type: ENUM('DEPOSIT', 'WITHDRAWAL', 'PAYMENT', 'REFUND', 'EARNING', 'COMMISSION')
- amount: DECIMAL(10,2)
- balance_before: DECIMAL(10,2)
- balance_after: DECIMAL(10,2)
- description: TEXT
- reference_type: VARCHAR(50) (course_purchase, course_sale, refund, etc.)
- reference_id: INT (ID của đơn hàng, khóa học, etc.)
- status: ENUM('PENDING', 'COMPLETED', 'FAILED', 'CANCELLED')
- payment_method: VARCHAR(50) (bank_transfer, momo, zalopay, vnpay, etc.)
- payment_gateway_transaction_id: VARCHAR(255)
- metadata: JSON (thông tin bổ sung)
- created_at: DATETIME
- completed_at: DATETIME
```

---

## 3. CÁC LOẠI GIAO DỊCH

### 3.1. DEPOSIT (Nạp tiền)
- **Người dùng**: Student, Instructor
- **Mô tả**: Nạp tiền vào ví từ các cổng thanh toán
- **Flow**:
  1. User chọn số tiền muốn nạp
  2. Chọn phương thức thanh toán (MoMo, ZaloPay, VNPay, Bank Transfer)
  3. Redirect đến cổng thanh toán
  4. Sau khi thanh toán thành công, webhook callback
  5. Cập nhật số dư ví + tạo transaction record

### 3.2. PAYMENT (Thanh toán)
- **Người dùng**: Student
- **Mô tả**: Thanh toán khóa học bằng số dư ví
- **Flow**:
  1. Student chọn khóa học muốn mua
  2. Chọn thanh toán bằng ví
  3. Kiểm tra số dư đủ không
  4. Trừ tiền từ ví student
  5. Tạo enrollment
  6. Tạo transaction record (PAYMENT cho student, EARNING cho instructor)

### 3.3. EARNING (Thu nhập)
- **Người dùng**: Instructor
- **Mô tả**: Nhận tiền khi student mua khóa học
- **Flow**:
  1. Student mua khóa học
  2. Hệ thống tính commission (platform fee)
  3. Cộng tiền vào ví instructor (sau khi trừ commission)
  4. Tạo transaction record

### 3.4. WITHDRAWAL (Rút tiền)
- **Người dùng**: Instructor
- **Mô tả**: Rút tiền từ ví về tài khoản ngân hàng
- **Flow**:
  1. Instructor yêu cầu rút tiền
  2. Nhập thông tin ngân hàng
  3. Admin duyệt yêu cầu
  4. Chuyển khoản thủ công hoặc tự động
  5. Trừ tiền từ ví + tạo transaction record

### 3.5. REFUND (Hoàn tiền)
- **Người dùng**: Student
- **Mô tả**: Hoàn tiền khi hủy khóa học (trong thời gian cho phép)
- **Flow**:
  1. Student yêu cầu hoàn tiền
  2. Admin xét duyệt
  3. Nếu được duyệt: Cộng tiền vào ví student, trừ tiền từ ví instructor
  4. Tạo transaction record

### 3.6. COMMISSION (Hoa hồng platform)
- **Người dùng**: Platform
- **Mô tả**: Platform thu phí từ mỗi giao dịch
- **Flow**:
  - Tự động tính khi có giao dịch PAYMENT
  - Ví dụ: Student mua khóa 1,000,000 VND
    - Platform fee: 15% = 150,000 VND
    - Instructor nhận: 850,000 VND

---

## 4. CẤU TRÚC FRONTEND

### 4.1. STUDENT

#### 4.1.1. Trang Ví (`/wallet`)
**Vị trí**: `website/pages/Student/Wallet/index.tsx`

**Nội dung**:
- **Header**: 
  - Số dư hiện tại (lớn, nổi bật)
  - Nút "Nạp tiền"
  - Nút "Lịch sử giao dịch"

- **Quick Actions**:
  - Nạp tiền nhanh (100k, 200k, 500k, 1tr)
  - Thanh toán khóa học đang trong giỏ hàng

- **Thống kê**:
  - Tổng đã nạp
  - Tổng đã chi tiêu
  - Số khóa học đã mua

- **Giao dịch gần đây** (5 giao dịch mới nhất):
  - Icon loại giao dịch
  - Mô tả
  - Số tiền (+/-)
  - Thời gian
  - Trạng thái

#### 4.1.2. Modal Nạp Tiền (`/wallet/deposit`)
**Component**: `website/components/wallet/DepositModal.tsx`

**Nội dung**:
- Nhập số tiền muốn nạp
- Chọn phương thức thanh toán:
  - MoMo
  - ZaloPay
  - VNPay
  - Chuyển khoản ngân hàng
- Hiển thị phí giao dịch (nếu có)
- Nút "Xác nhận nạp tiền"

#### 4.1.3. Trang Lịch Sử Giao Dịch (`/wallet/transactions`)
**Vị trí**: `website/pages/Student/Wallet/Transactions.tsx`

**Nội dung**:
- **Filters**:
  - Loại giao dịch (Tất cả, Nạp tiền, Thanh toán, Hoàn tiền)
  - Khoảng thời gian (7 ngày, 30 ngày, 90 ngày, Tùy chỉnh)
  - Trạng thái (Tất cả, Thành công, Đang xử lý, Thất bại)

- **Bảng giao dịch**:
  - Mã giao dịch
  - Loại giao dịch
  - Mô tả
  - Số tiền
  - Số dư sau giao dịch
  - Trạng thái
  - Thời gian
  - Hành động (Xem chi tiết, Tải hóa đơn)

- **Pagination**

#### 4.1.4. Modal Chi Tiết Giao Dịch
**Component**: `website/components/wallet/TransactionDetailModal.tsx`

**Nội dung**:
- Mã giao dịch
- Loại giao dịch
- Số tiền
- Số dư trước/sau
- Mô tả chi tiết
- Phương thức thanh toán
- Mã giao dịch cổng thanh toán
- Thời gian tạo/hoàn thành
- Trạng thái
- Thông tin liên quan (khóa học, hóa đơn, etc.)

---

### 4.2. INSTRUCTOR

#### 4.2.1. Trang Ví (`/instructor/wallet`)
**Vị trí**: `website/pages/Instructor/Wallet/index.tsx`

**Nội dung**:
- **Header**:
  - Số dư hiện tại
  - Số dư có thể rút (available balance)
  - Số dư đang chờ (pending - từ các đơn hàng mới trong 7 ngày)
  - Nút "Rút tiền"

- **Thống kê thu nhập**:
  - Tổng thu nhập (lifetime)
  - Thu nhập tháng này
  - Thu nhập tháng trước
  - Biểu đồ thu nhập theo tháng (6 tháng gần nhất)

- **Thống kê khóa học**:
  - Top 5 khóa học bán chạy nhất
  - Doanh thu từng khóa học

- **Giao dịch gần đây**

#### 4.2.2. Modal Rút Tiền (`/instructor/wallet/withdraw`)
**Component**: `website/components/wallet/WithdrawModal.tsx`

**Nội dung**:
- Số dư có thể rút
- Nhập số tiền muốn rút
- Thông tin ngân hàng:
  - Tên ngân hàng (dropdown)
  - Số tài khoản
  - Tên chủ tài khoản
  - Chi nhánh (optional)
- Lưu thông tin ngân hàng cho lần sau
- Phí rút tiền (nếu có)
- Số tiền thực nhận
- Nút "Yêu cầu rút tiền"

#### 4.2.3. Trang Lịch Sử Rút Tiền (`/instructor/wallet/withdrawals`)
**Vị trí**: `website/pages/Instructor/Wallet/Withdrawals.tsx`

**Nội dung**:
- **Bảng yêu cầu rút tiền**:
  - Mã yêu cầu
  - Số tiền
  - Thông tin ngân hàng
  - Trạng thái (Đang chờ, Đã duyệt, Đã chuyển khoản, Từ chối)
  - Thời gian yêu cầu
  - Thời gian xử lý
  - Ghi chú (nếu bị từ chối)
  - Hành động (Hủy yêu cầu - nếu đang chờ)

#### 4.2.4. Trang Báo Cáo Thu Nhập (`/instructor/wallet/earnings`)
**Vị trí**: `website/pages/Instructor/Wallet/Earnings.tsx`

**Nội dung**:
- **Filters**:
  - Khoảng thời gian
  - Khóa học (dropdown)

- **Biểu đồ**:
  - Doanh thu theo thời gian (line chart)
  - Doanh thu theo khóa học (pie chart)

- **Bảng chi tiết**:
  - Ngày
  - Khóa học
  - Số lượng bán
  - Doanh thu gốc
  - Commission platform
  - Thu nhập thực
  - Tổng cộng

- **Export**: Xuất báo cáo Excel/PDF

---

### 4.3. ADMIN

#### 4.3.1. Trang Quản Lý Ví (`/admin/wallets`)
**Vị trí**: `website/pages/Admin/Wallets/index.tsx`

**Nội dung**:
- **Thống kê tổng quan**:
  - Tổng số dư tất cả ví
  - Tổng giao dịch hôm nay
  - Tổng commission thu được
  - Số yêu cầu rút tiền đang chờ

- **Bảng danh sách ví**:
  - User (tên, email, role)
  - Số dư
  - Trạng thái ví
  - Số giao dịch
  - Ngày tạo
  - Hành động (Xem chi tiết, Khóa ví, Mở khóa ví)

- **Filters**:
  - Role (Student, Instructor)
  - Trạng thái ví
  - Tìm kiếm theo tên/email

#### 4.3.2. Trang Chi Tiết Ví User (`/admin/wallets/:userId`)
**Vị trí**: `website/pages/Admin/Wallets/WalletDetail.tsx`

**Nội dung**:
- **Thông tin user**:
  - Avatar, tên, email, role
  - Ngày tham gia

- **Thông tin ví**:
  - Số dư hiện tại
  - Trạng thái ví
  - Tổng nạp vào
  - Tổng chi tiêu
  - Tổng rút ra

- **Lịch sử giao dịch** (của user này)

- **Hành động admin**:
  - Điều chỉnh số dư (cộng/trừ tiền thủ công với lý do)
  - Khóa/Mở khóa ví
  - Xem báo cáo chi tiết

#### 4.3.3. Trang Quản Lý Yêu Cầu Rút Tiền (`/admin/withdrawals`)
**Vị trí**: `website/pages/Admin/Withdrawals/index.tsx`

**Nội dung**:
- **Tabs**:
  - Đang chờ duyệt
  - Đã duyệt
  - Đã chuyển khoản
  - Từ chối

- **Bảng yêu cầu**:
  - Mã yêu cầu
  - Instructor (tên, email)
  - Số tiền
  - Thông tin ngân hàng
  - Thời gian yêu cầu
  - Trạng thái
  - Hành động (Duyệt, Từ chối, Đánh dấu đã chuyển)

- **Modal Duyệt Rút Tiền**:
  - Xem thông tin chi tiết
  - Xác nhận thông tin ngân hàng
  - Nhập ghi chú (optional)
  - Nút "Duyệt" / "Từ chối"

- **Modal Xác Nhận Chuyển Khoản**:
  - Upload ảnh chứng từ chuyển khoản
  - Nhập mã giao dịch ngân hàng
  - Ngày chuyển khoản
  - Nút "Xác nhận đã chuyển"

#### 4.3.4. Trang Báo Cáo Tài Chính (`/admin/financial-reports`)
**Vị trí**: `website/pages/Admin/Reports/Financial.tsx`

**Nội dung**:
- **Thống kê tổng quan**:
  - Doanh thu tháng này
  - Commission thu được
  - Số tiền đã rút
  - Lợi nhuận ròng

- **Biểu đồ**:
  - Doanh thu theo tháng
  - Commission theo tháng
  - Top instructor có doanh thu cao nhất
  - Top khóa học bán chạy nhất

- **Bảng chi tiết giao dịch**:
  - Filters theo thời gian, loại giao dịch
  - Export Excel/PDF

---

## 5. NAVIGATION & MENU

### 5.1. Student Menu
**Vị trí**: Sidebar hoặc Dropdown menu

Thêm mục:
```
💰 Ví của tôi
  ├─ 💳 Tổng quan ví (/wallet)
  ├─ 📊 Lịch sử giao dịch (/wallet/transactions)
  └─ 💵 Nạp tiền (/wallet/deposit)
```

### 5.2. Instructor Menu
**Vị trí**: Sidebar hoặc Dropdown menu

Thêm mục:
```
💰 Ví & Thu nhập
  ├─ 💳 Tổng quan ví (/instructor/wallet)
  ├─ 💸 Rút tiền (/instructor/wallet/withdraw)
  ├─ 📊 Lịch sử rút tiền (/instructor/wallet/withdrawals)
  ├─ 📈 Báo cáo thu nhập (/instructor/wallet/earnings)
  └─ 📜 Lịch sử giao dịch (/instructor/wallet/transactions)
```

### 5.3. Admin Menu
**Vị trí**: Sidebar Admin

Thêm nhóm mới:
```
💰 Quản lý Tài chính
  ├─ 👛 Quản lý ví (/admin/wallets)
  ├─ 💸 Yêu cầu rút tiền (/admin/withdrawals)
  ├─ 📊 Giao dịch (/admin/transactions)
  └─ 📈 Báo cáo tài chính (/admin/financial-reports)
```

---

## 6. COMPONENTS CẦN TẠO

### 6.1. Shared Components
```
website/components/wallet/
├─ WalletCard.tsx              # Card hiển thị số dư
├─ TransactionList.tsx         # Danh sách giao dịch
├─ TransactionItem.tsx         # Item giao dịch
├─ TransactionDetailModal.tsx  # Modal chi tiết giao dịch
├─ DepositModal.tsx            # Modal nạp tiền
├─ WithdrawModal.tsx           # Modal rút tiền
├─ PaymentMethodSelector.tsx  # Chọn phương thức thanh toán
├─ BankInfoForm.tsx            # Form thông tin ngân hàng
├─ TransactionFilters.tsx      # Filters cho giao dịch
├─ EarningsChart.tsx           # Biểu đồ thu nhập
└─ WalletStats.tsx             # Thống kê ví
```

### 6.2. Icons
```
website/components/icons/
├─ WalletIcon.tsx
├─ DepositIcon.tsx
├─ WithdrawIcon.tsx
├─ PaymentIcon.tsx
├─ RefundIcon.tsx
├─ EarningIcon.tsx
└─ CommissionIcon.tsx
```

---

## 7. API ENDPOINTS CẦN TẠO

### 7.1. Wallet APIs
```
GET    /api/wallets/my-wallet              # Lấy thông tin ví của user hiện tại
GET    /api/wallets/:userId                # Admin lấy ví của user
POST   /api/wallets/create                 # Tạo ví mới (tự động khi user đăng ký)
PUT    /api/wallets/:id/status             # Admin cập nhật trạng thái ví
POST   /api/wallets/adjust-balance         # Admin điều chỉnh số dư thủ công
```

### 7.2. Transaction APIs
```
GET    /api/wallet-transactions/my-transactions    # Lấy giao dịch của user
GET    /api/wallet-transactions/:id                # Chi tiết giao dịch
POST   /api/wallet-transactions/deposit            # Tạo giao dịch nạp tiền
POST   /api/wallet-transactions/payment            # Thanh toán bằng ví
POST   /api/wallet-transactions/withdraw           # Yêu cầu rút tiền
POST   /api/wallet-transactions/refund             # Hoàn tiền
GET    /api/wallet-transactions/stats              # Thống kê giao dịch
```

### 7.3. Withdrawal APIs
```
GET    /api/withdrawals/my-withdrawals             # Instructor lấy yêu cầu rút tiền
POST   /api/withdrawals/request                    # Tạo yêu cầu rút tiền
PUT    /api/withdrawals/:id/cancel                 # Hủy yêu cầu rút tiền
GET    /api/withdrawals/pending                    # Admin lấy yêu cầu đang chờ
PUT    /api/withdrawals/:id/approve                # Admin duyệt
PUT    /api/withdrawals/:id/reject                 # Admin từ chối
PUT    /api/withdrawals/:id/complete               # Admin xác nhận đã chuyển
```

### 7.4. Payment Gateway APIs
```
POST   /api/payment/momo/create                    # Tạo thanh toán MoMo
POST   /api/payment/momo/callback                  # Webhook MoMo
POST   /api/payment/zalopay/create                 # Tạo thanh toán ZaloPay
POST   /api/payment/zalopay/callback               # Webhook ZaloPay
POST   /api/payment/vnpay/create                   # Tạo thanh toán VNPay
POST   /api/payment/vnpay/callback                 # Webhook VNPay
```

### 7.5. Report APIs
```
GET    /api/reports/earnings                       # Báo cáo thu nhập instructor
GET    /api/reports/financial                      # Báo cáo tài chính admin
GET    /api/reports/transactions                   # Báo cáo giao dịch
POST   /api/reports/export                         # Export báo cáo
```

---

## 8. HOOKS CẦN TẠO

```typescript
website/hooks/
├─ useWallet.ts                 # Hook lấy thông tin ví
├─ useWalletTransactions.ts     # Hook lấy giao dịch
├─ useDeposit.ts                # Hook nạp tiền
├─ useWithdraw.ts               # Hook rút tiền
├─ usePayment.ts                # Hook thanh toán
├─ useEarnings.ts               # Hook thu nhập
└─ useWalletStats.ts            # Hook thống kê ví
```

---

## 9. BUSINESS RULES

### 9.1. Nạp Tiền
- Số tiền tối thiểu: 10,000 VND
- Số tiền tối đa: 50,000,000 VND/lần
- Phí giao dịch: Tùy cổng thanh toán (0-2%)

### 9.2. Rút Tiền
- Số tiền tối thiểu: 100,000 VND
- Số tiền tối đa: 50,000,000 VND/lần
- Phí rút tiền: 0 VND (miễn phí)
- Thời gian xử lý: 1-3 ngày làm việc
- Số dư phải giữ lại: 0 VND (có thể rút hết)
- Pending period: 7 ngày (tiền từ đơn hàng mới phải chờ 7 ngày mới rút được)

### 9.3. Thanh Toán
- Phải có đủ số dư
- Không cho phép thanh toán âm
- Tự động tạo invoice sau khi thanh toán thành công

### 9.4. Commission
- Platform fee: 15% (có thể thay đổi)
- Tính trên giá bán thực tế (sau discount)
- Tự động trừ khi có giao dịch

### 9.5. Hoàn Tiền
- Chỉ hoàn trong vòng 7 ngày kể từ ngày mua
- Chỉ hoàn nếu chưa học quá 20% khóa học
- Hoàn 100% nếu đủ điều kiện
- Không hoàn phí giao dịch (nếu có)

---

## 10. SECURITY & VALIDATION

### 10.1. Security
- Mã hóa thông tin ngân hàng
- 2FA khi rút tiền (optional)
- Rate limiting cho API
- Logging tất cả giao dịch
- Webhook signature verification

### 10.2. Validation
- Validate số tiền (min, max, format)
- Validate thông tin ngân hàng
- Kiểm tra số dư trước khi giao dịch
- Kiểm tra trạng thái ví (active/suspended)
- Prevent double spending

---

## 11. NOTIFICATIONS

### 11.1. Student
- Nạp tiền thành công
- Thanh toán thành công
- Hoàn tiền thành công
- Số dư thấp (< 50,000 VND)

### 11.2. Instructor
- Có thu nhập mới
- Yêu cầu rút tiền được duyệt
- Yêu cầu rút tiền bị từ chối
- Đã chuyển khoản thành công

### 11.3. Admin
- Có yêu cầu rút tiền mới
- Giao dịch bất thường
- Số dư ví âm (lỗi hệ thống)

---

## 12. TESTING

### 12.1. Unit Tests
- Test các function tính toán số dư
- Test validation
- Test business rules

### 12.2. Integration Tests
- Test flow nạp tiền
- Test flow thanh toán
- Test flow rút tiền
- Test webhook callbacks

### 12.3. E2E Tests
- Test user journey nạp tiền -> mua khóa học
- Test instructor journey nhận tiền -> rút tiền
- Test admin journey duyệt rút tiền

---

## 13. DEPLOYMENT CHECKLIST

- [ ] Tạo bảng database
- [ ] Implement backend APIs
- [ ] Tích hợp payment gateways
- [ ] Tạo frontend components
- [ ] Tạo các trang UI
- [ ] Implement hooks
- [ ] Testing
- [ ] Setup webhooks
- [ ] Setup notifications
- [ ] Security audit
- [ ] Performance testing
- [ ] Documentation
- [ ] Deploy to staging
- [ ] UAT testing
- [ ] Deploy to production

---

## 14. FUTURE ENHANCEMENTS

- [ ] Hỗ trợ nhiều loại tiền tệ
- [ ] Tích hợp thêm cổng thanh toán
- [ ] Wallet to wallet transfer
- [ ] Recurring payments (subscription)
- [ ] Loyalty points/rewards
- [ ] Referral commission
- [ ] Auto-withdrawal (scheduled)
- [ ] Mobile app wallet
- [ ] QR code payment
- [ ] Crypto payment support
