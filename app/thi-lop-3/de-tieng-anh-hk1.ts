// Đề Tiếng Anh lớp 3 cuối học kì 1 — sách Global Success 3 (Unit 1–10).
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md và scripts/ta-de/CHUAN-HOA-DE.md.
//
// KHUÔN CHUẨN CUỐI HK1 (vòng 3, 12/2026) — theo đề kiểm tra cuối HK1 có ma trận của các trường / Phòng GD
// (40 câu × 0,25 điểm; mức 1 / 2 / 3 ≈ 40% / 35% / 25%), 35 phút:
//   PART A. LISTENING (4 điểm)  1. Listen and match · 2. Listen and number · 3. Listen and tick ·
//                               4. Listen and circle A, B or C — mỗi bài 4 câu, 1 điểm.
//   PART B. READING (2 điểm)    5. Look, read and put a tick (✓) or a cross (✗) · 6. Read and complete (ô từ cho sẵn).
//   PART C. WRITING (2 điểm)    7. Look at the pictures and write the words · 8. Order the words to make sentences.
//   PART D. SPEAKING (2 điểm)   9. Talk about yourself (3 câu, 0,75) · 10. Ask and answer (5 câu, 1,25).
// Nguồn khác nhau: đề lấy theo bài Test trong sách GV (VietJack, Globall3-2/3) chỉ 5 phần × 4 câu, thang 20 điểm
// (Listen and circle / Listen and tick / Read and tick / Look and write / Let's talk); thời gian 35 hoặc 40 phút.
// Đề tham khảo (chỉ lấy khuôn, không chép câu):
//   https://hoatieu.vn/de-thi-hoc-ki-1-tieng-anh-3-global-success-243093 (đề 1 + ma trận)
//   https://hoatieu.vn/de-thi-tieng-anh-lop-3-hoc-ki-1-218374
//   https://cdn.thuvienphapluat.vn//uploads/Hoidapphapluat/2024/TTTT/241220/TA3-globall/Globall3-4.doc (CK1 2024–2025, ma trận)
//   https://cdn.thuvienphapluat.vn//uploads/Hoidapphapluat/2024/TTTT/241220/TA3-globall/Globall3-7.doc (CK1 2024–2025)
//   https://cdn.thuvienphapluat.vn//uploads/Hoidapphapluat/2024/TTTT/241220/TA3-globall/Globall3-3.doc (dạng bài Test sách)
//   https://cdn.thuvienphapluat.vn//uploads/Hoidapphapluat/2024/TTTT/241220/TA3-globall/Globall3-2.doc (dạng bài Test sách)
//   https://vietjack.com/de-kiem-tra-lop-3/de-thi-hoc-ki-1-tieng-anh-lop-3-ket-noi.jsp (đề 1–2, 35 phút)
//   https://2048.vn/quiz/de-thi-cuoi-ki-1-tieng-anh-lop-3-global-success-co-dap-an-de-1-52669
// Kho ảnh không có màu, sở thích, trò chơi giờ ra chơi → các bài nghe nối / khoanh dùng chữ cho các chủ đề đó.
//
// Đối chiếu sách (12/2026) — tên Unit, từ vựng, mẫu câu Lesson 1–2:
//   Unit 1 Hello · Unit 2 Our names · Unit 3 Our friends · Unit 4 Our bodies · Unit 5 My hobbies
//   Unit 6 Our school · Unit 7 Classroom instructions · Unit 8 My school things · Unit 9 Colours
//   Unit 10 Break time activities
//   Từ vựng: https://vietjack.com/tieng-anh-3-kn/tu-vung-unit-N-lop-3.jsp (N = 1…10)
//   Mẫu câu: https://vietjack.com/tieng-anh-3-kn/unit-1-hello.jsp, …/unit-2-our-names.jsp, …/unit-3-our-friends.jsp,
//     …/unit-4-our-bodies.jsp, …/unit-5-my-hobbies.jsp, …/unit-6-our-school.jsp;
//     loigiaihay.com Tiếng Anh lớp 3 Global Success: Unit 6 L1 (a108080), Unit 7 L1–L2 (a108083, a108084),
//     Unit 8 L1–L2 (a108088, a108089), Unit 9 L1–L2 (a108091, a108092), Unit 10 L1–L2 (a108095, a108096).
//   Theo sách: Unit 3 "This is … / That's … / Is this/that …? Yes, it is. No, it isn't."; Unit 4 face, hand, ear,
//   eye, hair, mouth + "Touch your …! / Open your …!"; Unit 5 "What's your hobby? — It's …"; Unit 6 "Is this our …?"
//   + "Let's go to the …"; Unit 7 "…, please!" + "May I …? — Yes, you can. / No, you can't." (go out, come in,
//   open the book, speak Vietnamese); Unit 8 "I have …" + "Do you have …?"; Unit 9 "What colour is it / are they?";
//   Unit 10 "I play … at break time." + "What do you do at break time?" (chess, volleyball, basketball, badminton,
//   football, table tennis, word puzzles, chat with my friends).
import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, chonTranh, deTA, dien, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';

/* ── Khối dùng chung cho khuôn đề cuối kì lớp 3 (đề HK2 dùng lại) ── */

/** Ô chọn ✓ / ✗ (Look, read and put a tick or a cross). */
export const tc = (dung: boolean) => `[[t:${dung ? '✓' : '✗'}/✓|✗]]`;
/** Listen and number: các tranh xếp lẫn, bé ghi số thứ tự nghe được (1–4) dưới tranh. */
export const soThuTu = (tranh: [tu: string, so: number][]): RawBlock => ({
  t: 'cards',
  cols: 4,
  items: tranh.map(([tu, so]) => ({ img: anh(tu), word: dien(String(so)) })),
});
/** Look, read and tick / cross: tranh + câu, bé chọn ✓ (đúng tranh) hoặc ✗. */
export const tichX = (cau: [tu: string, cau: string, dung: boolean][]): RawBlock => ({
  t: 'cards',
  cols: 4,
  numbered: true,
  items: cau.map(([tu, c, d], i) => ({ img: anh(tu), word: `${i + 1}. ${c} ${tc(d)}` })),
});
/** Nhìn tranh viết từ: gợi ý chữ cái đầu + số chữ còn lại. */
export const vietTu = (tu: string[]): RawBlock => ({
  t: 'cards',
  cols: 4,
  items: tu.map((w) => ({ img: anh(w), word: `${w[0]} ${w.slice(1).replace(/[a-z]/g, '_ ').trim()} → ${dien(w)}` })),
});
/** Khối Read and complete: hộp từ cho sẵn + đoạn văn có ô trống. */
export const hopTu = (tu: string[], doan: string): RawBlock[] => [text(`( ${tu.join(' / ')} )`, true), text(doan)];

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (2 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const MOTA =
  'Đề cuối học kì 1 Tiếng Anh 3 Global Success (Unit 1–10) theo khuôn đề thật: nghe nối, nghe đánh số, nghe chọn tranh, nghe khoanh A/B/C; nhìn tranh đọc đánh ✓/✗, đọc điền từ; nhìn tranh viết từ, sắp xếp câu; phần nói.';

/** Khuôn cuối HK1: 8 bài chấm (mỗi bài 4 câu, 1 điểm) + 2 bài nói (0,75 + 1,25). */
function deHK1(o: {
  so: number;
  them: string;
  match: RawBlock[];
  number: RawBlock[];
  tick: RawBlock[];
  circle: RawBlock[];
  tickCross: RawBlock;
  complete: RawBlock[];
  write: string[];
  order: RawBlock[];
  banThan: [string[], string[]];
  hoiDap: [string[], string[]];
}): RawPhieu {
  const bai: RawBai[] = [
    B('1. Listen and match. (Nghe và nối) (1 point)', o.match, 1),
    B('2. Listen and number. (Nghe và đánh số 1–4 dưới tranh) (1 point)', o.number, 1),
    B('3. Listen and tick. (Nghe và chọn tranh đúng) (1 point)', o.tick, 1),
    B('4. Listen and circle A, B or C. (Nghe và khoanh A, B hoặc C) (1 point)', o.circle, 1),
    B('5. Look, read and put a tick (✓) or a cross (✗). (Nhìn tranh, đọc câu, chọn ✓ nếu đúng, ✗ nếu sai) (1 point)', [o.tickCross], 1),
    B('6. Read and complete. (Đọc và điền từ cho sẵn) (1 point)', o.complete, 1),
    B('7. Look at the pictures and write the words. (Nhìn tranh và viết từ) (1 point)', [vietTu(o.write)], 1),
    B('8. Order the words to make sentences. (Sắp xếp từ thành câu) (1 point)', o.order, 1),
    B('9. Talk about yourself. (Nói về bản thân — bố mẹ hỏi, bé trả lời) (0.75 point)', noi_hoi(...o.banThan), 0.75),
    B('10. Ask and answer. (Hỏi và trả lời theo chủ đề) (1.25 points)', noi_hoi(...o.hoiDap), 1.25),
  ];
  return deTA({ lop: 3, ki: 'cuoi-hk1', so: o.so, units: 'Unit 1–10', thoiGian: 35, mota: `${MOTA} ${o.them}`, phan: PHAN, bai });
}

export const DE_TA_L3_HK1: RawPhieu[] = [
  /* ───────────── Đề 1 ───────────── */
  deHK1({
    so: 1,
    them: 'Chủ đề nổi bật: sở thích, cơ thể, trường lớp.',
    match: [
      nghe(
        "K: Listen and match. What are their hobbies?",
        "F: Hi, I'm Mai. My hobby is singing.",
        "M: I'm Nam. I like swimming.",
        "F: I'm Linh. My hobby is drawing.",
        "M: I'm Ben. I like running.",
      ),
      noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], ['a. running', 'b. singing', 'c. drawing', 'd. swimming'], [1, 3, 2, 0]),
    ],
    number: [
      nghe(
        'K: Listen and number.',
        'K: Number one.',
        'F: Open your mouth, please.',
        'M: OK.',
        'K: Number two.',
        'F: How old are you, Bill?',
        "M: I'm eight years old.",
        'K: Number three.',
        'M: Do you have an eraser?',
        'F: Yes, I do. This is my eraser.',
        'K: Number four.',
        "F: Let's go to the gym.",
        "M: OK, let's go.",
      ),
      soThuTu([['eraser', 3], ['mouth', 1], ['gym', 4], ['eight', 2]]),
    ],
    tick: [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'F: Touch your hair, please.',
        'M: OK. This is my hair.',
        'K: Number two.',
        'M: Is this our library?',
        'F: Yes, it is.',
        'K: Number three.',
        'F: Do you have a ruler?',
        'M: Yes, I do. Look! This is my ruler.',
        'K: Number four.',
        'M: How old are you?',
        "F: I'm nine years old.",
      ),
      ...chonTranh('1.', ['ear', 'hair', 'face'], 1),
      ...chonTranh('2.', ['gym', 'library', 'playground'], 1),
      ...chonTranh('3.', ['book', 'eraser', 'ruler'], 2),
      ...chonTranh('4.', ['nine', 'ten', 'seven'], 0),
    ],
    circle: [
      nghe(
        'K: Listen and circle A, B or C.',
        'K: Number one.',
        "M: What's your name?",
        "F: My name's Lucy.",
        'K: Number two.',
        'F: What colour is your pencil case?',
        "M: It's green.",
        'K: Number three.',
        'M: What do you do at break time?',
        'F: I play chess.',
        'K: Number four.',
        'F: May I come in, Mr Long?',
        'M: Yes, you can.',
      ),
      mc("1. The girl's name is ___.", ['Linh', 'Lucy', 'Mary'], 1),
      mc('2. The pencil case is ___.', ['blue', 'yellow', 'green'], 2),
      mc('3. She plays ___ at break time.', ['chess', 'football', 'badminton'], 0),
      mc('4. The girl says: "May I ___?"', ['go out', 'speak Vietnamese', 'come in'], 2),
    ],
    tickCross: tichX([
      ['face', "It's my face.", true],
      ['ten', "I'm eight years old.", false],
      ['playground', "That's our library.", false],
      ['book', 'This is my book.', true],
    ]),
    complete: hopTu(
      ['name', 'old', 'school', 'play'],
      `Hello. My ${dien('name')} is Nam. I'm eight years ${dien('old')}. This is my ${dien('school')}. I have a pencil and a notebook. My hobby is painting. At break time, I ${dien('play')} football with my friends.`,
    ),
    write: ['eye', 'school', 'eraser', 'ten'],
    order: [
      xep(1, ['name', 'your', "What's", '?'], "What's your name?|What is your name?"),
      xep(2, ['nine', "I'm", 'old', 'years', '.'], "I'm nine years old.|I am nine years old."),
      xep(3, ['hobby', 'My', 'is', 'dancing', '.'], 'My hobby is dancing.'),
      xep(4, ['play', 'I', 'badminton', 'at break time', '.'], 'I play badminton at break time.'),
    ],
    banThan: [
      ['Hello. How are you?', "What's your name?", 'How old are you?'],
      ['Fine, thank you.', "My name's …", "I'm … years old."],
    ],
    hoiDap: [
      [
        "What's your hobby?",
        'Bố mẹ chỉ vào mắt / tai / tóc của bé: “What\'s this?”',
        'What colour is your school bag?',
        'Do you have a pencil case?',
        'What do you do at break time?',
      ],
      ["It's … / I like …", "It's an eye. / It's an ear. / It's my hair.", "It's …", "Yes, I do. / No, I don't.", 'I play … / I chat with my friends.'],
    ],
  }),

  /* ───────────── Đề 2 ───────────── */
  deHK1({
    so: 2,
    them: 'Chủ đề nổi bật: giờ ra chơi, lời dặn trong lớp, màu sắc.',
    match: [
      nghe(
        'K: Listen and match. What do they do at break time?',
        "F: I'm Linh. I play volleyball at break time.",
        "M: I'm Ben. I play table tennis.",
        "F: I'm Mai. I play chess at break time.",
        "M: I'm Nam. I play basketball.",
      ),
      noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], ['a. volleyball', 'b. chess', 'c. table tennis', 'd. basketball'], [1, 3, 0, 2]),
    ],
    number: [
      nghe(
        'K: Listen and number.',
        'K: Number one.',
        'F: Do you have a book, Nam?',
        'M: Yes, I do.',
        'K: Number two.',
        'M: Touch your ear, Linh!',
        'F: OK.',
        'K: Number three.',
        'F: How old are you, Tom?',
        "M: I'm seven years old.",
        'K: Number four.',
        'M: Look! This is my school.',
        'F: Wow!',
      ),
      soThuTu([['ear', 2], ['school', 4], ['book', 1], ['seven', 3]]),
    ],
    tick: [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: Open your eyes, please.',
        'F: OK.',
        'K: Number two.',
        "F: Let's go to the gym.",
        "M: OK, let's go.",
        'K: Number three.',
        'M: Do you have an eraser?',
        "F: No, I don't. I have a ruler.",
        'K: Number four.',
        'F: How old are you, Bill?',
        "M: I'm ten.",
      ),
      ...chonTranh('1.', ['eye', 'mouth', 'hair'], 0),
      ...chonTranh('2.', ['library', 'gym', 'school'], 1),
      ...chonTranh('3.', ['eraser', 'book', 'ruler'], 2),
      ...chonTranh('4.', ['eight', 'ten', 'nine'], 1),
    ],
    circle: [
      nghe(
        'K: Listen and circle A, B or C.',
        'K: Number one.',
        'M: May I go out?',
        'F: Yes, you can.',
        'K: Number two.',
        'F: What colour is your school bag?',
        "M: It's orange.",
        'K: Number three.',
        'M: Is this our classroom?',
        "F: No, it isn't. It's the music room.",
        'K: Number four.',
        "F: What's your hobby?",
        "M: It's cooking.",
      ),
      mc('1. The boy says: "May I ___?"', ['go out', 'come in', 'open the book'], 0),
      mc('2. The school bag is ___.', ['red', 'orange', 'brown'], 1),
      mc('3. It is the ___.', ['classroom', 'art room', 'music room'], 2),
      mc("4. The boy's hobby is ___.", ['walking', 'swimming', 'cooking'], 2),
    ],
    tickCross: tichX([
      ['hair', "It's my hair.", true],
      ['library', 'This is our gym.', false],
      ['eight', "I'm eight years old.", true],
      ['ruler', 'I have an eraser.', false],
    ]),
    complete: hopTu(
      ['nine', 'have', 'dancing', 'friends'],
      `Hi. I'm Linh. I'm ${dien('nine')} years old. This is my classroom. I ${dien('have')} a blue school bag and a red pencil case. My hobby is ${dien('dancing')}. At break time, I chat with my ${dien('friends')}.`,
    ),
    write: ['gym', 'mouth', 'book', 'nine'],
    order: [
      xep(1, ['you', 'have', 'Do', 'a ruler', '?'], 'Do you have a ruler?'),
      xep(2, ['our', 'Is', 'library', 'that', '?'], 'Is that our library?'),
      xep(3, ['are', 'colour', 'What', 'they', '?'], 'What colour are they?'),
      xep(4, ['go', "Let's", 'the playground', 'to', '.'], "Let's go to the playground.|Let us go to the playground."),
    ],
    banThan: [
      ["Hi. What's your name?", 'How old are you?', "What's your hobby?"],
      ["My name's …", "I'm … years old.", "It's … / I like …"],
    ],
    hoiDap: [
      [
        'Bố mẹ nói: “Stand up, please!” rồi “Sit down, please!” — bé làm theo rồi tự nói lại câu lệnh.',
        'Bé xin phép bố mẹ đi ra ngoài.',
        'Do you have a notebook?',
        'Bố mẹ chỉ vào một chiếc bút: “What colour is it?”',
        'Bố mẹ chỉ ảnh lớp học của bé: “Is this our classroom?”',
      ],
      ['Stand up, please. / Sit down, please.', 'May I go out?', "Yes, I do. / No, I don't.", "It's …", "Yes, it is. / No, it isn't."],
    ],
  }),

  /* ───────────── Đề 3 ───────────── */
  deHK1({
    so: 3,
    them: 'Chủ đề nổi bật: các phòng trong trường, bạn bè, đồ dùng học tập.',
    match: [
      nghe(
        'K: Listen and match.',
        "F: I'm Mai. Let's go to the library.",
        "M: I'm Nam. Let's go to the gym.",
        "F: I'm Lucy. Let's go to the playground.",
        "M: I'm Bill. Look! This is our school.",
      ),
      noi(['1. Mai', '2. Nam', '3. Lucy', '4. Bill'], [{ img: anh('playground') }, { img: anh('school') }, { img: anh('library') }, { img: anh('gym') }], [2, 3, 0, 1]),
    ],
    number: [
      nghe(
        'K: Listen and number.',
        'K: Number one.',
        'F: Do you have a ruler, Nam?',
        'M: Yes, I do. This is my ruler.',
        'K: Number two.',
        "F: What's this?",
        "M: It's an eye.",
        'K: Number three.',
        'M: Touch your hair, Mary!',
        'F: OK.',
        'K: Number four.',
        'F: How old are you?',
        "M: I'm ten years old.",
      ),
      soThuTu([['hair', 3], ['ruler', 1], ['ten', 4], ['eye', 2]]),
    ],
    tick: [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'F: Open your mouth, Ben.',
        'M: OK.',
        'K: Number two.',
        'M: Do you have a book?',
        'F: Yes, I do.',
        'K: Number three.',
        'F: Is that our school?',
        'M: Yes, it is.',
        'K: Number four.',
        'M: How old are you, Linh?',
        "F: I'm eight.",
      ),
      ...chonTranh('1.', ['face', 'mouth', 'ear'], 1),
      ...chonTranh('2.', ['book', 'eraser', 'ruler'], 0),
      ...chonTranh('3.', ['gym', 'playground', 'school'], 2),
      ...chonTranh('4.', ['nine', 'eight', 'seven'], 1),
    ],
    circle: [
      nghe(
        'K: Listen and circle A, B or C.',
        'K: Number one.',
        'F: What colour are they?',
        "M: They're white.",
        'K: Number two.',
        "M: What's your hobby?",
        "F: It's dancing.",
        'K: Number three.',
        'F: Is that Lucy?',
        "M: No, it isn't. It's Mary.",
        'K: Number four.',
        'M: What do you do at break time?',
        'F: I play word puzzles.',
      ),
      mc('1. They are ___.', ['white', 'black', 'brown'], 0),
      mc("2. The girl's hobby is ___.", ['singing', 'dancing', 'painting'], 1),
      mc('3. That is ___.', ['Lucy', 'Linh', 'Mary'], 2),
      mc('4. She plays ___ at break time.', ['word puzzles', 'basketball', 'volleyball'], 0),
    ],
    tickCross: tichX([
      ['gym', 'This is our playground.', false],
      ['ear', 'Touch your ear!', true],
      ['nine', "I'm nine years old.", true],
      ['eraser', 'I have a book.', false],
    ]),
    complete: hopTu(
      ['school', 'eraser', 'hobby', 'play'],
      `Hi. My name's Ben. I'm nine years old. Look! This is my ${dien('school')}. I have a pen and an ${dien('eraser')}. My ${dien('hobby')} is swimming. At break time, I ${dien('play')} basketball with my friends.`,
    ),
    write: ['library', 'face', 'playground', 'eight'],
    order: [
      xep(1, ['I', 'May', 'in', 'come', '?'], 'May I come in?'),
      xep(2, ['hobby', "What's", 'your', '?'], "What's your hobby?|What is your hobby?"),
      xep(3, ['a', 'have', 'I', 'pencil case', '.'], 'I have a pencil case.'),
      xep(4, ['do', 'What', 'you', 'do', 'at break time', '?'], 'What do you do at break time?'),
    ],
    banThan: [
      ["What's your name?", 'How old are you?', 'Bé giới thiệu một người bạn: “This is my friend …”'],
      ["My name's …", "I'm … years old.", 'This is my friend Nam. / This is my friend Mai.'],
    ],
    hoiDap: [
      [
        'Bố mẹ nói: “Open your book, please!” rồi “Close your book, please!” — bé làm theo.',
        'Bố mẹ hỏi: “May I speak Vietnamese?” — bé trả lời như cô giáo trong giờ Tiếng Anh.',
        'Bố mẹ chỉ cục tẩy của bé: “Is this your eraser?”',
        'What colour is your pencil?',
        'What do you do at break time?',
      ],
      ['Bé mở / gấp sách đúng lệnh.', "No, you can't.", "Yes, it is. / No, it isn't.", "It's …", 'I play …'],
    ],
  }),

  /* ───────────── Đề 4 ───────────── */
  deHK1({
    so: 4,
    them: 'Chủ đề nổi bật: màu đồ dùng học tập, xin phép trong lớp, bạn bè.',
    match: [
      nghe(
        'K: Listen and match. What colour is it?',
        'M: What colour is your pen, Linh?',
        "F: It's orange.",
        'F: What colour is your ruler, Nam?',
        "M: It's white.",
        'M: What colour is your pencil case, Lucy?',
        "F: It's green.",
        'F: What colour is your school bag, Bill?',
        "M: It's brown.",
      ),
      noi(['1. Linh', '2. Nam', '3. Lucy', '4. Bill'], ['a. green', 'b. brown', 'c. orange', 'd. white'], [2, 3, 0, 1]),
    ],
    number: [
      nghe(
        'K: Listen and number.',
        'K: Number one.',
        'F: Do you have an eraser, Ben?',
        'M: Yes, I do.',
        'K: Number two.',
        "M: Let's go to the playground.",
        "F: OK, let's go.",
        'K: Number three.',
        'F: How old are you?',
        "M: I'm nine.",
        'K: Number four.',
        'M: Touch your face, Mai!',
        'F: OK.',
      ),
      soThuTu([['playground', 2], ['face', 4], ['eraser', 1], ['nine', 3]]),
    ],
    tick: [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        "F: What's this?",
        "M: It's an ear.",
        'K: Number two.',
        'M: Is this our library?',
        'F: Yes, it is.',
        'K: Number three.',
        'F: Do you have a ruler?',
        "M: No, I don't. I have a book.",
        'K: Number four.',
        'M: How old are you, Mary?',
        "F: I'm seven years old.",
      ),
      ...chonTranh('1.', ['eye', 'hair', 'ear'], 2),
      ...chonTranh('2.', ['library', 'gym', 'school'], 0),
      ...chonTranh('3.', ['ruler', 'book', 'eraser'], 1),
      ...chonTranh('4.', ['ten', 'eight', 'seven'], 2),
    ],
    circle: [
      nghe(
        'K: Listen and circle A, B or C.',
        'K: Number one.',
        'M: What do you do at break time, Lucy?',
        'F: I play table tennis.',
        'K: Number two.',
        "F: What's your hobby, Nam?",
        'M: I like walking.',
        'K: Number three.',
        'M: May I speak Vietnamese?',
        "F: No, you can't.",
        'K: Number four.',
        'F: Stand up, please.',
        'M: OK.',
      ),
      mc('1. Lucy plays ___ at break time.', ['volleyball', 'table tennis', 'badminton'], 1),
      mc("2. Nam's hobby is ___.", ['walking', 'running', 'cooking'], 0),
      mc('3. May I speak Vietnamese? – ___', ['Yes, you can.', 'Yes, it is.', "No, you can't."], 2),
      mc('4. The teacher says: "___, please."', ['Sit down', 'Stand up', 'Come in'], 1),
    ],
    tickCross: tichX([
      ['mouth', 'Open your mouth!', true],
      ['gym', 'This is our library.', false],
      ['book', 'I have a book.', true],
      ['ten', "I'm nine years old.", false],
    ]),
    complete: hopTu(
      ['friend', 'ten', 'singing', 'chess'],
      `Hello. I'm Bill. I'm ${dien('ten')} years old. This is my ${dien('friend')} Minh. My hobby is running. Minh's hobby is ${dien('singing')}. At break time, we play ${dien('chess')} in the classroom.`,
    ),
    write: ['hair', 'school', 'ruler', 'eight'],
    order: [
      xep(1, ['is', 'colour', 'What', 'it', '?'], 'What colour is it?'),
      xep(2, ['your', 'Is', 'school bag', 'this', '?'], 'Is this your school bag?'),
      xep(3, ['to', "Let's", 'the art room', 'go', '.'], "Let's go to the art room.|Let us go to the art room."),
      xep(4, ['two', 'have', 'I', 'pencils', '.'], 'I have two pencils.'),
    ],
    banThan: [
      ['Hello. How are you?', "What's your name?", "What's your hobby?"],
      ['Fine, thank you.', "My name's …", "It's … / I like …"],
    ],
    hoiDap: [
      [
        'Bố mẹ chỉ tranh sân chơi: “Is that our gym?”',
        'Do you have a ruler?',
        'What colour are your pencils?',
        'Bé xin phép bố mẹ vào phòng.',
        'What do you do at break time?',
      ],
      ["No, it isn't. It's our playground.", "Yes, I do. / No, I don't.", "They're …", 'May I come in?', 'I play …'],
    ],
  }),

  /* ───────────── Đề 5 ───────────── */
  deHK1({
    so: 5,
    them: 'Chủ đề nổi bật: giờ ra chơi, sở thích, màu sắc, xin phép.',
    match: [
      nghe(
        'K: Listen and match. What do they do at break time?',
        "F: Hi, I'm Mai. I chat with my friends at break time.",
        "M: I'm Tom. I play football.",
        "F: I'm Mary. I play badminton.",
        "M: I'm Minh. I play word puzzles.",
      ),
      noi(['1. Mai', '2. Tom', '3. Mary', '4. Minh'], ['a. word puzzles', 'b. football', 'c. chat with friends', 'd. badminton'], [2, 1, 3, 0]),
    ],
    number: [
      nghe(
        'K: Listen and number.',
        'K: Number one.',
        'M: Open your eyes, Linh!',
        'F: OK.',
        'K: Number two.',
        'F: Is this your ruler?',
        'M: Yes, it is.',
        'K: Number three.',
        'M: Is that our library?',
        'F: Yes, it is.',
        'K: Number four.',
        'F: How old are you, Tom?',
        "M: I'm eight years old.",
      ),
      soThuTu([['library', 3], ['eye', 1], ['ruler', 2], ['eight', 4]]),
    ],
    tick: [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: Touch your face!',
        'F: OK.',
        'K: Number two.',
        "F: Let's go to the playground.",
        'M: OK.',
        'K: Number three.',
        'M: Do you have an eraser, Mary?',
        'F: Yes, I do.',
        'K: Number four.',
        'F: How old are you?',
        "M: I'm nine years old.",
      ),
      ...chonTranh('1.', ['hair', 'face', 'mouth'], 1),
      ...chonTranh('2.', ['gym', 'school', 'playground'], 2),
      ...chonTranh('3.', ['eraser', 'ruler', 'book'], 0),
      ...chonTranh('4.', ['ten', 'nine', 'seven'], 1),
    ],
    circle: [
      nghe(
        'K: Listen and circle A, B or C.',
        'K: Number one.',
        'F: What colour is it?',
        "M: It's yellow.",
        'K: Number two.',
        'M: May I come in, Ms Hoa?',
        'F: Yes, you can.',
        'K: Number three.',
        "F: What's your hobby, Tom?",
        "M: It's painting.",
        'K: Number four.',
        'M: Is this your friend?',
        'F: Yes, it is. This is Linh.',
      ),
      mc('1. It is ___.', ['red', 'blue', 'yellow'], 2),
      mc('2. May I ___?', ['come in', 'go out', 'speak Vietnamese'], 0),
      mc("3. Tom's hobby is ___.", ['drawing', 'painting', 'dancing'], 1),
      mc('4. This is ___.', ['Mai', 'Mary', 'Linh'], 2),
    ],
    tickCross: tichX([
      ['ear', "It's my hair.", false],
      ['school', 'This is my school.', true],
      ['book', 'I have a book.', true],
      ['seven', "I'm eight years old.", false],
    ]),
    complete: hopTu(
      ['hobby', 'music', 'volleyball', 'friends'],
      `Hello. I'm Minh. I'm eight years old. My ${dien('hobby')} is drawing. This is my school. That's the ${dien('music')} room. At break time, I play ${dien('volleyball')} with my ${dien('friends')}.`,
    ),
    write: ['gym', 'mouth', 'book', 'ten'],
    order: [
      xep(1, ['go', 'May', 'out', 'I', '?'], 'May I go out?'),
      xep(2, ['that', 'school bag', 'Is', 'your', '?'], 'Is that your school bag?'),
      xep(3, ['chess', 'I', 'with my friends', 'play', '.'], 'I play chess with my friends.'),
      xep(4, ['our', 'this', 'Is', 'classroom', '?'], 'Is this our classroom?'),
    ],
    banThan: [
      ["What's your name?", 'How old are you?', 'How are you?'],
      ["My name's … / I'm …", "I'm … years old.", "I'm fine, thank you. / Fine, thank you."],
    ],
    hoiDap: [
      [
        'Bố mẹ chỉ vào một đồ dùng học tập của bé: “What colour is it?”',
        'Do you have a pencil case?',
        'Bố mẹ nói: “Touch your ear! Touch your hair!” — bé làm theo rồi nói tên bộ phận.',
        "What's your hobby?",
        'What do you do at break time?',
      ],
      ["It's …", "Yes, I do. / No, I don't.", "It's my ear. / It's my hair.", "It's … / I like …", 'I play …'],
    ],
  }),
];
