// Đề Tiếng Anh lớp 1 học kì 2 — sách Tiếng Anh 1 Global Success (Unit 9–16).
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
import { anh, B, ch, chonTranh, deTA, dien, ds, kemTranh, nghe, noi, text } from '../thi-lop-1/ta';

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };
const CUOI = { lop: 1, ki: 'cuoi-hk2' as const, units: 'Unit 9–16', thoiGian: 25, phan: PHAN };

/** Một hàng tranh (mặc định 4 cột). */
const the = (items: { img: string; word: string }[], cols = 4): RawBlock => ({ t: 'cards', cols, items });
/** Tranh + khoanh từ đúng bên dưới. */
const tron = (tu: string, sai: string[], vt: number, hinh = tu) => ({ img: anh(hinh), word: ch(tu, sai, vt) });
/** Tranh + từ thiếu một chữ cái (vị trí i) để điền. */
const thieu = (tu: string, i: number, hinh = tu) => ({ img: anh(hinh), word: `${tu.slice(0, i)}${dien(tu[i])}${tu.slice(i + 1)}` });
/** Từ thiếu một chữ cái, không tranh — kèm nghĩa tiếng Việt. */
const thieuChu = (n: number, tu: string, i: number, nghia: string) =>
  kemTranh(tu, (g) => text(`${n}. ${tu.slice(0, i)}${dien(tu[i])}${tu.slice(i + 1)}${g && `   (${g})`}`), nghia);
/** Sắp xếp 3–4 chữ cái thành từ, kèm nghĩa tiếng Việt. */
const xepChu = (n: number, chu: string[], nghia: string, tu: string) => kemTranh(tu, (g) => text(`${n}. ${chu.join(' / ')}${g && `   (${g})`}  →  ${dien(tu)}`), nghia);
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
        kemTranh('noodle', () => dong(1, `She's having ${dien('noodles')}.`)),
        kemTranh(null, () => dong(2, `How many pens? – ${dien('seven|7')}.`)),
        kemTranh(null, () => dong(3, `She's ${dien('running')}.`)),
        kemTranh('hand', (g) => dong(4, `Point to your ${dien('hand')}.${g && `   (${g})`}`), 'bàn tay'),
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
        kemTranh('hair', (g) => dong(1, `Point to your ${dien('hair')}.${g && `   (${g})`}`), 'tóc'),
        kemTranh('banana', (g) => dong(2, `I like ${dien('bananas')}.${g && `   (${g})`}`), 'quả chuối'),
        kemTranh('tiger', (g) => dong(3, `I can see a ${dien('tiger')}.${g && `   (${g})`}`), 'con hổ'),
        kemTranh(null, () => dong(4, `There are ${dien('nine|9')} mops.`)),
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
        kemTranh('turtle', (g) => dong(1, `I can see a ${dien('turtle')}.${g && `   (${g})`}`), 'con rùa'),
        kemTranh('foot', (g) => dong(2, `It's a ${dien('foot')}.${g && `   (${g})`}`), 'bàn chân'),
        kemTranh('nut', (g) => dong(3, `She's having ${dien('nuts')}.${g && `   (${g})`}`), 'hạt lạc'),
        kemTranh(null, () => dong(4, `How many windows can you see? – I can see ${dien('ten|10')}.`)),
      ]),
    ],
  }),
];
