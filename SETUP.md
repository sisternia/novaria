````md
# SETUP.md  
## Hướng dẫn cài đặt & chạy dự án Market Book (Hardhat + NextJS)

Tài liệu này mô tả các bước **thiết lập Blockchain (Hardhat)** và **Frontend (NextJS)** cho dự án Market Book.  
Dự án sử dụng mô hình **Web2 + Web3**:
- **Firebase**: chỉ dùng cho đăng ký / đăng nhập
- **Blockchain (Hardhat)**: lưu dữ liệu mua sách **on-chain**
- **Thông tin sách**: được cấu hình trực tiếp trên giao diện web (không dùng database)

---

## I. SETUP BLOCKCHAIN (Hardhat)

### 1. Di chuyển vào thư mục blockchain
```bash
cd blockchain
````

---

### 2. Mở Terminal 1 – Compile & chạy blockchain local

#### Compile Smart Contract

```bash
npx hardhat compile
```

**Giải thích:**

* Biên dịch các file Solidity (`.sol`) sang bytecode và ABI
* Kết quả được lưu trong thư mục `artifacts/`
* Đây là bước bắt buộc trước khi deploy Smart Contract

---

#### Chạy Hardhat Network (Blockchain local)

```bash
npx hardhat node
```

**Giải thích:**

* Khởi chạy một blockchain Ethereum cục bộ
* Tạo sẵn nhiều tài khoản test có ETH miễn phí
* Dùng để deploy và test Smart Contract mà không tốn phí gas thật

⚠️ **Giữ Terminal này luôn mở**

---

### 3. Mở Terminal 2 – Deploy Smart Contract

```bash
npx hardhat ignition deploy ./ignition/modules/Comic.ts --network localhost
```

**Giải thích:**

* Deploy Smart Contract `Comic.sol` lên Hardhat Network
* Sử dụng Ignition module để quản lý deploy
* `--network localhost` chỉ định deploy lên blockchain local

---

### 4. Kiểm tra địa chỉ Smart Contract sau khi deploy

Sau khi deploy thành công, file sau sẽ được tạo:

```text
blockchain/ignition/deployments/chain-31337/deployed_addresses.json
```

Ví dụ nội dung:

```json
{
  "ComicModule#Comic": "0x..aa3"
}
```

**Giải thích:**

* `0x..aa3` là địa chỉ Smart Contract đã deploy
* Địa chỉ này sẽ được frontend dùng để tương tác với Blockchain

---

### 5. Artifact của Smart Contract

```text
blockchain/artifacts/contracts/Comic.sol/Comic.json
```

**Giải thích:**
File này chứa:

* ABI (Application Binary Interface)
* Bytecode
* Metadata cần thiết để frontend gọi Smart Contract

---

## II. SETUP WEB (NextJS)

### 1. Di chuyển sang thư mục web

```bash
cd ../web
```

---

### 2. Copy ABI của Smart Contract

Copy file:

```text
blockchain/artifacts/contracts/Comic.sol/Comic.json
```

Sang:

```text
web/src/abi/Comic.json
```

**Giải thích:**

* Frontend cần ABI để biết cấu trúc và các hàm của Smart Contract
* ABI là cầu nối giữa Web và Blockchain

---

### 3. Cập nhật địa chỉ Smart Contract

Mở file:

```text
web/src/contracts/addresses.ts
```

Dán địa chỉ lấy từ `deployed_addresses.json`:

```ts
export const COMIC_CONTRACT_ADDRESS = "0x..aa3";
```

**Giải thích:**

* Frontend cần biết chính xác địa chỉ Smart Contract trên Blockchain
* Mỗi lần deploy mới sẽ sinh địa chỉ mới

---

### 4. Chạy frontend

```bash
npm run dev
```

Truy cập ứng dụng tại:

```
http://localhost:3000
```

---

## III. QUY TRÌNH SỬ DỤNG ỨNG DỤNG

### 1. Đăng ký / Đăng nhập

* Đăng ký và đăng nhập bằng **email thật**
* Xác thực bằng **Firebase Authentication**
* Chỉ sau khi đăng nhập mới được phép mua sách

---

### 2. Kết nối ví MetaMask (Hardhat)

* Copy **Private Key** được tạo ra khi chạy `npx hardhat node`
* Import Private Key vào MetaMask

---

### 3. Tạo mạng Hardhat trong MetaMask

Cấu hình mạng mới:

* **Tên mạng:** Hardhat
* **RPC URL:** `http://127.0.0.1:8545/`
* **Biểu tượng tiền tệ:** ETH

**Giải thích:**

* Đây là mạng blockchain local do Hardhat cung cấp
* Dùng để test giao dịch mua sách

---

### 4. Mua sách

* Chọn sách từ giao diện (dữ liệu sách được cấu hình sẵn trên UI)
* Xác nhận giao dịch bằng MetaMask
* Thông tin mua sách được lưu **trực tiếp on-chain**

---

## IV. TÓM TẮT LUỒNG HỆ THỐNG

```text
Đăng ký / Đăng nhập (Firebase)
        ↓
Kết nối ví MetaMask (Hardhat)
        ↓
Chọn sách (UI cấu hình sẵn)
        ↓
Ký giao dịch
        ↓
Smart Contract lưu dữ liệu on-chain
        ↓
Hiển thị sách đã mua từ Blockchain
```

---

## V. LƯU Ý

* Luôn chạy `npx hardhat node` trước khi deploy hoặc mua sách
* Nếu restart Hardhat Node → cần deploy lại Smart Contract
* Mỗi lần deploy sẽ sinh địa chỉ Smart Contract mới

```
```
