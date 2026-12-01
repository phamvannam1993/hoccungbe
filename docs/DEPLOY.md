# CI/CD — web Bé Hay Học (Next.js)

## Đang có gì

| Workflow | Chạy khi | Làm gì |
|---|---|---|
| `CI` (`.github/workflows/ci.yml`) | mỗi PR, mỗi lần đẩy lên `feat/release_16102026` | `npm ci` → `tsc` → các script `kiem:*` (toán, tư duy, IPA, đánh vần, luyện viết) → `next build` |
| `Deploy` (`.github/workflows/deploy.yml`) | đẩy lên `feat/release_16102026`, hoặc bấm **Run workflow** | build trên GitHub → gửi gói lên máy chủ qua SSH → `npm ci` → đổi bản → `pm2 reload` → gọi thử `/` → hỏng thì **tự lùi về bản cũ** |

Chưa điền secrets thì `Deploy` chỉ build rồi dừng (có ghi chú), không báo lỗi.

## Cài một lần trên máy chủ

1. Máy chủ cần `node` 22, `npm`, `pm2`, `curl`, `tar`. Cho pm2 tự bật lại khi máy chủ khởi động lại (chạy một lần):
   ```bash
   pm2 startup        # in ra một lệnh sudo — chạy đúng lệnh đó
   ```
   Mỗi lần deploy, script đã `pm2 save` nên danh sách tiến trình luôn được nhớ.
2. Tạo thư mục và đưa file môi trường thật vào (file này **không** đi qua GitHub):
   ```bash
   sudo mkdir -p /var/www/behayhoc-web/shared && sudo chown $USER /var/www/behayhoc-web -R
   cp /đường/dẫn/.env-đang-chạy /var/www/behayhoc-web/shared/.env
   ```
3. Tạo khoá SSH riêng cho deploy (không dùng khoá cá nhân):
   ```bash
   ssh-keygen -t ed25519 -N "" -f ~/deploy_behayhoc -C "github-actions-deploy"
   cat ~/deploy_behayhoc.pub >> ~/.ssh/authorized_keys
   ssh-keyscan -p 22 localhost   # lấy dòng để điền DEPLOY_KNOWN_HOSTS (thay localhost bằng IP/tên máy)
   ```
4. GitHub → repo → **Settings → Environments → New environment** tên `production`
   (bật *Required reviewers* nếu muốn duyệt tay trước mỗi lần deploy).

## Điền vào environment `production`

**Secrets**

| Tên | Giá trị |
|---|---|
| `DEPLOY_SSH_HOST` | IP/tên máy chủ |
| `DEPLOY_SSH_USER` | user SSH (user chạy pm2) |
| `DEPLOY_SSH_KEY` | nội dung file `~/deploy_behayhoc` (khoá riêng) |
| `DEPLOY_KNOWN_HOSTS` | dòng từ `ssh-keyscan` (nên điền, tránh giả mạo máy chủ) |
| `DEPLOY_SSH_PORT` | tuỳ chọn, mặc định 22 |

**Variables**

| Tên | Mặc định | Ghi chú |
|---|---|---|
| `DEPLOY_APP_DIR` | `/var/www/behayhoc-web` | thư mục chứa `releases/`, `shared/`, `current` |
| `DEPLOY_PM2_NAME` | `behayhoc-web` | **đặt đúng tên tiến trình pm2 đang chạy** (`pm2 ls`) — khác tên thì bản mới sẽ tranh cổng với bản cũ |
| `DEPLOY_APP_PORT` | `3000` | cổng nginx đang trỏ tới |
| `NEXT_PUBLIC_API_URL` | `https://api.behayhoc.com` | gắn vào bản build; đặt ở Variables của **repo** để CI dùng chung |

## Lần deploy đầu tiên

Tiến trình pm2 cũ (deploy tay) đang chạy ở thư mục khác → lần đầu script sẽ xoá tiến trình đó và chạy lại từ `/var/www/behayhoc-web/current` (ngắt vài giây). Từ lần sau chỉ `pm2 reload`.
Nên chạy lần đầu bằng **Actions → Deploy → Run workflow** lúc ít người dùng và xem log.

## Lùi bản bằng tay

```bash
ls -t /var/www/behayhoc-web/releases            # 5 bản gần nhất
ln -sfn /var/www/behayhoc-web/releases/<bản> /var/www/behayhoc-web/current && pm2 reload behayhoc-web
```

Lệnh chạy app: `npm start` (cwd = `/var/www/behayhoc-web/current`, `.env` = symlink tới `shared/.env`).
