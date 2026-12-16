// Plugin PostCSS chạy NGAY SAU Tailwind v4, trước postcss-preset-env — thêm cách viết cũ để máy cũ (iPhone 6 / Safari 12,
// Android WebView / Chrome cũ) vẫn hiện đúng giao diện. Máy mới không bị ảnh hưởng.
//
// 1. Tách danh sách bộ chọn có bộ chọn máy cũ không hiểu (::backdrop, ::file-selector-button, :focus-visible, :has()…):
//    trình duyệt gặp MỘT bộ chọn lạ là bỏ CẢ luật — preflight của Tailwind (`*, ::before, ::backdrop, ::file-selector-button
//    { box-sizing… }`) và giá trị mặc định các biến --tw-* mất sạch trên Safari 12.
// 2. :where(X) → :is(X) — Safari < 14 không có :where; preset-env tách :is thành bộ chọn thường. Độ ưu tiên tăng nhẹ.
// 3. inset → thêm top / right / bottom / left (Safari < 14.1 không có inset).
// 4. translate / scale / rotate viết rời (Safari < 14.1) → thêm transform tương đương trong @supports not (translate: 0).
//    Mỗi luật chỉ dựng transform của chính nó: phần tử vừa dịch vừa phóng thì máy cũ chỉ giữ một hiệu ứng — chấp nhận.

const NGUY_HIEM = /::backdrop|::file-selector-button|:focus-visible|:has\(|:-moz-|::-moz-|::marker|:user-(in)?valid|:popover-open|::details-content|:open\b|::picker|:autofill/;

/** Tách chuỗi theo dấu phân cách ở tầng ngoài cùng (bỏ qua phần trong ngoặc). */
function tach(s, sep) {
  const out = [];
  let sau = 0;
  let cur = '';
  for (const c of s) {
    if (c === '(') sau++;
    else if (c === ')') sau--;
    if (sau === 0 && (sep === ' ' ? /\s/.test(c) : c === sep)) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

/**
 * Biến khai ngay trong luật thì thay bằng giá trị (scale 110% phải đổi thành 1.1 — Safari 12 không nhận % trong scale()).
 * Biến của luật khác (trục còn lại: -translate-x-1/2 + -translate-y-1/2) giữ var(--x, mặc định) để hai class cộng dồn.
 */
function thayBien(val, rule, macDinh) {
  return val.replace(/var\((--[\w-]+)(?:,\s*([^)]*))?\)/g, (m, ten, du) => {
    let v = null;
    rule.each((d) => d.type === 'decl' && d.prop === ten && (v = d.value));
    return v ?? `var(${ten}, ${du && du.trim() ? du : macDinh})`;
  });
}
const soPhanTram = (v) => v.replace(/(-?[\d.]+)%/g, (m, n) => String(+n / 100));

function bienDoi(decl, rule) {
  const p = decl.prop;
  const v = decl.value.trim();
  if (v === 'none') return 'none';
  if (p === 'translate') {
    const [x, y = '0', z] = tach(thayBien(v, rule, '0'), ' ');
    return z ? `translate3d(${x}, ${y}, ${z})` : `translate(${x}, ${y})`;
  }
  if (p === 'scale') {
    const [x, y = x] = tach(soPhanTram(thayBien(v, rule, '1')), ' ');
    return `scale(${x}, ${y})`;
  }
  if (p === 'rotate') {
    const ds = tach(thayBien(v, rule, '0deg'), ' ');
    return ds.length === 1 ? `rotate(${ds[0]})` : null;
  }
  return null;
}

module.exports = () => ({
  postcssPlugin: 'may-cu',
  Once(root, { AtRule }) {
    root.walkRules((rule) => {
      if (rule.parent && rule.parent.type === 'atrule' && /keyframes$/i.test(rule.parent.name)) return;

      // 2. :where → :is
      if (rule.selector.includes(':where(')) rule.selector = rule.selector.replace(/:where\(/g, ':is(');

      // 1. Tách bộ chọn lạ ra luật riêng
      const ds = tach(rule.selector, ',');
      if (ds.length > 1 && ds.some((s) => NGUY_HIEM.test(s))) {
        const an = ds.filter((s) => !NGUY_HIEM.test(s));
        const la = ds.filter((s) => NGUY_HIEM.test(s));
        let sau = rule;
        for (const s of la) {
          const r = rule.clone({ selector: s });
          sau.after(r);
          sau = r;
        }
        if (an.length) rule.selector = an.join(',');
        else rule.remove();
      }
    });

    root.walkDecls((decl) => {
      const rule = decl.parent;
      if (!rule || rule.type !== 'rule') return;

      // 3. inset
      if (decl.prop === 'inset') {
        const [t, r = t, b = t, l = r] = tach(decl.value, ' ');
        decl.cloneBefore({ prop: 'top', value: t });
        decl.cloneBefore({ prop: 'right', value: r });
        decl.cloneBefore({ prop: 'bottom', value: b });
        decl.cloneBefore({ prop: 'left', value: l });
      }

      // 4. translate / scale / rotate
      if (decl.prop === 'translate' || decl.prop === 'scale' || decl.prop === 'rotate') {
        const tf = bienDoi(decl, rule);
        if (!tf) return;
        const bocNgoai = new AtRule({ name: 'supports', params: `not (${decl.prop}: none)` });
        bocNgoai.append(rule.clone({ nodes: [] }).append({ prop: 'transform', value: tf }));
        // chèn sau luật gốc (lần lượt theo thứ tự)
        let sau = rule;
        while (sau.next() && sau.next().type === 'atrule' && sau.next().params && sau.next().params.startsWith('not (') && sau.next().name === 'supports') sau = sau.next();
        sau.after(bocNgoai);
      }
    });
  },
});
module.exports.postcss = true;
