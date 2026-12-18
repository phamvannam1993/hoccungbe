// Plugin PostCSS chạy TRƯỚC postcss-preset-env (sau Tailwind) — giữ thứ tự ưu tiên của @layer cho các file CSS RIÊNG
// (*.module.css, khoa-hoc-iq.css…) sau khi preset-env "gỡ @layer" (cascade-layers, bật cho máy cũ ở PR #35).
//
// Vì sao: preset-env thay @layer bằng :not(#\#) lặp lại trong file có Tailwind (globals.css):
//   lớp base (preflight) = 2, utilities = 4, CSS tự viết ngoài @layer = 5.
// File CSS riêng được biên dịch tách rời nên KHÔNG được nâng (= 0) → thua cả preflight: nút mất màu chữ, chữ đậm,
// bo góc (`button { color: inherit; font: inherit; border-radius: 0 }`), phần tử mất margin / padding (`* { margin: 0 }`).
// Có @layer thật thì CSS ngoài @layer luôn thắng mọi lớp của Tailwind.
//
// Plugin này nâng luật trong file KHÔNG có Tailwind (không có banner "/*! tailwindcss") lên đúng mức tương ứng rồi gỡ
// @layer của file đó (preset-env không còn gì để gỡ; nó chạy sau nên không biết luật nào từng thuộc lớp nào):
//   ngoài @layer → 5; @layer components → 3 (vẫn thua tiện ích, vd .khv-btn-buy + px-6); base → 2; utilities → 4.
// Đổi số lớp / thứ tự @layer của Tailwind thì xem lại các mức (đếm :not(#\#) trong CSS build của globals.css).

const MUC = { ngoai: 5, base: 2, components: 3, utilities: 4 };
const NANG = ':not(#\\#)';

/** Vị trí chèn: trước pseudo-element (::x, :before…) ở tầng ngoài cùng, không thì cuối bộ chọn. */
function viTriChen(sel) {
  let sau = 0;
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i];
    if (c === '(') sau++;
    else if (c === ')') sau--;
    else if (sau === 0 && c === ':') {
      if (sel[i + 1] === ':') return i;
      if (/^:(before|after|first-line|first-letter)\b/.test(sel.slice(i))) return i;
    }
  }
  return sel.length;
}

function nang(rule, muc) {
  if (!muc) return;
  const them = NANG.repeat(muc);
  rule.selectors = rule.selectors.map((s) => {
    const i = viTriChen(s);
    return s.slice(0, i) + them + s.slice(i);
  });
}

function trongKeyframes(node) {
  for (let p = node.parent; p; p = p.parent) if (p.type === 'atrule' && /keyframes$/i.test(p.name)) return true;
  return false;
}

function trongRule(node) {
  for (let p = node.parent; p; p = p.parent) if (p.type === 'rule') return true;
  return false;
}

function lopCua(node) {
  for (let p = node.parent; p; p = p.parent) if (p.type === 'atrule' && p.name === 'layer') return p.params.trim();
  return null;
}

module.exports = () => ({
  postcssPlugin: 'lop-rieng',
  Once(root) {
    if (root.toString().includes('/*! tailwindcss')) return; // file Tailwind: preset-env tự xử lý @layer
    root.walkRules((rule) => {
      // Luật lồng (nesting) ăn theo bộ chọn cha khi preset-env bung ra — chỉ nâng luật tầng ngoài.
      if (trongKeyframes(rule) || trongRule(rule)) return;
      const lop = lopCua(rule);
      nang(rule, lop === null ? MUC.ngoai : MUC[lop] ?? MUC.components);
    });
    // Gỡ @layer còn sót (đã thay bằng mức ưu tiên ở trên).
    root.walkAtRules('layer', (at) => {
      if (at.nodes) at.replaceWith(at.nodes);
      else at.remove();
    });
  },
});
module.exports.postcss = true;
