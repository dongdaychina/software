# Dongdaychina Software Center

Website kho phần mềm tĩnh, chạy bằng GitHub Pages. Danh sách phiên bản và link tải được lấy tự động từ GitHub Releases công khai thông qua GitHub API.

## 1. Tạo repository website

Tạo repository public tên **software** trong tài khoản `dongdaychina`, sau đó upload toàn bộ nội dung thư mục này lên thư mục gốc của repository.

Website sẽ có địa chỉ:

`https://dongdaychina.github.io/software/`

## 2. Bật GitHub Pages

Trong repository `software`:

1. Mở **Settings → Pages**.
2. Ở mục **Build and deployment**, chọn **Deploy from a branch**.
3. Branch chọn **main**, folder chọn **/(root)**.
4. Nhấn **Save** và đợi GitHub triển khai website.

## 3. Cấu hình phần mềm

Mở `config.js`. Ví dụ:

```js
window.SOFTWARE_CONFIG = {
  owner: "dongdaychina",
  repositories: [
    {
      name: "DD Player",
      repo: "TEN-REPOSITORY-DD-PLAYER",
      category: "windows",
      description: "Trình phát IPTV dành cho Windows.",
      icon: "▶"
    },
    {
      name: "Ứng dụng Android",
      repo: "TEN-REPOSITORY-ANDROID",
      category: "android",
      description: "Ứng dụng dành cho thiết bị Android.",
      icon: "A"
    }
  ],
  showPrereleases: false,
  maxReleasesPerApp: 10
};
```

Thay `TEN-REPOSITORY...` bằng tên repository GitHub thật đang chứa Releases. Nếu repository DD Player của bạn có tên khác `DD-Player`, hãy sửa lại đúng tên. Có thể thêm bao nhiêu mục phần mềm tùy ý theo cấu trúc trên.

## 4. Đưa file cài đặt lên kho

Với mỗi repository phần mềm:

1. Mở **Releases → Draft a new release**.
2. Nhập tag phiên bản, ví dụ `v1.2.0`.
3. Đính kèm file `.exe`, `.msi`, `.apk` hoặc `.zip`.
4. Nhấn **Publish release**.

Website tự đọc Release mới nhất và tạo nút tải. Nếu Release chưa có file đính kèm phù hợp, nút sẽ chuyển đến trang Releases của repository.

## Lưu ý

- Repository website phải public để GitHub Pages phục vụ công khai.
- Repository phát hành phần mềm cũng cần public để người truy cập tải file không cần đăng nhập.
- Chỉ các file được đính kèm trong GitHub Releases mới được dùng làm link tải ở website.
- GitHub API có giới hạn lượt gọi không xác thực; website này không cần token hay mật khẩu.
- Không đặt token, mật khẩu hoặc thông tin bí mật trong `config.js`.
- Trang web chỉ hiển thị và liên kết đến file phát hành; không tự kiểm tra độ an toàn của file.
