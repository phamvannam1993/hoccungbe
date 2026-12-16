// Đề Tiếng Anh lớp 3 cuối học kì 2 — sách Global Success 3 (Unit 11–20).
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md và scripts/ta-de/CHUAN-HOA-DE.md.
//
// KHUÔN CHUẨN CUỐI HK2 (vòng 3, 12/2026) — theo đề kiểm tra cuối HK2 có ma trận (40 câu, 10 điểm:
// Nghe 16 câu 4 điểm, Đọc 8 câu 2 điểm, Viết 8 câu 2 điểm, Nói 2 điểm), 35 phút:
//   PART A. LISTENING (4 điểm)  1. Listen and tick · 2. Listen and write Y (Yes) or N (No) · 3. Listen and write ·
//                               4. Listen and number — mỗi bài 4 câu, 1 điểm.
//   PART B. READING (2 điểm)    5. Read and complete (ô từ cho sẵn) · 6. Look, read and put a tick (✓) or a cross (✗).
//   PART C. WRITING (2 điểm)    7. Choose the correct answer to fill in the blank · 8. Fill in the blank with the correct letter.
//   PART D. SPEAKING (2 điểm)   9. Getting to know each other (0,5) · 10. Point and say (0,5) · 11. Answer the questions (1).
// Nguồn khác nhau: đề theo bài Test sách GV (VietJack, hoatieu đề 2–4) chỉ 5 phần × 4–6 câu, thang 20 điểm
// (Listen and write Y/N, Listen and tick, Look, read and tick/cross, Read and complete, Let's talk); 35 hoặc 40 phút.
// Đề tham khảo (chỉ lấy khuôn, không chép câu):
//   https://hoatieu.vn/de-thi-hoc-ki-2-tieng-anh-lop-3-global-success-220589 (đề 1 + ma trận, đề 2–4)
//   https://hoatieu.vn/de-thi-hoc-ki-2-tieng-anh-lop-3-208145 (đề Global Success + ma trận)
//   https://vietjack.com/de-kiem-tra-lop-3/de-thi-hoc-ki-2-tieng-anh-lop-3-ket-noi.jsp (đề 1–2, 35 phút)
//   https://vndoc.com/de-thi-tieng-anh-lop-3-hoc-ki-2-sach-global-success-online-294346
//   https://docs.google.com/document/d/1m3gCVv9WmtkHBNbGcP3adSeTHwL6KwIU (HK2 Global Success 2025, đề 2, 35 phút)
//   https://khoahoc.vietjack.com/thi-online/bo-5-de-thi-cuoi-ki-2-tieng-anh-lop-3-global-success-co-dap-an/234060
// Kho ảnh không có hoạt động (reading, cycling…), phòng trong nhà, milk / water, elephant / peacock / parrot →
// các câu đó dùng chữ (nghe viết Y/N, nghe viết từ, đọc điền từ).
//
// Đối chiếu sách (VietJack, 12/2026) — từ vựng: https://vietjack.com/tieng-anh-3-kn/tu-vung-unit-N-lop-3.jsp,
// mẫu câu: https://vietjack.com/tieng-anh-3-kn/unit-N-lesson-1-lop-3.jsp và …-lesson-2-lop-3.jsp (N = 11…20):
//   U11 My family: father, mother, brother, sister, photo; eleven, twelve, fourteen, eighteen, nineteen.
//       Who's this/that? – It's my … · How old is he/she? – He's/She's …
//   U12 Jobs: doctor, driver, nurse, worker, cook, farmer, singer, teacher. What's his/her job? – He's/She's a …
//       · Is he/she a …? – Yes, he is. / No, she isn't.
//   U13 My house: living room, bedroom, kitchen, bathroom; table, chair, book, lamp. Where's the …? – It's here/there.
//       · Where are the …? – They're in the … / on the table.
//   U14 My bedroom: bed, desk, door, window; big, small, new, old. There's a … in the room. · There are two …
//       · The door is big. / The chairs are new.
//   U15 At the dining table: beans, fish, meat, juice, eggs, chicken, water, milk. Would you like some …? – Yes, please.
//       / No, thanks. · What would you like to eat/drink? – I'd like some …, please.
//   U16 My pets: bird, parrot, rabbit, cat, dog; some, many. Do you have any …? – Yes, I do. / No, I don't.
//       · How many … do you have? – I have some / many.
//   U17 Our toys: car, kite, train, plane, truck, bus, ship, teddy bear. He/She has a … · They have …
//   U18 Playing and doing: writing, dancing, singing, reading, playing basketball, drawing a picture, watching TV,
//       listening to music. What are you doing? – I'm …
//   U19 Outdoor activities: playing badminton, running, painting, walking, skating, cycling, flying a kite, skipping.
//       What's he/she doing? – He's/She's …
//   U20 At the zoo: tiger, horse, peacock, monkey, elephant, parrot; dancing, counting, swinging, climbing.
//       What can you see? – I can see a … · What's the … doing? – It's …
import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, chonTranh, deTA, dien, mc, nghe, noi_hoi, text } from '../thi-lop-1/ta';
import { hopTu, soThuTu, tichX } from './de-tieng-anh-hk1';

/** Ô chọn Y (Yes) / N (No). */
const yn = (dung: boolean) => `[[t:${dung ? 'Y' : 'N'}/Y|N]]`;
/** Điền chữ cái còn thiếu theo tranh: ['rabbit', 2] → ra_bit (ô thứ 2, tính từ 0). */
const thieuChu = (tu: [w: string, i: number][]): RawBlock => ({
  t: 'cards',
  cols: 4,
  items: tu.map(([w, i]) => ({ img: anh(w), word: `${w.slice(0, i)}${dien(w[i])}${w.slice(i + 1)}` })),
});
/** Point and say: 4 tranh đánh số, bé chỉ từng tranh và nói câu theo câu hỏi của bố mẹ. */
const chiNoi = (tranh: string[], hoi: string[], goiY: string[]): RawBlock[] => [
  { t: 'cards', cols: 4, numbered: true, items: tranh.map((w, i) => ({ img: anh(w), word: String(i + 1) })) },
  ...noi_hoi(hoi, goiY),
];

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (2 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const MOTA =
  'Đề cuối học kì 2 Tiếng Anh 3 Global Success (Unit 11–20) theo khuôn đề thật: nghe chọn tranh, nghe viết Y/N, nghe viết từ, nghe đánh số; đọc điền từ, nhìn tranh đọc đánh ✓/✗; chọn từ điền chỗ trống, điền chữ cái; phần nói.';

/** Khuôn cuối HK2: 8 bài chấm (mỗi bài 4 câu, 1 điểm) + 3 bài nói (0,5 + 0,5 + 1). */
function deHK2(o: {
  so: number;
  them: string;
  tick: RawBlock[];
  yn: RawBlock[];
  write: RawBlock[];
  number: RawBlock[];
  complete: RawBlock[];
  tickCross: RawBlock;
  choose: RawBlock[];
  letters: [string, number][];
  quen: [string[], string[]];
  chi: [string[], string[], string[]];
  traLoi: [string[], string[]];
}): RawPhieu {
  const bai: RawBai[] = [
    B('1. Listen and tick. (Nghe và chọn tranh đúng) (1 point)', o.tick, 1),
    B('2. Listen and write Y (Yes) or N (No). (Nghe, câu đúng chọn Y, câu sai chọn N) (1 point)', o.yn, 1),
    B('3. Listen and write. (Nghe và viết từ) (1 point)', o.write, 1),
    B('4. Listen and number. (Nghe và đánh số 1–4 dưới tranh) (1 point)', o.number, 1),
    B('5. Read and complete. (Đọc và điền từ cho sẵn) (1 point)', o.complete, 1),
    B('6. Look, read and put a tick (✓) or a cross (✗). (Nhìn tranh, đọc câu, chọn ✓ nếu đúng, ✗ nếu sai) (1 point)', [o.tickCross], 1),
    B('7. Choose the correct answer to fill in the blank. (Chọn đáp án đúng điền vào chỗ trống) (1 point)', o.choose, 1),
    B('8. Fill in the blank with the correct letter. (Nhìn tranh, điền chữ cái còn thiếu) (1 point)', [thieuChu(o.letters)], 1),
    B('9. Getting to know each other. (Làm quen — bố mẹ hỏi, bé trả lời) (0.5 point)', noi_hoi(...o.quen), 0.5),
    B('10. Point and say. (Chỉ tranh và nói) (0.5 point)', chiNoi(...o.chi), 0.5),
    B('11. Answer the questions. (Trả lời câu hỏi) (1 point)', noi_hoi(...o.traLoi), 1),
  ];
  return deTA({ lop: 3, ki: 'cuoi-hk2', so: o.so, units: 'Unit 11–20', thoiGian: 35, mota: `${MOTA} ${o.them}`, phan: PHAN, bai });
}

export const DE_TA_L3_HK2: RawPhieu[] = [
  /* ───────────── Đề 1 ───────────── */
  deHK2({
    so: 1,
    them: 'Chủ đề nổi bật: gia đình, nghề nghiệp, thú cưng, phòng ngủ.',
    tick: [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'F: Do you have any rabbits?',
        'M: Yes, I do.',
        'K: Number two.',
        'M: Look at Tom. He has a train.',
        'K: Number three.',
        'F: What can you see?',
        'M: I can see a tiger.',
        'K: Number four.',
        "M: What's her job?",
        "F: She's a nurse.",
      ),
      ...chonTranh('1.', ['cat', 'rabbit', 'dog'], 1),
      ...chonTranh('2.', ['train', 'plane', 'car'], 0),
      ...chonTranh('3.', ['monkey', 'horse', 'tiger'], 2),
      ...chonTranh('4.', ['nurse', 'doctor', 'singer'], 0),
    ],
    yn: [
      nghe(
        'K: Listen and write Y (Yes) or N (No).',
        'F: Hi, Tom. What are you doing?',
        "M: I'm drawing a picture.",
        "F: What's your brother doing?",
        "M: He's watching TV.",
        'F: Do you have any pets?',
        'M: Yes, I do. I have two dogs.',
      ),
      text(`1. Tom is drawing a picture. ${yn(true)}`),
      text(`2. His brother is playing basketball. ${yn(false)}`),
      text(`3. Tom has some pets. ${yn(true)}`),
      text(`4. Tom has two cats. ${yn(false)}`),
    ],
    write: [
      nghe(
        'K: Listen and write.',
        "M: Hi, I'm Nam. This is a photo of my family.",
        "M: This is my father. He's a doctor.",
        "M: This is my mother. She's a teacher.",
        "M: That's my sister. She's twelve years old.",
        "M: And that's my brother. He's eight.",
      ),
      text(`1. Nam's father is a ${dien('doctor')}.`),
      text(`2. His mother is a ${dien('teacher')}.`),
      text(`3. His sister is ${dien('twelve|12')} years old.`),
      text(`4. His brother is ${dien('eight|8')} years old.`),
    ],
    number: [
      nghe(
        'K: Listen and number.',
        'K: Number one.',
        'F: What would you like to eat?',
        "M: I'd like some fish, please.",
        'K: Number two.',
        'M: What can you see at the zoo?',
        'F: I can see a horse.',
        'K: Number three.',
        'F: Look at Mai. She has a kite.',
        'K: Number four.',
        "M: There's a bed in my bedroom.",
      ),
      soThuTu([['kite', 3], ['fish', 1], ['bed', 4], ['horse', 2]]),
    ],
    complete: hopTu(
      ['bedroom', 'door', 'small', 'chairs'],
      `Hi. I'm Linh. This is my ${dien('bedroom')}. There's a bed and a desk in it. The ${dien('door')} is big. The window is ${dien('small')}. There are two ${dien('chairs')} in the room.`,
    ),
    tickCross: tichX([
      ['dog', 'I have a cat.', false],
      ['doctor', "He's a doctor.", true],
      ['teddy bear', 'She has a teddy bear.', true],
      ['egg', "I'd like some fish.", false],
    ]),
    choose: [
      mc("1. ___ is that? – It's my mother.", ['What', 'Who', 'How'], 1),
      mc("2. What's ___ job? – He's a driver.", ['his', 'her', 'he'], 0),
      mc('3. Would you like some milk? – Yes, ___.', ['it is', 'please', 'I can'], 1),
      mc("4. What's the monkey doing? – It's ___.", ['climb', 'climbs', 'climbing'], 2),
    ],
    letters: [['rabbit', 2], ['plane', 2], ['monkey', 3], ['truck', 2]],
    quen: [
      ["Hello. What's your name?", 'How old are you?'],
      ["My name's …", "I'm … years old."],
    ],
    chi: [
      ['tiger', 'kite', 'cat', 'lamp'],
      ['Tranh 1: “What can you see?”', 'Tranh 2: bé nói bạn gái có gì: “She has a …”', 'Tranh 3: “Do you have any cats?”', 'Tranh 4: “What\'s this?”'],
      ['I can see a tiger.', 'She has a kite.', "Yes, I do. / No, I don't.", "It's a lamp."],
    ],
    traLoi: [
      ['Bố mẹ chỉ ảnh một người trong nhà: “Who\'s this?”', 'Do you have any pets?', 'Bé làm động tác đọc sách. Bố mẹ hỏi: “What are you doing?”'],
      ["It's my …", "Yes, I do. / No, I don't.", "I'm reading."],
    ],
  }),

  /* ───────────── Đề 2 ───────────── */
  deHK2({
    so: 2,
    them: 'Chủ đề nổi bật: hoạt động ngoài trời, đồ chơi, vườn thú.',
    tick: [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'F: Look at the boys. They have trucks.',
        'K: Number two.',
        "M: Who's that?",
        "F: It's my brother.",
        'K: Number three.',
        'F: What would you like to eat?',
        "M: I'd like some meat, please.",
        'K: Number four.',
        "M: What's his job?",
        "F: He's a farmer.",
      ),
      ...chonTranh('1.', ['bus', 'ship', 'truck'], 2),
      ...chonTranh('2.', ['brother', 'father', 'sister'], 0),
      ...chonTranh('3.', ['fish', 'meat', 'egg'], 1),
      ...chonTranh('4.', ['worker', 'driver', 'farmer'], 2),
    ],
    yn: [
      nghe(
        'K: Listen and write Y (Yes) or N (No).',
        "M: Hello, I'm Minh. I'm in the park with my friends.",
        'M: Mai is flying a kite.',
        'M: Ben is running.',
        'M: Lucy is walking.',
        "M: And I'm cycling.",
      ),
      text(`1. Mai is skipping. ${yn(false)}`),
      text(`2. Ben is running. ${yn(true)}`),
      text(`3. Lucy is cycling. ${yn(false)}`),
      text(`4. Minh is cycling. ${yn(true)}`),
    ],
    write: [
      nghe(
        'K: Listen and write.',
        'F: Hi, Bill. Do you have any pets?',
        'M: Yes, I do. I have a dog and two cats.',
        'F: Do you have any parrots?',
        "M: No, I don't. But my sister has a parrot.",
        'F: Do you have any toys?',
        'M: Yes, I have a ship.',
      ),
      text(`1. Bill has a ${dien('dog')}.`),
      text(`2. He has two ${dien('cats')}.`),
      text(`3. His sister has a ${dien('parrot')}.`),
      text(`4. Bill has a ${dien('ship')}.`),
    ],
    number: [
      nghe(
        'K: Listen and number.',
        'K: Number one.',
        'M: What would you like to drink?',
        "F: I'd like some juice, please.",
        'K: Number two.',
        "F: What's the monkey doing?",
        "M: It's climbing.",
        'K: Number three.',
        "M: Who's this?",
        "F: It's my mother.",
        'K: Number four.',
        "F: Where's the lamp?",
        "M: It's there.",
      ),
      soThuTu([['lamp', 4], ['juice', 1], ['mother', 3], ['monkey', 2]]),
    ],
    complete: hopTu(
      ['zoo', 'see', 'monkeys', 'dancing'],
      `I'm at the ${dien('zoo')} with my father. I can ${dien('see')} a tiger and a horse. I can see two ${dien('monkeys')}. They're swinging. Look at the peacock! It's ${dien('dancing')}.`,
    ),
    tickCross: tichX([
      ['cat', 'I have a cat.', true],
      ['bus', 'He has a car.', false],
      ['chair', 'This is a table.', false],
      ['teacher', "She's a teacher.", true],
    ]),
    choose: [
      mc('1. How old is your sister? – ___ eleven.', ["He's", "She's", "It's"], 1),
      mc("2. Where ___ the chairs? – They're in the living room.", ['is', 'are', 'am'], 1),
      mc('3. I ___ two cats.', ['have', 'has', 'am'], 0),
      mc("4. What are you doing? – I'm ___ TV.", ['watching', 'watch', 'watches'], 0),
    ],
    letters: [['kite', 2], ['horse', 2], ['bed', 1], ['ship', 1]],
    quen: [
      ['Hi. How are you?', "What's your name?"],
      ['Fine, thank you.', "My name's …"],
    ],
    chi: [
      ['farmer', 'fish', 'rabbit', 'plane'],
      ['Tranh 1: “What\'s his job?”', 'Tranh 2: “What would you like to eat?”', 'Tranh 3: “What\'s this?”', 'Tranh 4: “He has a …”'],
      ["He's a farmer.", "I'd like some fish, please.", "It's a rabbit.", 'He has a plane.'],
    ],
    traLoi: [
      ["What's your mother's job?", "Where's the kitchen? (bé chỉ và trả lời)", 'What would you like to drink?'],
      ["She's a …", "It's here. / It's there.", "I'd like some …, please."],
    ],
  }),

  /* ───────────── Đề 3 ───────────── */
  deHK2({
    so: 3,
    them: 'Chủ đề nổi bật: nghề của người trong nhà, chơi và làm, đồ chơi.',
    tick: [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'M: Would you like some eggs?',
        'F: Yes, please.',
        'K: Number two.',
        'F: Do you have any birds?',
        'M: Yes, I do. I have many birds.',
        'K: Number three.',
        "M: Where's the chair?",
        "F: It's here.",
        'K: Number four.',
        'F: Is he a driver?',
        'M: Yes, he is.',
      ),
      ...chonTranh('1.', ['rice', 'egg', 'fish'], 1),
      ...chonTranh('2.', ['bird', 'cat', 'rabbit'], 0),
      ...chonTranh('3.', ['table', 'lamp', 'chair'], 2),
      ...chonTranh('4.', ['driver', 'teacher', 'doctor'], 0),
    ],
    yn: [
      nghe(
        'K: Listen and write Y (Yes) or N (No).',
        "F: Hello. I'm Mary. This is a photo of my family.",
        "F: This is my father. He's a singer.",
        "F: This is my mother. She's a nurse.",
        "F: And this is my brother. He's eleven years old.",
      ),
      text(`1. This is a photo of Mary's family. ${yn(true)}`),
      text(`2. Her mother is a doctor. ${yn(false)}`),
      text(`3. Her brother is ten years old. ${yn(false)}`),
      text(`4. Her father is a singer. ${yn(true)}`),
    ],
    write: [
      nghe(
        'K: Listen and write.',
        'M: What are you doing, Linh?',
        "F: I'm reading.",
        "M: What's Mai doing?",
        "F: She's dancing.",
        'F: What are you doing, Nam?',
        "M: I'm listening to music.",
        "F: What's Ben doing?",
        "M: He's playing basketball.",
      ),
      text(`1. Linh is ${dien('reading')}.`),
      text(`2. Mai is ${dien('dancing')}.`),
      text(`3. Nam is listening to ${dien('music')}.`),
      text(`4. Ben is playing ${dien('basketball')}.`),
    ],
    number: [
      nghe(
        'K: Listen and number.',
        'K: Number one.',
        "F: Who's that?",
        "M: It's my sister.",
        'K: Number two.',
        'M: Look at Bill. He has a car.',
        'K: Number three.',
        'F: There are two windows in my bedroom.',
        'K: Number four.',
        'M: What can you see?',
        'F: I can see a tiger.',
      ),
      soThuTu([['car', 2], ['tiger', 4], ['sister', 1], ['window', 3]]),
    ],
    complete: hopTu(
      ['has', 'plane', 'have', 'teddy bears'],
      `Hi. I'm Mai. This is my brother, Tom. He ${dien('has')} a car and a ${dien('plane')}. I ${dien('have')} a kite and a train. Mary and Lucy are my friends. They have ${dien('teddy bears')}.`,
    ),
    tickCross: tichX([
      ['horse', 'I can see a monkey.', false],
      ['bed', "There's a bed in the room.", true],
      ['juice', "I'd like some juice.", true],
      ['farmer', "She's a singer.", false],
    ]),
    choose: [
      mc("1. ___ you have any dogs? – No, I don't.", ['Do', 'Does', 'Are'], 0),
      mc('2. What can you ___? – I can see a horse.', ['do', 'see', 'have'], 1),
      mc('3. There ___ two lamps in the living room.', ['is', 'are', 'am'], 1),
      mc("4. What's the elephant doing? – ___ dancing.", ["They're", "I'm", "It's"], 2),
    ],
    letters: [['father', 2], ['train', 2], ['meat', 1], ['lamp', 1]],
    quen: [
      ['Hi! How are you?', 'How old are you?'],
      ['Fine, thank you.', "I'm … years old."],
    ],
    chi: [
      ['bus', 'cat', 'nurse', 'egg'],
      ['Tranh 1: “What\'s this?”', 'Tranh 2: “Do you have any cats?”', 'Tranh 3: “What\'s her job?”', 'Tranh 4: “Would you like some eggs?”'],
      ["It's a bus.", "Yes, I do. / No, I don't.", "She's a nurse.", 'Yes, please. / No, thanks.'],
    ],
    traLoi: [
      ['Do you have any pets? How many …?', 'Bé đang vẽ. Bố mẹ hỏi: “What are you doing?”', 'What can you see at the zoo?'],
      ["Yes, I do. I have … / No, I don't.", "I'm drawing a picture.", 'I can see a …'],
    ],
  }),

  /* ───────────── Đề 4 ───────────── */
  deHK2({
    so: 4,
    them: 'Chủ đề nổi bật: vườn thú, phòng ngủ, bữa ăn, gia đình.',
    tick: [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        'F: What would you like to drink?',
        "M: I'd like some juice, please.",
        'K: Number two.',
        'M: Is she a singer?',
        "F: No, she isn't. She's a teacher.",
        'K: Number three.',
        'F: Look! She has a teddy bear.',
        'K: Number four.',
        'M: Do you have any birds?',
        'F: Yes, I do.',
      ),
      ...chonTranh('1.', ['juice', 'rice', 'meat'], 0),
      ...chonTranh('2.', ['singer', 'teacher', 'nurse'], 1),
      ...chonTranh('3.', ['car', 'kite', 'teddy bear'], 2),
      ...chonTranh('4.', ['bird', 'dog', 'rabbit'], 0),
    ],
    yn: [
      nghe(
        'K: Listen and write Y (Yes) or N (No).',
        "M: Hi, I'm Ben. I'm at the zoo with my mother.",
        'M: I can see a horse and two tigers.',
        'M: The monkeys are climbing.',
        'M: The peacock is dancing.',
      ),
      text(`1. Ben is at the zoo with his father. ${yn(false)}`),
      text(`2. He can see two tigers. ${yn(true)}`),
      text(`3. The monkeys are swinging. ${yn(false)}`),
      text(`4. The peacock is dancing. ${yn(true)}`),
    ],
    write: [
      nghe(
        'K: Listen and write.',
        "F: Hi, I'm Lucy. This is my bedroom.",
        "F: There's a bed and a desk.",
        'F: There are two windows.',
        'F: The door is small.',
      ),
      text(`1. This is Lucy's ${dien('bedroom')}.`),
      text(`2. There's a bed and a ${dien('desk')}.`),
      text(`3. There are two ${dien('windows')}.`),
      text(`4. The door is ${dien('small')}.`),
    ],
    number: [
      nghe(
        'K: Listen and number.',
        'K: Number one.',
        'M: Look at Minh. He has a plane.',
        'K: Number two.',
        'F: How many dogs do you have?',
        'M: I have two dogs.',
        'K: Number three.',
        "M: What's his job?",
        "F: He's a driver.",
        'K: Number four.',
        'F: Would you like some eggs?',
        'M: Yes, please.',
      ),
      soThuTu([['driver', 3], ['plane', 1], ['egg', 4], ['dog', 2]]),
    ],
    complete: hopTu(
      ['father', 'farmer', 'brother', 'old'],
      `This is a photo of my family. That's my ${dien('father')}. He's a doctor. This is my mother. She's a ${dien('farmer')}. And this is my ${dien('brother')} Nam. He's nine years ${dien('old')}.`,
    ),
    tickCross: tichX([
      ['ship', 'He has a ship.', true],
      ['rabbit', 'I have a dog.', false],
      ['window', "There's a door.", false],
      ['tiger', 'I can see a tiger.', true],
    ]),
    choose: [
      mc("1. What's ___ job? – She's a cook.", ['his', 'her', 'your'], 1),
      mc('2. Would you like some fish? – No, ___.', ['please', 'thanks', "I don't"], 1),
      mc('3. Mary ___ a teddy bear.', ['have', 'is', 'has'], 2),
      mc("4. What are they doing? – They're ___.", ['skating', 'skate', 'skates'], 0),
    ],
    letters: [['nurse', 1], ['table', 2], ['brother', 2], ['bus', 1]],
    quen: [
      ['Hello. How are you?', "What's your name?"],
      ['Fine, thank you.', "My name's …"],
    ],
    chi: [
      ['doctor', 'chair', 'kite', 'monkey'],
      ['Tranh 1: “Is he a doctor?”', 'Tranh 2: “Where\'s the chair?”', 'Tranh 3: bé nói bạn trai có gì: “He has a …”', 'Tranh 4: “What can you see?”'],
      ['Yes, he is.', "It's here. / It's there.", 'He has a kite.', 'I can see a monkey.'],
    ],
    traLoi: [
      ['Bố mẹ chỉ ảnh bố: “Who\'s this?”', 'What would you like to eat?', "What's your father's job?"],
      ["It's my father.", "I'd like some …, please.", "He's a …"],
    ],
  }),

  /* ───────────── Đề 5 ───────────── */
  deHK2({
    so: 5,
    them: 'Chủ đề nổi bật: bàn ăn, hoạt động ngoài trời, ngôi nhà, đồ chơi.',
    tick: [
      nghe(
        'K: Listen and tick. There are four questions.',
        'K: Number one.',
        "M: Where's the lamp?",
        "F: It's on the table.",
        'K: Number two.',
        "F: What's her job?",
        "M: She's a doctor.",
        'K: Number three.',
        'M: Look at Nam. He has a kite.',
        'K: Number four.',
        'F: What can you see?',
        'M: I can see a horse.',
      ),
      ...chonTranh('1.', ['lamp', 'chair', 'bed'], 0),
      ...chonTranh('2.', ['nurse', 'teacher', 'doctor'], 2),
      ...chonTranh('3.', ['bus', 'kite', 'car'], 1),
      ...chonTranh('4.', ['tiger', 'monkey', 'horse'], 2),
    ],
    yn: [
      nghe(
        'K: Listen and write Y (Yes) or N (No).',
        'F: Hi, Nam. Would you like some milk?',
        "M: No, thanks. I'd like some water.",
        'F: What would you like to eat?',
        "M: I'd like some rice and fish, please.",
      ),
      text(`1. Nam would like some milk. ${yn(false)}`),
      text(`2. He would like some water. ${yn(true)}`),
      text(`3. He would like some rice. ${yn(true)}`),
      text(`4. He would like some meat. ${yn(false)}`),
    ],
    write: [
      nghe(
        'K: Listen and write.',
        "M: What's Mary doing?",
        "F: She's skating.",
        "F: What's Tom doing?",
        "M: He's flying a kite.",
        'M: What are Linh and Mai doing?',
        "F: They're skipping.",
        'F: What are you doing, Bill?',
        "M: I'm painting.",
      ),
      text(`1. Mary is ${dien('skating')}.`),
      text(`2. Tom is flying a ${dien('kite')}.`),
      text(`3. Linh and Mai are ${dien('skipping')}.`),
      text(`4. Bill is ${dien('painting')}.`),
    ],
    number: [
      nghe(
        'K: Listen and number.',
        'K: Number one.',
        "F: There's a big bed in my bedroom.",
        'K: Number two.',
        'M: Look at Lucy. She has a teddy bear.',
        'K: Number three.',
        'F: Look! He has a truck.',
        'K: Number four.',
        'M: Do you have any rabbits?',
        'F: Yes, I do. I have three rabbits.',
      ),
      soThuTu([['rabbit', 4], ['bed', 1], ['truck', 3], ['teddy bear', 2]]),
    ],
    complete: hopTu(
      ['reading', 'watching', 'singing', 'music'],
      `This is my family. My father is ${dien('reading')} a book. My mother is ${dien('watching')} TV. My sister is ${dien('singing')}. And I'm listening to ${dien('music')}.`,
    ),
    tickCross: tichX([
      ['monkey', "It's a horse.", false],
      ['mother', "She's my mother.", true],
      ['fish', "I'd like some meat.", false],
      ['plane', 'He has a plane.', true],
    ]),
    choose: [
      mc('1. ___ many cats do you have? – I have two cats.', ['What', 'How', 'Who'], 1),
      mc("2. Where ___ the kitchen? – It's here.", ['is', 'are', 'am'], 0),
      mc('3. She ___ a ship.', ['have', 'has', 'is'], 1),
      mc('4. What can you see? – I can see a ___.', ['tigers', 'monkeys', 'peacock'], 2),
    ],
    letters: [['rice', 1], ['chair', 2], ['driver', 3], ['tiger', 2]],
    quen: [
      ["Hi! What's your name?", 'How old are you?'],
      ["My name's …", "I'm … years old."],
    ],
    chi: [
      ['sister', 'lamp', 'ship', 'rabbit'],
      ['Tranh 1: “Who\'s this?”', 'Tranh 2: “Where\'s the lamp?”', 'Tranh 3: bé nói bạn trai có gì: “He has a …”', 'Tranh 4: “Do you have any rabbits?”'],
      ["It's my sister.", "It's here. / It's there.", 'He has a ship.', "Yes, I do. / No, I don't."],
    ],
    traLoi: [
      ['Bé đang đọc sách. Bố mẹ hỏi: “What are you doing?”', 'Would you like some milk?', 'Bố mẹ chỉ một phòng trong nhà: “Is this the kitchen?”'],
      ["I'm reading.", 'Yes, please. / No, thanks.', "Yes, it is. / No, it isn't."],
    ],
  }),
];
