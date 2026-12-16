// Đề Tiếng Anh lớp 2 học kì 2 — sách Global Success 2 (Unit 9–16). Soạn bằng hàm ở ../thi-lop-1/ta.ts,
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
//
// KHUÔN CHUẨN cuối HK2 lớp 2 (rút từ đề thật 2023–2026, 12/2026) — 35 phút, 10 điểm, 4 kĩ năng:
//   PART A. LISTENING 4đ: 1. Listen and tick (chọn tranh) · 2. Listen and circle (chữ cái / âm: y, z, i, a, n, er, sh, t)
//     · 3. Listen and match · 4. Listen and tick (✓) or cross (✗) (đề 2, 4: Listen and circle từ trong câu)
//   PART B. READING 2đ: 5. Read and match · 6. Look, read and circle / Read and tick
//   PART C. WRITING 2đ: 7. Look and write (tranh + câu, từ trong khung) · 8. Put the words in order / Reorder the letters
//   PART D. SPEAKING 2đ: 9. Getting to know each other (bố mẹ hỏi tên, tuổi anh chị…) · 10. Look, point and say
//   Mỗi bài 4 câu × 0,25đ. Ma trận hoatieu: Nghe 8 câu 4đ (tick · circle z/i · match · tick or cross), Đọc 2đ
//   (Read and match · Read and circle), Viết 2đ (Look and write · Reorder the letters), Nói 2đ (get to know each
//   other · describing picture). Đề loigiaihay / dethilop2 chỉ in 4 bài (Listen and circle âm · Listen and tick ·
//   Read and match/tick · Look and write), phần nói tổ chức riêng.
// Đề tham khảo (cấu trúc, không chép câu):
//   https://hoatieu.vn/ma-tran-de-thi-hoc-ki-2-lop-2-kntt-249724 và https://hoatieu.vn/ma-tran-de-thi-hoc-ki-2-lop-2-249730
//   https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-2-global-success-de-so-1-a137150.html
//   https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-2-global-success-de-so-2-a137158.html
//   https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-2-global-success-de-so-3-a137161.html
//   https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-2-global-success-de-so-4-a137162.html
//   https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-2-global-success-de-so-5-a137165.html
//   https://dethilop2.com/de-kiem-tra-cuoi-ki-2-mon-tieng-anh-lop-2-sach-global-successco-dap-an-978/
//   https://vietjack.com/de-kiem-tra-lop-2/de-thi-hoc-ki-2-tieng-anh-lop-2-ket-noi-tri-thuc.jsp (Look and complete the
//     words, Match, Reorder)
import type { Item, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (2 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const h = (tu: string): Item => ({ img: anh(tu) });
/** Thẻ tranh + chữ (khoanh từ, ✓/✗, viết từ). */
const the = (items: [string, string][]): RawBlock => ({ t: 'cards', cols: 4, items: items.map(([tu, word]) => ({ img: anh(tu), word })) });
const goiY = (...tu: string[]) => text(`Words (Từ gợi ý): ${tu.join(' / ')}`, true);
/** Ô ✓ / ✗ (luôn in theo thứ tự ✓ rồi ✗). */
const tc = (dung: boolean) => (dung ? ch('✓', ['✗'], 0) : ch('✗', ['✓'], 1));
/** Tranh a–d cho phần nói. */
const tranhNoi = (...tu: string[]): RawBlock => ({ t: 'cards', cols: 4, items: tu.map((x, i) => ({ img: anh(x), word: 'abcd'[i] })) });

const T1 = '1. Listen and tick. (Nghe và chọn tranh đúng A, B hoặc C) (1 point)';
const T2 = '2. Listen and circle. (Nghe và khoanh chữ cái còn thiếu) (1 point)';
const T3 = '3. Listen and match. (Nghe và nối) (1 point)';
const T4 = '4. Listen and tick (✓) or cross (✗). (Nghe: đúng với tranh chọn ✓, sai chọn ✗) (1 point)';
const T4_TU = '4. Listen and circle. (Nghe và khoanh từ đúng) (1 point)';
const T5 = '5. Read and match. (Đọc và nối) (1 point)';
const T6 = '6. Look, read and circle. (Nhìn tranh, đọc và khoanh từ đúng) (1 point)';
const T6_TICK = '6. Read and tick. (Đọc và chọn tranh đúng A, B hoặc C) (1 point)';
const T7 = '7. Look and write. (Nhìn tranh, chọn từ trong khung viết vào chỗ trống) (1 point)';
const T8 = '8. Put the words in order. (Sắp xếp từ thành câu) (1 point)';
const T8_CHU = '8. Reorder the letters. (Sắp xếp chữ cái thành từ) (1 point)';
const T9 = '9. Getting to know each other. (Bố mẹ hỏi, bé trả lời) (1 point)';
const T10 = '10. Look, point and say. (Nhìn tranh, chỉ và nói) (1 point)';
const cuoi = (so: number, mota: string, bai: ReturnType<typeof B>[]): RawPhieu =>
  deTA({ lop: 2, ki: 'cuoi-hk2', so, units: 'Unit 9–16', thoiGian: 35, mota, phan: PHAN, bai });

export const DE_TA_L2_HK2: RawPhieu[] = [

  /* ───────────── CUỐI HỌC KÌ 2 (Unit 9–16) ───────────── */
  cuoi(1, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe khoanh chữ cái, nghe nối số tuổi, nghe đánh dấu ✓/✗; đọc nối hỏi – đáp, nhìn tranh khoanh từ; viết từ theo tranh, sắp xếp câu; phần nói.', [
    B(T1, [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: Can you see the number twelve?',
        'F: Yes, I can.',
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
      nghe('K: Listen and circle.', 'K: Number one.', 'F: Yogurt.', 'K: Number two.', 'M: Zebra.', 'K: Number three.', 'F: Shorts.', 'K: Number four.', 'M: Tent.'),
      mc('1. ___ogurt', ['y', 'z', 'j'], 0),
      mc('2. ___ebra', ['s', 'y', 'z'], 2),
      mc('3. ___orts', ['t', 'sh', 'z'], 1),
      mc('4. ___ent', ['n', 't', 'y'], 1),
    ], 1),
    B(T3, [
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
    B(T4, [
      nghe('K: Listen and tick or cross.', 'K: Number one.', 'F: Look at my mother.', 'K: Number two.', 'F: What number is it?', "M: It's fifteen.", 'K: Number three.', "M: She's riding a bike.", 'K: Number four.', 'F: I want some yo-yos.'),
      the([['father', `1. ${tc(false)}`], ['fifteen', `2. ${tc(true)}`], ['car', `3. ${tc(false)}`], ['yo-yo', `4. ${tc(true)}`]]),
    ], 1),
    B(T5, [
      noi(
        ['1. What number is it?', '2. How old is your sister?', '3. Where are the shorts?', '4. Is the tent near the table?'],
        ['a. Over there.', "b. No, it isn't.", "c. It's eleven.", "d. She's eighteen."],
        [2, 3, 0, 1],
      ),
    ], 1),
    B(T6, [the([['father', ch('father', ['mother'], 1)], ['thirteen', ch('thirteen', ['fifteen', 'twelve'], 2)], ['table', ch('table', ['tent'], 0)], ['brother', ch('brother', ['sister'], 0)]])], 1),
    B(T7, [
      goiY('blanket', 'sixteen', 'bike', 'grandmother'),
      the([['sixteen', `My sister is ${dien('sixteen')}.`], ['grandmother', `That's my ${dien('grandmother')}.`], ['blanket', `The ${dien('blanket')} is near the tent.`], ['bike', `He's riding a ${dien('bike')}.`]]),
    ], 1),
    B(T8, [
      xep(1, ['see', 'Can', 'the number thirteen', 'you', '?'], 'Can you see the number thirteen?'),
      xep(2, ['the', 'Where', 'shirts', 'are', '?'], 'Where are the shirts?'),
      xep(3, ['is', 'The', 'near the tent', 'teapot', '.'], 'The teapot is near the tent.'),
      xep(4, ['some', 'want', 'I', 'yogurt', '.'], 'I want some yogurt.'),
    ], 1),
    B(T9, noi_hoi(["Hello. What's your name?", 'How old is your brother / sister?', 'Do you like the zebra?'], ["I'm … / My name's …", "He's … / She's …", "Yes, I do. / No, I don't."]), 1),
    B(T10, [
      tranhNoi('eleven', 'grandmother', 'fox', 'yo-yo'),
      ...noi_hoi(['Tranh a — bố mẹ hỏi: “What number is it?”', 'Tranh b — bé chỉ và nói: “That\'s my …”', 'Tranh c — bố mẹ hỏi: “Do you like the fox?”', 'Tranh d — bố mẹ hỏi: “What do you want?”'], ["It's eleven.", "That's my grandmother.", "Yes, I do. / No, I don't.", 'I want some yo-yos.']),
    ], 1),
  ]),

  cuoi(2, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe khoanh chữ cái, nghe nối, nghe khoanh từ; đọc nối nửa câu, đọc chọn tranh; viết từ theo tranh, sắp xếp chữ cái; phần nói.', [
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
      nghe('K: Listen and circle.', 'K: Number one.', 'M: Zoo.', 'K: Number two.', 'F: Grapes.', 'K: Number three.', 'M: Driving.', 'K: Number four.', 'F: Sister.'),
      mc('1. ___oo', ['y', 'z', 's'], 1),
      mc('2. gr___pes', ['a', 'i', 'e'], 0),
      mc('3. dr___ving', ['a', 'y', 'i'], 2),
      mc('4. sist___', ['sh', 'er', 't'], 1),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and match.',
        "F: I'm Mai. Look at the shirts! I like the shirts.",
        "M: I'm Nam. Look at the shorts! I like the shorts.",
        "F: I'm Mary. Look at the shoes! I like the shoes.",
        "M: I'm Ben. I want some yo-yos.",
      ),
      noi(['1. Mai', '2. Nam', '3. Mary', '4. Ben'], ['a. shoes', 'b. shirts', 'c. shorts', 'd. yo-yos'], [1, 2, 0, 3]),
    ], 1),
    B(T4_TU, [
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
    B(T5, [noi(['1. How old is', '2. The teapot is', '3. Look at', '4. Can you see'], ['a. the number twelve?', 'b. the shorts.', 'c. your sister?', 'd. on the table.'], [2, 3, 1, 0])], 1),
    B(T6_TICK, [
      ...chonTranh("1. That's my father.", ['mother', 'father', 'brother'], 1),
      ...chonTranh("2. It's a blanket.", ['blanket', 'table', 'bike'], 0),
      ...chonTranh('3. My sister is twenty.', ['twelve', 'two', 'twenty'], 2),
      ...chonTranh("4. He's driving a car.", ['bike', 'car', 'yo-yo'], 1),
    ], 1),
    B(T7, [
      goiY('table', 'yo-yos', 'sixteen', 'brother'),
      the([['brother', `Look at my ${dien('brother')}.`], ['table', `The teapot is on the ${dien('table')}.`], ['sixteen', `She's ${dien('sixteen')}.`], ['yo-yo', `I want some ${dien('yo-yos|yo-yo')}.`]]),
    ], 1),
    B(T8_CHU, [
      the([['sister', `r – s – i – t – e – s → ${dien('sister')}`], ['eleven', `n – e – l – e – v – e → ${dien('eleven')}`], ['bike', `e – k – i – b → ${dien('bike')}`], ['zoo', `o – z – o → ${dien('zoo')}`]]),
    ], 1),
    B(T9, noi_hoi(['What do you want? (bố mẹ chỉ đồ ăn trên bàn)', 'How old is your grandmother?', 'What are they doing? (bố mẹ chỉ các bạn ở sân chơi)'], ['I want some …', "She's …", "They're sliding. / They're riding bikes."]), 1),
    B(T10, [
      tranhNoi('fourteen', 'brother', 'zoo', 'car'),
      ...noi_hoi(['Tranh a — bố mẹ hỏi: “What number is it?”', 'Tranh b — bé chỉ và nói: “Look at my …”', 'Tranh c — bố mẹ hỏi: “Can you see the zoo?”', 'Tranh d — bé chỉ và nói: “He\'s driving a …”'], ["It's fourteen.", 'Look at my brother.', 'Yes, I can.', "He's driving a car."]),
    ], 1),
  ]),

  cuoi(3, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe khoanh chữ cái, nghe nối, nghe đánh dấu ✓/✗; đọc nối hỏi – đáp, nhìn tranh khoanh từ; viết từ theo tranh, sắp xếp câu; phần nói.', [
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
      nghe('K: Listen and circle.', 'K: Number one.', 'F: Shirts.', 'K: Number two.', 'M: Teapot.', 'K: Number three.', 'F: Yams.', 'K: Number four.', 'M: Brother.'),
      mc('1. ___irts', ['s', 'sh', 't'], 1),
      mc('2. ___eapot', ['t', 'y', 'z'], 0),
      mc('3. ___ams', ['n', 'z', 'y'], 2),
      mc('4. broth___', ['er', 't', 'sh'], 0),
    ], 1),
    B(T3, [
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
    B(T4, [
      nghe('K: Listen and tick or cross.', 'K: Number one.', "F: That's my sister.", 'K: Number two.', "M: It's eighteen.", 'K: Number three.', "F: They're sliding.", 'K: Number four.', "M: She's having an apple."),
      the([['grandmother', `1. ${tc(false)}`], ['eighteen', `2. ${tc(true)}`], ['bike', `3. ${tc(false)}`], ['apple', `4. ${tc(true)}`]]),
    ], 1),
    B(T5, [
      noi(
        ['1. What do you want?', '2. Where are the shirts?', '3. What are they doing?', '4. Is the blanket in the tent?'],
        ['a. Yes, it is.', 'b. I want some yams.', "c. They're sliding.", 'd. Over there.'],
        [1, 3, 2, 0],
      ),
    ], 1),
    B(T6, [the([['fifteen', ch('fifteen', ['fourteen'], 1)], ['mother', ch('mother', ['brother'], 0)], ['ox', ch('ox', ['fox', 'zoo'], 2)], ['twelve', ch('twelve', ['twenty'], 0)]])], 1),
    B(T7, [
      goiY('car', 'nineteen', 'blanket', 'sister'),
      the([['nineteen', `My brother is ${dien('nineteen')}.`], ['sister', `Look at my ${dien('sister')}.`], ['blanket', `The ${dien('blanket')} is near the table.`], ['car', `He's driving a ${dien('car')}.`]]),
    ], 1),
    B(T8, [
      xep(1, ['the', 'Is', 'near', 'blanket', 'the tent', '?'], 'Is the blanket near the tent?'),
      xep(2, ['is', 'My', 'seventeen', 'brother', '.'], 'My brother is seventeen.'),
      xep(3, ['you', 'the number', 'see', 'Can', 'eleven', '?'], 'Can you see the number eleven?'),
      xep(4, ['having', "She's", 'cake', '.'], "She's having cake.|She is having cake."),
    ], 1),
    B(T9, noi_hoi(["Hello. What's your name?", 'How old is your sister / brother?', 'Where are your shoes?'], ["I'm … / My name's …", "She's … / He's …", 'Over there.']), 1),
    B(T10, [
      tranhNoi('seventeen', 'grandmother', 'yo-yo', 'bike'),
      ...noi_hoi(['Tranh a — bố mẹ hỏi: “What number is it?”', 'Tranh b — bé chỉ và nói: “That\'s my …”', 'Tranh c — bố mẹ hỏi: “What do you want?”', 'Tranh d — bé chỉ và nói: “I can see a …”'], ["It's seventeen.", "That's my grandmother.", 'I want some yo-yos.', 'I can see a bike.']),
    ], 1),
  ]),

  cuoi(4, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe khoanh chữ cái, nghe nối vị trí đồ vật, nghe khoanh từ; đọc nối tranh – câu, đọc chọn tranh; viết từ theo tranh, sắp xếp chữ cái; phần nói.', [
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
      nghe('K: Listen and circle.', 'K: Number one.', 'F: Tent.', 'K: Number two.', 'M: Shoes.', 'K: Number three.', 'F: Nineteen.', 'K: Number four.', 'M: Brother.'),
      mc('1. ___ent', ['t', 'sh', 'z'], 0),
      mc('2. ___oes', ['t', 'z', 'sh'], 2),
      mc('3. ___ineteen', ['z', 'n', 'y'], 1),
      mc('4. broth___', ['t', 'er', 'sh'], 1),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and match.',
        'M: The teapot is on the table.',
        'F: The blanket is in the tent.',
        'M: The tent is near the table.',
        'F: The cake is near the teapot.',
      ),
      noi(['1. The teapot', '2. The blanket', '3. The tent', '4. The cake'], ['a. in the tent', 'b. near the teapot', 'c. on the table', 'd. near the table'], [2, 0, 3, 1]),
    ], 1),
    B(T4_TU, [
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
    B(T5, [
      noi([h('grandmother'), h('fifteen'), h('blanket'), h('bike')], ["a. It's fifteen.", "b. She's riding a bike.", 'c. This is my grandmother.', "d. It's a blanket."], [2, 0, 3, 1]),
    ], 1),
    B(T6_TICK, [
      ...chonTranh('1. Look at my father.', ['brother', 'father', 'grandmother'], 1),
      ...chonTranh("2. It's sixteen.", ['sixteen', 'six', 'seventeen'], 0),
      ...chonTranh('3. The teapot is on the table.', ['blanket', 'yo-yo', 'table'], 2),
      ...chonTranh('4. Do you like the ox?', ['fox', 'ox', 'zoo'], 1),
    ], 1),
    B(T7, [
      goiY('mother', 'eighteen', 'bike', 'eleven'),
      the([['eighteen', `My brother is ${dien('eighteen')}.`], ['mother', `This is my ${dien('mother')}.`], ['bike', `She's riding a ${dien('bike')}.`], ['eleven', `Can you see the number ${dien('eleven')}?`]]),
    ], 1),
    B(T8_CHU, [
      the([['table', `l – b – a – t – e → ${dien('table')}`], ['sister', `t – s – e – i – r – s → ${dien('sister')}`], ['twelve', `v – e – l – w – t – e → ${dien('twelve')}`], ['car', `r – a – c → ${dien('car')}`]]),
    ], 1),
    B(T9, noi_hoi(["Hello. What's your name?", 'How old is your brother / sister?', 'Do you like the zoo?'], ["I'm … / My name's …", "He's … / She's …", "Yes, I do. / No, I don't."]), 1),
    B(T10, [
      tranhNoi('nineteen', 'sister', 'apple', 'blanket'),
      ...noi_hoi(['Tranh a — bố mẹ hỏi: “What number is it?”', 'Tranh b — bé chỉ và nói: “Look at my …”', 'Tranh c — bố mẹ hỏi: “What do you want?”', 'Tranh d — bé chỉ và nói: “It\'s a …”'], ["It's nineteen.", 'Look at my sister.', 'I want an apple.', "It's a blanket."]),
    ], 1),
  ]),

  cuoi(5, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe khoanh chữ cái, nghe nối, nghe đánh dấu ✓/✗; đọc nối nửa câu, nhìn tranh khoanh từ; viết từ theo tranh, sắp xếp câu; phần nói.', [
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
      nghe('K: Listen and circle.', 'K: Number one.', 'F: Zebu.', 'K: Number two.', 'M: Riding.', 'K: Number three.', 'F: Cake.', 'K: Number four.', 'M: Shoes.'),
      mc('1. ___ebu', ['y', 'z', 't'], 1),
      mc('2. r___ding', ['a', 'e', 'i'], 2),
      mc('3. c___ke', ['a', 'i', 'y'], 0),
      mc('4. ___oes', ['sh', 's', 't'], 0),
    ], 1),
    B(T3, [
      nghe(
        'K: Listen and match.',
        "F: Look at Lucy. She's having cake.",
        "M: Look at Tom. He's having an apple.",
        "F: Look at Linh. She's having grapes.",
        "M: Look at Ben. He's having yogurt.",
      ),
      noi(['1. Lucy', '2. Tom', '3. Linh', '4. Ben'], ['a. cake', 'b. grapes', 'c. yogurt', 'd. an apple'], [0, 3, 1, 2]),
    ], 1),
    B(T4, [
      nghe('K: Listen and tick or cross.', 'K: Number one.', "M: It's thirteen.", 'K: Number two.', "F: That's my grandmother.", 'K: Number three.', "M: It's a blanket.", 'K: Number four.', "F: He's riding a bike."),
      the([['thirteen', `1. ${tc(true)}`], ['mother', `2. ${tc(false)}`], ['blanket', `3. ${tc(true)}`], ['car', `4. ${tc(false)}`]]),
    ], 1),
    B(T5, [noi(['1. Where are', '2. My grandmother', '3. The blanket is', '4. What do'], ['a. you want?', 'b. the shoes?', 'c. in the tent.', 'd. is at home.'], [1, 3, 2, 0])], 1),
    B(T6, [the([['sister', ch('sister', ['brother'], 1)], ['twenty', ch('twenty', ['twelve', 'eleven'], 2)], ['zoo', ch('zoo', ['yo-yo'], 0)], ['father', ch('father', ['mother'], 0)]])], 1),
    B(T7, [
      goiY('table', 'fourteen', 'bike', 'father'),
      the([['father', `Look at my ${dien('father')}.`], ['fourteen', `It's ${dien('fourteen')}.`], ['table', `The teapot is near the ${dien('table')}.`], ['bike', `They're riding ${dien('bikes|bike')}.`]]),
    ], 1),
    B(T8, [
      xep(1, ['you', 'want', 'What', 'do', '?'], 'What do you want?'),
      xep(2, ['is', 'The', 'tent', 'near', 'the table', '.'], 'The tent is near the table.'),
      xep(3, ['eighteen', 'My', 'is', 'brother', '.'], 'My brother is eighteen.'),
      xep(4, ['some', 'want', 'I', 'grapes', '.'], 'I want some grapes.'),
    ], 1),
    B(T9, noi_hoi(["Hello. What's your name?", 'How old is your grandmother?', 'Do you like the ox?'], ["I'm … / My name's …", "She's …", "Yes, I do. / No, I don't."]), 1),
    B(T10, [
      tranhNoi('twenty', 'father', 'table', 'yo-yo'),
      ...noi_hoi(['Tranh a — bố mẹ hỏi: “Can you see the number twenty?”', 'Tranh b — bé chỉ và nói: “Look at my …”', 'Tranh c — bé chỉ và nói: “It\'s a …”', 'Tranh d — bố mẹ hỏi: “What do you want?”'], ['Yes, I can.', 'Look at my father.', "It's a table.", 'I want some yo-yos.']),
    ], 1),
  ]),
];
