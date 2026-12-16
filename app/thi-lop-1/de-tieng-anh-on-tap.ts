// Đề ôn tập cuối học kì 1 – Tiếng Anh lớp 1 (Global Success 1), theo đề cương ôn tập của nhà trường
// (Unit 1–7, chỉ đọc – viết, 9 dạng bài như "PRACTICE TEST" của đề cương). Quy tắc: scripts/ta-de/QUY-TAC-DE.md.
//
// Phạm vi (đề cương): U1 ball, bike, book, Bill – Bb – Hi, I'm… / Bye, …; U2 cake, car, cat, cup – Cc – I have a…;
// U3 apple, bag, can, hat – Aa – This is my… / There's an apple.; U4 desk, dog, door, duck – Dd – This is a…;
// U5 chicken, chips, fish, milk – Ii – I like…; U6 bell, pen, pencil, red – Ee – It's a red…;
// U7 garden, gate, girl, goat – Gg – There's a…  (horse, head… của Unit 8 chỉ làm phương án nhiễu).
// Tranh có cho: ball, bike, book, car, cat, cup, apple, desk, dog, door, duck, chicken (thịt gà), fish, goat, bag, bell,
// cake, garden, gate, hat, milk, pen, pencil (kho ảnh, cập nhật bằng scripts/ta-de/cap-nhat-kho-anh.ts).
// Từ không có tranh (can, chips, red, girl) dùng ở dạng chữ, khi là đáp án thì kèm gợi ý nghĩa tiếng Việt.
// "It's a red …" chỉ gắn tranh đỏ (cup, apple, bike); bell vàng, pen xanh, pencil vàng → dùng câu "It's a …" kèm tranh.
// Tranh desk có sẵn táo, sách, bút chì, cặp → không đặt các từ đó làm phương án nhiễu bên tranh desk.
//
// Đề 1 bám đề mẫu của đề cương, đã sửa: bài 2 câu 4 "f / e" (f chưa học) → tranh car "c / e"; bài 3 câu 3 tranh món ăn
// không rõ → tranh cup với câu "I have a cake." (✗); bài 4 câu 4 đáp án horse (Unit 8) → tranh duck; bài 5
// "c-h-i-c-k-e-n" chưa xáo → xáo lại; bài 6, 9 trùng câu "I like fish." / "I have a cup." → đổi câu;
// tranh girl / hat / bag / gate / pen / bell (không có trong kho ảnh) → đổi tranh hoặc gợi ý tiếng Việt.
import type { RawBai, RawBlock, RawPhieu } from './kieu';
import { anh, B, ch, chonTranh, coAnh, deTA, dien, mc, noi, text } from './ta';

const PHAN = { 0: 'READING AND WRITING (10 points)' };
const CHUNG = { lop: 1, ki: 'on-tap-hk1' as const, units: 'Unit 1–7', thoiGian: 30, phan: PHAN };

/** Một dòng như bảng của đề cương: tranh bên trái (nếu có), câu bên phải. */
const hang = (tu: string | null, blocks: RawBlock[]): RawBlock => ({
  t: 'row',
  widths: ['1fr', '4fr'],
  cols: [tu ? [{ t: 'img', src: anh(tu), w: 72 }] : [], blocks],
});
/** Đánh dấu ✓ (đúng) / ✗ (sai) — luôn in theo thứ tự ✓ / ✗. */
const dx = (dung: boolean) => (dung ? ch('✓', ['✗'], 0) : ch('✗', ['✓'], 1));

/** [tranh, từ đúng, từ sai, vị trí từ đúng (0/1)] */
type ChonTu = [string, string, string, number];
const theTu = (ds: ChonTu[]): RawBlock => ({
  t: 'cards',
  cols: 4,
  items: ds.map(([h, d, s, v], i) => ({ img: anh(h), word: `${i + 1}. ${ch(d, [s], v)}` })),
});

const T = {
  b1: '1. Look and tick (✓) the correct word. (Nhìn tranh và đánh dấu ✓ vào từ đúng.) (1.25 points)',
  b2: '2. Look and circle the first letter. (Nhìn tranh và khoanh tròn chữ cái đầu đúng.) (1.25 points)',
  b3: '3. Read and tick (✓) or cross (✗). (Đọc câu, nhìn tranh: đúng đánh dấu ✓, sai đánh dấu ✗.) (1 point)',
  b4: '4. Read and choose. (Đọc và khoanh tròn đáp án đúng nhất.) (1.25 points)',
  b5: '5. Reorder the letters. (Sắp xếp các chữ cái thành từ đúng.) (1.25 points)',
  b6: '6. Read and match. (Đọc câu và nối với tranh tương ứng.) (1 point)',
  b7: '7. Look and circle. (Nhìn tranh và khoanh tròn từ đúng.) (1 point)',
  b8: '8. Look and complete the sentences. (Nhìn tranh hoặc gợi ý, viết từ còn thiếu để hoàn thành câu.) (1 point)',
  b9: '9. Read and circle. (Đọc câu và khoanh tròn tranh đúng.) (1 point)',
};

type De = {
  so: number;
  mota: string;
  /** 1. Look and tick: [tranh, từ đúng, từ sai, vị trí] */
  b1: ChonTu[];
  /** 2. Chữ cái đầu: [tranh, chữ đúng, chữ sai, vị trí] */
  b2: ChonTu[];
  /** 3. ✓/✗: [tranh, câu, đúng?] */
  b3: [string, string, boolean][];
  /** 4. Chọn A/B/C/D: [tranh | null, câu (có ____ và gợi ý nếu không tranh), 4 phương án, thứ tự đáp án đúng] */
  b4: [string | null, string, string[], number][];
  /** 5. Sắp xếp chữ cái: [chữ đã xáo, từ, tranh | null, nghĩa (khi không tranh)] */
  b5: [string, string, string | null, string?][];
  /** 6. Nối: 3 câu, 3 tranh, cap[i] = tranh của câu i */
  b6: { cau: string[]; tranh: string[]; cap: number[] };
  /** 7. Look and circle: [tranh, từ đúng, từ sai, vị trí] */
  b7: ChonTu[];
  /** 8. Hoàn thành câu: [tranh | null, trước chỗ trống, từ, gợi ý tiếng Việt khi không tranh] */
  b8: [string | null, string, string, string?][];
  /** 9. Đọc chọn 1 trong 2 tranh: [câu, [tranh A, tranh B], thứ tự đúng] */
  b9: [string, [string, string], number][];
};

/** Gợi ý nghĩa tiếng Việt cuối câu: "There's a ____. (cái cổng)". */
const GOI_Y = /\s*\([^)]*\)$/;
/** Từ `tu` đã có ảnh trong kho thì dùng tranh — trừ câu nói màu đỏ (tranh trong kho không chắc màu đỏ). */
const tranhCho = (tu: string, cau: string) => (coAnh(tu) && !/\bred\b/.test(cau) ? tu : null);

const lamDe = (d: De): RawPhieu => {
  const bai: RawBai[] = [
    B(T.b1, [theTu(d.b1)], 1.25),
    B(T.b2, [theTu(d.b2)], 1.25),
    B(T.b3, d.b3.map(([h, c, dung], i) => hang(h, [text(`${i + 1}. ${c}   ${dx(dung)}`)])), 1),
    B(
      T.b4,
      d.b4.map(([h, c, opts, dung], i) => {
        // Câu đang chỉ có gợi ý tiếng Việt "(…)" mà từ đáp án đã có ảnh → tự đổi sang tranh, bỏ gợi ý.
        const tu = !h && GOI_Y.test(c) ? tranhCho(opts[dung], c) : null;
        return hang(h ?? tu, [mc(`${i + 1}. ${tu ? c.replace(GOI_Y, '') : c}`, opts, dung)]);
      }),
      1.25,
    ),
    B(
      T.b5,
      d.b5.map(([xao, tu, h, nghia], i) => {
        const hinh = h ?? tranhCho(tu, '');
        return hang(hinh, [text(`${i + 1}. ${xao}${nghia && !hinh ? ` (${nghia})` : ''}  →  ${dien(tu)}`)]);
      }),
      1.25,
    ),
    B(T.b6, [noi(d.b6.cau.map((c, i) => `${i + 1}. ${c}`), d.b6.tranh.map((h) => ({ img: anh(h) })), d.b6.cap)], 1),
    B(T.b7, [theTu(d.b7)], 1),
    B(
      T.b8,
      d.b8.map(([h, truoc, tu, goiY], i) => {
        const hinh = h ?? tranhCho(tu, truoc);
        return hang(hinh, [text(`${i + 1}. ${truoc} ${dien(tu)}.${goiY && !hinh ? ` (${goiY})` : ''}`)]);
      }),
      1,
    ),
    B(
      T.b9,
      d.b9.flatMap(([c, tranh, dung], i) => chonTranh(`${i + 1}. ${c}`, tranh, dung)),
      1,
    ),
  ];
  return deTA({ ...CHUNG, so: d.so, mota: d.mota, bai });
};

const MOTA = (so: number, them: string) =>
  `Đề ôn tập cuối học kì 1 Tiếng Anh 1 Global Success theo đề cương (Unit 1–7), đề ${so}: nhìn tranh chọn từ, khoanh chữ cái đầu, đọc câu đánh dấu ✓/✗, chọn đáp án đúng, sắp xếp chữ cái, nối câu với tranh, khoanh từ, hoàn thành câu, đọc câu chọn tranh — ${them}`;

const DE: De[] = [
  {
    so: 1,
    mota: MOTA(1, 'bám sát đề luyện mẫu của đề cương (đã sửa các chỗ chưa chuẩn).'),
    b1: [['ball', 'ball', 'gate', 0], ['goat', 'goat', 'girl', 1], ['apple', 'apple', 'hat', 0], ['cup', 'cup', 'milk', 1]],
    b2: [['goat', 'g', 'd', 1], ['dog', 'd', 'c', 0], ['book', 'b', 'g', 1], ['car', 'c', 'e', 0]],
    b3: [['dog', 'This is a dog.', true], ['book', 'I have a book.', true], ['cup', 'I have a cake.', false]],
    b4: [
      [null, "____, I'm Bill.", ['Bye', 'Hi', 'Bill', 'Ba'], 1],
      ['car', 'I have a ____.', ['chicken', 'fish', 'hat', 'car'], 3],
      [null, "There's a ____. (cái cổng)", ['can', 'goat', 'gate', 'cat'], 2],
      ['duck', 'This is a ____.', ['horse', 'cat', 'duck', 'head'], 2],
    ],
    b5: [['c - t - a', 'cat', 'cat'], ['n - p - e', 'pen', 'pen'], ['c - k - i - h - n - e - c', 'chicken', 'chicken'], ['t - a - h', 'hat', 'hat']],
    b6: { cau: ["It's a red bike.", 'I like fish.', 'I have a cup.'], tranh: ['cup', 'bike', 'fish'], cap: [1, 2, 0] },
    b7: [['door', 'door', 'dog', 1], ['goat', 'goat', 'gate', 0], ['book', 'book', 'bag', 0], ['duck', 'duck', 'goat', 1]],
    b8: [['bell', "It's a", 'bell'], ['bag', 'This is my', 'bag'], ['cat', 'I have a', 'cat']],
    b9: [['This is a desk.', ['door', 'desk'], 1], ['I like chicken.', ['fish', 'chicken'], 1], ["There's an apple.", ['apple', 'ball'], 0]],
  },
  {
    so: 2,
    mota: MOTA(2, 'bé có xe đạp, cốc đỏ, khu vườn có cổng.'),
    b1: [['dog', 'dog', 'duck', 0], ['bike', 'bike', 'book', 1], ['fish', 'fish', 'milk', 0], ['car', 'car', 'cat', 1]],
    b2: [['cup', 'c', 'g', 0], ['apple', 'a', 'e', 1], ['door', 'd', 'b', 1], ['ball', 'b', 'd', 0]],
    b3: [['cat', 'I have a cat.', true], ['goat', "There's a dog.", false], ['apple', "It's a red apple.", true]],
    b4: [
      [null, 'Bye, ____.', ['Hi', 'cat', 'Mai', 'red'], 2],
      ['cup', "It's a red ____.", ['hat', 'door', 'cup', 'goat'], 2],
      ['hat', 'This is my ____.', ['bag', 'can', 'pen', 'hat'], 3],
      ['chicken', 'I like ____.', ['chicken', 'desk', 'bell', 'gate'], 0],
    ],
    b5: [['k - o - b - o', 'book', 'book'], ['g - a - b', 'bag', 'bag'], ['k - s - e - d', 'desk', 'desk'], ['l - i - k - m', 'milk', 'milk']],
    b6: { cau: ['This is a duck.', 'I have a ball.', "There's a goat."], tranh: ['goat', 'duck', 'ball'], cap: [1, 2, 0] },
    b7: [['cat', 'cat', 'cake', 0], ['door', 'door', 'desk', 1], ['apple', 'apple', 'bag', 1], ['cup', 'cup', 'can', 0]],
    b8: [['car', 'I have a', 'car'], ['gate', "There's a", 'gate'], ['pencil', "It's a", 'pencil']],
    b9: [['This is a dog.', ['duck', 'dog'], 1], ['I like fish.', ['chicken', 'fish'], 1], ['I have a bike.', ['bike', 'car'], 0]],
  },
  {
    so: 3,
    mota: MOTA(3, 'chú dê, quả bóng, bút mực màu đỏ, khu vườn.'),
    b1: [['cup', 'cup', 'cake', 1], ['goat', 'goat', 'girl', 0], ['book', 'book', 'bell', 0], ['duck', 'duck', 'dog', 1]],
    b2: [['cat', 'c', 'a', 0], ['desk', 'd', 'g', 1], ['bike', 'b', 'd', 1], ['goat', 'g', 'c', 0]],
    b3: [['chicken', 'I like chicken.', true], ['door', 'This is a desk.', false], ['ball', 'This is my ball.', true]],
    b4: [
      ['dog', 'I have a ____.', ['cat', 'duck', 'dog', 'bag'], 2],
      [null, "____, I'm Lucy.", ['Ben', 'Bye', 'Hi', 'bag'], 2],
      ['milk', 'I like ____.', ['desk', 'door', 'goat', 'milk'], 3],
      ['bike', 'This is my ____.', ['ball', 'bike', 'bag', 'book'], 1],
    ],
    b5: [['a - c - n', 'can', null, 'lon nước'], ['t - c - a', 'cat', 'cat'], ['t - o - g - a', 'goat', 'goat'], ['l - l - e - b', 'bell', 'bell']],
    b6: { cau: ['I have a car.', "It's a red cup.", 'This is a dog.'], tranh: ['cup', 'dog', 'car'], cap: [2, 0, 1] },
    b7: [['fish', 'fish', 'chips', 0], ['door', 'door', 'duck', 1], ['apple', 'apple', 'hat', 0], ['ball', 'ball', 'bell', 1]],
    b8: [['desk', 'This is a', 'desk'], ['pen', "It's a", 'pen'], ['garden', "There's a", 'garden']],
    b9: [["There's a duck.", ['chicken', 'duck'], 1], ['I have a book.', ['book', 'cup'], 0], ["It's a red apple.", ['ball', 'apple'], 1]],
  },
  {
    so: 4,
    mota: MOTA(4, 'bàn học, con mèo, cái chuông đỏ, cổng vườn.'),
    b1: [['chicken', 'chicken', 'chips', 1], ['desk', 'desk', 'door', 0], ['cat', 'cat', 'can', 0], ['ball', 'ball', 'bike', 1]],
    b2: [['duck', 'd', 'b', 0], ['cup', 'c', 'a', 1], ['goat', 'g', 'e', 1], ['apple', 'a', 'i', 0]],
    b3: [['bike', 'This is my bike.', true], ['fish', 'I like milk.', false], ['dog', 'This is a duck.', false]],
    b4: [
      [null, "Hi, I'm ____.", ['Hi', 'Bye', 'Ben', 'bell'], 2],
      ['goat', "There's a ____.", ['gate', 'girl', 'cat', 'goat'], 3],
      ['bell', "It's a ____.", ['bell', 'ball', 'book', 'bike'], 0],
      ['book', 'This is my ____.', ['bag', 'pen', 'book', 'duck'], 2],
    ],
    b5: [['g - o - d', 'dog', 'dog'], ['s - i - f - h', 'fish', 'fish'], ['t - a - g - e', 'gate', 'gate'], ['e - c - k - a', 'cake', 'cake']],
    b6: { cau: ["There's an apple.", 'I have a car.', 'This is a door.'], tranh: ['car', 'door', 'apple'], cap: [2, 0, 1] },
    b7: [['goat', 'goat', 'horse', 1], ['cup', 'cup', 'cake', 1], ['duck', 'duck', 'desk', 0], ['bike', 'bike', 'bag', 0]],
    b8: [[null, 'I like', 'chips', 'khoai tây chiên'], ['hat', 'This is my', 'hat'], ['cat', 'I have a', 'cat']],
    b9: [['This is a desk.', ['desk', 'bike'], 0], ['I like chicken.', ['fish', 'chicken'], 1], ["It's a red cup.", ['cup', 'car'], 0]],
  },
  {
    so: 5,
    mota: MOTA(5, 'quả táo, con vịt, chiếc cặp, cô bé trong vườn.'),
    b1: [['apple', 'apple', 'bell', 0], ['desk', 'desk', 'dog', 0], ['fish', 'fish', 'chicken', 1], ['goat', 'goat', 'gate', 1]],
    b2: [['book', 'b', 'e', 0], ['dog', 'd', 'g', 1], ['car', 'c', 'a', 1], ['duck', 'd', 'c', 0]],
    b3: [['duck', 'This is a duck.', true], ['car', 'I have a cat.', false], ['cup', "It's a red cup.", true]],
    b4: [
      ['cat', 'I have a ____.', ['cup', 'car', 'cat', 'cake'], 2],
      [null, 'Bye, ____.', ['ball', 'Hi', 'bag', 'Bill'], 3],
      ['desk', 'This is a ____.', ['desk', 'dog', 'door', 'duck'], 0],
      [null, "There's a ____. (cô bé)", ['goat', 'gate', 'girl', 'garden'], 2],
    ],
    b5: [['l - a - l - b', 'ball', 'ball'], ['n - a - c', 'can', null, 'lon nước'], ['r - d - o - o', 'door', 'door'], ['n - e - p', 'pen', 'pen']],
    b6: { cau: ['I have a bike.', 'This is my book.', "There's a goat."], tranh: ['goat', 'bike', 'book'], cap: [1, 2, 0] },
    b7: [['cup', 'cup', 'cat', 1], ['dog', 'dog', 'door', 0], ['chicken', 'chicken', 'milk', 0], ['apple', 'apple', 'hat', 1]],
    b8: [['bike', "It's a red", 'bike'], ['bag', 'This is my', 'bag'], ['milk', 'I like', 'milk']],
    b9: [['I like fish.', ['fish', 'duck'], 0], ['This is a door.', ['desk', 'door'], 1], ['I have a car.', ['cat', 'car'], 1]],
  },
  {
    so: 6,
    mota: MOTA(6, 'cái cốc, chú vịt, bút chì, khoai tây chiên.'),
    b1: [['bike', 'bike', 'bell', 0], ['cat', 'cat', 'cup', 1], ['door', 'door', 'duck', 0], ['chicken', 'chicken', 'milk', 1]],
    b2: [['apple', 'a', 'e', 0], ['ball', 'b', 'd', 1], ['goat', 'g', 'c', 1], ['desk', 'd', 'g', 0]],
    b3: [
      ['goat', "There's a goat.", true],
      ['book', 'This is my hat.', false],
      ['dog', 'I have a dog.', true],
      ['fish', 'I like chicken.', false],
    ],
    b4: [
      ['duck', "There's a ____.", ['door', 'dog', 'desk', 'duck'], 3],
      [null, "Hi, I'm ____.", ['Hi', 'Bye', 'Mai', 'milk'], 2],
      ['cup', 'I have a ____.', ['cup', 'cake', 'can', 'cat'], 0],
      ['pen', "It's a ____.", ['bell', 'pen', 'bag', 'pencil'], 1],
    ],
    b5: [['a - h - t', 'hat', 'hat'], ['p - u - c', 'cup', 'cup'], ['s - p - h - i - c', 'chips', null, 'khoai tây chiên'], ['r - a - c', 'car', 'car']],
    b6: { cau: ['I like fish.', 'This is a desk.', "It's a red apple."], tranh: ['apple', 'fish', 'desk'], cap: [1, 2, 0] },
    b7: [['book', 'book', 'ball', 1], ['dog', 'dog', 'goat', 0], ['fish', 'fish', 'chips', 1], ['car', 'car', 'cat', 0]],
    b8: [['ball', 'This is my', 'ball'], ['pencil', 'I have a', 'pencil'], [null, "There's a", 'girl', 'cô bé']],
    b9: [['This is a duck.', ['door', 'duck'], 1], ['I have a cat.', ['cat', 'dog'], 0], ['I like chicken.', ['chicken', 'apple'], 0]],
  },
  {
    so: 7,
    mota: MOTA(7, 'chiếc ô tô, quyển sách, con chó, cái chuông, cổng vườn.'),
    b1: [['duck', 'duck', 'door', 0], ['cup', 'cup', 'chips', 0], ['goat', 'goat', 'girl', 1], ['book', 'book', 'bike', 1]],
    b2: [['cat', 'c', 'd', 0], ['door', 'd', 'a', 0], ['bike', 'b', 'e', 1], ['apple', 'a', 'g', 1]],
    b3: [['fish', 'I like fish.', true], ['ball', 'This is my bike.', false], ['desk', 'This is a desk.', true]],
    b4: [
      ['car', 'This is my ____.', ['cat', 'car', 'cake', 'cup'], 1],
      [null, "____, I'm Linh.", ['Linh', 'Bye', 'bag', 'Hi'], 3],
      ['chicken', 'I like ____.', ['fish', 'milk', 'chicken', 'cake'], 2],
      ['dog', 'This is a ____.', ['dog', 'door', 'duck', 'desk'], 0],
    ],
    b5: [['d - k - u - c', 'duck', 'duck'], ['e - l - b - l', 'bell', 'bell'], ['p - a - l - p - e', 'apple', 'apple'], ['a - b - g', 'bag', 'bag']],
    b6: { cau: ['This is a dog.', 'I have a cup.', "It's a red bike."], tranh: ['bike', 'dog', 'cup'], cap: [1, 2, 0] },
    b7: [['cat', 'cat', 'hat', 0], ['fish', 'fish', 'milk', 1], ['car', 'car', 'can', 1], ['ball', 'ball', 'bell', 0]],
    b8: [['gate', "There's a", 'gate'], ['milk', 'I like', 'milk'], ['book', 'I have a', 'book']],
    b9: [["There's a goat.", ['dog', 'goat'], 1], ['I like chicken.', ['chicken', 'fish'], 0], ['This is a door.', ['desk', 'door'], 1]],
  },
  {
    so: 8,
    mota: MOTA(8, 'lon nước, màu đỏ, quả táo, khu vườn có chú dê.'),
    b1: [['car', 'car', 'cake', 0], ['dog', 'dog', 'duck', 1], ['apple', 'apple', 'bag', 1], ['fish', 'fish', 'chips', 0]],
    b2: [['cup', 'c', 'e', 0], ['goat', 'g', 'b', 1], ['duck', 'd', 'a', 1], ['ball', 'b', 'c', 0]],
    b3: [
      ['cat', 'This is a dog.', false],
      ['bike', "It's a red bike.", true],
      ['chicken', 'I like chicken.', true],
      ['door', 'This is my book.', false],
    ],
    b4: [
      [null, 'Bye, ____.', ['bell', 'Hi', 'Ben', 'book'], 2],
      ['goat', "There's a ____.", ['gate', 'goat', 'girl', 'garden'], 1],
      [null, 'I have a ____. (lon nước)', ['cat', 'cup', 'car', 'can'], 3],
      ['desk', 'This is a ____.', ['door', 'duck', 'desk', 'dog'], 2],
    ],
    b5: [['a - t - c', 'cat', 'cat'], ['i - k - m - l', 'milk', 'milk'], ['n - e - c - i - k - h - c', 'chicken', 'chicken'], ['d - e - r', 'red', null, 'màu đỏ']],
    b6: { cau: ['I have a book.', 'This is a duck.', "There's an apple."], tranh: ['duck', 'apple', 'book'], cap: [2, 0, 1] },
    b7: [['cup', 'cup', 'cat', 0], ['bike', 'bike', 'ball', 1], ['door', 'door', 'gate', 0], ['goat', 'goat', 'girl', 1]],
    b8: [['pen', "It's a", 'pen'], ['garden', "There's a", 'garden'], ['dog', 'I have a', 'dog']],
    b9: [['I like fish.', ['cup', 'fish'], 1], ['This is my bike.', ['bike', 'ball'], 0], ['I have a car.', ['door', 'car'], 1]],
  },
  {
    so: 9,
    mota: MOTA(9, 'con cá, quả bóng, bút chì đỏ, cô bé và cổng vườn.'),
    b1: [['goat', 'goat', 'gate', 0], ['ball', 'ball', 'bell', 0], ['desk', 'desk', 'duck', 1], ['cat', 'cat', 'car', 1]],
    b2: [['dog', 'd', 'e', 0], ['book', 'b', 'c', 1], ['apple', 'a', 'd', 0], ['cup', 'c', 'g', 1]],
    b3: [
      ['apple', "There's an apple.", true],
      ['duck', 'I have a dog.', false],
      ['cup', 'This is my hat.', false],
      ['book', 'I have a book.', true],
    ],
    b4: [
      ['fish', 'I like ____.', ['milk', 'chips', 'cake', 'fish'], 3],
      [null, 'Bye, ____.', ['Bye', 'Bill', 'cat', 'red'], 1],
      ['pencil', "It's a ____.", ['pen', 'bell', 'pencil', 'bag'], 2],
      ['car', 'I have a ____.', ['cat', 'cake', 'car', 'cup'], 2],
    ],
    b5: [['k - i - b - e', 'bike', 'bike'], ['g - l - i - r', 'girl', null, 'cô bé'], ['d - o - r - o', 'door', 'door'], ['a - t - h', 'hat', 'hat']],
    b6: { cau: ['I like chicken.', 'This is my ball.', "It's a red cup."], tranh: ['ball', 'cup', 'chicken'], cap: [2, 0, 1] },
    b7: [['duck', 'duck', 'dog', 0], ['chicken', 'chicken', 'chips', 1], ['apple', 'apple', 'can', 0], ['book', 'book', 'bell', 1]],
    b8: [['goat', "There's a", 'goat'], ['pen', 'This is my', 'pen'], ['apple', "It's a red", 'apple']],
    b9: [['This is a dog.', ['dog', 'goat'], 0], ['I have a cat.', ['duck', 'cat'], 1], ['I like fish.', ['fish', 'car'], 0]],
  },
  {
    so: 10,
    mota: MOTA(10, 'thịt gà, cửa phòng, quyển sách, cái chuông đỏ.'),
    b1: [['chicken', 'chicken', 'chips', 0], ['door', 'door', 'dog', 1], ['cup', 'cup', 'cat', 0], ['bike', 'bike', 'ball', 1]],
    b2: [['goat', 'g', 'a', 0], ['car', 'c', 'b', 1], ['desk', 'd', 'e', 0], ['book', 'b', 'd', 1]],
    b3: [
      ['goat', "There's a gate.", false],
      ['fish', 'I like fish.', true],
      ['car', 'I have a car.', true],
      ['dog', 'This is a duck.', false],
    ],
    b4: [
      [null, "Hi, I'm ____.", ['Bye', 'bell', 'Hi', 'Nam'], 3],
      ['apple', "There's an ____.", ['bag', 'apple', 'hat', 'can'], 1],
      [null, 'I like ____. (khoai tây chiên)', ['milk', 'fish', 'chips', 'chicken'], 2],
      ['dog', 'This is a ____.', ['duck', 'desk', 'dog', 'door'], 2],
    ],
    b5: [['u - c - p', 'cup', 'cup'], ['o - k - o - b', 'book', 'book'], ['m - k - l - i', 'milk', 'milk'], ['t - e - g - a', 'gate', 'gate']],
    b6: { cau: ['I have a cat.', "It's a red apple.", "There's a goat."], tranh: ['goat', 'apple', 'cat'], cap: [2, 1, 0] },
    b7: [['duck', 'duck', 'desk', 1], ['fish', 'fish', 'chicken', 0], ['ball', 'ball', 'bag', 0], ['car', 'car', 'cake', 1]],
    b8: [['bag', 'This is my', 'bag'], ['bell', "It's a", 'bell'], ['desk', 'This is a', 'desk']],
    b9: [['I have a book.', ['book', 'bike'], 0], ['I like chicken.', ['fish', 'chicken'], 1], ['This is a door.', ['door', 'dog'], 0]],
  },
];

export const DE_TA_L1_ON_TAP: RawPhieu[] = DE.map(lamDe);
