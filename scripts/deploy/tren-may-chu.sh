#!/usr/bin/env bash
# Chạy TRÊN MÁY CHỦ (workflow deploy gọi qua SSH). Dùng chung cho web và API.
#
#   tren-may-chu.sh <APP_DIR> <TEN_PM2> <CONG> <DUONG_KIEM> <MA_BAN> <LENH_CHAY...>
#
# Bố cục trên máy chủ:
#   APP_DIR/releases/<mã bản>/   mỗi lần deploy một thư mục
#   APP_DIR/shared/.env          biến môi trường thật — CHỈ nằm trên máy chủ, không đi qua GitHub
#   APP_DIR/current -> releases/<mã bản đang chạy>
#
# Các bước: giải nén → npm ci → trỏ current sang bản mới → pm2 reload → gọi thử cổng.
# Gọi thử hỏng thì trỏ current về bản cũ và reload lại (tự lùi bản). Giữ 5 bản gần nhất.
set -euo pipefail

APP_DIR=$1; TEN=$2; CONG=$3; KIEM=$4; MA=$5; shift 5; LENH="$*"
BAN="$APP_DIR/releases/$MA"
GOI="/tmp/$TEN-$MA.tgz"

mkdir -p "$APP_DIR/releases" "$APP_DIR/shared"
if [ ! -f "$APP_DIR/shared/.env" ]; then
  echo "✗ Thiếu $APP_DIR/shared/.env — tạo file này trên máy chủ trước (xem docs/DEPLOY.md)." >&2
  exit 1
fi

rm -rf "$BAN" && mkdir -p "$BAN"
tar -xzf "$GOI" -C "$BAN" && rm -f "$GOI"
ln -sfn "$APP_DIR/shared/.env" "$BAN/.env"

cd "$BAN"
echo "→ npm ci"
npm ci --no-audit --no-fund --loglevel=error

CU=$(readlink "$APP_DIR/current" 2>/dev/null || true)
ln -sfn "$BAN" "$APP_DIR/current"

chay() {
  # cwd là đường dẫn symlink `current` → mỗi lần reload pm2 vào đúng bản đang trỏ.
  if pm2 describe "$TEN" >/dev/null 2>&1; then
    CWD_PM2=$(pm2 jlist | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const p=JSON.parse(s).find(x=>x.name==='$TEN');console.log(p?.pm2_env?.pm_cwd||'')})")
    if [ "$CWD_PM2" != "$APP_DIR/current" ]; then
      echo "→ Tiến trình $TEN đang chạy ở $CWD_PM2 — chuyển sang $APP_DIR/current (chỉ lần đầu, ngắt vài giây)"
      pm2 delete "$TEN"
      PORT=$CONG pm2 start bash --name "$TEN" --cwd "$APP_DIR/current" -- -c "$LENH"
    else
      PORT=$CONG pm2 reload "$TEN" --update-env
    fi
  else
    PORT=$CONG pm2 start bash --name "$TEN" --cwd "$APP_DIR/current" -- -c "$LENH"
  fi
  pm2 save >/dev/null
}

kiem() {
  for i in $(seq 1 30); do
    MA_HTTP=$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$CONG$KIEM" || true)
    if [ "${MA_HTTP:0:1}" = "2" ] || [ "${MA_HTTP:0:1}" = "3" ]; then echo "✓ $KIEM trả $MA_HTTP"; return 0; fi
    sleep 2
  done
  echo "✗ $KIEM không trả 2xx/3xx sau 60 giây (mã cuối: $MA_HTTP)" >&2
  return 1
}

chay
if ! kiem; then
  pm2 logs "$TEN" --lines 40 --nostream || true
  if [ -n "$CU" ] && [ -d "$CU" ]; then
    echo "↩ Lùi về bản cũ: $CU"
    ln -sfn "$CU" "$APP_DIR/current"
    chay
    kiem || true
  fi
  exit 1
fi

# Dọn bản cũ, giữ 5 bản mới nhất (không bao giờ xoá bản đang chạy).
ls -1dt "$APP_DIR"/releases/*/ | tail -n +6 | while read -r d; do
  [ "$(readlink -f "$d")" = "$(readlink -f "$APP_DIR/current")" ] || rm -rf "$d"
done
echo "✓ Đã deploy $MA"
