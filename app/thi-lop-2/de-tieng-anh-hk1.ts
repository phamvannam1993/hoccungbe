// Đề Tiếng Anh lớp 2 học kì 1 — sách Global Success 2 (cuối kì: Unit 1–8). Soạn bằng hàm ở
// ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// Đối chiếu sách (12/2026) — tên Unit, chữ cái / âm, từ khoá, mẫu câu (Lesson 1–3):
//   Unit 1 At my birthday party — P/p: pasta, pizza, popcorn · I like … / The … is yummy.
//   Unit 2 In the backyard      — K/k: kite, bike, kitten · I have a … / Is he/she flying a kite / riding a bike /
//                                 playing with a kitten? — Yes, he/she is. / No, he/she isn't.
//   Unit 3 At the seaside       — S/s: sail, sand, sea · I can see the … / Let's look at the …!
//   Unit 4 In the countryside   — R/r: rainbow, river, road · There's a … / What can you see? — I can see a …
//   Unit 5 In the classroom     — Q/q: question, square, quiz · What's he/she doing? — He's/She's colouring a square /
//                                 doing a quiz / answering a question.
//   Unit 6 On the farm          — X/x: box, fox, ox · I can see a/an … / Is there a/an …? — Yes, there is. / No, there isn't.
//   Unit 7 In the kitchen       — J/j: jam, juice, jelly · I like … / Pass me the …, please. — Here you are.
//   Unit 8 In the village       — V/v: van, village, volleyball · This is a … / Can you draw a …? — Yes, I can. / No, I can't.
// Nguồn: tên Unit — https://www.vietjack.com/tieng-anh-2-kn/trac-nghiem-unit-5-in-the-classroom.jsp (mục lục Unit 1–16);
//   chữ cái, từ khoá, mẫu câu — giáo án VietJack https://vietjack.com/giao-an-tieng-anh-2/unit-N-lesson-L-lop-2-kntt.jsp
//   (N = 1…8, L = 1, 2, 3); thêm trang trắc nghiệm https://vietjack.com/tieng-anh-2-kn/trac-nghiem-unit-N-….jsp.
// Tranh chỉ dùng từ có ảnh trong kho (kite, bike, kitten, sand, sea, river, fox, ox, juice, van + tranh nhiễu đã học);
// pizza, sail, rainbow, road, square, quiz, box, jam, jelly, village, volleyball không có ảnh → hỏi bằng chữ.
//
// KHUÔN CHUẨN cuối HK1 lớp 2 (rút từ đề thật 2023–2026, 12/2026) — 35 phút, 10 điểm, 4 kĩ năng:
//   PART A. LISTENING 4đ: 1. Listen and tick (chọn tranh A/B/C) · 2. Listen and circle (chữ cái / âm của Unit)
//     · 3. Listen and match / Listen and number · 4. Listen and tick (✓) or cross (✗) (đề 2, 4: Listen and circle từ)
//   PART B. READING 2đ: 5. Read and match · 6. Look, read and circle / Read and tick
//   PART C. WRITING 2đ: 7. Look and write (tranh + câu, từ trong khung) · 8. Put the words in order / Reorder the letters
//   PART D. SPEAKING 2đ: 9. Listen and answer (getting to know each other) · 10. Look, point and say
//   Mỗi bài 4 câu × 0,25đ (đề thật hay để 4 câu × 0,5đ và chỉ 2 bài nghe — ở đây tách 4 bài nghe như ma trận HK2
//   hoatieu / đề TH Tản Viên để bé luyện đủ dạng). Phần nói: đề thật chấm 2đ trong tổng 10 (Nghe 40% · Đọc 20% ·
//   Viết 20% · Nói 20%); trên trang, bố mẹ hỏi – bé trả lời, không chấm máy.
// Đề tham khảo (cấu trúc, không chép câu):
//   https://hoatieu.vn/de-thi-hoc-ki-1-tieng-anh-lop-2-global-success-242780 (ma trận: L 4 · R 2 · W 2 · S 2, 30 phút)
//   https://dethihay.net/13-de-thi-va-dap-an-mon-tieng-anh-2-global-success-hoc-ki-1-kem-file-nghe-2001/ (đề 7 TH Tản
//     Viên, 35 phút: Listen and circle the picture / tick or cross / circle / number; Look and write; Read and tick;
//     Put in order; Speaking 2đ)
//   https://dethi.edu.vn/tong-hop-14-de-thi-hoc-ki-1-mon-tieng-anh-2-global-success-kem-dap-an-va-file-nghe-31250/
//     (Listen and circle 2 · Listen and tick 2 · Look and write · Read and match; đề 4: L / R / W / Speaking 2,5)
//   https://vndoc.com/de-thi-tieng-anh-lop-2-hoc-ki-1-global-success-de-3-333073 (Listen and circle chữ cái, Listen and
//     tick, Reorder the words, Look and write, Read and match)
//   https://vndoc.com/de-thi-hoc-ki-1-tieng-anh-2-global-success-de-7-364395 (Listen and circle q/p, Listen and tick,
//     Look and write, Reorder, Look and circle)
//   https://vietjack.com/de-kiem-tra-lop-2/de-thi-hoc-ki-1-tieng-anh-lop-2-ket-noi-tri-thuc.jsp (Look and complete the
//     words, Look and answer, Reorder)
//   https://dethilop2.com/de-kiem-tra-cuoi-ki-1-mon-tieng-anh-lop-2-sach-global-success-de-4-co-dap-an-1127/ (Look and
//     choose the word, Look and answer, Read and complete)
import type { RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (2 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const CUOI = { lop: 2, ki: 'cuoi-hk1' as const, units: 'Unit 1–8', thoiGian: 35, phan: PHAN };

/** Hàng 4 tranh, dưới mỗi tranh là chữ / câu có ô. */
const tranh = (...o: [string, string][]): RawBlock => ({ t: 'cards', cols: 4, items: o.map(([tu, word]) => ({ img: anh(tu), word })) });
const img = (tu: string) => ({ img: anh(tu) });
const goiY = (...tu: string[]) => text(`Words (Từ gợi ý): ${tu.join(' / ')}`, true);
const SO = ['Number 1', 'Number 2', 'Number 3', 'Number 4'];
/** Ô ✓ / ✗ (luôn in theo thứ tự ✓ rồi ✗). */
const tc = (dung: boolean) => (dung ? ch('✓', ['✗'], 0) : ch('✗', ['✓'], 1));
/** Tranh a–d cho phần nói. */
const tranhNoi = (...tu: string[]): RawBlock => ({ t: 'cards', cols: 4, items: tu.map((x, i) => ({ img: anh(x), word: 'abcd'[i] })) });

const T = {
  tick: '1. Listen and tick. (Nghe và chọn tranh đúng A, B hoặc C) (1 point)',
  chu: '2. Listen and circle. (Nghe và khoanh chữ cái còn thiếu) (1 point)',
  noi: '3. Listen and match. (Nghe và nối tên với tranh) (1 point)',
  so: '3. Listen and number. (Nghe và nối số với tranh) (1 point)',
  tc: '4. Listen and tick (✓) or cross (✗). (Nghe: đúng với tranh chọn ✓, sai chọn ✗) (1 point)',
  khoanh: '4. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
  noiHoi: '5. Read and match. (Đọc và nối câu hỏi với câu trả lời) (1 point)',
  noiTranh: '5. Read and match. (Đọc và nối với tranh) (1 point)',
  nhinKhoanh: '6. Look, read and circle. (Nhìn tranh, đọc và khoanh từ đúng) (1 point)',
  docTick: '6. Read and tick. (Đọc và chọn tranh đúng A, B hoặc C) (1 point)',
  viet: '7. Look and write. (Nhìn tranh, chọn từ trong khung viết vào chỗ trống) (1 point)',
  xep: '8. Put the words in order. (Sắp xếp từ thành câu) (1 point)',
  xepChu: '8. Reorder the letters. (Sắp xếp chữ cái thành từ) (1 point)',
  hoi: '9. Listen and answer. (Bố mẹ hỏi, bé trả lời) (1 point)',
  noiTranhNoi: '10. Look, point and say. (Nhìn tranh, chỉ và nói) (1 point)',
};

export const DE_TA_L2_HK1: RawPhieu[] = [

  /* ───────────── CUỐI HỌC KÌ 1 (Unit 1–8) ───────────── */
  deTA({
    ...CUOI,
    so: 1,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe chọn tranh, nghe khoanh chữ cái, nghe nối, nghe đánh dấu ✓/✗; đọc nối hỏi – đáp, nhìn tranh khoanh từ; viết từ theo tranh, sắp xếp câu; phần nói.',
    bai: [
      B(T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', 'M: Is there a fox?', 'F: Yes, there is.', 'K: Number two.', 'F: Pass me the juice, please.', 'M: Here you are.', 'K: Number three.', 'M: This is a van.', 'K: Number four.', 'F: I can see an ox.'),
        ...chonTranh('1.', ['fox', 'dog', 'cat'], 0),
        ...chonTranh('2.', ['noodle', 'juice', 'fish'], 1),
        ...chonTranh('3.', ['car', 'bus', 'van'], 2),
        ...chonTranh('4.', ['horse', 'ox', 'duck'], 1),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle.', 'K: Number one.', 'F: Quiz.', 'K: Number two.', 'M: Box.', 'K: Number three.', 'F: Jam.', 'K: Number four.', 'M: Village.'),
        mc('1. ___uiz', ['q', 'k', 'j'], 0),
        mc('2. bo___', ['s', 'x', 'k'], 1),
        mc('3. ___am', ['v', 'p', 'j'], 2),
        mc('4. ___illage', ['r', 'v', 'x'], 1),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "M: I'm Nam. I can see a river.", "F: I'm Mai. I like pasta.", "M: I'm Ben. Let's look at the sail!", "F: I'm Lucy. I have a kitten."),
        noi(['1. Nam', '2. Mai', '3. Ben', '4. Lucy'], [img('boat'), img('kitten'), img('river'), img('spaghetti')], [2, 3, 0, 1]),
      ], 1),
      B(T.tc, [
        nghe('K: Listen and tick or cross.', 'K: Number one.', "F: Look! She's flying a kite.", 'K: Number two.', "M: There's a road.", 'K: Number three.', 'F: I have a bike.', 'K: Number four.', 'M: I can see the sand.'),
        tranh(['kite', `1. ${tc(true)}`], ['river', `2. ${tc(false)}`], ['kitten', `3. ${tc(false)}`], ['sand', `4. ${tc(true)}`]),
      ], 1),
      B(T.noiHoi, [
        noi(["1. What's she doing?", '2. Is there an ox?', '3. Can you draw a volleyball?', '4. Pass me the jam, please.'], ['a. Here you are.', 'b. Yes, there is.', "c. She's colouring a square.", 'd. Yes, I can.'], [2, 1, 3, 0]),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['fox', ch('fox', ['ox', 'box'], 0)], ['juice', ch('juice', ['jam'], 1)], ['van', ch('van', ['village'], 0)], ['kite', ch('kite', ['bike', 'kitten'], 2)]),
      ], 1),
      B(T.viet, [
        goiY('pasta', 'sea', 'kitten', 'bike'),
        tranh(['bike', `He's riding a ${dien('bike')}.`], ['sea', `Let's look at the ${dien('sea')}!`], ['spaghetti', `The ${dien('pasta')} is yummy!`], ['kitten', `She's playing with a ${dien('kitten')}.`]),
      ], 1),
      B(T.xep, [
        xep(1, ['doing', "She's", 'a quiz', '.'], "She's doing a quiz.|She is doing a quiz."),
        xep(2, ['there', 'Is', 'a box', '?'], 'Is there a box?'),
        xep(3, ['me', 'Pass', 'the jelly', ', please', '.'], 'Pass me the jelly, please.|Pass me the jelly please.'),
        xep(4, ['draw', 'Can', 'a square', 'you', '?'], 'Can you draw a square?'),
      ], 1),
      B(T.hoi, noi_hoi(["Hello. What's your name?", 'Can you draw a kite?', 'Bé kể một món bé thích ăn: “I like …”'], ["I'm … / My name's …", "Yes, I can. / No, I can't.", 'I like pasta. / I like popcorn.']), 1),
      B(T.noiTranhNoi, [
        tranhNoi('fox', 'river', 'juice', 'kitten'),
        ...noi_hoi(['Tranh a — bố mẹ hỏi: “Is there a fox?”', 'Tranh b — bố mẹ hỏi: “What can you see?”', 'Tranh c — bé chỉ và nói: “I like …”', 'Tranh d — bé chỉ và nói: “I have a …”'], ['Yes, there is.', 'I can see a river.', 'I like juice.', 'I have a kitten.']),
      ], 1),
    ],
  }),
  deTA({
    ...CUOI,
    so: 2,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe chọn tranh, nghe khoanh chữ cái, nghe nối số với tranh, nghe khoanh từ; đọc nối với tranh, đọc chọn tranh; viết từ theo tranh, sắp xếp chữ cái; phần nói.',
    bai: [
      B(T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', "F: Look! He's riding a bike.", 'K: Number two.', 'M: Is there an ox?', 'F: Yes, there is.', 'K: Number three.', 'F: The pasta is yummy!', 'K: Number four.', "M: Let's look at the sail!"),
        ...chonTranh('1.', ['kite', 'bike', 'car'], 1),
        ...chonTranh('2.', ['dog', 'sheep', 'ox'], 2),
        ...chonTranh('3.', ['spaghetti', 'fish', 'apple'], 0),
        ...chonTranh('4.', ['bus', 'boat', 'car'], 1),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle.', 'K: Number one.', 'M: Question.', 'K: Number two.', 'F: Fox.', 'K: Number three.', 'M: Jelly.', 'K: Number four.', 'F: Van.'),
        mc('1. ___uestion', ['k', 'j', 'q'], 2),
        mc('2. fo___', ['x', 's', 'k'], 0),
        mc('3. ___elly', ['v', 'j', 'r'], 1),
        mc('4. ___an', ['p', 'x', 'v'], 2),
      ], 1),
      B(T.so, [
        nghe('K: Listen and number.', 'K: Number one.', "M: There's a river.", 'K: Number two.', 'F: I can see a fox.', 'K: Number three.', 'M: Pass me the juice, please.', 'K: Number four.', 'F: Look! I can see a van.'),
        noi(SO, [img('fox'), img('juice'), img('van'), img('river')], [3, 0, 1, 2]),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', "M: What's she doing?", "F: She's answering a question.", 'K: Number two.', 'F: Pass me the jam, please.', 'M: Here you are.', 'K: Number three.', 'M: Is there a fox?', "F: No, there isn't.", 'K: Number four.', 'F: This is a village.'),
        text(`1. She's ${ch('answering a question', ['colouring a square'], 1)}.`),
        text(`2. Pass me the ${ch('jam', ['juice', 'jelly'], 0)}, please.`),
        text(`3. Is there a fox? — ${ch("No, there isn't", ['Yes, there is'], 1)}.`),
        text(`4. This is a ${ch('village', ['van', 'volleyball'], 2)}.`),
      ], 1),
      B(T.noiTranh, [noi(['1. kite', '2. kitten', '3. sand', '4. sea'], [img('sea'), img('kite'), img('sand'), img('kitten')], [1, 3, 2, 0])], 1),
      B(T.docTick, [
        ...chonTranh("1. Look! There's a fox.", ['dog', 'fox', 'horse'], 1),
        ...chonTranh('2. This is a van.', ['van', 'bus', 'bike'], 0),
        ...chonTranh('3. I like juice.', ['chicken', 'fish', 'juice'], 2),
        ...chonTranh('4. I can see an ox.', ['ox', 'cat', 'duck'], 0),
      ], 1),
      B(T.viet, [
        goiY('kite', 'river', 'kitten', 'bike'),
        tranh(['river', `There's a ${dien('river')}.`], ['bike', `I have a ${dien('bike')}.`], ['kitten', `He's playing with a ${dien('kitten')}.`], ['kite', `She's flying a ${dien('kite')}.`]),
      ], 1),
      B(T.xepChu, [
        tranh(['sand', `n – d – a – s → ${dien('sand')}`], ['sea', `a – s – e → ${dien('sea')}`], ['spaghetti', `t – a – p – s – a → ${dien('pasta')}`], ['boat', `i – a – s – l → ${dien('sail')}`]),
      ], 1),
      B(T.hoi, noi_hoi(['What can you see? (bố mẹ chỉ ra ngoài cửa sổ)', 'Can you draw a fox?', "What's he / she doing? (bố mẹ chỉ một bạn đang tô màu / làm bài)"], ['I can see a …', "Yes, I can. / No, I can't.", "He's / She's colouring a square. / doing a quiz."]), 1),
      B(T.noiTranhNoi, [
        tranhNoi('ox', 'sea', 'van', 'spaghetti'),
        ...noi_hoi(['Tranh a — bố mẹ hỏi: “Is there an ox?”', 'Tranh b — bố mẹ hỏi: “What can you see?”', 'Tranh c — bé chỉ và nói: “This is a …”', 'Tranh d — bé chỉ và nói: “The … is yummy!”'], ['Yes, there is.', 'I can see the sea.', 'This is a van.', 'The pasta is yummy!']),
      ], 1),
    ],
  }),
  deTA({
    ...CUOI,
    so: 3,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe chọn tranh, nghe khoanh chữ cái, nghe nối tên với tranh, nghe đánh dấu ✓/✗; đọc nối hỏi – đáp, nhìn tranh khoanh từ; viết từ theo tranh, sắp xếp câu; phần nói.',
    bai: [
      B(T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', 'M: What can you see?', 'F: I can see an ox.', 'K: Number two.', 'F: The juice is yummy!', 'K: Number three.', "M: Let's look at the sea!", 'K: Number four.', "F: Look! There's a van."),
        ...chonTranh('1.', ['horse', 'duck', 'ox'], 2),
        ...chonTranh('2.', ['juice', 'noodle', 'chicken'], 0),
        ...chonTranh('3.', ['sand', 'sea', 'river'], 1),
        ...chonTranh('4.', ['bike', 'van', 'car'], 1),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle.', 'K: Number one.', 'F: Volleyball.', 'K: Number two.', 'M: Jam.', 'K: Number three.', 'F: Road.', 'K: Number four.', 'M: Popcorn.'),
        mc('1. ___olleyball', ['v', 'r', 'p'], 0),
        mc('2. ___am', ['q', 'j', 'x'], 1),
        mc('3. ___oad', ['j', 'v', 'r'], 2),
        mc('4. ___opcorn', ['x', 'p', 'v'], 1),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "F: I'm Linh. Look! I'm flying a kite.", "M: I'm Tom. I can see a fox.", "F: I'm Mary. I like pasta.", "M: I'm Minh. I can see the sail."),
        noi(['1. Linh', '2. Tom', '3. Mary', '4. Minh'], [img('fox'), img('boat'), img('kite'), img('spaghetti')], [2, 0, 3, 1]),
      ], 1),
      B(T.tc, [
        nghe('K: Listen and tick or cross.', 'K: Number one.', 'M: I have a kite.', 'K: Number two.', "F: There's a river.", 'K: Number three.', "M: She's playing with a kitten.", 'K: Number four.', 'F: I can see the sea.'),
        tranh(['bike', `1. ${tc(false)}`], ['river', `2. ${tc(true)}`], ['kitten', `3. ${tc(true)}`], ['sand', `4. ${tc(false)}`]),
      ], 1),
      B(T.noiHoi, [
        noi(["1. What's she doing?", '2. Is there a fox?', '3. Can you draw a square?', '4. Is she flying a kite?'], ['a. Yes, I can.', 'b. Yes, she is.', "c. She's doing a quiz.", "d. No, there isn't."], [2, 3, 0, 1]),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['ox', ch('ox', ['box', 'fox'], 2)], ['van', ch('van', ['bike'], 1)], ['juice', ch('juice', ['jelly', 'jam'], 0)], ['sand', ch('sand', ['sea', 'sail'], 1)]),
      ], 1),
      B(T.viet, [
        goiY('sand', 'kite', 'pasta', 'sea'),
        tranh(['sea', `I can see the ${dien('sea')}.`], ['spaghetti', `The ${dien('pasta')} is yummy!`], ['kite', `He's flying a ${dien('kite')}.`], ['sand', `Let's look at the ${dien('sand')}!`]),
      ], 1),
      B(T.xep, [
        xep(1, ['colouring', "She's", 'a square', '.'], "She's colouring a square.|She is colouring a square."),
        xep(2, ['an ox', 'there', 'Is', '?'], 'Is there an ox?'),
        xep(3, ['a village', 'This', 'is', '.'], 'This is a village.'),
        xep(4, ['is', 'The jelly', 'yummy', '!'], 'The jelly is yummy!'),
      ], 1),
      B(T.hoi, noi_hoi(["Hello. What's your name?", 'Can you draw a van?', 'Bé kể một đồ chơi bé có: “I have a …”'], ["I'm … / My name's …", "Yes, I can. / No, I can't.", 'I have a kite. / I have a bike.']), 1),
      B(T.noiTranhNoi, [
        tranhNoi('kite', 'sand', 'ox', 'juice'),
        ...noi_hoi(['Tranh a — bố mẹ hỏi: “What can you see?”', 'Tranh b — bé chỉ và nói: “Let\'s look at the …!”', 'Tranh c — bố mẹ hỏi: “Is there an ox?”', 'Tranh d — bố mẹ nói: “Pass me the juice, please.”'], ['I can see a kite.', "Let's look at the sand!", 'Yes, there is.', 'Here you are.']),
      ], 1),
    ],
  }),
  deTA({
    ...CUOI,
    so: 4,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe chọn tranh, nghe khoanh chữ cái, nghe nối số với tranh, nghe khoanh từ; đọc nối câu với tranh, đọc chọn tranh; viết từ theo tranh, sắp xếp chữ cái; phần nói.',
    bai: [
      B(T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', 'F: What can you see?', 'M: I can see a fox.', 'K: Number two.', 'M: I have a bike.', 'K: Number three.', "F: Let's look at the sand!", 'K: Number four.', 'M: I like pasta.'),
        ...chonTranh('1.', ['cat', 'duck', 'fox'], 2),
        ...chonTranh('2.', ['bike', 'kite', 'ball'], 0),
        ...chonTranh('3.', ['sea', 'sand', 'river'], 1),
        ...chonTranh('4.', ['fish', 'spaghetti', 'car'], 1),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle.', 'K: Number one.', 'M: Sail.', 'K: Number two.', 'F: Juice.', 'K: Number three.', 'M: Box.', 'K: Number four.', 'F: Village.'),
        mc('1. ___ail', ['s', 'r', 'v'], 0),
        mc('2. ___uice', ['q', 'v', 'j'], 2),
        mc('3. bo___', ['k', 'x', 's'], 1),
        mc('4. ___illage', ['v', 'j', 'r'], 0),
      ], 1),
      B(T.so, [
        nghe('K: Listen and number.', 'K: Number one.', "F: She's playing with a kitten.", 'K: Number two.', "M: Look! There's an ox.", 'K: Number three.', 'F: Pass me the juice, please.', 'K: Number four.', 'M: I can draw a van.'),
        noi(SO, [img('van'), img('kitten'), img('juice'), img('ox')], [1, 3, 2, 0]),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', "M: What's she doing?", "F: She's doing a quiz.", 'K: Number two.', 'F: Pass me the jelly, please.', 'M: Here you are.', 'K: Number three.', "M: There's a road.", 'K: Number four.', 'M: Is there a box?', "F: No, there isn't."),
        text(`1. She's ${ch('doing a quiz', ['colouring a square', 'answering a question'], 1)}.`),
        text(`2. Pass me the ${ch('jelly', ['jam'], 1)}, please.`),
        text(`3. There's a ${ch('road', ['river'], 0)}.`),
        text(`4. Is there a box? — ${ch("No, there isn't", ['Yes, there is'], 0)}.`),
      ], 1),
      B(T.noiTranh, [
        noi(['1. I can see an ox.', "2. Let's look at the sail!", "3. She's riding a bike.", "4. Let's look at the sea!"], [img('bike'), img('sea'), img('boat'), img('ox')], [3, 2, 0, 1]),
      ], 1),
      B(T.docTick, [
        ...chonTranh("1. He's flying a kite.", ['bike', 'kite', 'kitten'], 1),
        ...chonTranh("2. Look! There's a fox.", ['fox', 'ox', 'dog'], 0),
        ...chonTranh('3. I like juice.', ['noodle', 'chicken', 'juice'], 2),
        ...chonTranh('4. This is a van.', ['bus', 'van', 'car'], 1),
      ], 1),
      B(T.viet, [
        goiY('kitten', 'river', 'kite', 'sea'),
        tranh(['kitten', `I have a ${dien('kitten')}.`], ['sea', `I can see the ${dien('sea')}.`], ['kite', `She's flying a ${dien('kite')}.`], ['river', `There's a ${dien('river')} in my village.`]),
      ], 1),
      B(T.xepChu, [
        tranh(['sand', `a – d – s – n → ${dien('sand')}`], ['spaghetti', `t – a – s – a – p → ${dien('pasta')}`], ['boat', `a – s – l – i → ${dien('sail')}`], ['bike', `e – k – i – b → ${dien('bike')}`]),
      ], 1),
      B(T.hoi, noi_hoi(['What can you see? (bố mẹ chỉ một bức tranh trong sách)', 'Can you draw a box?', 'Is there a van? (bố mẹ chỉ ra đường)'], ['I can see a …', "Yes, I can. / No, I can't.", "Yes, there is. / No, there isn't."]), 1),
      B(T.noiTranhNoi, [
        tranhNoi('fox', 'bike', 'sea', 'kitten'),
        ...noi_hoi(['Tranh a — bố mẹ hỏi: “What can you see?”', 'Tranh b — bé chỉ và nói: “This is a …”', 'Tranh c — bé chỉ và nói: “Let\'s look at the …!”', 'Tranh d — bé chỉ và nói: “I have a …”'], ['I can see a fox.', 'This is a bike.', "Let's look at the sea!", 'I have a kitten.']),
      ], 1),
    ],
  }),
  deTA({
    ...CUOI,
    so: 5,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe chọn tranh, nghe khoanh chữ cái, nghe nối tên với tranh, nghe đánh dấu ✓/✗; đọc nối hỏi – đáp, nhìn tranh khoanh từ; viết từ theo tranh, sắp xếp câu; phần nói.',
    bai: [
      B(T.tick, [
        nghe('K: Listen and tick. There are four questions.', 'K: Number one.', "F: Look! There's an ox.", 'K: Number two.', 'M: Is she flying a kite?', 'F: Yes, she is.', 'K: Number three.', 'M: What can you see?', 'F: I can see a van.', 'K: Number four.', 'F: Is there a fox?', 'M: Yes, there is.'),
        ...chonTranh('1.', ['ox', 'horse', 'sheep'], 0),
        ...chonTranh('2.', ['ball', 'kitten', 'kite'], 2),
        ...chonTranh('3.', ['bus', 'van', 'car'], 1),
        ...chonTranh('4.', ['dog', 'fox', 'cat'], 1),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle.', 'K: Number one.', 'F: Pasta.', 'K: Number two.', 'M: Rainbow.', 'K: Number three.', 'F: Fox.', 'K: Number four.', 'M: Jelly.'),
        mc('1. ___asta', ['r', 'p', 'j'], 1),
        mc('2. ___ainbow', ['r', 'v', 's'], 0),
        mc('3. fo___', ['k', 's', 'x'], 2),
        mc('4. ___elly', ['v', 'q', 'j'], 2),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "M: I'm Ben. I like juice.", "F: I'm Lucy. I have a kitten.", "M: I'm Bill. Let's look at the sand!", "F: I'm Mai. I can see a river."),
        noi(['1. Ben', '2. Lucy', '3. Bill', '4. Mai'], [img('river'), img('juice'), img('sand'), img('kitten')], [1, 3, 2, 0]),
      ], 1),
      B(T.tc, [
        nghe('K: Listen and tick or cross.', 'K: Number one.', 'F: I have a kite.', 'K: Number two.', "M: Let's look at the sea!", 'K: Number three.', "F: There's a road.", 'K: Number four.', 'M: The pasta is yummy!'),
        tranh(['kitten', `1. ${tc(false)}`], ['sea', `2. ${tc(true)}`], ['river', `3. ${tc(false)}`], ['spaghetti', `4. ${tc(true)}`]),
      ], 1),
      B(T.noiHoi, [
        noi(['1. Is there an ox?', "2. What's she doing?", '3. Can you draw a village?', '4. Pass me the jelly, please.'], ['a. Here you are.', "b. She's answering a question.", "c. No, there isn't.", "d. No, I can't."], [2, 1, 3, 0]),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['van', ch('van', ['bus'], 0)], ['fox', ch('fox', ['ox'], 1)], ['juice', ch('juice', ['jam', 'jelly'], 2)], ['kitten', ch('kitten', ['kite'], 1)]),
      ], 1),
      B(T.viet, [
        goiY('sail', 'bike', 'kite', 'river'),
        tranh(['kite', `She's flying a ${dien('kite')}.`], ['bike', `He's riding a ${dien('bike')}.`], ['boat', `Let's look at the ${dien('sail')}!`], ['river', `I can see a ${dien('river')}.`]),
      ], 1),
      B(T.xep, [
        xep(1, ['doing', "He's", 'a quiz', '.'], "He's doing a quiz.|He is doing a quiz."),
        xep(2, ['a box', 'there', 'Is', '?'], 'Is there a box?'),
        xep(3, ['draw', 'I', 'can', 'a van', '.'], 'I can draw a van.'),
        xep(4, ['jam and juice', 'I', 'like', '.'], 'I like jam and juice.'),
      ], 1),
      B(T.hoi, noi_hoi(["Hello. What's your name?", 'Can you draw a fox?', 'What can you see? (bố mẹ chỉ một con vật trong tranh)'], ["I'm … / My name's …", "Yes, I can. / No, I can't.", 'I can see a / an …']), 1),
      B(T.noiTranhNoi, [
        tranhNoi('sand', 'ox', 'bike', 'juice'),
        ...noi_hoi(['Tranh a — bố mẹ hỏi: “What can you see?”', 'Tranh b — bố mẹ hỏi: “Is there an ox?”', 'Tranh c — bé chỉ và nói: “I have a …”', 'Tranh d — bé chỉ và nói: “I like …”'], ['I can see the sand.', 'Yes, there is.', 'I have a bike.', 'I like juice.']),
      ], 1),
    ],
  }),
];
