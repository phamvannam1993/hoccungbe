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
// Từ không có ảnh trong kho (lock, mop, pot, mango, sun, running, nuts, bananas, top, foot, hand, water…) chỉ dùng ở câu chữ.
import type { Item, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, nghe, noi, text, xep } from '../thi-lop-1/ta';

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };

/** Một hàng tranh (4 cột). */
const the = (items: { img: string; word: string }[]): RawBlock => ({ t: 'cards', cols: 4, items });
/** Tranh + khoanh từ đúng bên dưới. */
const tron = (tu: string, sai: string[], vt: number, hinh = tu) => ({ img: anh(hinh), word: `${ch(tu, sai, vt)}` });
/** Tranh + từ thiếu một chữ cái (vị trí i) để điền. */
const thieu = (tu: string, i: number, hinh = tu) => ({ img: anh(hinh), word: `${tu.slice(0, i)}${dien(tu[i])}${tu.slice(i + 1)}` });
/** Tranh + câu / chữ tự viết. */
const tranh = (hinh: string, word: string) => ({ img: anh(hinh), word });
/** Ô tranh đánh số cho bài nối. */
const so = (hinh: string, n: string): Item => ({ img: anh(hinh), text: n });

export const DE_TA_L1_HK2: RawPhieu[] = [
  /* ============================ GIỮA HỌC KÌ 2 (Unit 9–12) ============================ */
  deTA({
    lop: 1,
    ki: 'giua-hk2',
    so: 1,
    units: 'Unit 9–12',
    thoiGian: 25,
    mota: 'Đề giữa học kì 2 Tiếng Anh 1 Global Success (Unit 9–12: In the shop, At the zoo, At the bus stop, At the lake): nghe chọn tranh, nghe nối, nghe khoanh từ, nghe đúng sai; nhìn tranh khoanh từ, nối tranh với từ, khoanh chữ cái đầu; điền chữ cái, viết từ, sắp xếp chữ cái.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and tick. (Nghe và chọn tranh đúng) (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            "M: Look! There's a monkey.",
            'K: Number two.',
            'F: Look at the bus.',
            'K: Number three.',
            'M: Look at the lemons.',
            'K: Number four.',
            'F: How many clocks?',
            'M: Two.',
          ),
          ...chonTranh('1.', ['mouse', 'monkey', 'horse'], 1),
          ...chonTranh('2.', ['bus', 'truck', 'leaf'], 0),
          ...chonTranh('3.', ['leaf', 'lake', 'lemon'], 2),
          ...chonTranh('4.', ['three', 'two', 'four'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and match. (Nghe và nối tên với tranh) (1 point)',
        [
          nghe(
            'K: Listen and match.',
            "F: Hi, I'm Mai. Look at the lake.",
            "M: I'm Nam. That's a horse.",
            "F: I'm Linh. Look at the truck.",
            "M: I'm Ben. That's a mouse.",
          ),
          noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], [so('truck', 'a'), so('mouse', 'b'), so('lake', 'c'), so('horse', 'd')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "F: That's a mouse.",
            'K: Number two.',
            "M: Look at him. He's running.",
            'K: Number three.',
            'F: Look at the leaf.',
            'K: Number four.',
            'M: There are four pots.',
          ),
          text(`1. That's a ${ch('mouse', ['monkey'], 0)}.`),
          text(`2. ${ch("He's", ["She's"], 1)} running.`),
          text(`3. Look at the ${ch('leaf', ['lake'], 0)}.`),
          text(`4. There are ${ch('four', ['five'], 1)} pots.`),
        ],
        1,
      ),
      B(
        '4. Listen and write T (True) or F (False). (Nghe, đúng tranh ghi T, sai ghi F) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            "F: That's a clock.",
            'K: Number two.',
            'M: Look at the truck.',
            'K: Number three.',
            "F: There's a monkey.",
            'K: Number four.',
            'M: Look at the lake.',
          ),
          the([tranh('clock', `1. ${ds(true)}`), tranh('bus', `2. ${ds(false)}`), tranh('mouse', `3. ${ds(false)}`), tranh('lake', `4. ${ds(true)}`)]),
        ],
        1,
      ),
      B('5. Look and circle. (Nhìn tranh, khoanh từ đúng) (1 point)', [the([tron('clock', ['lock'], 1), tron('mother', ['monkey'], 0), tron('truck', ['bus'], 1), tron('lemon', ['leaf', 'lake'], 2)])], 1),
      B(
        '6. Look and match. (Nối tranh với từ) (1 point)',
        [noi([so('lake', '1'), so('horse', '2'), so('bus', '3'), so('mouse', '4')], ['a. mouse', 'b. lake', 'c. horse', 'd. bus'], [1, 2, 3, 0])],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Khoanh chữ cái đầu của từ) (1 point)',
        [the([tron('m', ['l', 'o'], 2, 'monkey'), tron('l', ['m', 'u'], 0, 'leaf'), tron('m', ['o', 'l'], 1, 'mother'), tron('l', ['u', 'm'], 2, 'lake')])],
        1,
      ),
      B('8. Look and write the missing letter. (Điền chữ cái còn thiếu) (1 point)', [the([thieu('clock', 2), thieu('bus', 1), thieu('lemon', 0), thieu('mouse', 0)])], 1),
      B('9. Look and write the word. (Nhìn tranh, viết từ) (1 point)', [the([tranh('leaf', dien('leaf')), tranh('lake', dien('lake')), tranh('truck', dien('truck')), tranh('horse', dien('horse'))])], 1),
      B(
        '10. Put the letters in order. (Sắp xếp chữ cái thành từ) (1 point)',
        [
          xep(1, ['o', 'm', 'p', '(cây lau nhà)'], 'mop'),
          xep(2, ['t', 'o', 'p', '(cái nồi)'], 'pot'),
          xep(3, ['u', 'n', 's', '(mặt trời)'], 'sun'),
          xep(4, ['c', 'o', 'l', 'k', '(ổ khoá)'], 'lock'),
        ],
        1,
      ),
    ],
  }),

  deTA({
    lop: 1,
    ki: 'giua-hk2',
    so: 2,
    units: 'Unit 9–12',
    thoiGian: 25,
    mota: 'Đề giữa học kì 2 Tiếng Anh 1 Global Success (Unit 9–12): nghe đánh số tranh, nghe chọn tranh, nghe khoanh từ, nghe đúng sai; đọc câu chọn tranh, nối tranh với từ, khoanh chữ cái còn thiếu; điền chữ cái, sắp xếp chữ cái, hoàn thành câu.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and number. (Nghe và nối số với tranh) (1 point)',
        [
          nghe(
            'K: Listen and number.',
            'K: Number one.',
            "F: That's a mouse.",
            'K: Number two.',
            'M: Look at the truck.',
            'K: Number three.',
            'F: Look at the leaf.',
            'K: Number four.',
            'M: There are two clocks.',
          ),
          noi(['1', '2', '3', '4'], [so('clock', 'a'), so('mouse', 'b'), so('leaf', 'c'), so('truck', 'd')], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (Nghe và chọn tranh đúng) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: Look at the lake.',
            'K: Number two.',
            "F: That's a horse.",
            'K: Number three.',
            'M: How many pots?',
            'F: Five.',
            'K: Number four.',
            'F: Look at the bus.',
          ),
          ...chonTranh('1.', ['lemon', 'leaf', 'lake'], 2),
          ...chonTranh('2.', ['horse', 'mouse', 'monkey'], 0),
          ...chonTranh('3.', ['three', 'four', 'five'], 2),
          ...chonTranh('4.', ['truck', 'bus', 'clock'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: There are three locks.',
            'K: Number two.',
            "M: Look at her. She's running.",
            'K: Number three.',
            "F: That's a monkey.",
            'K: Number four.',
            'M: Look at Lucy.',
          ),
          text(`1. There are three ${ch('locks', ['clocks'], 1)}.`),
          text(`2. ${ch("She's", ["He's"], 0)} running.`),
          text(`3. That's a ${ch('monkey', ['mango'], 1)}.`),
          text(`4. Look at ${ch('Lucy', ['Linh'], 0)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and write T (True) or F (False). (Nghe, đúng tranh ghi T, sai ghi F) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            'M: Look at the lemons.',
            'K: Number two.',
            "F: That's a monkey.",
            'K: Number three.',
            'M: Look at the truck.',
            'K: Number four.',
            "F: There's a clock.",
          ),
          the([tranh('lemon', `1. ${ds(true)}`), tranh('mouse', `2. ${ds(false)}`), tranh('bus', `3. ${ds(false)}`), tranh('clock', `4. ${ds(true)}`)]),
        ],
        1,
      ),
      B(
        '5. Read and tick. (Đọc câu, chọn tranh đúng) (1 point)',
        [
          ...chonTranh('1. Look at the leaf.', ['lake', 'leaf', 'bus'], 1),
          ...chonTranh('2. There are two clocks.', ['clock', 'bus', 'mouse'], 0),
          ...chonTranh("3. That's a mouse.", ['monkey', 'horse', 'mouse'], 2),
          ...chonTranh('4. Look at the bus.', ['bus', 'truck', 'lake'], 0),
        ],
        1,
      ),
      B(
        '6. Look and match. (Nối tranh với từ) (1 point)',
        [noi([so('monkey', '1'), so('lake', '2'), so('clock', '3'), so('truck', '4')], ['a. clock', 'b. truck', 'c. monkey', 'd. lake'], [2, 3, 0, 1])],
        1,
      ),
      B(
        '7. Look and circle the missing letter. (Khoanh chữ cái còn thiếu) (1 point)',
        [
          the([
            tranh('clock', `cl_ck → ${ch('o', ['u', 'a'], 1)}`),
            tranh('bus', `b_s → ${ch('u', ['o', 'a'], 2)}`),
            tranh('lake', `_ake → ${ch('l', ['m', 'n'], 0)}`),
            tranh('mouse', `_ouse → ${ch('m', ['n', 'l'], 2)}`),
          ]),
        ],
        1,
      ),
      B('8. Look and write the missing letter. (Điền chữ cái còn thiếu) (1 point)', [the([thieu('monkey', 1), thieu('truck', 2), thieu('leaf', 0), thieu('mother', 0)])], 1),
      B(
        '9. Look and put the letters in order. (Nhìn tranh, sắp xếp chữ cái thành từ) (1 point)',
        [the([tranh('bus', `s / u / b → ${dien('bus')}`), tranh('leaf', `f / a / e / l → ${dien('leaf')}`), tranh('lake', `e / k / a / l → ${dien('lake')}`), tranh('clock', `k / c / o / l / c → ${dien('clock')}`)])],
        1,
      ),
      B(
        '10. Look and complete. (Nhìn tranh, viết tiếp câu) (1 point)',
        [the([tranh('truck', `Look at the ${dien('truck')}.`), tranh('monkey', `There's a ${dien('monkey')}.`), tranh('horse', `That's a ${dien('horse')}.`), tranh('lemon', `Look at the ${dien('lemons')}.`)])],
        1,
      ),
    ],
  }),

  deTA({
    lop: 1,
    ki: 'giua-hk2',
    so: 3,
    units: 'Unit 9–12',
    thoiGian: 25,
    mota: 'Đề giữa học kì 2 Tiếng Anh 1 Global Success (Unit 9–12): nghe chọn tranh, nghe nối tên với tranh, nghe khoanh số và từ, nghe đúng sai; nhìn tranh khoanh từ, đọc câu đúng sai, khoanh chữ cái đầu; điền chữ cái, viết từ, hoàn thành câu.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and tick. (Nghe và chọn tranh đúng) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "F: Look! There's a mouse.",
            'K: Number two.',
            'M: Look at the truck.',
            'K: Number three.',
            'F: How many locks?',
            'M: Four.',
            'K: Number four.',
            'M: Look at the leaf.',
          ),
          ...chonTranh('1.', ['monkey', 'mouse', 'mother'], 1),
          ...chonTranh('2.', ['truck', 'bus', 'lake'], 0),
          ...chonTranh('3.', ['two', 'five', 'four'], 2),
          ...chonTranh('4.', ['leaf', 'clock', 'lake'], 0),
        ],
        1,
      ),
      B(
        '2. Listen and match. (Nghe và nối tên với tranh) (1 point)',
        [
          nghe(
            'K: Listen and match.',
            "F: I'm Lucy. Look at the lemons.",
            "M: I'm Bill. There's a monkey.",
            "F: I'm Mary. Look at the bus.",
            "M: I'm Tom. That's a clock.",
          ),
          noi(['1. Lucy', '2. Bill', '3. Mary', '4. Tom'], [so('monkey', 'a'), so('bus', 'b'), so('clock', 'c'), so('lemon', 'd')], [3, 0, 1, 2]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: How many clocks?',
            'M: Three.',
            'K: Number two.',
            'M: There are five mops.',
            'K: Number three.',
            "F: Look at him. He's running.",
            'K: Number four.',
            'M: Look at the lake.',
          ),
          text(`1. ${ch('three', ['two'], 1)} clocks`),
          text(`2. There are ${ch('five', ['four'], 0)} mops.`),
          text(`3. ${ch("He's", ["She's"], 0)} running.`),
          text(`4. Look at the ${ch('lake', ['leaf'], 1)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and write T (True) or F (False). (Nghe, đúng tranh ghi T, sai ghi F) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            "M: That's a mouse.",
            'K: Number two.',
            'F: Look at the lake.',
            'K: Number three.',
            "M: There's a bus.",
            'K: Number four.',
            'F: Look at the clock.',
          ),
          the([tranh('monkey', `1. ${ds(false)}`), tranh('lake', `2. ${ds(true)}`), tranh('truck', `3. ${ds(false)}`), tranh('clock', `4. ${ds(true)}`)]),
        ],
        1,
      ),
      B('5. Look and circle. (Nhìn tranh, khoanh từ đúng) (1 point)', [the([tron('monkey', ['mouse', 'mother'], 2), tron('lake', ['leaf', 'lemon'], 1), tron('bus', ['truck'], 1), tron('lemon', ['leaf'], 0)])], 1),
      B(
        '6. Look and read. Write T (True) or F (False). (Nhìn tranh, đọc câu, đúng ghi T, sai ghi F) (1 point)',
        [the([tranh('mouse', `That's a mouse. ${ds(true)}`), tranh('leaf', `Look at the lake. ${ds(false)}`), tranh('truck', `Look at the truck. ${ds(true)}`), tranh('monkey', `That's a horse. ${ds(false)}`)])],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Khoanh chữ cái đầu của từ) (1 point)',
        [the([tron('m', ['l', 'u'], 1, 'monkey'), tron('l', ['m', 'o'], 2, 'lemon'), tron('m', ['n', 'l'], 0, 'mother'), tron('l', ['m', 'u'], 2, 'leaf')])],
        1,
      ),
      B('8. Look and write the missing letter. (Điền chữ cái còn thiếu) (1 point)', [the([thieu('clock', 2), thieu('truck', 2), thieu('monkey', 0), thieu('lemon', 0)])], 1),
      B('9. Look and write the word. (Nhìn tranh, viết từ) (1 point)', [the([tranh('bus', dien('bus')), tranh('leaf', dien('leaf')), tranh('lake', dien('lake')), tranh('mouse', dien('mouse'))])], 1),
      B(
        '10. Look and complete. (Nhìn tranh, viết tiếp câu) (1 point)',
        [the([tranh('monkey', `That's a ${dien('monkey')}.`), tranh('clock', `There's a ${dien('clock')}.`), tranh('horse', `Look at the ${dien('horse')}.`), tranh('truck', `That's a ${dien('truck')}.`)])],
        1,
      ),
    ],
  }),

  deTA({
    lop: 1,
    ki: 'giua-hk2',
    so: 4,
    units: 'Unit 9–12',
    thoiGian: 25,
    mota: 'Đề giữa học kì 2 Tiếng Anh 1 Global Success (Unit 9–12): nghe đánh số tranh, nghe chọn tranh, nghe khoanh từ, nghe nối tên; đọc câu chọn tranh, nối tranh với từ, khoanh chữ cái còn thiếu; điền chữ cái, sắp xếp chữ cái, hoàn thành câu.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and number. (Nghe và nối số với tranh) (1 point)',
        [
          nghe(
            'K: Listen and number.',
            'K: Number one.',
            'F: Look at the lemons.',
            'K: Number two.',
            "M: There's a horse.",
            'K: Number three.',
            'F: Look at the bus.',
            'K: Number four.',
            'M: How many clocks?',
            'F: Two.',
          ),
          noi(['1', '2', '3', '4'], [so('horse', 'a'), so('clock', 'b'), so('bus', 'c'), so('lemon', 'd')], [3, 0, 2, 1]),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (Nghe và chọn tranh đúng) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: Look at the monkey.',
            'K: Number two.',
            'F: Look at the lake.',
            'K: Number three.',
            'M: There are three clocks.',
            'K: Number four.',
            "F: That's a truck.",
          ),
          ...chonTranh('1.', ['mouse', 'horse', 'monkey'], 2),
          ...chonTranh('2.', ['lake', 'leaf', 'bus'], 0),
          ...chonTranh('3.', ['two', 'three', 'five'], 1),
          ...chonTranh('4.', ['bus', 'clock', 'truck'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: How many pots?',
            'M: Four.',
            'K: Number two.',
            "M: Look at him. He's running.",
            'K: Number three.',
            "F: There's a mango.",
            'K: Number four.',
            'M: Look at the leaf.',
          ),
          text(`1. ${ch('four', ['three'], 0)} pots`),
          text(`2. Look at ${ch('him', ['her'], 1)}.`),
          text(`3. There's a ${ch('mango', ['monkey'], 0)}.`),
          text(`4. Look at the ${ch('leaf', ['lemons'], 1)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and match. (Nghe và nối tên với tranh) (1 point)',
        [
          nghe(
            'K: Listen and match.',
            "M: I'm Nam. Look at the bus.",
            "F: I'm Linh. There's a mouse.",
            "M: I'm Minh. Look at the lake.",
            "F: I'm Mary. That's a monkey.",
          ),
          noi(['1. Nam', '2. Linh', '3. Minh', '4. Mary'], [so('lake', 'a'), so('monkey', 'b'), so('bus', 'c'), so('mouse', 'd')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '5. Read and tick. (Đọc câu, chọn tranh đúng) (1 point)',
        [
          ...chonTranh("1. There's a mouse.", ['mouse', 'monkey', 'mother'], 0),
          ...chonTranh('2. Look at the lemons.', ['lake', 'lemon', 'leaf'], 1),
          ...chonTranh('3. There are four clocks.', ['four', 'two', 'three'], 0),
          ...chonTranh("4. That's a truck.", ['bus', 'clock', 'truck'], 2),
        ],
        1,
      ),
      B(
        '6. Look and match. (Nối tranh với từ) (1 point)',
        [noi([so('clock', '1'), so('leaf', '2'), so('horse', '3'), so('mother', '4')], ['a. horse', 'b. mother', 'c. clock', 'd. leaf'], [2, 3, 0, 1])],
        1,
      ),
      B(
        '7. Look and circle the missing letter. (Khoanh chữ cái còn thiếu) (1 point)',
        [
          the([
            tranh('truck', `tr_ck → ${ch('u', ['o', 'a'], 1)}`),
            tranh('lemon', `_emon → ${ch('l', ['m', 'n'], 2)}`),
            tranh('clock', `cl_ck → ${ch('o', ['u', 'a'], 0)}`),
            tranh('monkey', `_onkey → ${ch('m', ['n', 'l'], 1)}`),
          ]),
        ],
        1,
      ),
      B('8. Look and write the missing letter. (Điền chữ cái còn thiếu) (1 point)', [the([thieu('bus', 1), thieu('lake', 0), thieu('mouse', 0), thieu('horse', 1)])], 1),
      B(
        '9. Look and put the letters in order. (Nhìn tranh, sắp xếp chữ cái thành từ) (1 point)',
        [the([tranh('bus', `u / b / s → ${dien('bus')}`), tranh('leaf', `e / f / l / a → ${dien('leaf')}`), tranh('lake', `k / a / e / l → ${dien('lake')}`), tranh('clock', `o / c / k / c / l → ${dien('clock')}`)])],
        1,
      ),
      B(
        '10. Look and complete. (Nhìn tranh, viết tiếp câu) (1 point)',
        [the([tranh('lake', `Look at the ${dien('lake')}.`), tranh('mouse', `There's a ${dien('mouse')}.`), tranh('monkey', `That's a ${dien('monkey')}.`), tranh('truck', `Look at the ${dien('truck')}.`)])],
        1,
      ),
    ],
  }),

  deTA({
    lop: 1,
    ki: 'giua-hk2',
    so: 5,
    units: 'Unit 9–12',
    thoiGian: 25,
    mota: 'Đề giữa học kì 2 Tiếng Anh 1 Global Success (Unit 9–12): nghe chọn tranh, nghe đúng sai, nghe khoanh từ, nghe đánh số tranh; nhìn tranh khoanh từ, đọc câu đúng sai, khoanh chữ cái đầu; điền chữ cái, viết từ, sắp xếp chữ cái.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and tick. (Nghe và chọn tranh đúng) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'F: There are five mops.',
            'K: Number two.',
            'M: Look at the leaf.',
            'K: Number three.',
            "F: That's a mouse.",
            'K: Number four.',
            'M: Look at the bus.',
          ),
          ...chonTranh('1.', ['five', 'four', 'two'], 0),
          ...chonTranh('2.', ['lake', 'truck', 'leaf'], 2),
          ...chonTranh('3.', ['mouse', 'monkey', 'horse'], 0),
          ...chonTranh('4.', ['truck', 'bus', 'clock'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and write T (True) or F (False). (Nghe, đúng tranh ghi T, sai ghi F) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            'F: Look at the lemons.',
            'K: Number two.',
            "M: There's a horse.",
            'K: Number three.',
            'F: Look at the truck.',
            'K: Number four.',
            'M: How many clocks?',
            'F: Two.',
          ),
          the([tranh('lemon', `1. ${ds(true)}`), tranh('monkey', `2. ${ds(false)}`), tranh('truck', `3. ${ds(true)}`), tranh('three', `4. ${ds(false)}`)]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "M: That's a mango.",
            'K: Number two.',
            "F: Look at her. She's running.",
            'K: Number three.',
            'M: Look at Lucy.',
            'K: Number four.',
            'F: There are two locks.',
          ),
          text(`1. That's a ${ch('mango', ['mouse'], 1)}.`),
          text(`2. ${ch("She's", ["He's"], 1)} running.`),
          text(`3. Look at ${ch('Lucy', ['Mary'], 0)}.`),
          text(`4. There are two ${ch('locks', ['pots'], 0)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and number. (Nghe và nối số với tranh) (1 point)',
        [
          nghe(
            'K: Listen and number.',
            'K: Number one.',
            'M: Look at the lake.',
            'K: Number two.',
            "F: That's a monkey.",
            'K: Number three.',
            "M: There's a clock.",
            'K: Number four.',
            'F: Look at the truck.',
          ),
          noi(['1', '2', '3', '4'], [so('monkey', 'a'), so('truck', 'b'), so('lake', 'c'), so('clock', 'd')], [2, 0, 3, 1]),
        ],
        1,
      ),
      B('5. Look and circle. (Nhìn tranh, khoanh từ đúng) (1 point)', [the([tron('clock', ['lock', 'mop'], 0), tron('mother', ['monkey', 'mango'], 1), tron('leaf', ['lake'], 1), tron('bus', ['sun', 'truck'], 2)])], 1),
      B(
        '6. Look and read. Write T (True) or F (False). (Nhìn tranh, đọc câu, đúng ghi T, sai ghi F) (1 point)',
        [the([tranh('lake', `Look at the lake. ${ds(true)}`), tranh('lemon', `Look at the lake. ${ds(false)}`), tranh('mouse', `That's a mouse. ${ds(true)}`), tranh('bus', `Look at the truck. ${ds(false)}`)])],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Khoanh chữ cái đầu của từ) (1 point)',
        [the([tron('m', ['l', 'o'], 0, 'monkey'), tron('l', ['m', 'u'], 1, 'lake'), tron('m', ['l', 'n'], 2, 'mouse'), tron('l', ['o', 'm'], 0, 'leaf')])],
        1,
      ),
      B('8. Look and write the missing letter. (Điền chữ cái còn thiếu) (1 point)', [the([thieu('truck', 2), thieu('clock', 2), thieu('leaf', 0), thieu('mother', 0)])], 1),
      B('9. Look and write the word. (Nhìn tranh, viết từ) (1 point)', [the([tranh('bus', dien('bus')), tranh('lake', dien('lake')), tranh('mouse', dien('mouse')), tranh('horse', dien('horse'))])], 1),
      B(
        '10. Put the letters in order. (Sắp xếp chữ cái thành từ) (1 point)',
        [
          xep(1, ['n', 'u', 's', '(mặt trời)'], 'sun'),
          xep(2, ['p', 'o', 't', '(cái nồi)'], 'pot'),
          xep(3, ['k', 'c', 'o', 'l', '(ổ khoá)'], 'lock'),
          xep(4, ['p', 'm', 'o', '(cây lau nhà)'], 'mop'),
        ],
        1,
      ),
    ],
  }),

  /* ============================ CUỐI HỌC KÌ 2 (Unit 9–16) ============================ */
  deTA({
    lop: 1,
    ki: 'cuoi-hk2',
    so: 1,
    units: 'Unit 9–16',
    thoiGian: 25,
    mota: 'Đề cuối học kì 2 Tiếng Anh 1 Global Success (Unit 9–16: In the shop … At home): nghe chọn tranh, nghe nối tên, nghe khoanh từ, nghe đúng sai; đọc câu chọn tranh, nối tranh với từ, khoanh chữ cái đầu; điền chữ cái, viết từ, hoàn thành câu.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and tick. (Nghe và chọn tranh đúng) (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'M: I like noodles.',
            'K: Number two.',
            'F: I can see a tiger.',
            'K: Number three.',
            "M: That's my father.",
            'K: Number four.',
            'F: How many windows can you see?',
            'M: I can see six.',
          ),
          ...chonTranh('1.', ['lemon', 'noodle', 'leaf'], 1),
          ...chonTranh('2.', ['turtle', 'teddy bear', 'tiger'], 2),
          ...chonTranh('3.', ['father', 'mother', 'monkey'], 0),
          ...chonTranh('4.', ['six', 'eight', 'ten'], 0),
        ],
        1,
      ),
      B(
        '2. Listen and match. (Nghe và nối tên với tranh) (1 point)',
        [
          nghe(
            'K: Listen and match.',
            "F: Hi, I'm Mai. I can see a turtle.",
            "M: I'm Nam. I like noodles.",
            "F: I'm Linh. Look at the window.",
            "M: I'm Ben. I can see a teddy bear.",
          ),
          noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], [so('teddy bear', 'a'), so('turtle', 'b'), so('window', 'c'), so('noodle', 'd')], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: Point to your hair.',
            'K: Number two.',
            "M: She's having bananas.",
            'K: Number three.',
            'F: How many pens?',
            'M: Eight.',
            'K: Number four.',
            "M: It's a foot.",
          ),
          text(`1. Point to your ${ch('hair', ['hand'], 1)}.`),
          text(`2. She's having ${ch('bananas', ['noodles'], 0)}.`),
          text(`3. ${ch('eight', ['seven'], 1)} pens`),
          text(`4. It's a ${ch('foot', ['face'], 0)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and write T (True) or F (False). (Nghe, đúng tranh ghi T, sai ghi F) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            "F: It's a face.",
            'K: Number two.',
            'M: I can see a top.',
            'K: Number three.',
            "F: That's my mother.",
            'K: Number four.',
            'M: I can see a tiger.',
          ),
          the([tranh('face', `1. ${ds(true)}`), tranh('teddy bear', `2. ${ds(false)}`), tranh('mother', `3. ${ds(true)}`), tranh('turtle', `4. ${ds(false)}`)]),
        ],
        1,
      ),
      B(
        '5. Read and tick. (Đọc câu, chọn tranh đúng) (1 point)',
        [
          ...chonTranh('1. I can see a turtle.', ['tiger', 'turtle', 'teddy bear'], 1),
          ...chonTranh('2. Point to your face.', ['face', 'hair', 'father'], 0),
          ...chonTranh('3. Look at the window.', ['window', 'clock', 'book'], 0),
          ...chonTranh('4. I like noodles.', ['lemon', 'leaf', 'noodle'], 2),
        ],
        1,
      ),
      B(
        '6. Look and match. (Nối tranh với từ) (1 point)',
        [noi([so('tiger', '1'), so('face', '2'), so('window', '3'), so('father', '4')], ['a. window', 'b. father', 'c. tiger', 'd. face'], [2, 3, 0, 1])],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Khoanh chữ cái đầu của từ) (1 point)',
        [the([tron('n', ['m', 'w'], 0, 'noodle'), tron('t', ['f', 'l'], 1, 'tiger'), tron('f', ['t', 'w'], 2, 'face'), tron('w', ['m', 'n'], 1, 'window')])],
        1,
      ),
      B('8. Look and write the missing letter. (Điền chữ cái còn thiếu) (1 point)', [the([thieu('tiger', 0), thieu('window', 0), thieu('noodles', 0, 'noodle'), thieu('father', 0)])], 1),
      B('9. Look and write the word. (Nhìn tranh, viết từ) (1 point)', [the([tranh('leaf', dien('leaf')), tranh('hair', dien('hair')), tranh('book', dien('book')), tranh('bus', dien('bus'))])], 1),
      B(
        '10. Look and complete. (Nhìn tranh, viết tiếp câu) (1 point)',
        [the([tranh('teddy bear', `I can see a ${dien('teddy bear')}.`), tranh('father', `That's my ${dien('father')}.`), tranh('turtle', `I can see a ${dien('turtle')}.`), tranh('face', `It's a ${dien('face')}.`)])],
        1,
      ),
    ],
  }),

  deTA({
    lop: 1,
    ki: 'cuoi-hk2',
    so: 2,
    units: 'Unit 9–16',
    thoiGian: 25,
    mota: 'Đề cuối học kì 2 Tiếng Anh 1 Global Success (Unit 9–16): nghe đánh số tranh, nghe chọn tranh, nghe khoanh từ, nghe đúng sai; nhìn tranh khoanh từ, đọc câu đúng sai, khoanh chữ cái đầu; điền chữ cái, viết từ, sắp xếp chữ cái.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and number. (Nghe và nối số với tranh) (1 point)',
        [
          nghe(
            'K: Listen and number.',
            'K: Number one.',
            'F: I can see a turtle.',
            'K: Number two.',
            'M: Point to your face.',
            'K: Number three.',
            "F: That's my father.",
            'K: Number four.',
            'M: How many windows can you see?',
            'F: I can see seven.',
          ),
          noi(['1', '2', '3', '4'], [so('father', 'a'), so('window', 'b'), so('turtle', 'c'), so('face', 'd')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (Nghe và chọn tranh đúng) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "M: He's having noodles.",
            'K: Number two.',
            'F: I can see a teddy bear.',
            'K: Number three.',
            'M: Point to your hair.',
            'K: Number four.',
            'F: How many books?',
            'M: Nine.',
          ),
          ...chonTranh('1.', ['mouse', 'lemon', 'noodle'], 2),
          ...chonTranh('2.', ['teddy bear', 'tiger', 'turtle'], 0),
          ...chonTranh('3.', ['face', 'hair', 'father'], 1),
          ...chonTranh('4.', ['nine', 'ten', 'six'], 0),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: I like noodles.',
            'K: Number two.',
            "M: He's having chips.",
            'K: Number three.',
            'F: I can see a top.',
            'K: Number four.',
            'M: Look at the lake.',
          ),
          text(`1. I like ${ch('noodles', ['nuts'], 1)}.`),
          text(`2. ${ch("He's", ["She's"], 0)} having chips.`),
          text(`3. I can see a ${ch('top', ['tiger'], 0)}.`),
          text(`4. Look at the ${ch('lake', ['leaf'], 1)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and write T (True) or F (False). (Nghe, đúng tranh ghi T, sai ghi F) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            'M: Look at the bus.',
            'K: Number two.',
            "F: That's a monkey.",
            'K: Number three.',
            'M: Point to your hair.',
            'K: Number four.',
            'F: I can see a tiger.',
          ),
          the([tranh('truck', `1. ${ds(false)}`), tranh('monkey', `2. ${ds(true)}`), tranh('hair', `3. ${ds(true)}`), tranh('teddy bear', `4. ${ds(false)}`)]),
        ],
        1,
      ),
      B(
        '5. Look and circle. (Nhìn tranh, khoanh từ đúng) (1 point)',
        [the([tron('tiger', ['turtle', 'top'], 2), tron('window', ['washing', 'water'], 1), tron('father', ['face'], 0), tron('noodles', ['nuts'], 1, 'noodle')])],
        1,
      ),
      B(
        '6. Look and read. Write T (True) or F (False). (Nhìn tranh, đọc câu, đúng ghi T, sai ghi F) (1 point)',
        [the([tranh('face', `Point to your face. ${ds(true)}`), tranh('tiger', `I can see a turtle. ${ds(false)}`), tranh('father', `That's my father. ${ds(true)}`), tranh('window', `I can see a book. ${ds(false)}`)])],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Khoanh chữ cái đầu của từ) (1 point)',
        [the([tron('t', ['f', 'n'], 0, 'turtle'), tron('f', ['w', 't'], 1, 'father'), tron('n', ['m', 'w'], 2, 'noodle'), tron('w', ['n', 'm'], 0, 'window')])],
        1,
      ),
      B('8. Look and write the missing letter. (Điền chữ cái còn thiếu) (1 point)', [the([thieu('turtle', 0), thieu('face', 0), thieu('window', 0), thieu('noodles', 0, 'noodle')])], 1),
      B('9. Look and write the word. (Nhìn tranh, viết từ) (1 point)', [the([tranh('tiger', dien('tiger')), tranh('hair', dien('hair')), tranh('lake', dien('lake')), tranh('bus', dien('bus'))])], 1),
      B(
        '10. Put the letters in order. (Sắp xếp chữ cái thành từ) (1 point)',
        [
          xep(1, ['s', 't', 'u', 'n', '(hạt)'], 'nuts'),
          xep(2, ['t', 'o', 'o', 'f', '(bàn chân)'], 'foot'),
          xep(3, ['r', 'e', 't', 'a', 'w', '(nước)'], 'water'),
          xep(4, ['p', 'o', 'm', '(cây lau nhà)'], 'mop'),
        ],
        1,
      ),
    ],
  }),

  deTA({
    lop: 1,
    ki: 'cuoi-hk2',
    so: 3,
    units: 'Unit 9–16',
    thoiGian: 25,
    mota: 'Đề cuối học kì 2 Tiếng Anh 1 Global Success (Unit 9–16): nghe chọn tranh, nghe nối tên, nghe khoanh số và từ, nghe đúng sai; đọc câu chọn tranh, nối tranh với từ, khoanh chữ cái đầu; điền chữ cái, viết từ, hoàn thành câu.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and tick. (Nghe và chọn tranh đúng) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "F: That's my mother.",
            'K: Number two.',
            'M: I can see a turtle.',
            'K: Number three.',
            'F: Point to your hair.',
            'K: Number four.',
            "M: There's a mouse.",
          ),
          ...chonTranh('1.', ['father', 'monkey', 'mother'], 2),
          ...chonTranh('2.', ['tiger', 'turtle', 'teddy bear'], 1),
          ...chonTranh('3.', ['face', 'father', 'hair'], 2),
          ...chonTranh('4.', ['mouse', 'monkey', 'horse'], 0),
        ],
        1,
      ),
      B(
        '2. Listen and match. (Nghe và nối tên với tranh) (1 point)',
        [
          nghe(
            'K: Listen and match.',
            "F: I'm Lucy. I can see a tiger.",
            "M: I'm Bill. That's my father.",
            "F: I'm Linh. I like noodles.",
            "M: I'm Minh. Look at the bus.",
          ),
          noi(['1. Lucy', '2. Bill', '3. Linh', '4. Minh'], [so('bus', 'a'), so('noodle', 'b'), so('tiger', 'c'), so('father', 'd')], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: How many windows can you see?',
            'M: I can see eight.',
            'K: Number two.',
            'M: How many books?',
            'F: Ten.',
            'K: Number three.',
            "F: She's having nuts.",
            'K: Number four.',
            "M: It's a foot.",
          ),
          text(`1. ${ch('eight', ['nine'], 0)} windows`),
          text(`2. ${ch('ten', ['six'], 1)} books`),
          text(`3. She's having ${ch('nuts', ['noodles'], 1)}.`),
          text(`4. It's a ${ch('foot', ['face'], 0)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and write T (True) or F (False). (Nghe, đúng tranh ghi T, sai ghi F) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            'M: I can see a window.',
            'K: Number two.',
            'F: I like noodles.',
            'K: Number three.',
            'M: I can see a tiger.',
            'K: Number four.',
            'F: Point to your face.',
          ),
          the([tranh('window', `1. ${ds(true)}`), tranh('lemon', `2. ${ds(false)}`), tranh('tiger', `3. ${ds(true)}`), tranh('hair', `4. ${ds(false)}`)]),
        ],
        1,
      ),
      B(
        '5. Read and tick. (Đọc câu, chọn tranh đúng) (1 point)',
        [
          ...chonTranh("1. That's my father.", ['mother', 'father', 'monkey'], 1),
          ...chonTranh('2. I can see a teddy bear.', ['tiger', 'turtle', 'teddy bear'], 2),
          ...chonTranh('3. Point to your face.', ['face', 'hair', 'tiger'], 0),
          ...chonTranh('4. Look at the lake.', ['leaf', 'lake', 'lemon'], 1),
        ],
        1,
      ),
      B(
        '6. Look and match. (Nối tranh với từ) (1 point)',
        [noi([so('turtle', '1'), so('noodle', '2'), so('hair', '3'), so('window', '4')], ['a. hair', 'b. window', 'c. turtle', 'd. noodles'], [2, 3, 0, 1])],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Khoanh chữ cái đầu của từ) (1 point)',
        [the([tron('t', ['f', 'w'], 0, 'tiger'), tron('f', ['t', 'w'], 1, 'father'), tron('w', ['m', 'n'], 2, 'window'), tron('n', ['m', 'u'], 0, 'noodle')])],
        1,
      ),
      B('8. Look and write the missing letter. (Điền chữ cái còn thiếu) (1 point)', [the([thieu('turtle', 0), thieu('face', 0), thieu('teddy bear', 0), thieu('mouse', 0)])], 1),
      B('9. Look and write the word. (Nhìn tranh, viết từ) (1 point)', [the([tranh('bus', dien('bus')), tranh('leaf', dien('leaf')), tranh('lake', dien('lake')), tranh('book', dien('book'))])], 1),
      B(
        '10. Look and complete. (Nhìn tranh, viết tiếp câu) (1 point)',
        [the([tranh('tiger', `I can see a ${dien('tiger')}.`), tranh('mother', `That's my ${dien('mother')}.`), tranh('noodle', `I like ${dien('noodles')}.`), tranh('hair', `Point to your ${dien('hair')}.`)])],
        1,
      ),
    ],
  }),

  deTA({
    lop: 1,
    ki: 'cuoi-hk2',
    so: 4,
    units: 'Unit 9–16',
    thoiGian: 25,
    mota: 'Đề cuối học kì 2 Tiếng Anh 1 Global Success (Unit 9–16): nghe đánh số tranh, nghe chọn tranh, nghe khoanh từ, nghe nối tên; nhìn tranh khoanh từ, đọc câu đúng sai, khoanh chữ cái đầu; điền chữ cái, viết từ, hoàn thành câu.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and number. (Nghe và nối số với tranh) (1 point)',
        [
          nghe(
            'K: Listen and number.',
            'K: Number one.',
            'M: Look at the window.',
            'K: Number two.',
            'F: I can see a tiger.',
            'K: Number three.',
            'M: Point to your face.',
            'K: Number four.',
            "F: He's having noodles.",
          ),
          noi(['1', '2', '3', '4'], [so('noodle', 'a'), so('face', 'b'), so('window', 'c'), so('tiger', 'd')], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (Nghe và chọn tranh đúng) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "F: It's a face.",
            'K: Number two.',
            'M: I can see a turtle.',
            'K: Number three.',
            'F: How many windows can you see?',
            'M: I can see ten.',
            'K: Number four.',
            'M: Look at the truck.',
          ),
          ...chonTranh('1.', ['face', 'mother', 'hair'], 0),
          ...chonTranh('2.', ['teddy bear', 'turtle', 'tiger'], 1),
          ...chonTranh('3.', ['six', 'eight', 'ten'], 2),
          ...chonTranh('4.', ['bus', 'truck', 'clock'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: I like nuts.',
            'K: Number two.',
            "F: He's having bananas.",
            'K: Number three.',
            "M: That's my father.",
            'K: Number four.',
            'F: I can see a top.',
          ),
          text(`1. I like ${ch('nuts', ['noodles'], 0)}.`),
          text(`2. ${ch("He's", ["She's"], 1)} having bananas.`),
          text(`3. That's my ${ch('father', ['mother'], 1)}.`),
          text(`4. I can see a ${ch('top', ['teddy bear'], 0)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and match. (Nghe và nối tên với tranh) (1 point)',
        [
          nghe(
            'K: Listen and match.',
            "F: I'm Mary. Point to your hair.",
            "M: I'm Tom. I can see a turtle.",
            "F: I'm Linh. That's my father.",
            "M: I'm Nam. That's a mouse.",
          ),
          noi(['1. Mary', '2. Tom', '3. Linh', '4. Nam'], [so('mouse', 'a'), so('hair', 'b'), so('father', 'c'), so('turtle', 'd')], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '5. Look and circle. (Nhìn tranh, khoanh từ đúng) (1 point)',
        [the([tron('face', ['foot', 'father'], 0), tron('teddy bear', ['tiger'], 1), tron('hair', ['head', 'hand'], 1), tron('noodles', ['nuts', 'bananas'], 2, 'noodle')])],
        1,
      ),
      B(
        '6. Look and read. Write T (True) or F (False). (Nhìn tranh, đọc câu, đúng ghi T, sai ghi F) (1 point)',
        [the([tranh('turtle', `I can see a turtle. ${ds(true)}`), tranh('window', `I can see a tiger. ${ds(false)}`), tranh('hair', `Point to your hair. ${ds(true)}`), tranh('mother', `That's my father. ${ds(false)}`)])],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Khoanh chữ cái đầu của từ) (1 point)',
        [the([tron('t', ['n', 'f'], 2, 'tiger'), tron('w', ['m', 'f'], 0, 'window'), tron('n', ['m', 'w'], 1, 'noodle'), tron('f', ['t', 'w'], 2, 'father')])],
        1,
      ),
      B('8. Look and write the missing letter. (Điền chữ cái còn thiếu) (1 point)', [the([thieu('truck', 2), thieu('clock', 2), thieu('turtle', 0), thieu('face', 0)])], 1),
      B('9. Look and write the word. (Nhìn tranh, viết từ) (1 point)', [the([tranh('bus', dien('bus')), tranh('lake', dien('lake')), tranh('tiger', dien('tiger')), tranh('hair', dien('hair'))])], 1),
      B(
        '10. Look and complete. (Nhìn tranh, viết tiếp câu) (1 point)',
        [the([tranh('father', `That's my ${dien('father')}.`), tranh('teddy bear', `I can see a ${dien('teddy bear')}.`), tranh('face', `Point to your ${dien('face')}.`), tranh('noodle', `I like ${dien('noodles')}.`)])],
        1,
      ),
    ],
  }),

  deTA({
    lop: 1,
    ki: 'cuoi-hk2',
    so: 5,
    units: 'Unit 9–16',
    thoiGian: 25,
    mota: 'Đề cuối học kì 2 Tiếng Anh 1 Global Success (Unit 9–16): nghe chọn tranh, nghe đúng sai, nghe khoanh từ, nghe đánh số tranh; đọc câu chọn tranh, nối tranh với từ, khoanh chữ cái đầu; điền chữ cái, viết từ, sắp xếp chữ cái.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and tick. (Nghe và chọn tranh đúng) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'F: I can see a teddy bear.',
            'K: Number two.',
            'M: Point to your face.',
            'K: Number three.',
            "F: She's having noodles.",
            'K: Number four.',
            "M: That's a monkey.",
          ),
          ...chonTranh('1.', ['tiger', 'teddy bear', 'turtle'], 1),
          ...chonTranh('2.', ['hair', 'father', 'face'], 2),
          ...chonTranh('3.', ['noodle', 'lemon', 'leaf'], 0),
          ...chonTranh('4.', ['mouse', 'horse', 'monkey'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and write T (True) or F (False). (Nghe, đúng tranh ghi T, sai ghi F) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            "F: That's my mother.",
            'K: Number two.',
            'M: I can see a window.',
            'K: Number three.',
            'F: Look at the lake.',
            'K: Number four.',
            'M: I can see a tiger.',
          ),
          the([tranh('mother', `1. ${ds(true)}`), tranh('clock', `2. ${ds(false)}`), tranh('lake', `3. ${ds(true)}`), tranh('turtle', `4. ${ds(false)}`)]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: How many pencils?',
            'F: Nine.',
            'K: Number two.',
            'F: Point to your hand.',
            'K: Number three.',
            'M: I like bananas.',
            'K: Number four.',
            "F: Look at her. She's running.",
          ),
          text(`1. ${ch('nine', ['five'], 1)} pencils`),
          text(`2. Point to your ${ch('hand', ['head'], 0)}.`),
          text(`3. I like ${ch('bananas', ['noodles'], 1)}.`),
          text(`4. ${ch("She's", ["He's"], 0)} running.`),
        ],
        1,
      ),
      B(
        '4. Listen and number. (Nghe và nối số với tranh) (1 point)',
        [
          nghe(
            'K: Listen and number.',
            'K: Number one.',
            "M: That's my father.",
            'K: Number two.',
            'F: I can see a turtle.',
            'K: Number three.',
            'M: Point to your hair.',
            'K: Number four.',
            'F: How many windows can you see?',
            'M: I can see seven.',
          ),
          noi(['1', '2', '3', '4'], [so('hair', 'a'), so('window', 'b'), so('father', 'c'), so('turtle', 'd')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '5. Read and tick. (Đọc câu, chọn tranh đúng) (1 point)',
        [
          ...chonTranh('1. I can see a tiger.', ['teddy bear', 'tiger', 'turtle'], 1),
          ...chonTranh('2. Point to your hair.', ['hair', 'face', 'mother'], 0),
          ...chonTranh("3. He's having noodles.", ['lemon', 'mouse', 'noodle'], 2),
          ...chonTranh("4. That's my mother.", ['mother', 'father', 'monkey'], 0),
        ],
        1,
      ),
      B(
        '6. Look and match. (Nối tranh với từ) (1 point)',
        [noi([so('face', '1'), so('teddy bear', '2'), so('window', '3'), so('bus', '4')], ['a. bus', 'b. face', 'c. window', 'd. teddy bear'], [1, 3, 2, 0])],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Khoanh chữ cái đầu của từ) (1 point)',
        [the([tron('t', ['f', 'n'], 0, 'turtle'), tron('w', ['n', 'm'], 1, 'window'), tron('n', ['t', 'w'], 2, 'noodle'), tron('f', ['t', 'w'], 1, 'face')])],
        1,
      ),
      B('8. Look and write the missing letter. (Điền chữ cái còn thiếu) (1 point)', [the([thieu('tiger', 0), thieu('window', 0), thieu('father', 0), thieu('mouse', 0)])], 1),
      B('9. Look and write the word. (Nhìn tranh, viết từ) (1 point)', [the([tranh('hair', dien('hair')), tranh('face', dien('face')), tranh('book', dien('book')), tranh('leaf', dien('leaf'))])], 1),
      B(
        '10. Put the letters in order. (Sắp xếp chữ cái thành từ) (1 point)',
        [
          xep(1, ['d', 'n', 'a', 'h', '(bàn tay)'], 'hand'),
          xep(2, ['n', 's', 'u', '(mặt trời)'], 'sun'),
          xep(3, ['r', 'a', 't', 'e', 'w', '(nước)'], 'water'),
          xep(4, ['k', 'c', 'l', 'o', '(ổ khoá)'], 'lock'),
        ],
        1,
      ),
    ],
  }),
];
