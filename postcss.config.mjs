// Tailwind v4 sinh CSS cho trình duyệt mới (@layer, oklch, :where, @media (width >= …), translate rời…) — máy cũ như
// iPhone 6 (Safari 12) bỏ qua gần hết nên trang vỡ. Hai bước sau Tailwind thêm cách viết cũ, nhắm theo "browserslist"
// trong package.json:
//   postcss/may-cu.cjs    — tách bộ chọn lạ, :where → :is, inset, translate/scale/rotate (xem đầu tệp)
//   postcss-preset-env    — gỡ @layer, oklch/lab → rgb, :is, @media range, padding-inline…, thêm tiền tố -webkit-
import path from "node:path";

// Plugin tự viết phải ghi đường dẫn TUYỆT ĐỐI: Turbopack (mặc định của `next dev` / `next build` ở Next 16) nạp plugin bằng
// require() từ trong .next/dev/build, nên "./postcss/may-cu.cjs" không tìm thấy → mọi trang lỗi 500 "Cannot find module".
// next luôn chạy ở thư mục dự án nên process.cwd() là gốc repo; webpack cũng nhận đường dẫn tuyệt đối.
const MAY_CU = path.join(process.cwd(), "postcss", "may-cu.cjs");

const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    [MAY_CU]: {},
    "postcss-preset-env": {
      stage: 2,
      autoprefixer: { flexbox: "no-2009" },
      features: {
        "cascade-layers": true,
        // Biến màu của Tailwind (--color-*: oklch(…)) không có chỗ cho bản dự phòng → đổi hẳn sang rgb.
        "oklab-function": { preserve: false },
        "lab-function": { preserve: false },
        "is-pseudo-class": true,
        "media-query-ranges": true,
        "logical-properties-and-values": true,
        "nesting-rules": true,
        "custom-properties": false,
        // Cần thêm JS polyfill mới chạy — không dùng, bộ chọn đã được tách riêng ở may-cu.cjs.
        "focus-visible-pseudo-class": false,
        "has-pseudo-class": false,
        "focus-within-pseudo-class": false,
        "prefers-color-scheme-query": false,
        "blank-pseudo-class": false,
      },
    },
  },
};

export default config;
