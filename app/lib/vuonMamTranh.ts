// Tranh nét cho trò "Tô màu tranh" của Vườn Mầm (lĩnh vực Thẩm mỹ). Mỗi tranh là các VÙNG tô được (bé chạm để đổ màu)
// cộng vài NÉT trang trí không tô (mắt, dây bóng…). Toạ độ trong khung 200×200. Vẽ tay bằng hình cơ bản, không lấy ảnh ngoài.

export type HinhSvg =
  | { k: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { k: 'circle'; cx: number; cy: number; r: number }
  | { k: 'rect'; x: number; y: number; w: number; h: number; rx?: number }
  | { k: 'polygon'; points: string }
  | { k: 'path'; d: string };

export type Tranh = { ma: string; ten: string; vung: (HinhSvg & { id: string; goiY: string })[]; net?: (HinhSvg & { to?: boolean })[] };

export const TRANH: Tranh[] = [
  {
    ma: 'ca', ten: 'chú cá',
    vung: [
      { id: 'duoi', k: 'polygon', points: '150,100 192,62 192,138', goiY: '#f97316' },
      { id: 'vay-tren', k: 'polygon', points: '78,66 108,38 122,68', goiY: '#facc15' },
      { id: 'vay-duoi', k: 'polygon', points: '86,134 104,160 116,132', goiY: '#facc15' },
      { id: 'than', k: 'ellipse', cx: 96, cy: 100, rx: 60, ry: 38, goiY: '#3b82f6' },
      { id: 'bong-1', k: 'circle', cx: 34, cy: 46, r: 11, goiY: '#bae6fd' },
      { id: 'bong-2', k: 'circle', cx: 22, cy: 78, r: 7, goiY: '#bae6fd' },
      { id: 'rong', k: 'path', d: 'M20 196 C 30 160, 10 150, 26 120 L 34 122 C 22 150, 40 160, 30 196 Z', goiY: '#22c55e' },
    ],
    net: [{ k: 'circle', cx: 66, cy: 92, r: 6, to: true }, { k: 'path', d: 'M120 78 C 130 95, 130 105, 120 122' }],
  },
  {
    ma: 'nha', ten: 'ngôi nhà',
    vung: [
      { id: 'troi', k: 'rect', x: 0, y: 0, w: 200, h: 180, goiY: '#bae6fd' },
      { id: 'mat-troi', k: 'circle', cx: 168, cy: 34, r: 18, goiY: '#facc15' },
      { id: 'ong-khoi', k: 'rect', x: 126, y: 56, w: 16, h: 34, goiY: '#92400e' },
      { id: 'tuong', k: 'rect', x: 50, y: 100, w: 100, h: 80, goiY: '#fde68a' },
      { id: 'mai', k: 'polygon', points: '38,106 100,48 162,106', goiY: '#ef4444' },
      { id: 'cua', k: 'rect', x: 88, y: 134, w: 24, h: 46, rx: 3, goiY: '#92400e' },
      { id: 'cua-so-1', k: 'rect', x: 60, y: 116, w: 20, h: 20, goiY: '#3b82f6' },
      { id: 'cua-so-2', k: 'rect', x: 120, y: 116, w: 20, h: 20, goiY: '#3b82f6' },
      { id: 'co', k: 'rect', x: 0, y: 180, w: 200, h: 20, goiY: '#22c55e' },
    ],
    net: [{ k: 'circle', cx: 106, cy: 158, r: 2.5, to: true }],
  },
  {
    ma: 'hoa', ten: 'bông hoa',
    vung: [
      { id: 'canh-1', k: 'ellipse', cx: 100, cy: 48, rx: 16, ry: 24, goiY: '#f472b6' },
      { id: 'canh-2', k: 'ellipse', cx: 132, cy: 74, rx: 24, ry: 16, goiY: '#f472b6' },
      { id: 'canh-3', k: 'ellipse', cx: 118, cy: 110, rx: 18, ry: 22, goiY: '#f472b6' },
      { id: 'canh-4', k: 'ellipse', cx: 82, cy: 110, rx: 18, ry: 22, goiY: '#f472b6' },
      { id: 'canh-5', k: 'ellipse', cx: 68, cy: 74, rx: 24, ry: 16, goiY: '#f472b6' },
      { id: 'nhuy', k: 'circle', cx: 100, cy: 82, r: 18, goiY: '#facc15' },
      { id: 'than', k: 'rect', x: 96, y: 126, w: 8, h: 46, goiY: '#22c55e' },
      { id: 'la', k: 'path', d: 'M104 150 C 128 132, 150 140, 156 150 C 140 162, 120 160, 104 156 Z', goiY: '#22c55e' },
      { id: 'chau', k: 'polygon', points: '66,170 134,170 124,198 76,198', goiY: '#f97316' },
    ],
  },
  {
    ma: 'bong-bay', ten: 'chùm bóng bay',
    vung: [
      { id: 'bong-1', k: 'ellipse', cx: 62, cy: 62, rx: 30, ry: 36, goiY: '#ef4444' },
      { id: 'bong-2', k: 'ellipse', cx: 138, cy: 62, rx: 30, ry: 36, goiY: '#3b82f6' },
      { id: 'bong-3', k: 'ellipse', cx: 100, cy: 44, rx: 30, ry: 36, goiY: '#facc15' },
      { id: 'no', k: 'path', d: 'M86 168 L 100 176 L 114 168 L 114 190 L 100 182 L 86 190 Z', goiY: '#a855f7' },
    ],
    net: [{ k: 'path', d: 'M62 98 L 100 176' }, { k: 'path', d: 'M138 98 L 100 176' }, { k: 'path', d: 'M100 80 L 100 176' }],
  },
  {
    ma: 'o-to', ten: 'chiếc ô tô',
    vung: [
      { id: 'mui', k: 'polygon', points: '58,100 80,66 132,66 152,100', goiY: '#ef4444' },
      { id: 'kinh-1', k: 'polygon', points: '72,98 86,74 104,74 104,98', goiY: '#bae6fd' },
      { id: 'kinh-2', k: 'polygon', points: '110,98 110,74 128,74 142,98', goiY: '#bae6fd' },
      { id: 'than', k: 'rect', x: 26, y: 98, w: 150, h: 46, rx: 12, goiY: '#ef4444' },
      { id: 'den', k: 'circle', cx: 168, cy: 112, r: 6, goiY: '#facc15' },
      { id: 'banh-1', k: 'circle', cx: 64, cy: 146, r: 18, goiY: '#111827' },
      { id: 'banh-2', k: 'circle', cx: 140, cy: 146, r: 18, goiY: '#111827' },
      { id: 'duong', k: 'rect', x: 0, y: 166, w: 200, h: 34, goiY: '#94a3b8' },
    ],
    net: [{ k: 'circle', cx: 64, cy: 146, r: 6 }, { k: 'circle', cx: 140, cy: 146, r: 6 }, { k: 'path', d: 'M104 104 L 104 136' }],
  },
  {
    ma: 'mat-troi', ten: 'ông mặt trời',
    vung: [
      { id: 'troi', k: 'rect', x: 0, y: 0, w: 200, h: 200, goiY: '#bae6fd' },
      { id: 'tia-1', k: 'polygon', points: '100,10 92,36 108,36', goiY: '#f97316' },
      { id: 'tia-2', k: 'polygon', points: '100,170 92,144 108,144', goiY: '#f97316' },
      { id: 'tia-3', k: 'polygon', points: '20,90 46,82 46,98', goiY: '#f97316' },
      { id: 'tia-4', k: 'polygon', points: '180,90 154,82 154,98', goiY: '#f97316' },
      { id: 'mat-troi', k: 'circle', cx: 100, cy: 90, r: 44, goiY: '#facc15' },
      { id: 'may', k: 'path', d: 'M120 176 C 106 176, 106 158, 122 158 C 124 144, 146 142, 152 154 C 168 150, 178 166, 166 176 Z', goiY: '#ffffff' },
    ],
    net: [{ k: 'circle', cx: 84, cy: 82, r: 5, to: true }, { k: 'circle', cx: 116, cy: 82, r: 5, to: true }, { k: 'path', d: 'M82 104 C 92 116, 108 116, 118 104' }],
  },
];

export const tranhTheoMa = (ma: string) => TRANH.find((t) => t.ma === ma);
