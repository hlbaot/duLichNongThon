# Robots, sitemap và metadata

## Cấu hình và URL chuẩn

Đặt `NEXT_PUBLIC_SITE_URL` thành origin HTTPS của frontend trước khi build. Giá trị này được dùng chung cho canonical, Open Graph, robots và sitemap.

- Trang chủ có URL chuẩn `/`.
- Trang chi tiết dùng `/diem-den/{slug}`. Các liên kết theo UUID vẫn mở được hồ sơ và trỏ canonical về slug.
- `/login` chuyển hướng về bảng xếp hạng. Robots chặn các route `/api/`.

## Sitemap

Sitemap được tạo từ danh sách trong `src/data/contest-results.json` khi build. File XML chứa trang chủ và một URL cho mỗi điểm đến, kèm thumbnail khi có.

Sau khi triển khai, kiểm tra `/robots.txt`, `/sitemap.xml` và canonical của một trang chi tiết trên tên miền thật.
