// Đề Tiếng Anh lớp 1 học kì 2 — sách Tiếng Anh 1 Global Success (Unit 9–16; giữa kì: Unit 9–12).
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// Khung nội dung đã đối chiếu sách (VietJack, giải Tiếng Anh 1 Global Success, Lesson 1/2/3 từng Unit):
//   mục lục: https://vietjack.com/tieng-anh-1-kn/index.jsp
//   Unit 9  In the shop          — chữ O o: clock(s), lock(s), mop(s), pot(s); "There are three mops." "How many clocks? – Two."
//           https://vietjack.com/tieng-anh-1-kn/unit-9-lesson-1-lop-1.jsp (…-lesson-2…, …-lesson-3…)
//   Unit 10 At the zoo           — chữ M m: mango, mother, mouse, monkey (+ horse); "There's a monkey." "That's a mouse."
//           https://vietjack.com/tieng-anh-1-kn/unit-10-lesson-1-lop-1.jsp (…-lesson-2…, …-lesson-3…)
//   Unit 11 At the bus stop      — chữ U u: bus, truck, sun, running; "Look at the bus." "He's / She's running."
//           https://vietjack.com/tieng-anh-1-kn/unit-11-lesson-1-lop-1.jsp (…-lesson-2…, …-lesson-3…)
//   Unit 12 At the lake          — chữ L l: lake, leaf, lemons, Lucy; "Look at the lemons." "Look at her / him."
//           https://vietjack.com/tieng-anh-1-kn/unit-12-lesson-1-lop-1.jsp (…-lesson-2…, …-lesson-3…)
//           (Soát lại 12/2026: trang VietJack Unit 11 / 12 Lesson 1–3 KHÔNG ghi tên chữ cái — chỉ có từ khoá
//           Sun, Truck, Bus, Running (Lesson 1, 2) và Lucy, Lake, Leaf, Lemons (Lesson 2 "Look, trace and write").
//           Chữ U (âm /ʌ/ chung của bus, truck, sun, running) và L (chữ đầu của cả bốn từ) vẫn là suy ra từ từ khoá;
//           đề chỉ hỏi chữ L ở dạng "chữ cái đầu", chữ U chỉ ở dạng điền chữ còn thiếu b_s, tr_ck, s_n.)
//   Unit 13 In the school canteen — chữ N n: noodles, nuts, bananas, Nick (+ chips); "I like noodles." "He's / She's having nuts."
//           https://vietjack.com/tieng-anh-1-kn/unit-13-lesson-1-lop-1.jsp (…-lesson-2…, …-lesson-3…)
//   Unit 14 In the toy shop      — chữ T t: teddy bear, top, tiger, turtle; "I can see a tiger."
//           https://vietjack.com/tieng-anh-1-kn/unit-14-lesson-1-lop-1.jsp (…-lesson-2…, …-lesson-3…)
//   Unit 15 At the football match — chữ F f: foot, face, father, football (+ hand, hair, head); "It's a foot."
//           "That's my father." "Point to your hand."
//           https://vietjack.com/tieng-anh-1-kn/unit-15-lesson-1-lop-1.jsp (…-lesson-2…, …-lesson-3…)
//   Unit 16 At home              — chữ W w: window, washing, water, Wendy (+ pens, books, pencils; số six–ten);
//           "How many windows can you see? – I can see six." "How many pens? – Eight."
//           https://vietjack.com/tieng-anh-1-kn/unit-16-lesson-1-lop-1.jsp (…-lesson-2…, …-lesson-3…)
//
// Tranh có trong kho: clock, mother, mouse, monkey, horse, bus, truck, lake, leaf, lemon, noodle, teddy bear, tiger,
// turtle, face, father, hair, window, book, số one–ten (+ từ HK1: car, duck…). Các từ khác (lock, mop, pot, mango, sun,
// nuts, bananas, chips, top, foot, football, hand, water, pens, pencils…) chỉ dùng ở câu chữ.
//
// Soạn lại 12/2026 (góp ý lớp 1): kho tranh ít nên mỗi đề dùng nhiều dạng KHÔNG cần tranh (nghe khoanh chữ cái đầu,
// nghe khoanh từ / số, nghe – đọc câu ghi T/F, nối chữ hoa – chữ thường, nối nửa câu, khoanh từ khác loại).
// Trong một đề: không lặp câu nghe giữa các bài; một từ làm đáp án đúng tối đa 2 lần. Phần viết chỉ: điền 1 chữ cái,
// xếp 3–4 chữ cái (kèm nghĩa tiếng Việt — pot / top cùng chữ), chép từ trong khung vào câu mẫu.
import type { Item, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, nghe, noi, text } from '../thi-lop-1/ta';

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };
const GIUA = { lop: 1, ki: 'giua-hk2' as const, units: 'Unit 9–12', thoiGian: 25, phan: PHAN };
const CUOI = { lop: 1, ki: 'cuoi-hk2' as const, units: 'Unit 9–16', thoiGian: 25, phan: PHAN };

/** Một hàng tranh (mặc định 4 cột). */
const the = (items: { img: string; word: string }[], cols = 4): RawBlock => ({ t: 'cards', cols, items });
/** Tranh + khoanh từ đúng bên dưới. */
const tron = (tu: string, sai: string[], vt: number, hinh = tu) => ({ img: anh(hinh), word: ch(tu, sai, vt) });
/** Tranh + từ thiếu một chữ cái (vị trí i) để điền. */
const thieu = (tu: string, i: number, hinh = tu) => ({ img: anh(hinh), word: `${tu.slice(0, i)}${dien(tu[i])}${tu.slice(i + 1)}` });
/** Từ thiếu một chữ cái, không tranh — kèm nghĩa tiếng Việt. */
const thieuChu = (n: number, tu: string, i: number, nghia: string) => text(`${n}. ${tu.slice(0, i)}${dien(tu[i])}${tu.slice(i + 1)}   (${nghia})`);
/** Sắp xếp 3–4 chữ cái thành từ, kèm nghĩa tiếng Việt. */
const xepChu = (n: number, chu: string[], nghia: string, tu: string) => text(`${n}. ${chu.join(' / ')}   (${nghia})  →  ${dien(tu)}`);
/** Tranh + câu / chữ tự viết. */
const tranh = (hinh: string, word: string) => ({ img: anh(hinh), word });
/** Ô tranh đánh chữ cho bài nối. */
const so = (hinh: string, n: string): Item => ({ img: anh(hinh), text: n });
/** Dòng đánh số. */
const dong = (n: number, s: string) => text(`${n}. ${s}`);
/** Khung từ cho sẵn. */
const hop = (...tu: string[]): RawBlock => ({ t: 'lines', items: [tu.join('     ·     ')], boxed: true });

// Lời dẫn dùng chung (tiếng Anh ngắn + nghĩa tiếng Việt cho phụ huynh).
const T = {
  tick: 'Listen and tick. (Nghe và chọn tranh đúng.)',
  number: 'Listen and number. (Nghe và nối số với tranh.)',
  matchName: 'Listen and match. (Nghe và nối tên bạn với tranh.)',
  firstLetter: 'Listen and circle the first letter. (Nghe và khoanh chữ cái đầu của từ.)',
  circleWord: 'Listen and circle the word. (Nghe và khoanh từ em nghe được.)',
  circleSent: 'Listen and circle. (Nghe và khoanh từ đúng trong câu.)',
  circleNum: 'Listen and circle the number. (Nghe và khoanh số đúng.)',
  tfNghe: 'Listen and read. Write T (true) or F (false). (Nghe rồi đọc câu: giống lời nghe ghi T, khác ghi F.)',
  tfNgheTranh: 'Look and listen. Write T or F. (Nhìn tranh, nghe: đúng với tranh ghi T, sai ghi F.)',
  lookCircle: 'Look and circle. (Nhìn tranh, khoanh từ đúng.)',
  lookMatch: 'Look and match. (Nối tranh với từ.)',
  readPic: 'Read and choose the picture. (Đọc câu, chọn tranh đúng.)',
  tfDoc: 'Look and read. Write T (true) or F (false). (Nhìn tranh, đọc câu: đúng ghi T, sai ghi F.)',
  hoaThuong: 'Match the big letter with the small letter. (Nối chữ hoa với chữ thường.)',
  nuaCau: 'Read and match. (Đọc và nối hai nửa câu.)',
  khacLoai: 'Circle the odd one out. (Khoanh từ khác loại.)',
  thieuTranh: 'Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.)',
  thieuChu: 'Write the missing letter. (Viết chữ cái còn thiếu.)',
  xep: 'Put the letters in order. (Sắp xếp chữ cái thành từ.)',
  hopTranh: 'Look and complete. Use the words in the box. (Nhìn tranh, chọn từ trong khung viết vào chỗ trống.)',
  hopChu: 'Read and complete. Use the words in the box. (Chọn từ trong khung viết vào chỗ trống.)',
};
const bai = (n: number, loi: string, blocks: RawBlock[]) => B(`${n}. ${loi} (1 point)`, blocks, 1);

export const DE_TA_L1_HK2: RawPhieu[] = [
  /* ============================ GIỮA HỌC KÌ 2 (Unit 9–12) ============================ */
  deTA({
    ...GIUA,
    so: 1,
    mota: 'Đề giữa học kì 2 Tiếng Anh 1 Global Success (Unit 9–12: In the shop, At the zoo, At the bus stop, At the lake): nghe chọn tranh, nghe khoanh chữ cái đầu, nghe khoanh từ, nghe khoanh số; nhìn tranh khoanh từ, nối chữ hoa – chữ thường, đọc câu ghi T/F; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      bai(1, T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', 'F: How many clocks?', 'M: Three.', 'K: Number two.', "M: Look! There's a monkey.", 'K: Number three.', 'F: Look at the truck.', 'K: Number four.', 'M: Look at the leaf.'),
        ...chonTranh('1.', ['two', 'three', 'five'], 1),
        ...chonTranh('2.', ['horse', 'mouse', 'monkey'], 2),
        ...chonTranh('3.', ['truck', 'bus', 'car'], 0),
        ...chonTranh('4.', ['lake', 'leaf', 'lemon'], 1),
      ]),
      bai(2, T.firstLetter, [
        nghe('K: Listen and circle the first letter.', 'K: Number one.', 'F: Mother.', 'K: Number two.', 'M: Lemons.', 'K: Number three.', 'F: Mango.', 'K: Number four.', 'M: Bus.'),
        dong(1, ch('m', ['l', 'b'], 0)),
        dong(2, ch('l', ['m', 'c'], 2)),
        dong(3, ch('m', ['c', 'l'], 1)),
        dong(4, ch('b', ['d', 'm'], 2)),
      ]),
      bai(3, T.circleSent, [
        nghe('K: Listen and circle.', 'K: Number one.', "F: That's a mouse.", 'K: Number two.', "M: Look at her. She's running.", 'K: Number three.', 'F: Look at the lake.', 'K: Number four.', 'M: There are four mops.'),
        dong(1, `That's a ${ch('mouse', ['horse'], 1)}.`),
        dong(2, `${ch("She's", ["He's"], 1)} running.`),
        dong(3, `Look at the ${ch('lake', ['leaf'], 0)}.`),
        dong(4, `There are ${ch('four', ['two'], 1)} mops.`),
      ]),
      bai(4, T.circleNum, [
        nghe('K: Listen and circle the number.', 'K: Number one.', 'M: How many pots?', 'F: Two.', 'K: Number two.', 'F: There are five clocks.', 'K: Number three.', 'M: There are three locks.', 'K: Number four.', 'F: How many lemons?', 'M: Four.'),
        dong(1, ch('2', ['5', '3'], 0)),
        dong(2, ch('5', ['3', '4'], 2)),
        dong(3, ch('3', ['1', '4'], 1)),
        dong(4, ch('4', ['1', '2'], 0)),
      ]),
      bai(5, T.lookCircle, [the([tron('clock', ['lock'], 1), tron('mother', ['monkey'], 0), tron('bus', ['truck'], 1), tron('lemon', ['leaf', 'lake'], 2)])]),
      bai(6, T.hoaThuong, [noi(['O', 'M', 'U', 'L'], ['l', 'o', 'u', 'm'], [1, 3, 2, 0])]),
      bai(7, T.tfDoc, [
        the(
          [
            tranh('horse', `1. That's a horse. ${ds(true)}`),
            tranh('truck', `2. Look at the bus. ${ds(false)}`),
            tranh('mouse', `3. That's a monkey. ${ds(false)}`),
            tranh('clock', `4. That's a clock. ${ds(true)}`),
          ],
          2,
        ),
      ]),
      bai(8, T.thieuTranh, [the([thieu('lake', 0), thieu('bus', 1), thieu('clock', 2), thieu('mouse', 0)])]),
      bai(9, T.xep, [xepChu(1, ['o', 'p', 'm'], 'cây lau nhà', 'mop'), xepChu(2, ['n', 'u', 's'], 'mặt trời', 'sun'), xepChu(3, ['t', 'o', 'p'], 'cái nồi', 'pot'), xepChu(4, ['c', 'o', 'l', 'k'], 'ổ khoá', 'lock')]),
      bai(10, T.hopTranh, [
        hop('horse', 'lemons', 'mother', 'two'),
        the(
          [
            tranh('horse', `1. There's a ${dien('horse')}.`),
            tranh('lemon', `2. Look at the ${dien('lemons')}.`),
            tranh('mother', `3. This is my ${dien('mother')}.`),
            tranh('two', `4. How many mops? – ${dien('two|2')}.`),
          ],
          2,
        ),
      ]),
    ],
  }),

  deTA({
    ...GIUA,
    so: 2,
    mota: 'Đề giữa học kì 2 Tiếng Anh 1 Global Success (Unit 9–12): nghe nối số với tranh, nghe khoanh từ, nghe – đọc câu ghi T/F, nghe nối tên; đọc câu chọn tranh, khoanh từ khác loại, nối nửa câu; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      bai(1, T.number, [
        nghe('K: Listen and number.', 'K: Number one.', 'M: Look at the lemons.', 'K: Number two.', "F: Look! There's a horse.", 'K: Number three.', 'M: Look at the bus.', 'K: Number four.', "F: That's a monkey."),
        noi(['1', '2', '3', '4'], [so('lemon', 'a'), so('bus', 'b'), so('monkey', 'c'), so('horse', 'd')], [0, 3, 1, 2]),
      ]),
      bai(2, T.circleWord, [
        nghe('K: Listen and circle the word.', 'K: Number one.', 'F: Clock.', 'K: Number two.', 'M: Truck.', 'K: Number three.', 'F: Leaf.', 'K: Number four.', 'M: Mouse.'),
        dong(1, ch('clock', ['lock', 'mop'], 0)),
        dong(2, ch('truck', ['bus'], 1)),
        dong(3, ch('leaf', ['lake', 'Lucy'], 2)),
        dong(4, ch('mouse', ['mango', 'monkey'], 1)),
      ]),
      bai(3, T.tfNghe, [
        nghe('K: Listen and read. Write T or F.', 'K: Number one.', "M: Look at him. He's running.", 'K: Number two.', 'F: There are three pots.', 'K: Number three.', "M: That's a lock.", 'K: Number four.', "F: That's a mango."),
        dong(1, `He's running. ${ds(true)}`),
        dong(2, `There are two pots. ${ds(false)}`),
        dong(3, `That's a clock. ${ds(false)}`),
        dong(4, `That's a mango. ${ds(true)}`),
      ]),
      bai(4, T.matchName, [
        nghe('K: Listen and match.', "F: Hi, I'm Mai. That's a lake.", "M: Hi, I'm Nam. Look at the clock.", "F: Hi, I'm Lucy. Look at the leaf.", "M: Hi, I'm Bill. This is my mother."),
        noi(['1. Mai', '2. Nam', '3. Lucy', '4. Bill'], [so('leaf', 'a'), so('mother', 'b'), so('lake', 'c'), so('clock', 'd')], [2, 3, 0, 1]),
      ]),
      bai(5, T.readPic, [
        ...chonTranh("1. There's a monkey.", ['mouse', 'horse', 'monkey'], 2),
        ...chonTranh("2. That's a mouse.", ['mouse', 'monkey', 'horse'], 0),
        ...chonTranh('3. How many lemons? – Five.', ['three', 'five', 'four'], 1),
        ...chonTranh('4. Look at the lake.', ['leaf', 'lake', 'lemon'], 1),
      ]),
      bai(6, T.khacLoai, [
        dong(1, ch('truck', ['mouse', 'monkey'], 2)),
        dong(2, ch('pot', ['three', 'five'], 1)),
        dong(3, ch('mother', ['lemon', 'mango'], 0)),
        dong(4, ch('lemons', ['truck', 'bus'], 2)),
      ]),
      bai(7, T.nuaCau, [noi(['1. Look at', '2. How many', "3. She's", '4. There are'], ['a. pots?', 'b. two mops.', 'c. her.', 'd. running.'], [2, 0, 3, 1])]),
      bai(8, T.thieuChu, [thieuChu(1, 'mop', 1, 'cây lau nhà'), thieuChu(2, 'truck', 2, 'xe tải'), thieuChu(3, 'lemons', 0, 'quả chanh'), thieuChu(4, 'mouse', 0, 'con chuột')]),
      bai(9, T.xep, [xepChu(1, ['w', 'o', 't'], 'số 2', 'two'), xepChu(2, ['u', 'o', 'r', 'f'], 'số 4', 'four'), xepChu(3, ['n', 's', 'u'], 'mặt trời', 'sun'), xepChu(4, ['k', 'c', 'o', 'l'], 'ổ khoá', 'lock')]),
      bai(10, T.hopChu, [
        hop('sun', 'Lucy', 'four', 'mops'),
        dong(1, `Look at the ${dien('sun')}.   (mặt trời)`),
        dong(2, `Look at ${dien('Lucy')}.   (tên bạn gái)`),
        dong(3, `There are ${dien('four|4')} clocks.`),
        dong(4, `How many ${dien('mops')}? – Three.   (cây lau nhà)`),
      ]),
    ],
  }),

  deTA({
    ...GIUA,
    so: 3,
    mota: 'Đề giữa học kì 2 Tiếng Anh 1 Global Success (Unit 9–12): nghe chọn tranh, nghe ghi T/F theo tranh, nghe khoanh chữ cái đầu, nghe khoanh số; nối tranh với từ, nối chữ hoa – chữ thường, khoanh từ khác loại; điền chữ cái, chọn từ điền câu, sắp xếp chữ cái.',
    bai: [
      bai(1, T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', "F: That's a horse.", 'K: Number two.', 'M: There are five clocks.', 'K: Number three.', 'F: Look at the bus.', 'K: Number four.', 'M: Look at the leaf.'),
        ...chonTranh('1.', ['horse', 'monkey', 'mouse'], 0),
        ...chonTranh('2.', ['two', 'five', 'four'], 1),
        ...chonTranh('3.', ['truck', 'car', 'bus'], 2),
        ...chonTranh('4.', ['lake', 'leaf', 'lemon'], 1),
      ]),
      bai(2, T.tfNgheTranh, [
        nghe('K: Look and listen. Write T or F.', 'K: Number one.', 'M: Look at the lemons.', 'K: Number two.', "F: Look! There's a monkey.", 'K: Number three.', "M: That's a clock.", 'K: Number four.', 'F: Look at the lake.'),
        the([tranh('lemon', `1. ${ds(true)}`), tranh('mother', `2. ${ds(false)}`), tranh('clock', `3. ${ds(true)}`), tranh('leaf', `4. ${ds(false)}`)]),
      ]),
      bai(3, T.firstLetter, [
        nghe('K: Listen and circle the first letter.', 'K: Number one.', 'M: Lucy.', 'K: Number two.', 'F: Mouse.', 'K: Number three.', 'M: Clock.', 'K: Number four.', 'F: Monkey.'),
        dong(1, ch('l', ['m', 'b'], 2)),
        dong(2, ch('m', ['l', 'c'], 0)),
        dong(3, ch('c', ['b', 'l'], 1)),
        dong(4, ch('m', ['l', 'd'], 1)),
      ]),
      bai(4, T.circleNum, [
        nghe('K: Listen and circle the number.', 'K: Number one.', 'M: How many pots?', 'F: Two.', 'K: Number two.', 'F: There are three lemons.', 'K: Number three.', 'M: How many mops?', 'F: Four.', 'K: Number four.', 'F: How many trucks?', 'M: Five.'),
        dong(1, ch('2', ['3', '5'], 0)),
        dong(2, ch('3', ['4', '1'], 1)),
        dong(3, ch('4', ['1', '5'], 2)),
        dong(4, ch('5', ['2', '4'], 0)),
      ]),
      bai(5, T.lookMatch, [noi([so('mouse', '1'), so('truck', '2'), so('lake', '3'), so('monkey', '4')], ['a. lake', 'b. monkey', 'c. mouse', 'd. truck'], [2, 3, 0, 1])]),
      bai(6, T.hoaThuong, [noi(['L', 'O', 'M', 'U'], ['o', 'l', 'u', 'm'], [1, 0, 3, 2])]),
      bai(7, T.khacLoai, [
        dong(1, ch('mother', ['lemons', 'mango'], 2)),
        dong(2, ch('clock', ['two', 'five'], 0)),
        dong(3, ch('lake', ['bus', 'truck'], 1)),
        dong(4, ch('lemon', ['mouse', 'horse'], 2)),
      ]),
      bai(8, T.thieuTranh, [the([thieu('monkey', 1), thieu('lemon', 0), thieu('truck', 2), thieu('mother', 0)])]),
      bai(9, T.hopTranh, [
        hop('horse', 'truck', 'mouse', 'three'),
        the(
          [
            tranh('horse', `1. There's a ${dien('horse')}.`),
            tranh('truck', `2. Look at the ${dien('truck')}.`),
            tranh('mouse', `3. That's a ${dien('mouse')}.`),
            tranh('three', `4. How many locks? – ${dien('three|3')}.`),
          ],
          2,
        ),
      ]),
      bai(10, T.xep, [xepChu(1, ['t', 'o', 'p'], 'cái nồi', 'pot'), xepChu(2, ['m', 'p', 'o'], 'cây lau nhà', 'mop'), xepChu(3, ['e', 'n', 'o'], 'số 1', 'one'), xepChu(4, ['u', 's', 'n'], 'mặt trời', 'sun')]),
    ],
  }),

  deTA({
    ...GIUA,
    so: 4,
    mota: 'Đề giữa học kì 2 Tiếng Anh 1 Global Success (Unit 9–12): nghe nối tên với tranh, nghe khoanh từ trong câu, nghe khoanh từ, nghe – đọc câu ghi T/F; đọc câu chọn tranh, nối nửa câu, khoanh từ khác loại; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      bai(1, T.matchName, [
        nghe('K: Listen and match.', "F: Hi, I'm Mary. Look at the lemons.", "M: Hi, I'm Tom. That's a mouse.", "F: Hi, I'm Linh. Look at the truck.", "M: Hi, I'm Minh. There are two clocks."),
        noi(['1. Mary', '2. Tom', '3. Linh', '4. Minh'], [so('truck', 'a'), so('clock', 'b'), so('lemon', 'c'), so('mouse', 'd')], [2, 3, 0, 1]),
      ]),
      bai(2, T.circleSent, [
        nghe('K: Listen and circle.', 'K: Number one.', "M: Look at him. He's running.", 'K: Number two.', "F: There's a horse.", 'K: Number three.', 'M: Look at the lake.', 'K: Number four.', 'F: How many pots?', 'M: Three.'),
        dong(1, `${ch("He's", ["She's"], 0)} running.`),
        dong(2, `There's a ${ch('horse', ['monkey'], 1)}.`),
        dong(3, `Look at the ${ch('lake', ['leaf', 'lemons'], 2)}.`),
        dong(4, `How many ${ch('pots', ['mops'], 1)}? – Three.`),
      ]),
      bai(3, T.circleWord, [
        nghe('K: Listen and circle the word.', 'K: Number one.', 'M: Mother.', 'K: Number two.', 'F: Lock.', 'K: Number three.', 'M: Sun.', 'K: Number four.', 'F: Lucy.'),
        dong(1, ch('mother', ['monkey', 'mango'], 0)),
        dong(2, ch('lock', ['clock'], 1)),
        dong(3, ch('sun', ['bus'], 0)),
        dong(4, ch('Lucy', ['leaf', 'lake'], 2)),
      ]),
      bai(4, T.tfNghe, [
        nghe('K: Listen and read. Write T or F.', 'K: Number one.', "F: That's a monkey.", 'K: Number two.', 'M: There are five mops.', 'K: Number three.', 'F: Look at the bus.', 'K: Number four.', 'M: How many clocks?', 'F: Four.'),
        dong(1, `That's a monkey. ${ds(true)}`),
        dong(2, `There are five pots. ${ds(false)}`),
        dong(3, `Look at the bus. ${ds(true)}`),
        dong(4, `How many clocks? – Two. ${ds(false)}`),
      ]),
      bai(5, T.readPic, [
        ...chonTranh('1. Look at the leaf.', ['leaf', 'lake', 'lemon'], 0),
        ...chonTranh("2. There's a monkey.", ['horse', 'monkey', 'mouse'], 1),
        ...chonTranh('3. How many lemons? – Three.', ['two', 'four', 'three'], 2),
        ...chonTranh("4. That's a truck.", ['bus', 'truck', 'car'], 1),
      ]),
      bai(6, T.nuaCau, [noi(['1. Look at', "2. That's a", '3. How many', "4. She's"], ['a. running.', 'b. lock.', 'c. her.', 'd. mops?'], [2, 1, 3, 0])]),
      bai(7, T.khacLoai, [
        dong(1, ch('mop', ['horse', 'mouse'], 2)),
        dong(2, ch('sun', ['four', 'five'], 1)),
        dong(3, ch('Lucy', ['lemons', 'mango'], 0)),
        dong(4, ch('clock', ['bus', 'truck'], 2)),
      ]),
      bai(8, T.thieuChu, [thieuChu(1, 'lake', 0, 'hồ nước'), thieuChu(2, 'bus', 1, 'xe buýt'), thieuChu(3, 'mango', 0, 'quả xoài'), thieuChu(4, 'pot', 1, 'cái nồi')]),
      bai(9, T.xep, [xepChu(1, ['f', 'e', 'l', 'a'], 'chiếc lá', 'leaf'), xepChu(2, ['e', 'f', 'v', 'i'], 'số 5', 'five'), xepChu(3, ['n', 'e', 'o'], 'số 1', 'one'), xepChu(4, ['e', 'l', 'k', 'a'], 'hồ nước', 'lake')]),
      bai(10, T.hopChu, [
        hop('mother', 'horse', 'mouse', 'four'),
        dong(1, `This is my ${dien('mother')}.   (mẹ)`),
        dong(2, `That's a ${dien('horse')}.   (con ngựa)`),
        dong(3, `There's a ${dien('mouse')}.   (con chuột)`),
        dong(4, `There are ${dien('four|4')} locks.   (số 4)`),
      ]),
    ],
  }),

  deTA({
    ...GIUA,
    so: 5,
    mota: 'Đề giữa học kì 2 Tiếng Anh 1 Global Success (Unit 9–12): nghe chọn tranh, nghe nối số với tranh, nghe khoanh chữ cái đầu, nghe khoanh số; đọc câu ghi T/F theo tranh, nối chữ hoa – chữ thường, nối nửa câu; điền chữ cái, chọn từ điền câu, sắp xếp chữ cái.',
    bai: [
      bai(1, T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', "F: Look at her. She's my mother.", 'K: Number two.', 'M: How many clocks?', 'F: Three.', 'K: Number three.', 'F: Look at the lemons.', 'K: Number four.', 'M: Look at the truck.'),
        ...chonTranh('1.', ['mother', 'monkey', 'horse'], 0),
        ...chonTranh('2.', ['five', 'three', 'two'], 1),
        ...chonTranh('3.', ['leaf', 'lake', 'lemon'], 2),
        ...chonTranh('4.', ['truck', 'bus', 'car'], 0),
      ]),
      bai(2, T.number, [
        nghe('K: Listen and number.', 'K: Number one.', "F: That's a mouse.", 'K: Number two.', 'M: Look at the bus.', 'K: Number three.', "F: There's a horse.", 'K: Number four.', 'M: Look at the lake.'),
        noi(['1', '2', '3', '4'], [so('horse', 'a'), so('lake', 'b'), so('mouse', 'c'), so('bus', 'd')], [2, 3, 0, 1]),
      ]),
      bai(3, T.firstLetter, [
        nghe('K: Listen and circle the first letter.', 'K: Number one.', 'M: Mango.', 'K: Number two.', 'F: Leaf.', 'K: Number three.', 'M: Bus.', 'K: Number four.', 'F: Lucy.'),
        dong(1, ch('m', ['l', 'b'], 1)),
        dong(2, ch('l', ['c', 'm'], 0)),
        dong(3, ch('b', ['d', 'm'], 2)),
        dong(4, ch('l', ['m', 'c'], 1)),
      ]),
      bai(4, T.circleNum, [
        nghe('K: Listen and circle the number.', 'K: Number one.', 'F: How many mops?', 'M: Five.', 'K: Number two.', 'M: There are two pots.', 'K: Number three.', 'F: How many lemons?', 'M: Four.', 'K: Number four.', 'M: There are three locks.'),
        dong(1, ch('5', ['4', '2'], 0)),
        dong(2, ch('2', ['3', '1'], 1)),
        dong(3, ch('4', ['1', '3'], 2)),
        dong(4, ch('3', ['5', '2'], 0)),
      ]),
      bai(5, T.tfDoc, [
        the(
          [
            tranh('monkey', `1. There's a monkey. ${ds(true)}`),
            tranh('bus', `2. That's a truck. ${ds(false)}`),
            tranh('leaf', `3. Look at the leaf. ${ds(true)}`),
            tranh('clock', `4. That's a lock. ${ds(false)}`),
          ],
          2,
        ),
      ]),
      bai(6, T.hoaThuong, [noi(['M', 'U', 'O', 'L'], ['o', 'l', 'm', 'u'], [2, 3, 0, 1])]),
      bai(7, T.nuaCau, [noi(['1. Look at', "2. She's", '3. There are', "4. That's a"], ['a. running.', 'b. Lucy.', 'c. mango.', 'd. four pots.'], [1, 0, 3, 2])]),
      bai(8, T.thieuTranh, [the([thieu('mouse', 1), thieu('lake', 0), thieu('truck', 2), thieu('monkey', 0)])]),
      bai(9, T.hopChu, [
        hop('running', 'clock', 'five', 'locks'),
        dong(1, `He's ${dien('running')}.`),
        dong(2, `That's a ${dien('clock')}.   (đồng hồ)`),
        dong(3, `How many pots? – ${dien('five|5')}.`),
        dong(4, `How many ${dien('locks')}? – Two.   (ổ khoá)`),
      ]),
      bai(10, T.xep, [xepChu(1, ['t', 'p', 'o'], 'cái nồi', 'pot'), xepChu(2, ['s', 'b', 'u'], 'xe buýt', 'bus'), xepChu(3, ['w', 'o', 't'], 'số 2', 'two'), xepChu(4, ['c', 'k', 'o', 'l'], 'ổ khoá', 'lock')]),
    ],
  }),

  /* ============================ CUỐI HỌC KÌ 2 (Unit 9–16) ============================ */
  deTA({
    ...CUOI,
    so: 1,
    mota: 'Đề cuối học kì 2 Tiếng Anh 1 Global Success (Unit 9–16): nghe chọn tranh, nghe khoanh chữ cái đầu, nghe khoanh từ trong câu, nghe khoanh số; nhìn tranh khoanh từ, nối chữ hoa – chữ thường, nối nửa câu; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      bai(1, T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', 'M: I can see a tiger.', 'K: Number two.', 'F: I like noodles.', 'K: Number three.', "M: That's my father.", 'K: Number four.', 'F: How many windows can you see?', 'M: I can see seven.'),
        ...chonTranh('1.', ['turtle', 'tiger', 'monkey'], 1),
        ...chonTranh('2.', ['lemon', 'fish', 'noodle'], 2),
        ...chonTranh('3.', ['father', 'mother', 'teddy bear'], 0),
        ...chonTranh('4.', ['six', 'seven', 'nine'], 1),
      ]),
      bai(2, T.firstLetter, [
        nghe('K: Listen and circle the first letter.', 'K: Number one.', 'F: Turtle.', 'K: Number two.', 'M: Window.', 'K: Number three.', 'F: Nuts.', 'K: Number four.', 'M: Foot.'),
        dong(1, ch('t', ['f', 'w'], 0)),
        dong(2, ch('w', ['n', 'm'], 1)),
        dong(3, ch('n', ['m', 'l'], 2)),
        dong(4, ch('f', ['t', 'l'], 1)),
      ]),
      bai(3, T.circleSent, [
        nghe('K: Listen and circle.', 'K: Number one.', 'M: Look at the bus.', 'K: Number two.', "F: She's having chips.", 'K: Number three.', 'M: Point to your hand.', 'K: Number four.', "F: There's a monkey."),
        dong(1, `Look at the ${ch('bus', ['truck'], 0)}.`),
        dong(2, `She's having ${ch('chips', ['nuts'], 1)}.`),
        dong(3, `Point to your ${ch('hand', ['head', 'hair'], 0)}.`),
        dong(4, `There's a ${ch('monkey', ['mouse'], 1)}.`),
      ]),
      bai(4, T.circleNum, [
        nghe('K: Listen and circle the number.', 'K: Number one.', 'M: How many pens?', 'F: Eight.', 'K: Number two.', 'F: There are two clocks.', 'K: Number three.', 'M: How many books?', 'F: Ten.', 'K: Number four.', 'F: How many mops?', 'M: Four.'),
        dong(1, ch('8', ['3', '6'], 0)),
        dong(2, ch('2', ['5', '7'], 1)),
        dong(3, ch('10', ['9', '6'], 2)),
        dong(4, ch('4', ['9', '1'], 1)),
      ]),
      bai(5, T.lookCircle, [the([tron('teddy bear', ['tiger', 'turtle'], 0), tron('face', ['father'], 1), tron('window', ['water'], 0), tron('lake', ['leaf', 'lemons'], 2)])]),
      bai(6, T.hoaThuong, [noi(['N', 'T', 'F', 'W'], ['w', 'n', 'f', 't'], [1, 3, 2, 0])]),
      bai(7, T.nuaCau, [noi(['1. I like', '2. I can see a', '3. Point to your', "4. He's"], ['a. running.', 'b. bananas.', 'c. hair.', 'd. turtle.'], [1, 3, 2, 0])]),
      bai(8, T.thieuTranh, [the([thieu('tiger', 0), thieu('window', 0), thieu('father', 0), thieu('noodle', 0)])]),
      bai(9, T.xep, [xepChu(1, ['p', 'o', 't'], 'con quay – đồ chơi', 'top'), xepChu(2, ['s', 't', 'u', 'n'], 'hạt lạc', 'nuts'), xepChu(3, ['t', 'o', 'f', 'o'], 'bàn chân', 'foot'), xepChu(4, ['n', 's', 'u'], 'mặt trời', 'sun')]),
      bai(10, T.hopTranh, [
        hop('truck', 'six', 'mother', 'face'),
        the(
          [
            tranh('truck', `1. Look at the ${dien('truck')}.`),
            tranh('six', `2. How many pencils? – ${dien('six|6')}.`),
            tranh('mother', `3. That's my ${dien('mother')}.`),
            tranh('face', `4. It's a ${dien('face')}.`),
          ],
          2,
        ),
      ]),
    ],
  }),

  deTA({
    ...CUOI,
    so: 2,
    mota: 'Đề cuối học kì 2 Tiếng Anh 1 Global Success (Unit 9–16): nghe nối số với tranh, nghe khoanh từ, nghe – đọc câu ghi T/F, nghe nối tên; đọc câu chọn tranh, khoanh từ khác loại, nối chữ hoa – chữ thường; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      bai(1, T.number, [
        nghe('K: Listen and number.', 'K: Number one.', "F: It's a face.", 'K: Number two.', 'M: I can see a turtle.', 'K: Number three.', "F: That's a window.", 'K: Number four.', 'M: I like noodles.'),
        noi(['1', '2', '3', '4'], [so('noodle', 'a'), so('face', 'b'), so('turtle', 'c'), so('window', 'd')], [1, 2, 3, 0]),
      ]),
      bai(2, T.circleWord, [
        nghe('K: Listen and circle the word.', 'K: Number one.', 'M: Top.', 'K: Number two.', 'F: Nuts.', 'K: Number three.', 'M: Football.', 'K: Number four.', 'F: Water.'),
        dong(1, ch('top', ['pot'], 0)),
        dong(2, ch('nuts', ['bus', 'sun'], 1)),
        dong(3, ch('football', ['father', 'foot'], 2)),
        dong(4, ch('water', ['window', 'Wendy'], 1)),
      ]),
      bai(3, T.tfNghe, [
        nghe('K: Listen and read. Write T or F.', 'K: Number one.', 'M: Look at the lemons.', 'K: Number two.', "F: That's my mother.", 'K: Number three.', "M: He's having chips.", 'K: Number four.', 'F: How many clocks?', 'M: Three.'),
        dong(1, `Look at the lemons. ${ds(true)}`),
        dong(2, `That's my father. ${ds(false)}`),
        dong(3, `He's having nuts. ${ds(false)}`),
        dong(4, `How many clocks? – Three. ${ds(true)}`),
      ]),
      bai(4, T.matchName, [
        nghe('K: Listen and match.', "F: Hi, I'm Wendy. I can see a teddy bear.", "M: Hi, I'm Nick. Look at the truck.", "F: Hi, I'm Mai. That's a mouse.", "M: Hi, I'm Ben. Look at the lake."),
        noi(['1. Wendy', '2. Nick', '3. Mai', '4. Ben'], [so('mouse', 'a'), so('lake', 'b'), so('teddy bear', 'c'), so('truck', 'd')], [2, 3, 0, 1]),
      ]),
      bai(5, T.readPic, [
        ...chonTranh('1. I can see a tiger.', ['tiger', 'turtle', 'teddy bear'], 0),
        ...chonTranh('2. Point to your hair.', ['father', 'hair', 'monkey'], 1),
        ...chonTranh('3. How many books? – Ten.', ['eight', 'six', 'ten'], 2),
        ...chonTranh("4. There's a horse.", ['mouse', 'horse', 'monkey'], 1),
      ]),
      bai(6, T.khacLoai, [
        dong(1, ch('tiger', ['noodles', 'nuts'], 2)),
        dong(2, ch('bus', ['face', 'hand'], 1)),
        dong(3, ch('window', ['eight', 'ten'], 0)),
        dong(4, ch('mop', ['father', 'mother'], 2)),
      ]),
      bai(7, T.hoaThuong, [noi(['T', 'W', 'L', 'M'], ['m', 't', 'w', 'l'], [1, 2, 3, 0])]),
      bai(8, T.thieuChu, [thieuChu(1, 'top', 0, 'con quay'), thieuChu(2, 'nuts', 1, 'hạt lạc'), thieuChu(3, 'foot', 0, 'bàn chân'), thieuChu(4, 'water', 0, 'nước')]),
      bai(9, T.xep, [xepChu(1, ['n', 'e', 'p'], 'cái bút', 'pen'), xepChu(2, ['d', 'n', 'a', 'h'], 'bàn tay', 'hand'), xepChu(3, ['p', 'm', 'o'], 'cây lau nhà', 'mop'), xepChu(4, ['x', 'i', 's'], 'số 6', 'six')]),
      bai(10, T.hopChu, [
        hop('noodles', 'seven', 'running', 'hand'),
        dong(1, `She's having ${dien('noodles')}.`),
        dong(2, `How many pens? – ${dien('seven|7')}.`),
        dong(3, `She's ${dien('running')}.`),
        dong(4, `Point to your ${dien('hand')}.   (bàn tay)`),
      ]),
    ],
  }),

  deTA({
    ...CUOI,
    so: 3,
    mota: 'Đề cuối học kì 2 Tiếng Anh 1 Global Success (Unit 9–16): nghe chọn tranh, nghe ghi T/F theo tranh, nghe khoanh chữ cái đầu, nghe khoanh số; nối tranh với từ, nối nửa câu, nối chữ hoa – chữ thường; điền chữ cái, chọn từ điền câu, sắp xếp chữ cái.',
    bai: [
      bai(1, T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', 'M: Point to your face.', 'K: Number two.', 'F: I can see a turtle.', 'K: Number three.', 'M: How many pens?', 'F: Nine.', 'K: Number four.', 'F: Look at the leaf.'),
        ...chonTranh('1.', ['hair', 'face', 'book'], 1),
        ...chonTranh('2.', ['tiger', 'teddy bear', 'turtle'], 2),
        ...chonTranh('3.', ['nine', 'ten', 'six'], 0),
        ...chonTranh('4.', ['lemon', 'leaf', 'lake'], 1),
      ]),
      bai(2, T.tfNgheTranh, [
        nghe('K: Look and listen. Write T or F.', 'K: Number one.', "M: There's a monkey.", 'K: Number two.', "F: She's having nuts.", 'K: Number three.', 'M: I can see a teddy bear.', 'K: Number four.', 'F: Look at the truck.'),
        the([tranh('monkey', `1. ${ds(true)}`), tranh('noodle', `2. ${ds(false)}`), tranh('teddy bear', `3. ${ds(true)}`), tranh('bus', `4. ${ds(false)}`)]),
      ]),
      bai(3, T.firstLetter, [
        nghe('K: Listen and circle the first letter.', 'K: Number one.', 'M: Wendy.', 'K: Number two.', 'F: Tiger.', 'K: Number three.', 'M: Lucy.', 'K: Number four.', 'F: Father.'),
        dong(1, ch('w', ['m', 'n'], 1)),
        dong(2, ch('t', ['f', 'l'], 0)),
        dong(3, ch('l', ['n', 't'], 2)),
        dong(4, ch('f', ['w', 't'], 1)),
      ]),
      bai(4, T.circleNum, [
        nghe('K: Listen and circle the number.', 'K: Number one.', 'F: How many windows can you see?', 'M: I can see eight.', 'K: Number two.', 'M: There are three pots.', 'K: Number three.', 'F: How many pencils?', 'M: Six.', 'K: Number four.', 'M: How many books?', 'F: Ten.'),
        dong(1, ch('8', ['6', '9'], 1)),
        dong(2, ch('3', ['10', '5'], 0)),
        dong(3, ch('6', ['9', '7'], 2)),
        dong(4, ch('10', ['2', '7'], 0)),
      ]),
      bai(5, T.lookMatch, [noi([so('tiger', '1'), so('father', '2'), so('window', '3'), so('horse', '4')], ['a. window', 'b. horse', 'c. tiger', 'd. father'], [2, 3, 0, 1])]),
      bai(6, T.nuaCau, [noi(['1. Look at', '2. How many', "3. She's having", '4. Point to your'], ['a. hand.', 'b. pots?', 'c. him.', 'd. chips.'], [2, 1, 3, 0])]),
      bai(7, T.hoaThuong, [noi(['W', 'O', 'N', 'U'], ['u', 'n', 'w', 'o'], [2, 3, 1, 0])]),
      bai(8, T.thieuTranh, [the([thieu('turtle', 0), thieu('face', 0), thieu('noodle', 0), thieu('mouse', 0)])]),
      bai(9, T.hopChu, [
        hop('hair', 'bananas', 'tiger', 'nine'),
        dong(1, `Point to your ${dien('hair')}.   (tóc)`),
        dong(2, `I like ${dien('bananas')}.   (quả chuối)`),
        dong(3, `I can see a ${dien('tiger')}.   (con hổ)`),
        dong(4, `There are ${dien('nine|9')} mops.`),
      ]),
      bai(10, T.xep, [xepChu(1, ['o', 't', 'p'], 'con quay – đồ chơi', 'top'), xepChu(2, ['t', 'n', 's', 'u'], 'hạt lạc', 'nuts'), xepChu(3, ['a', 'l', 'e', 'k'], 'hồ nước', 'lake'), xepChu(4, ['e', 'n', 't'], 'số 10', 'ten')]),
    ],
  }),

  deTA({
    ...CUOI,
    so: 4,
    mota: 'Đề cuối học kì 2 Tiếng Anh 1 Global Success (Unit 9–16): nghe nối tên với tranh, nghe khoanh từ trong câu, nghe khoanh từ, nghe khoanh số; đọc câu chọn tranh, nối chữ hoa – chữ thường, đọc câu ghi T/F; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      bai(1, T.matchName, [
        nghe('K: Listen and match.', "F: Hi, I'm Linh. I like noodles.", "M: Hi, I'm Nam. I can see a tiger.", "F: Hi, I'm Mary. That's my father.", "M: Hi, I'm Tom. Look at the horse."),
        noi(['1. Linh', '2. Nam', '3. Mary', '4. Tom'], [so('father', 'a'), so('horse', 'b'), so('noodle', 'c'), so('tiger', 'd')], [2, 3, 0, 1]),
      ]),
      bai(2, T.circleSent, [
        nghe('K: Listen and circle.', 'K: Number one.', "F: It's a foot.", 'K: Number two.', 'M: How many windows can you see?', 'F: I can see nine.', 'K: Number three.', "F: Look at her. She's running.", 'K: Number four.', "M: He's having bananas."),
        dong(1, `It's a ${ch('foot', ['face'], 0)}.`),
        dong(2, `I can see ${ch('nine', ['five'], 1)}.`),
        dong(3, `Look at ${ch('her', ['him'], 0)}.`),
        dong(4, `He's having ${ch('bananas', ['nuts', 'chips'], 2)}.`),
      ]),
      bai(3, T.circleWord, [
        nghe('K: Listen and circle the word.', 'K: Number one.', 'M: Lock.', 'K: Number two.', 'F: Teddy bear.', 'K: Number three.', 'M: Hair.', 'K: Number four.', 'F: Mango.'),
        dong(1, ch('lock', ['clock'], 0)),
        dong(2, ch('teddy bear', ['tiger', 'turtle'], 1)),
        dong(3, ch('hair', ['head', 'hand'], 2)),
        dong(4, ch('mango', ['mother'], 1)),
      ]),
      bai(4, T.circleNum, [
        nghe('K: Listen and circle the number.', 'K: Number one.', 'M: How many pens?', 'F: Six.', 'K: Number two.', 'F: There are four mops.', 'K: Number three.', 'M: How many books?', 'F: Seven.', 'K: Number four.', 'F: How many pencils?', 'M: Ten.'),
        dong(1, ch('6', ['9', '7'], 0)),
        dong(2, ch('4', ['8', '2'], 1)),
        dong(3, ch('7', ['1', '10'], 2)),
        dong(4, ch('10', ['3', '8'], 1)),
      ]),
      bai(5, T.readPic, [
        ...chonTranh('1. Look at the bus.', ['truck', 'bus', 'car'], 1),
        ...chonTranh("2. That's a mouse.", ['mouse', 'monkey', 'horse'], 0),
        ...chonTranh('3. Point to your face.', ['window', 'book', 'face'], 2),
        ...chonTranh('4. I can see a turtle.', ['turtle', 'tiger', 'teddy bear'], 0),
      ]),
      bai(6, T.hoaThuong, [noi(['F', 'L', 'W', 'N'], ['n', 'f', 'l', 'w'], [1, 2, 3, 0])]),
      bai(7, T.tfDoc, [
        the(
          [
            tranh('lemon', `1. Look at the lemons. ${ds(true)}`),
            tranh('teddy bear', `2. It's a tiger. ${ds(false)}`),
            tranh('clock', `3. That's a clock. ${ds(true)}`),
            tranh('hair', `4. Point to your hand. ${ds(false)}`),
          ],
          2,
        ),
      ]),
      bai(8, T.thieuChu, [thieuChu(1, 'pot', 1, 'cái nồi'), thieuChu(2, 'sun', 1, 'mặt trời'), thieuChu(3, 'lake', 0, 'hồ nước'), thieuChu(4, 'nuts', 0, 'hạt lạc')]),
      bai(9, T.xep, [xepChu(1, ['o', 't', 'o', 'f'], 'bàn chân', 'foot'), xepChu(2, ['s', 'u', 'b'], 'xe buýt', 'bus'), xepChu(3, ['n', 'e', 'n', 'i'], 'số 9', 'nine'), xepChu(4, ['e', 'p', 'n'], 'cái bút', 'pen')]),
      bai(10, T.hopTranh, [
        hop('monkey', 'face', 'hair', 'eight'),
        the(
          [
            tranh('monkey', `1. There's a ${dien('monkey')}.`),
            tranh('face', `2. It's a ${dien('face')}.`),
            tranh('hair', `3. Point to your ${dien('hair')}.`),
            tranh('eight', `4. How many clocks? – ${dien('eight|8')}.`),
          ],
          2,
        ),
      ]),
    ],
  }),

  deTA({
    ...CUOI,
    so: 5,
    mota: 'Đề cuối học kì 2 Tiếng Anh 1 Global Success (Unit 9–16): nghe chọn tranh, nghe nối số với tranh, nghe khoanh chữ cái đầu, nghe – đọc câu ghi T/F; nhìn tranh khoanh từ, khoanh từ khác loại, nối nửa câu; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      bai(1, T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', 'M: I can see a teddy bear.', 'K: Number two.', 'F: Look at the lake.', 'K: Number three.', "M: That's my mother.", 'K: Number four.', 'F: How many books?', 'M: Nine.'),
        ...chonTranh('1.', ['tiger', 'teddy bear', 'turtle'], 1),
        ...chonTranh('2.', ['lake', 'leaf', 'lemon'], 0),
        ...chonTranh('3.', ['father', 'monkey', 'mother'], 2),
        ...chonTranh('4.', ['nine', 'six', 'ten'], 0),
      ]),
      bai(2, T.number, [
        nghe('K: Listen and number.', 'K: Number one.', "F: He's having noodles.", 'K: Number two.', "M: It's a face.", 'K: Number three.', "M: There's a window.", 'K: Number four.', 'F: Look at the bus.'),
        noi(['1', '2', '3', '4'], [so('face', 'a'), so('noodle', 'b'), so('bus', 'c'), so('window', 'd')], [1, 0, 3, 2]),
      ]),
      bai(3, T.firstLetter, [
        nghe('K: Listen and circle the first letter.', 'K: Number one.', 'F: Nuts.', 'K: Number two.', 'M: Top.', 'K: Number three.', 'F: Water.', 'K: Number four.', 'M: Mouse.'),
        dong(1, ch('n', ['m', 'w'], 0)),
        dong(2, ch('t', ['f', 'l'], 1)),
        dong(3, ch('w', ['m', 'n'], 2)),
        dong(4, ch('m', ['n', 'w'], 1)),
      ]),
      bai(4, T.tfNghe, [
        nghe('K: Listen and read. Write T or F.', 'K: Number one.', "M: She's having chips.", 'K: Number two.', 'F: Point to your hand.', 'K: Number three.', 'M: How many pens?', 'F: Eight.', 'K: Number four.', "F: Look at him. He's running."),
        dong(1, `She's having chips. ${ds(true)}`),
        dong(2, `Point to your head. ${ds(false)}`),
        dong(3, `How many pens? – Six. ${ds(false)}`),
        dong(4, `He's running. ${ds(true)}`),
      ]),
      bai(5, T.lookCircle, [the([tron('tiger', ['teddy bear'], 1), tron('hair', ['head'], 0), tron('clock', ['lock'], 1), tron('truck', ['bus', 'duck'], 2)])]),
      bai(6, T.khacLoai, [
        dong(1, ch('noodles', ['tiger', 'turtle'], 2)),
        dong(2, ch('pot', ['foot', 'hand'], 1)),
        dong(3, ch('father', ['nine', 'eight'], 0)),
        dong(4, ch('window', ['mango', 'bananas'], 2)),
      ]),
      bai(7, T.nuaCau, [noi(['1. I like', '2. Point to your', '3. How many', "4. She's"], ['a. running.', 'b. clocks?', 'c. bananas.', 'd. foot.'], [2, 3, 1, 0])]),
      bai(8, T.thieuTranh, [the([thieu('teddy bear', 0), thieu('lemon', 0), thieu('monkey', 0), thieu('book', 1)])]),
      bai(9, T.xep, [xepChu(1, ['x', 'i', 's'], 'số 6', 'six'), xepChu(2, ['n', 'h', 'd', 'a'], 'bàn tay', 'hand'), xepChu(3, ['p', 't', 'o'], 'cái nồi', 'pot'), xepChu(4, ['e', 'a', 'f', 'l'], 'chiếc lá', 'leaf')]),
      bai(10, T.hopChu, [
        hop('turtle', 'foot', 'nuts', 'ten'),
        dong(1, `I can see a ${dien('turtle')}.   (con rùa)`),
        dong(2, `It's a ${dien('foot')}.   (bàn chân)`),
        dong(3, `She's having ${dien('nuts')}.   (hạt lạc)`),
        dong(4, `How many windows can you see? – I can see ${dien('ten|10')}.`),
      ]),
    ],
  }),
];
