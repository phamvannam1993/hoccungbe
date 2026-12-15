// Đề Tiếng Anh lớp 2 học kì 2 — sách Global Success 2 (Unit 9–16; giữa kì: Unit 9–12). Soạn bằng hàm ở ../thi-lop-1/ta.ts,
// theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// Đối chiếu sách (12/2026) — tên Unit: https://2048.vn/de-cuong-on-tap-tieng-anh-lop-2-global-success-t31580 và
// https://vietjack.com/tieng-anh-2-kn/trac-nghiem-unit-9-in-the-grocery-store.jsp (mục lục trắc nghiệm Unit 9–16).
// Chữ cái / âm, từ vựng, mẫu câu: giáo án VietJack https://vietjack.com/giao-an-tieng-anh-2/unit-N-lesson-L-lop-2-kntt.jsp
// (N = 9…16, L = 1, 2, 3), đã mở đủ 24 trang:
//   Unit 9  In the grocery store — Y/y /j/: yogurt, yams, yo-yos · Can you see the …? / I can see … · What do you want? – I want some …
//   Unit 10 At the zoo — Z/z /z/: zoo, zebra, zebu (+ ox, fox ở bài hát) · That's a … · Do you like the …? – Yes, I do. / No, I don't.
//   Unit 11 In the playground — I/i /aɪ/: sliding, riding, driving · What are they doing? – They're sliding. · He's/She's riding a bike.
//   Unit 12 At the café — A/a /eɪ/: grapes, cake, table (+ apple, bananas) · He's/She's having … · The … is/are on the table.
//   Unit 13 In the maths class — N/n /n/: eleven … fifteen · Can you see the number …? · What number is it? – It's …
//   Unit 14 At home — er /ə/: brother, sister, grandmother; sixteen … twenty · How old is your …? – He's/She's … · My sister is twenty.
//   Unit 15 In the clothes shop — sh /ʃ/: shirts, shoes, shorts · Look at the … · Where are the …? – Over there.
//   Unit 16 At the campsite — T/t /t/: tent, teapot, blanket · The … is on/in/near the … · Is the … near the …? – No, it isn't. It's …
// Không có ảnh: yogurt, yams, zebra, zebu, grapes, cake, shirts, shoes, shorts, tent, teapot → các từ này chỉ dùng ở câu chữ.
import type { Item, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, nghe, noi, text, xep } from '../thi-lop-1/ta';

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };
const h = (tu: string): Item => ({ img: anh(tu) });
/** Thẻ tranh + chữ (khoanh từ, đúng sai, điền chữ cái). */
const the = (items: [string, string][]): RawBlock => ({ t: 'cards', cols: 4, items: items.map(([tu, word]) => ({ img: anh(tu), word })) });
const the6 = (items: [string, string][]): RawBlock => ({ t: 'cards', cols: 3, items: items.map(([tu, word]) => ({ img: anh(tu), word })) });

const T1 = '1. Listen and tick. (Nghe và chọn tranh đúng) (1 point)';
const T2 = '2. Listen and match. (Nghe và nối) (1 point)';
const T3 = '3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)';
const T5 = '5. Look and circle. (Nhìn tranh và khoanh từ đúng) (1 point)';
const T6 = '6. Read and match. (Đọc và nối) (1 point)';
const T8 = '8. Look and write the missing letters. (Nhìn tranh, viết chữ cái còn thiếu) (1.5 points)';
const T9 = '9. Put the words in order. (Sắp xếp từ thành câu) (1.5 points)';
const TF = '7. Look and read. Choose T (true) or F (false). (Nhìn tranh, đọc và chọn T đúng / F sai) (1 point)';
const TF_DOC = '7. Read and choose T (true) or F (false). (Đọc đoạn văn rồi chọn T đúng / F sai) (1 point)';

const giua = (so: number, mota: string, bai: ReturnType<typeof B>[]): RawPhieu =>
  deTA({ lop: 2, ki: 'giua-hk2', so, units: 'Unit 9–12', thoiGian: 25, mota, phan: PHAN, bai });
const cuoi = (so: number, mota: string, bai: ReturnType<typeof B>[]): RawPhieu =>
  deTA({ lop: 2, ki: 'cuoi-hk2', so, units: 'Unit 9–16', thoiGian: 25, mota, phan: PHAN, bai });

export const DE_TA_L2_HK2: RawPhieu[] = [
  /* ───────────── GIỮA HỌC KÌ 2 (Unit 9–12) ───────────── */
  giua(1, 'Đề giữa học kì 2 Tiếng Anh 2 Global Success (Unit 9–12): nghe chọn tranh, nghe nối, nghe khoanh từ, nghe điền chữ cái; nhìn tranh khoanh từ, nối nửa câu, đúng sai; viết chữ còn thiếu, sắp xếp câu.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: What do you want?',
        'F: I want some yo-yos.',
        'K: Number two.',
        "F: Look! That's a fox.",
        'K: Number three.',
        "M: What's she doing?",
        "F: She's riding a bike.",
        'K: Number four.',
        "M: Look at Nam. He's having an apple.",
      ),
      ...chonTranh('1.', ['apple', 'yo-yo', 'kite'], 1),
      ...chonTranh('2.', ['ox', 'zoo', 'fox'], 2),
      ...chonTranh('3.', ['bike', 'car', 'ball'], 0),
      ...chonTranh('4.', ['table', 'apple', 'yo-yo'], 1),
    ], 1),
    B(T2, [
      nghe(
        'K: Listen and match.',
        "F: Look at Mai. She's riding a bike.",
        "M: Look at Nam. He's driving a car.",
        'F: Linh, what do you want? I want some yo-yos.',
        "M: Look at Ben. He's having an apple.",
      ),
      noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], [h('car'), h('apple'), h('bike'), h('yo-yo')], [2, 0, 3, 1]),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and circle.',
        'K: Number one.',
        'F: What do you want?',
        'M: I want some yams.',
        'K: Number two.',
        "M: Look! That's a zebra.",
        'K: Number three.',
        'F: What are they doing?',
        "M: They're sliding.",
        'K: Number four.',
        'F: The cake is on the table.',
      ),
      text(`1. I want some ${ch('yams', ['yogurt'], 0)}.`),
      text(`2. That's a ${ch('zebra', ['zebu'], 1)}.`),
      text(`3. They're ${ch('sliding', ['driving'], 0)}.`),
      text(`4. The ${ch('cake', ['grapes'], 1)} is on the table.`),
    ], 1),
    B('4. Listen and write the missing letter. (Nghe và viết chữ cái còn thiếu) (1 point)', [
      nghe('K: Listen and write the missing letter.', 'K: Number one.', 'F: yams', 'K: Number two.', 'M: zoo', 'K: Number three.', 'F: riding', 'K: Number four.', 'M: cake'),
      text(`1. ${dien('y')}ams      2. ${dien('z')}oo      3. r${dien('i')}ding      4. c${dien('a')}ke`),
    ], 1),
    B(T5, [the([['ox', ch('ox', ['fox'], 1)], ['yo-yo', ch('yo-yo', ['yams'], 0)], ['table', ch('table', ['cake'], 1)], ['car', ch('car', ['bike'], 0)]])], 1),
    B(T6, [noi(['1. I want some', "2. That's a", "3. She's riding", '4. The cake is'], ['a. on the table.', 'b. yams.', 'c. zebra.', 'd. a bike.'], [1, 2, 3, 0])], 1),
    B(TF, [
      the([
        ['fox', `That's an ox. ${ds(false)}`],
        ['bike', `He's riding a bike. ${ds(true)}`],
        ['apple', `She's having an apple. ${ds(true)}`],
        ['yo-yo', `I want some yams. ${ds(false)}`],
      ]),
    ], 1),
    B(T8, [
      the6([
        ['yo-yo', `y${dien('o')}-yo`],
        ['fox', `f${dien('o')}x`],
        ['table', `t${dien('a')}ble`],
        ['bike', `b${dien('i')}ke`],
        ['apple', `a${dien('p')}ple`],
        ['zoo', `z${dien('o')}o`],
      ]),
    ], 1.5),
    B(T9, [
      xep(1, ['some', 'want', 'I', 'yogurt', '.'], 'I want some yogurt.'),
      xep(2, ['a', "That's", 'zebra', '.'], "That's a zebra.|That is a zebra."),
      xep(3, ['are', 'They', 'sliding', '.'], "They are sliding.|They're sliding."),
    ], 1.5),
  ]),

  giua(2, 'Đề giữa học kì 2 Tiếng Anh 2 Global Success (Unit 9–12): nghe chọn tranh, nghe nối tranh, nghe khoanh từ, nghe khoanh chữ cái; khoanh từ theo tranh, nối câu hỏi – trả lời, đúng sai; viết chữ còn thiếu, sắp xếp câu.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'F: Do you like the ox?',
        'M: Yes, I do.',
        'K: Number two.',
        'M: What are they doing?',
        "F: They're driving cars.",
        'K: Number three.',
        'F: What do you want?',
        'M: I want some apples.',
        'K: Number four.',
        "M: Let's go to the zoo!",
      ),
      ...chonTranh('1.', ['fox', 'zoo', 'ox'], 2),
      ...chonTranh('2.', ['bike', 'ball', 'car'], 2),
      ...chonTranh('3.', ['apple', 'yo-yo', 'kite'], 0),
      ...chonTranh('4.', ['zoo', 'playground', 'table'], 0),
    ], 1),
    B(T2, [
      nghe(
        'K: Listen and match.',
        "M: I'm Bill. I want some yo-yos.",
        "F: I'm Lucy. I like the fox.",
        "M: I'm Minh. I'm riding a bike.",
        "F: I'm Mary. I'm having an apple.",
      ),
      noi(['1. Bill', '2. Lucy', '3. Minh', '4. Mary'], [h('fox'), h('yo-yo'), h('apple'), h('bike')], [1, 0, 3, 2]),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and circle.',
        'K: Number one.',
        "F: Look at Linh. She's having grapes.",
        'K: Number two.',
        "M: That's a zebu.",
        'K: Number three.',
        "F: Look at Tom. He's riding a bike.",
        'K: Number four.',
        'M: What do you want?',
        'F: I want some yo-yos.',
      ),
      text(`1. She's having ${ch('grapes', ['cake', 'yogurt'], 1)}.`),
      text(`2. That's a ${ch('zebu', ['zebra'], 0)}.`),
      text(`3. He's ${ch('riding', ['sliding', 'driving'], 2)} a bike.`),
      text(`4. I want some ${ch('yo-yos', ['yams'], 1)}.`),
    ], 1),
    B('4. Listen and circle the letter. (Nghe và khoanh chữ cái còn thiếu) (1 point)', [
      nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: zebra', 'K: Number two.', 'M: yo-yo', 'K: Number three.', 'F: table', 'K: Number four.', 'M: sliding'),
      text(`1. _ebra: ${ch('z', ['y'], 1)}`),
      text(`2. _o-yo: ${ch('y', ['z'], 0)}`),
      text(`3. t_ble: ${ch('a', ['i'], 1)}`),
      text(`4. sl_ding: ${ch('i', ['a'], 0)}`),
    ], 1),
    B(T5, [the([['apple', ch('apple', ['grapes', 'cake'], 2)], ['zoo', ch('zoo', ['yo-yo'], 0)], ['bike', ch('bike', ['car'], 1)], ['fox', ch('fox', ['ox'], 1)]])], 1),
    B(T6, [
      noi(
        ['1. What do you want?', '2. Do you like the zebu?', '3. What are they doing?', '4. Can you see the yo-yo?'],
        ['a. Yes, I can.', "b. They're sliding.", 'c. I want some grapes.', "d. No, I don't."],
        [2, 3, 1, 0],
      ),
    ], 1),
    B(TF, [
      the([
        ['car', `She's driving a car. ${ds(true)}`],
        ['ox', `That's a fox. ${ds(false)}`],
        ['yo-yo', `I can see a yo-yo. ${ds(true)}`],
        ['apple', `He's having grapes. ${ds(false)}`],
      ]),
    ], 1),
    B(T8, [
      the6([
        ['car', `c${dien('a')}r`],
        ['ox', `o${dien('x')}`],
        ['apple', `appl${dien('e')}`],
        ['yo-yo', `yo-y${dien('o')}`],
        ['table', `ta${dien('b')}le`],
        ['bike', `bi${dien('k')}e`],
      ]),
    ], 1.5),
    B(T9, [
      xep(1, ['want', 'What', 'you', 'do', '?'], 'What do you want?'),
      xep(2, ['riding', "He's", 'bike', 'a', '.'], "He's riding a bike.|He is riding a bike."),
      xep(3, ['is', 'The', 'on the table', 'cake', '.'], 'The cake is on the table.'),
    ], 1.5),
  ]),

  giua(3, 'Đề giữa học kì 2 Tiếng Anh 2 Global Success (Unit 9–12): nghe chọn tranh, nghe nối, nghe khoanh từ, nghe điền chữ cái; khoanh từ theo tranh, nối tranh – từ, đọc đoạn chọn đúng sai; viết chữ còn thiếu, sắp xếp câu.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: Can you see the ox?',
        'F: Yes. I can see the ox.',
        'K: Number two.',
        'M: What do you want?',
        'F: I want some yo-yos.',
        'K: Number three.',
        "F: Look at Mary. She's having an apple.",
        'K: Number four.',
        'F: What are they doing?',
        "M: They're riding bikes.",
      ),
      ...chonTranh('1.', ['ox', 'fox', 'bike'], 0),
      ...chonTranh('2.', ['kite', 'ball', 'yo-yo'], 2),
      ...chonTranh('3.', ['table', 'apple', 'car'], 1),
      ...chonTranh('4.', ['car', 'zoo', 'bike'], 2),
    ], 1),
    B(T2, [
      nghe(
        'K: Listen and match.',
        "F: What's Tom doing?",
        "M: He's driving a car.",
        "M: What's Linh doing?",
        "F: She's having cake.",
        "F: What's Ben doing?",
        "M: He's sliding.",
        "M: What's Mai doing?",
        "F: She's riding a bike.",
      ),
      noi(['1. Tom', '2. Linh', '3. Ben', '4. Mai'], ['a. sliding', 'b. riding a bike', 'c. driving a car', 'd. having cake'], [2, 3, 0, 1]),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and circle.',
        'K: Number one.',
        'M: The grapes are on the table.',
        'K: Number two.',
        'F: Do you like the zebra?',
        "M: No, I don't.",
        'K: Number three.',
        'M: What do you want?',
        'F: I want some yogurt.',
        'K: Number four.',
        "F: Look! That's an ox.",
      ),
      text(`1. The ${ch('grapes', ['bananas', 'apples'], 0)} are on the table.`),
      text(`2. Do you like the zebra? – ${ch("No, I don't", ['Yes, I do'], 1)}.`),
      text(`3. I want some ${ch('yogurt', ['yams', 'yo-yos'], 2)}.`),
      text(`4. That's an ${ch('ox', ['fox'], 0)}.`),
    ], 1),
    B('4. Listen and write the missing letter. (Nghe và viết chữ cái còn thiếu) (1 point)', [
      nghe('K: Listen and write the missing letter.', 'K: Number one.', 'M: zebu', 'K: Number two.', 'F: yogurt', 'K: Number three.', 'M: driving', 'K: Number four.', 'F: grapes'),
      text(`1. ${dien('z')}ebu      2. ${dien('y')}ogurt      3. dr${dien('i')}ving      4. gr${dien('a')}pes`),
    ], 1),
    B(T5, [the([['fox', ch('fox', ['ox'], 0)], ['car', ch('car', ['bike'], 1)], ['apple', ch('apple', ['table'], 0)], ['yo-yo', ch('yo-yo', ['zoo', 'ox'], 2)]])], 1),
    B('6. Look and match. (Nhìn tranh và nối với từ) (1 point)', [noi([h('zoo'), h('table'), h('bike'), h('ox')], ['a. table', 'b. ox', 'c. zoo', 'd. bike'], [2, 0, 3, 1])], 1),
    B(TF_DOC, [
      text("Hi. I'm Lucy. I'm at the zoo. That's a zebra. I like the zebra. That's a fox. I don't like the fox. I want some yogurt.", true),
      text(`1. Lucy is at the zoo. ${ds(true)}`),
      text(`2. She likes the zebra. ${ds(true)}`),
      text(`3. She likes the fox. ${ds(false)}`),
      text(`4. She wants some yams. ${ds(false)}`),
    ], 1),
    B(T8, [
      the6([
        ['zoo', `zo${dien('o')}`],
        ['fox', `fo${dien('x')}`],
        ['table', `tabl${dien('e')}`],
        ['car', `${dien('c')}ar`],
        ['apple', `ap${dien('p')}le`],
        ['yo-yo', `${dien('y')}o-yo`],
      ]),
    ], 1.5),
    B(T9, [
      xep(1, ['like', 'Do', 'zebra', 'you', 'the', '?'], 'Do you like the zebra?'),
      xep(2, ['having', "She's", 'grapes', '.'], "She's having grapes.|She is having grapes."),
      xep(3, ['some', 'I', 'yams', 'want', '.'], 'I want some yams.'),
    ], 1.5),
  ]),

  giua(4, 'Đề giữa học kì 2 Tiếng Anh 2 Global Success (Unit 9–12): nghe chọn tranh, nghe nối, nghe khoanh từ, nghe điền từ; khoanh từ theo tranh, nối câu hỏi – trả lời, đúng sai; viết chữ còn thiếu, sắp xếp câu.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: What do you want?',
        'F: I want some apples.',
        'K: Number two.',
        'F: Can you see the fox?',
        'M: Yes, I can.',
        'K: Number three.',
        "F: Look! They're sliding in the playground.",
        'K: Number four.',
        "M: Look at Bill. He's riding a bike.",
      ),
      ...chonTranh('1.', ['yo-yo', 'kite', 'apple'], 2),
      ...chonTranh('2.', ['ox', 'fox', 'zoo'], 1),
      ...chonTranh('3.', ['playground', 'zoo', 'table'], 0),
      ...chonTranh('4.', ['car', 'bike', 'kite'], 1),
    ], 1),
    B(T2, [
      nghe(
        'K: Listen and match.',
        'F: What do you want, Nam?',
        'M: I want some yams.',
        'M: What do you want, Mary?',
        'F: I want some yogurt.',
        'F: What do you want, Bill?',
        'M: I want some yo-yos.',
        'M: What do you want, Linh?',
        'F: I want some apples.',
      ),
      noi(['1. Nam', '2. Mary', '3. Bill', '4. Linh'], ['a. yogurt', 'b. yo-yos', 'c. apples', 'd. yams'], [3, 0, 1, 2]),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and circle.',
        'K: Number one.',
        "M: Look! That's a fox.",
        'K: Number two.',
        "F: Look at my mother. She's driving a car.",
        'K: Number three.',
        'M: The apple is on the table.',
        'K: Number four.',
        'F: Can you see the yams?',
        'M: Yes, I can.',
      ),
      text(`1. That's a ${ch('fox', ['zebu', 'zebra'], 2)}.`),
      text(`2. She's ${ch('driving', ['riding'], 1)} a car.`),
      text(`3. The ${ch('apple', ['cake'], 1)} is on the table.`),
      text(`4. Can you see the ${ch('yams', ['yo-yos'], 0)}?`),
    ], 1),
    B('4. Listen and complete. (Nghe và điền từ) (1 point)', [
      nghe(
        'K: Listen and complete.',
        'K: Number one.',
        'F: I want some yogurt.',
        'K: Number two.',
        "M: That's a zebra.",
        'K: Number three.',
        "F: They're riding bikes.",
        'K: Number four.',
        "M: He's having grapes.",
      ),
      text('( grapes · riding · yogurt · zebra )', true),
      text(`1. I want some ${dien('yogurt')}.`),
      text(`2. That's a ${dien('zebra')}.`),
      text(`3. They're ${dien('riding')} bikes.`),
      text(`4. He's having ${dien('grapes')}.`),
    ], 1),
    B(T5, [the([['table', ch('table', ['cake'], 0)], ['fox', ch('fox', ['ox'], 1)], ['zoo', ch('zoo', ['yams', 'yo-yo'], 2)], ['bike', ch('bike', ['kite'], 0)]])], 1),
    B(T6, [
      noi(
        ['1. Do you like the ox?', '2. What do you want?', '3. What are they doing?', '4. Can you see the zebra?'],
        ['a. I want some yogurt.', 'b. Yes, I can.', 'c. Yes, I do.', "d. They're driving cars."],
        [2, 0, 3, 1],
      ),
    ], 1),
    B(TF, [
      the([
        ['bike', `She's driving a car. ${ds(false)}`],
        ['fox', `That's a fox. ${ds(true)}`],
        ['apple', `He's having an apple. ${ds(true)}`],
        ['ox', `That's a zebra. ${ds(false)}`],
      ]),
    ], 1),
    B(T8, [
      the6([
        ['ox', `${dien('o')}x`],
        ['car', `ca${dien('r')}`],
        ['apple', `${dien('a')}pple`],
        ['table', `t${dien('a')}ble`],
        ['bike', `${dien('b')}ike`],
        ['fox', `${dien('f')}ox`],
      ]),
    ], 1.5),
    B(T9, [
      xep(1, ["That's", 'zebu', 'a', '.'], "That's a zebu.|That is a zebu."),
      xep(2, ['are', 'What', 'doing', 'they', '?'], 'What are they doing?'),
      xep(3, ['are', 'grapes', 'The', 'on the table', '.'], 'The grapes are on the table.'),
    ], 1.5),
  ]),

  giua(5, 'Đề giữa học kì 2 Tiếng Anh 2 Global Success (Unit 9–12): nghe chọn tranh, nghe nối tranh, nghe khoanh từ, nghe điền chữ cái; khoanh từ theo tranh, nối nửa câu, đọc đoạn chọn đúng sai; viết chữ còn thiếu, sắp xếp câu.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: What do you want?',
        'F: I want some yo-yos.',
        'K: Number two.',
        'F: What is he doing?',
        "M: He's driving a car.",
        'K: Number three.',
        "M: Look! That's an ox.",
        'K: Number four.',
        "F: Look at Minh. He's having an apple.",
      ),
      ...chonTranh('1.', ['yo-yo', 'apple', 'ball'], 0),
      ...chonTranh('2.', ['bike', 'car', 'kite'], 1),
      ...chonTranh('3.', ['zoo', 'fox', 'ox'], 2),
      ...chonTranh('4.', ['yo-yo', 'table', 'apple'], 2),
    ], 1),
    B(T2, [
      nghe(
        'K: Listen and match.',
        "M: I'm Ben. I like the fox.",
        "F: I'm Mai. I'm riding a bike.",
        "M: I'm Tom. I want some yo-yos.",
        "F: I'm Lucy. I'm driving a toy car.",
      ),
      noi(['1. Ben', '2. Mai', '3. Tom', '4. Lucy'], [h('yo-yo'), h('fox'), h('car'), h('bike')], [1, 3, 0, 2]),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and circle.',
        'K: Number one.',
        'M: Do you like the zebu?',
        'F: Yes, I do.',
        'K: Number two.',
        "F: Look! They're riding bikes.",
        'K: Number three.',
        "M: Look at Mary. She's having cake.",
        'K: Number four.',
        'F: What do you want?',
        'M: I want some yams.',
      ),
      text(`1. Do you like the ${ch('zebu', ['zebra'], 0)}?`),
      text(`2. They're ${ch('riding', ['sliding', 'driving'], 1)} bikes.`),
      text(`3. She's having ${ch('cake', ['grapes'], 0)}.`),
      text(`4. I want some ${ch('yams', ['yo-yos', 'yogurt'], 2)}.`),
    ], 1),
    B('4. Listen and write the missing letter. (Nghe và viết chữ cái còn thiếu) (1 point)', [
      nghe('K: Listen and write the missing letter.', 'K: Number one.', 'F: yo-yos', 'K: Number two.', 'M: zebra', 'K: Number three.', 'F: sliding', 'K: Number four.', 'M: table'),
      text(`1. ${dien('y')}o-yos      2. ${dien('z')}ebra      3. sl${dien('i')}ding      4. t${dien('a')}ble`),
    ], 1),
    B(T5, [the([['car', ch('car', ['bike'], 1)], ['ox', ch('ox', ['fox', 'zoo'], 0)], ['yo-yo', ch('yo-yo', ['yams', 'yogurt'], 2)], ['table', ch('table', ['cake'], 0)]])], 1),
    B(T6, [noi(['1. Do you like', "2. They're driving", '3. I want some', '4. The grapes are'], ['a. on the table.', 'b. the zebra?', 'c. cars.', 'd. yogurt.'], [1, 2, 3, 0])], 1),
    B(TF_DOC, [
      text("Hello. I'm Nam. I'm at the café with my mum. I'm having cake. Mum is having grapes. The cake and the grapes are on the table.", true),
      text(`1. Nam is at the zoo. ${ds(false)}`),
      text(`2. Nam is having cake. ${ds(true)}`),
      text(`3. Mum is having yogurt. ${ds(false)}`),
      text(`4. The grapes are on the table. ${ds(true)}`),
    ], 1),
    B(T8, [
      the6([
        ['zoo', `${dien('z')}oo`],
        ['bike', `bik${dien('e')}`],
        ['ox', `o${dien('x')}`],
        ['car', `c${dien('a')}r`],
        ['yo-yo', `yo-${dien('y')}o`],
        ['apple', `app${dien('l')}e`],
      ]),
    ], 1.5),
    B(T9, [
      xep(1, ['the', 'see', 'I', 'yo-yos', 'can', '.'], 'I can see the yo-yos.'),
      xep(2, ['you', 'Do', 'the', 'like', 'fox', '?'], 'Do you like the fox?'),
      xep(3, ['driving', "She's", 'car', 'a', '.'], "She's driving a car.|She is driving a car."),
    ], 1.5),
  ]),

  /* ───────────── CUỐI HỌC KÌ 2 (Unit 9–16) ───────────── */
  cuoi(1, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe nối số tuổi, nghe khoanh từ, nghe viết số; khoanh từ theo tranh, nối câu hỏi – trả lời, đọc đoạn chọn đúng sai; viết chữ còn thiếu, sắp xếp câu.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: What number is it?',
        "F: It's twelve.",
        'K: Number two.',
        'F: How old is your brother?',
        "M: He's seventeen.",
        'K: Number three.',
        "F: Look! That's my grandmother.",
        'K: Number four.',
        'M: The blanket is in the tent.',
      ),
      ...chonTranh('1.', ['twelve', 'twenty', 'eleven'], 0),
      ...chonTranh('2.', ['sixteen', 'eighteen', 'seventeen'], 2),
      ...chonTranh('3.', ['mother', 'grandmother', 'sister'], 1),
      ...chonTranh('4.', ['table', 'blanket', 'yo-yo'], 1),
    ], 1),
    B(T2, [
      nghe(
        'K: Listen and match.',
        'F: Tom, how old is your brother?',
        "M: He's eighteen.",
        'M: Lucy, how old is your sister?',
        "F: She's sixteen.",
        'F: Minh, how old is your brother?',
        "M: He's nineteen.",
        'M: Linh, how old is your sister?',
        "F: She's twenty.",
      ),
      noi(["1. Tom's brother", "2. Lucy's sister", "3. Minh's brother", "4. Linh's sister"], [h('sixteen'), h('twenty'), h('eighteen'), h('nineteen')], [2, 0, 3, 1]),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and circle.',
        'K: Number one.',
        'M: Look at the shorts.',
        'K: Number two.',
        'F: Where are the shoes?',
        'M: Over there.',
        'K: Number three.',
        'M: The teapot is on the table.',
        'K: Number four.',
        'F: What do you want?',
        'M: I want some yogurt.',
      ),
      text(`1. Look at the ${ch('shorts', ['shirts'], 1)}.`),
      text(`2. Where are the ${ch('shoes', ['shirts', 'shorts'], 0)}?`),
      text(`3. The teapot is ${ch('on', ['in', 'near'], 0)} the table.`),
      text(`4. I want some ${ch('yogurt', ['yams'], 1)}.`),
    ], 1),
    B('4. Listen and write the number. (Nghe và viết số) (1 point)', [
      nghe(
        'K: Listen and write the number.',
        'K: Number one.',
        'M: Can you see the number fourteen?',
        'K: Number two.',
        'F: What number is it?',
        "M: It's eleven.",
        'K: Number three.',
        'M: How old is your sister?',
        "F: She's sixteen.",
        'K: Number four.',
        'F: My brother is nineteen.',
      ),
      text(`1. Can you see the number ${dien('14|fourteen')}?`),
      text(`2. It's ${dien('11|eleven')}.`),
      text(`3. She's ${dien('16|sixteen')}.`),
      text(`4. My brother is ${dien('19|nineteen')}.`),
    ], 1),
    B(T5, [the([['grandmother', ch('grandmother', ['mother'], 1)], ['thirteen', ch('thirteen', ['fifteen', 'twelve'], 2)], ['blanket', ch('blanket', ['teapot'], 0)], ['brother', ch('brother', ['sister'], 0)]])], 1),
    B(T6, [
      noi(
        ['1. What number is it?', '2. How old is your sister?', '3. Where are the shoes?', '4. Is the tent near the table?'],
        ['a. Over there.', "b. No, it isn't.", "c. It's eleven.", "d. She's eighteen."],
        [2, 3, 0, 1],
      ),
    ], 1),
    B(TF_DOC, [
      text("Hi. I'm Mary. This is my family. We are at the campsite. My brother is sixteen. My sister is twenty. Our tent is near the table.", true),
      text(`1. Mary's brother is sixteen. ${ds(true)}`),
      text(`2. Her sister is eighteen. ${ds(false)}`),
      text(`3. They are at the zoo. ${ds(false)}`),
      text(`4. The tent is near the table. ${ds(true)}`),
    ], 1),
    B(T8, [
      the6([
        ['sister', `sist${dien('er')}`],
        ['brother', `broth${dien('er')}`],
        ['blanket', `blanke${dien('t')}`],
        ['twelve', `twel${dien('v')}e`],
        ['fifteen', `fi${dien('f')}teen`],
        ['grandmother', `grandmo${dien('th')}er`],
      ]),
    ], 1.5),
    B(T9, [
      xep(1, ['is', 'How old', 'your', 'brother', '?'], 'How old is your brother?'),
      xep(2, ['the', 'Where', 'shoes', 'are', '?'], 'Where are the shoes?'),
      xep(3, ['is', 'The', 'in the tent', 'blanket', '.'], 'The blanket is in the tent.'),
    ], 1.5),
  ]),

  cuoi(2, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe nối, nghe khoanh từ; khoanh từ theo tranh, nối nửa câu, đúng sai theo tranh; viết chữ còn thiếu, sắp xếp câu.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'F: Can you see the number fifteen?',
        'M: Yes, I can.',
        'K: Number two.',
        'M: How old is your sister?',
        "F: She's nineteen.",
        'K: Number three.',
        'F: What are they doing?',
        "M: They're riding bikes.",
        'K: Number four.',
        'M: Look at my brother.',
      ),
      ...chonTranh('1.', ['eleven', 'fifteen', 'fourteen'], 1),
      ...chonTranh('2.', ['nineteen', 'nine', 'eighteen'], 0),
      ...chonTranh('3.', ['car', 'table', 'bike'], 2),
      ...chonTranh('4.', ['brother', 'sister', 'grandmother'], 0),
    ], 1),
    B(T2, [
      nghe(
        'K: Listen and match.',
        "F: I'm Mai. Look at the shirts! I like the shirts.",
        "M: I'm Nam. Look at the shorts! I like the shorts.",
        "F: I'm Mary. Where are the shoes? I like the shoes.",
        "M: I'm Ben. I want some yo-yos.",
      ),
      noi(['1. Mai', '2. Nam', '3. Mary', '4. Ben'], ['a. shoes', 'b. shirts', 'c. shorts', 'd. yo-yos'], [1, 2, 0, 3]),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and circle.',
        'K: Number one.',
        'F: The teapot is in the tent.',
        'K: Number two.',
        'M: What number is it?',
        "F: It's twelve.",
        'K: Number three.',
        'F: Do you like the ox?',
        'M: Yes, I do.',
        'K: Number four.',
        "M: Look at Lucy. She's having grapes.",
      ),
      text(`1. The teapot is ${ch('in', ['on'], 0)} the tent.`),
      text(`2. It's ${ch('twelve', ['twenty'], 1)}.`),
      text(`3. Do you like the ${ch('ox', ['zebra', 'fox'], 2)}?`),
      text(`4. She's having ${ch('grapes', ['cake'], 1)}.`),
    ], 1),
    B('4. Listen and circle the word you hear. (Nghe và khoanh từ em nghe được) (1 point)', [
      nghe('K: Listen and circle the word you hear.', 'K: Number one.', 'M: shirts', 'K: Number two.', 'F: sister', 'K: Number three.', 'M: teapot', 'K: Number four.', 'F: fourteen'),
      text(`1. ${ch('shirts', ['shorts'], 0)}`),
      text(`2. ${ch('sister', ['brother'], 1)}`),
      text(`3. ${ch('teapot', ['tent'], 1)}`),
      text(`4. ${ch('fourteen', ['thirteen', 'fifteen'], 2)}`),
    ], 1),
    B(T5, [the([['father', ch('father', ['mother', 'brother'], 0)], ['eighteen', ch('eighteen', ['eleven'], 1)], ['blanket', ch('blanket', ['table'], 0)], ['grandmother', ch('grandmother', ['sister', 'mother'], 2)]])], 1),
    B(T6, [noi(['1. How old is', '2. The teapot is', '3. Look at', '4. Can you see'], ['a. the number twelve?', 'b. the shorts.', 'c. your sister?', 'd. on the table.'], [2, 3, 1, 0])], 1),
    B(TF, [
      the([
        ['brother', `This is my sister. ${ds(false)}`],
        ['twenty', `It's twenty. ${ds(true)}`],
        ['table', `It's a tent. ${ds(false)}`],
        ['blanket', `It's a blanket. ${ds(true)}`],
      ]),
    ], 1),
    B(T8, [
      the6([
        ['brother', `bro${dien('th')}er`],
        ['mother', `moth${dien('er')}`],
        ['table', `tab${dien('l')}e`],
        ['eleven', `e${dien('l')}even`],
        ['sixteen', `six${dien('t')}een`],
        ['yo-yo', `y${dien('o')}-yo`],
      ]),
    ], 1.5),
    B(T9, [
      xep(1, ['number', 'What', 'it', 'is', '?'], 'What number is it?'),
      xep(2, ['twenty', 'My', 'is', 'sister', '.'], 'My sister is twenty.'),
      xep(3, ['at', 'Look', 'shirts', 'the', '.'], 'Look at the shirts.'),
    ], 1.5),
  ]),

  cuoi(3, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe nối, nghe khoanh từ, nghe điền chữ cái; khoanh từ theo tranh, nối câu hỏi – trả lời, đọc đoạn chọn đúng sai; viết chữ còn thiếu, sắp xếp câu.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: What number is it?',
        "F: It's sixteen.",
        'K: Number two.',
        "F: Look! That's my father.",
        'K: Number three.',
        'M: Do you like the fox?',
        'F: Yes, I do.',
        'K: Number four.',
        'F: Can you see the blanket?',
        "M: Yes. It's in the tent.",
      ),
      ...chonTranh('1.', ['seven', 'seventeen', 'sixteen'], 2),
      ...chonTranh('2.', ['father', 'mother', 'sister'], 0),
      ...chonTranh('3.', ['ox', 'fox', 'zoo'], 1),
      ...chonTranh('4.', ['table', 'bike', 'blanket'], 2),
    ], 1),
    B(T2, [
      nghe(
        'K: Listen and match.',
        "F: What's Tom doing?",
        "M: He's having grapes.",
        "M: What's Lucy doing?",
        "F: She's riding a bike.",
        "F: What's Minh doing?",
        "M: He's sliding.",
        "M: What's Mary doing?",
        "F: She's driving a car.",
      ),
      noi(['1. Tom', '2. Lucy', '3. Minh', '4. Mary'], ['a. riding a bike', 'b. driving a car', 'c. sliding', 'd. having grapes'], [3, 0, 2, 1]),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and circle.',
        'K: Number one.',
        'M: How old is your sister?',
        "F: She's eighteen.",
        'K: Number two.',
        'F: Where are the shorts?',
        'M: Over there.',
        'K: Number three.',
        'M: Is the tent near the table?',
        'F: Yes, it is. The tent is near the table.',
      ),
      text(`1. How old is your ${ch('sister', ['brother'], 1)}?`),
      text(`2. She's ${ch('eighteen', ['sixteen', 'seventeen'], 2)}.`),
      text(`3. Where are the ${ch('shorts', ['shoes'], 0)}?`),
      text(`4. The tent is ${ch('near', ['in'], 1)} the table.`),
    ], 1),
    B('4. Listen and write the missing letters. (Nghe và viết chữ cái còn thiếu) (1 point)', [
      nghe('K: Listen and write the missing letters.', 'K: Number one.', 'F: shirts', 'K: Number two.', 'M: teapot', 'K: Number three.', 'F: eleven', 'K: Number four.', 'M: brother'),
      text(`1. ${dien('sh')}irts      2. ${dien('t')}eapot      3. eleve${dien('n')}      4. broth${dien('er')}`),
    ], 1),
    B(T5, [the([['fifteen', ch('fifteen', ['fourteen'], 1)], ['mother', ch('mother', ['brother'], 0)], ['ox', ch('ox', ['fox', 'zoo'], 2)], ['twelve', ch('twelve', ['twenty'], 0)]])], 1),
    B(T6, [
      noi(
        ['1. What do you want?', '2. Where are the shirts?', '3. What are they doing?', '4. Is the blanket in the tent?'],
        ['a. Yes, it is.', 'b. I want some yams.', "c. They're sliding.", 'd. Over there.'],
        [1, 3, 2, 0],
      ),
    ], 1),
    B(TF_DOC, [
      text("Look at my family. This is my father. This is my mother. This is my brother. He's nineteen. This is my sister. She's fifteen. My sister likes the shoes. My brother likes the shirts.", true),
      text(`1. My brother is nineteen. ${ds(true)}`),
      text(`2. My sister is seventeen. ${ds(false)}`),
      text(`3. My sister likes the shoes. ${ds(true)}`),
      text(`4. My brother likes the shorts. ${ds(false)}`),
    ], 1),
    B(T8, [
      the6([
        ['sister', `${dien('s')}ister`],
        ['grandmother', `gran${dien('d')}mother`],
        ['twenty', `twen${dien('t')}y`],
        ['fourteen', `fou${dien('r')}teen`],
        ['blanket', `bl${dien('a')}nket`],
        ['fox', `f${dien('o')}x`],
      ]),
    ], 1.5),
    B(T9, [
      xep(1, ['the', 'Is', 'near', 'tent', 'the table', '?'], 'Is the tent near the table?'),
      xep(2, ['is', 'My', 'seventeen', 'brother', '.'], 'My brother is seventeen.'),
      xep(3, ['you', 'the number', 'see', 'Can', 'eleven', '?'], 'Can you see the number eleven?'),
    ], 1.5),
  ]),

  cuoi(4, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe nối vị trí đồ vật, nghe khoanh từ, nghe khoanh chữ cái; khoanh từ theo tranh, nối tranh – câu, đọc đoạn chọn đúng sai; viết chữ còn thiếu, sắp xếp câu.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'F: Can you see the number twenty?',
        'M: Yes, I can.',
        'K: Number two.',
        'M: Look at my sister.',
        'K: Number three.',
        'F: What is he doing?',
        "M: He's driving a car.",
        'K: Number four.',
        'M: What do you want?',
        'F: I want some yo-yos.',
      ),
      ...chonTranh('1.', ['twenty', 'twelve', 'two'], 0),
      ...chonTranh('2.', ['brother', 'sister', 'mother'], 1),
      ...chonTranh('3.', ['bike', 'yo-yo', 'car'], 2),
      ...chonTranh('4.', ['apple', 'yo-yo', 'blanket'], 1),
    ], 1),
    B(T2, [
      nghe(
        'K: Listen and match.',
        'M: The teapot is on the table.',
        'F: The blanket is in the tent.',
        'M: The tent is near the fence.',
        'F: The cake is near the teapot.',
      ),
      noi(['1. The teapot', '2. The blanket', '3. The tent', '4. The cake'], ['a. in the tent', 'b. near the teapot', 'c. on the table', 'd. near the fence'], [2, 0, 3, 1]),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and circle.',
        'K: Number one.',
        'F: My brother is twenty.',
        'K: Number two.',
        'M: Look at the shirts.',
        'K: Number three.',
        'F: What number is it?',
        "M: It's thirteen.",
        'K: Number four.',
        'M: What are they doing?',
        "F: They're sliding.",
      ),
      text(`1. My ${ch('brother', ['sister'], 0)} is twenty.`),
      text(`2. Look at the ${ch('shirts', ['shoes'], 1)}.`),
      text(`3. It's ${ch('thirteen', ['fourteen', 'fifteen'], 2)}.`),
      text(`4. They're ${ch('sliding', ['riding'], 0)}.`),
    ], 1),
    B('4. Listen and circle the missing letters. (Nghe và khoanh chữ cái còn thiếu) (1 point)', [
      nghe('K: Listen and circle the missing letters.', 'K: Number one.', 'F: tent', 'K: Number two.', 'M: shoes', 'K: Number three.', 'F: nineteen', 'K: Number four.', 'M: brother'),
      text(`1. _ent: ${ch('t', ['sh'], 0)}`),
      text(`2. __oes: ${ch('sh', ['t'], 1)}`),
      text(`3. _ineteen: ${ch('n', ['z'], 1)}`),
      text(`4. broth__: ${ch('er', ['sh'], 0)}`),
    ], 1),
    B(T5, [the([['table', ch('table', ['tent'], 0)], ['nineteen', ch('nineteen', ['nine'], 1)], ['father', ch('father', ['brother', 'mother'], 2)], ['car', ch('car', ['bike'], 0)]])], 1),
    B('6. Look and match. (Nhìn tranh và nối với câu) (1 point)', [
      noi([h('grandmother'), h('fifteen'), h('blanket'), h('bike')], ["a. It's fifteen.", "b. She's riding a bike.", 'c. This is my grandmother.', 'd. The blanket is in the tent.'], [2, 0, 3, 1]),
    ], 1),
    B(TF_DOC, [
      text("Hello. I'm Bill. I'm at the campsite with my father and my brother. My brother is eighteen. Our tent is big. The blanket is in the tent. The teapot is on the table.", true),
      text(`1. Bill is at the campsite. ${ds(true)}`),
      text(`2. His brother is nineteen. ${ds(false)}`),
      text(`3. The blanket is in the tent. ${ds(true)}`),
      text(`4. The teapot is in the tent. ${ds(false)}`),
    ], 1),
    B(T8, [
      the6([
        ['father', `fath${dien('er')}`],
        ['blanket', `${dien('b')}lanket`],
        ['seventeen', `seve${dien('n')}teen`],
        ['table', `${dien('t')}able`],
        ['grandmother', `grandmoth${dien('er')}`],
        ['bike', `b${dien('i')}ke`],
      ]),
    ], 1.5),
    B(T9, [
      xep(1, ['old', 'How', 'your', 'is', 'sister', '?'], 'How old is your sister?'),
      xep(2, ['are', 'Where', 'shorts', 'the', '?'], 'Where are the shorts?'),
      xep(3, ['is', 'The', 'teapot', 'on the table', '.'], 'The teapot is on the table.'),
    ], 1.5),
  ]),

  cuoi(5, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe nối, nghe khoanh từ, nghe chọn đúng sai theo tranh; khoanh từ theo tranh, nối nửa câu, đúng sai theo tranh; viết chữ còn thiếu, sắp xếp câu.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: How old is your brother?',
        "F: He's sixteen.",
        'K: Number two.',
        'F: What number is it?',
        "M: It's eleven.",
        'K: Number three.',
        'M: Look! This is my grandmother.',
        'K: Number four.',
        'F: Do you like the ox?',
        'M: Yes, I do.',
      ),
      ...chonTranh('1.', ['seventeen', 'sixteen', 'eighteen'], 1),
      ...chonTranh('2.', ['seven', 'twelve', 'eleven'], 2),
      ...chonTranh('3.', ['grandmother', 'mother', 'sister'], 0),
      ...chonTranh('4.', ['fox', 'ox', 'yo-yo'], 1),
    ], 1),
    B(T2, [
      nghe(
        'K: Listen and match.',
        "F: Look at Lucy. She's having cake.",
        "M: Look at Tom. He's having an apple.",
        "F: Look at Linh. She's having grapes.",
        "M: Look at Ben. He's having yogurt.",
      ),
      noi(['1. Lucy', '2. Tom', '3. Linh', '4. Ben'], ['a. cake', 'b. grapes', 'c. yogurt', 'd. an apple'], [0, 3, 1, 2]),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and circle.',
        'K: Number one.',
        'F: The teapot is in the tent.',
        'K: Number two.',
        'M: Look at the shoes.',
        'K: Number three.',
        'F: My sister is nineteen.',
        'K: Number four.',
        'M: Can you see the number eleven?',
        'F: Yes, I can.',
      ),
      text(`1. The ${ch('teapot', ['blanket'], 1)} is in the tent.`),
      text(`2. Look at the ${ch('shoes', ['shorts', 'shirts'], 2)}.`),
      text(`3. My sister is ${ch('nineteen', ['twenty'], 0)}.`),
      text(`4. Can you see the number ${ch('eleven', ['twelve'], 1)}?`),
    ], 1),
    B('4. Listen and choose T (true) or F (false). (Nghe, nhìn tranh rồi chọn T đúng / F sai) (1 point)', [
      nghe(
        'K: Listen and choose T or F.',
        'K: Number one.',
        "M: It's thirteen.",
        'K: Number two.',
        "F: That's my grandmother.",
        'K: Number three.',
        "M: It's a blanket.",
        'K: Number four.',
        "F: He's riding a bike.",
      ),
      the([
        ['thirteen', `1. ${ds(true)}`],
        ['mother', `2. ${ds(false)}`],
        ['blanket', `3. ${ds(true)}`],
        ['car', `4. ${ds(false)}`],
      ]),
    ], 1),
    B(T5, [the([['sister', ch('sister', ['brother'], 1)], ['twenty', ch('twenty', ['twelve', 'eleven'], 2)], ['zoo', ch('zoo', ['yo-yo'], 0)], ['father', ch('father', ['mother'], 0)]])], 1),
    B(T6, [noi(['1. Where are', '2. My grandmother', '3. The blanket is', '4. What do'], ['a. you want?', 'b. the shoes?', 'c. in the tent.', 'd. is at home.'], [1, 3, 2, 0])], 1),
    B(TF, [
      the([
        ['grandmother', `This is my grandmother. ${ds(true)}`],
        ['fifteen', `It's fourteen. ${ds(false)}`],
        ['sister', `This is my brother. ${ds(false)}`],
        ['seventeen', `It's seventeen. ${ds(true)}`],
      ]),
    ], 1),
    B(T8, [
      the6([
        ['sixteen', `sixt${dien('ee')}n`],
        ['brother', `${dien('b')}rother`],
        ['grandmother', `gr${dien('a')}ndmother`],
        ['twelve', `t${dien('w')}elve`],
        ['table', `tabl${dien('e')}`],
        ['blanket', `blan${dien('k')}et`],
      ]),
    ], 1.5),
    B(T9, [
      xep(1, ['you', 'want', 'What', 'do', '?'], 'What do you want?'),
      xep(2, ['is', 'The', 'tent', 'near', 'the table', '.'], 'The tent is near the table.'),
      xep(3, ['eighteen', 'My', 'is', 'brother', '.'], 'My brother is eighteen.'),
    ], 1.5),
  ]),
];
