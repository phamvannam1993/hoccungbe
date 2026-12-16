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
const cuoi = (so: number, mota: string, bai: ReturnType<typeof B>[]): RawPhieu =>
  deTA({ lop: 2, ki: 'cuoi-hk2', so, units: 'Unit 9–16', thoiGian: 25, mota, phan: PHAN, bai });

export const DE_TA_L2_HK2: RawPhieu[] = [

  /* ───────────── CUỐI HỌC KÌ 2 (Unit 9–16) ───────────── */
  cuoi(1, 'Đề cuối học kì 2 Tiếng Anh 2 Global Success (Unit 9–16): nghe chọn tranh, nghe nối số tuổi, nghe khoanh từ, nghe viết số; khoanh từ theo tranh, nối câu hỏi – trả lời, đọc đoạn chọn đúng sai; viết chữ còn thiếu, sắp xếp câu.', [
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
        'F: My sister is eleven.',
        'K: Number three.',
        "M: Look! It's sixteen.",
        'K: Number four.',
        'F: My brother is nineteen.',
      ),
      text(`1. Can you see the number ${dien('14|fourteen')}?`),
      text(`2. My sister is ${dien('11|eleven')}.`),
      text(`3. It's ${dien('16|sixteen')}.`),
      text(`4. My brother is ${dien('19|nineteen')}.`),
    ], 1),
    B(T5, [the([['father', ch('father', ['mother'], 1)], ['thirteen', ch('thirteen', ['fifteen', 'twelve'], 2)], ['table', ch('table', ['tent'], 0)], ['brother', ch('brother', ['sister'], 0)]])], 1),
    B(T6, [
      noi(
        ['1. What number is it?', '2. How old is your sister?', '3. Where are the shorts?', '4. Is the tent near the table?'],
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
      xep(1, ['see', 'Can', 'the number thirteen', 'you', '?'], 'Can you see the number thirteen?'),
      xep(2, ['the', 'Where', 'shirts', 'are', '?'], 'Where are the shirts?'),
      xep(3, ['is', 'The', 'near the tent', 'teapot', '.'], 'The teapot is near the tent.'),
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
        "F: I'm Mary. Look at the shoes! I like the shoes.",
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
      xep(1, ['is', 'How old', 'your', 'brother', '?'], 'How old is your brother?'),
      xep(2, ['twenty', 'My', 'is', 'sister', '.'], 'My sister is twenty.'),
      xep(3, ['the', 'Where', 'shoes', 'are', '?'], 'Where are the shoes?'),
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
      xep(1, ['the', 'Is', 'near', 'blanket', 'the tent', '?'], 'Is the blanket near the tent?'),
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
        'M: The tent is near the table.',
        'F: The cake is near the teapot.',
      ),
      noi(['1. The teapot', '2. The blanket', '3. The tent', '4. The cake'], ['a. in the tent', 'b. near the teapot', 'c. on the table', 'd. near the table'], [2, 0, 3, 1]),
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
      noi([h('grandmother'), h('fifteen'), h('blanket'), h('bike')], ["a. It's fifteen.", "b. She's riding a bike.", 'c. This is my grandmother.', "d. It's a blanket."], [2, 0, 3, 1]),
    ], 1),
    B(TF_DOC, [
      text("Hello. I'm Bill. I'm at the campsite with my father and my brother. My brother is eighteen. Our tent is big. The blanket is near the tent. The teapot is near the table.", true),
      text(`1. Bill is at the campsite. ${ds(true)}`),
      text(`2. His brother is nineteen. ${ds(false)}`),
      text(`3. The blanket is near the tent. ${ds(true)}`),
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
      xep(3, ['is', 'The', 'blanket', 'near the table', '.'], 'The blanket is near the table.'),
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
