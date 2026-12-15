// Đề Tiếng Anh lớp 2 học kì 1 — sách Global Success 2 (cuối kì: Unit 1–8; giữa kì: Unit 1–4). Soạn bằng hàm ở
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
import type { RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, mc, nghe, noi, text, xep } from '../thi-lop-1/ta';

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };
const GIUA = { lop: 2, ki: 'giua-hk1' as const, units: 'Unit 1–4', thoiGian: 25, phan: PHAN };
const CUOI = { lop: 2, ki: 'cuoi-hk1' as const, units: 'Unit 1–8', thoiGian: 25, phan: PHAN };

/** Hàng 4 tranh, dưới mỗi tranh là chữ / câu có ô. */
const tranh = (...o: [string, string][]): RawBlock => ({ t: 'cards', cols: 4, items: o.map(([tu, word]) => ({ img: anh(tu), word })) });
const img = (tu: string) => ({ img: anh(tu) });
const goiY = (...tu: string[]) => text(`Words (Từ gợi ý): ${tu.join(' / ')}`, true);
const SO = ['Number 1', 'Number 2', 'Number 3', 'Number 4'];
/** Viết chữ cái còn thiếu theo nghĩa tiếng Việt — cho từ không có ảnh trong kho. */
const chuThieu = (...o: [string, string][]) => text(o.map(([tu, vi], i) => `${i + 1}. ${tu} (${vi})`).join('      '));

const T = {
  chon: '1. Listen and choose. (Nghe và khoanh A, B hoặc C) (1 point)',
  noi: '2. Listen and match. (Nghe và nối) (1 point)',
  so: '1. Listen and number. (Nghe và nối số với tranh) (1 point)',
  chon2: '2. Listen and choose. (Nghe và khoanh A, B hoặc C) (1 point)',
  chu: '3. Listen and circle the letter. (Nghe và khoanh chữ cái còn thiếu) (1 point)',
  khoanh: '4. Listen and circle. (Nghe và khoanh từ đúng) (1 point)',
  nhinKhoanh: '5. Look and circle. (Nhìn tranh, khoanh từ đúng) (1 point)',
  docTranh: '5. Read and choose the picture. (Đọc và khoanh tranh đúng) (1 point)',
  noiTu: '6. Read and match. (Đọc và nối với tranh) (1 point)',
  noiHoi: '6. Read and match. (Đọc và nối câu hỏi với câu trả lời) (1 point)',
  ds: '7. Look and read. Write T or F. (Nhìn, đọc, viết T nếu đúng, F nếu sai) (1 point)',
  doan: '7. Read and write T or F. (Đọc đoạn văn, viết T nếu đúng, F nếu sai) (1 point)',
  thieu: '8. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu) (1 point)',
  chuThieu: '8. Read and write the missing letter. (Đọc nghĩa tiếng Việt, viết chữ cái còn thiếu) (1 point)',
  hoanThanh: '9. Look and complete. (Nhìn tranh, chọn từ hoàn thành câu) (1 point)',
  vietTu: '9. Look and write the word. (Nhìn tranh, sắp xếp chữ cái thành từ) (1 point)',
  xep: '10. Put the words in order. (Sắp xếp từ thành câu) (1 point)',
};

export const DE_TA_L2_HK1: RawPhieu[] = [
  /* ───────────── GIỮA HỌC KÌ 1 (Unit 1–4) ───────────── */
  // Kho ảnh chỉ có 8 từ Unit 1–4 (kite, bike, kitten, sand, sea, river, boat = sail, spaghetti = pasta): mỗi đề chia 2 nhóm
  // 4 từ, mỗi nhóm làm đáp án đúng ở 2 bài có tranh; pizza, popcorn, rainbow, road (không ảnh) ở bài nghe khoanh từ
  // và bài 8 viết chữ cái theo nghĩa tiếng Việt — mỗi từ làm đáp án tối đa 2 lần trong một đề.
  deTA({
    ...GIUA,
    so: 1,
    mota: 'Đề giữa học kì 1 Tiếng Anh 2 Global Success (Unit 1–4): nghe chọn tranh, nghe nối, nghe khoanh chữ cái, nghe khoanh từ; nhìn tranh khoanh từ, nối câu hỏi – trả lời, đúng sai; viết chữ cái còn thiếu, hoàn thành câu, sắp xếp câu.',
    bai: [
      B(T.chon, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'M: I have a kite.', 'K: Number two.', 'F: I can see the sea.', 'K: Number three.', "M: Let's look at the sail!", 'K: Number four.', "F: Look! She's playing with a kitten."),
        ...chonTranh('1.', ['bike', 'kite', 'ball'], 1),
        ...chonTranh('2.', ['sea', 'sand', 'kite'], 0),
        ...chonTranh('3.', ['car', 'bus', 'boat'], 2),
        ...chonTranh('4.', ['dog', 'kitten', 'duck'], 1),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "F: Hi, I'm Mai. The pasta is yummy!", "M: I'm Nam. I have a bike.", "F: I'm Linh. I can see a river.", "M: I'm Ben. Let's look at the sand!"),
        noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], [img('sand'), img('spaghetti'), img('river'), img('bike')], [1, 3, 2, 0]),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: Pizza.', 'K: Number two.', 'M: Road.', 'K: Number three.', 'F: Sail.', 'K: Number four.', 'M: Kitten.'),
        mc('1. ___izza', ['k', 'p', 'r'], 1),
        mc('2. ___oad', ['r', 's', 'p'], 0),
        mc('3. ___ail', ['p', 'k', 's'], 2),
        mc('4. ___itten', ['s', 'k', 'r'], 1),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', 'F: I like popcorn.', 'K: Number two.', 'M: Is she riding a bike?', 'F: Yes, she is.', 'K: Number three.', "F: Look! There's a rainbow.", 'K: Number four.', 'M: The pizza is yummy!'),
        text(`1. I like ${ch('popcorn', ['pizza'], 1)}.`),
        text(`2. Is she riding a bike? — ${ch('Yes, she is', ["No, she isn't"], 0)}.`),
        text(`3. There's a ${ch('rainbow', ['road', 'river'], 2)}.`),
        text(`4. The ${ch('pizza', ['pasta', 'popcorn'], 0)} is yummy!`),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['kite', ch('kite', ['kitten'], 0)], ['sea', ch('sea', ['sand'], 1)], ['boat', ch('sail', ['sand', 'road'], 2)], ['kitten', ch('kitten', ['kite', 'bike'], 1)]),
      ], 1),
      B(T.noiHoi, [
        noi(['1. Is she playing with a kitten?', '2. Is he flying a kite?', "3. Let's look at the sea!", '4. What can you see?'], ['a. OK!', "b. No, she isn't.", 'c. I can see a road.', 'd. Yes, he is.'], [1, 3, 0, 2]),
      ], 1),
      B(T.ds, [
        tranh(['river', `There's a river. ${ds(true)}`], ['spaghetti', `I like pizza. ${ds(false)}`], ['kitten', `I have a kitten. ${ds(true)}`], ['bike', `I have a kite. ${ds(false)}`]),
      ], 1),
      B(T.chuThieu, [chuThieu([`p${dien('i')}zza`, 'bánh pizza'], [`pop${dien('c')}orn`, 'bỏng ngô'], [`${dien('r')}ainbow`, 'cầu vồng'], [`ro${dien('a')}d`, 'con đường'])], 1),
      B(T.hoanThanh, [
        goiY('river', 'bike', 'pasta', 'sand'),
        tranh(['spaghetti', `I like ${dien('pasta')}.`], ['bike', `He's riding a ${dien('bike')}.`], ['river', `Let's look at the ${dien('river')}!`], ['sand', `I can see the ${dien('sand')}.`]),
      ], 1),
      B(T.xep, [
        xep(1, ['is', 'The popcorn', 'yummy', '!'], 'The popcorn is yummy!'),
        xep(2, ['road', "There's", 'a', '.'], "There's a road.|There is a road."),
        xep(3, ['flying', "He's", 'a kite', '.'], "He's flying a kite.|He is flying a kite."),
        xep(4, ['look', 'the rainbow', 'at', "Let's", '!'], "Let's look at the rainbow!"),
      ], 1),
    ],
  }),
  deTA({
    ...GIUA,
    so: 2,
    mota: 'Đề giữa học kì 1 Tiếng Anh 2 Global Success (Unit 1–4): nghe nối số với tranh, nghe chọn tranh, nghe khoanh chữ cái, nghe khoanh từ; đọc chọn tranh, nối câu hỏi – trả lời, đúng sai; viết chữ cái còn thiếu, hoàn thành câu, sắp xếp câu.',
    bai: [
      B(T.so, [
        nghe('K: Listen and number.', 'K: Number one.', 'F: I can see the sand.', 'K: Number two.', "M: Look! He's flying a kite.", 'K: Number three.', 'F: I can see a river.', 'K: Number four.', 'M: I like pasta.'),
        noi(SO, [img('river'), img('spaghetti'), img('sand'), img('kite')], [2, 3, 0, 1]),
      ], 1),
      B(T.chon2, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'F: Is she playing with a kitten?', 'M: Yes, she is.', 'K: Number two.', "M: Let's look at the sea!", 'K: Number three.', 'F: I can see the sail.', 'K: Number four.', "M: She's riding a bike."),
        ...chonTranh('1.', ['kite', 'kitten', 'fish'], 1),
        ...chonTranh('2.', ['sea', 'sand', 'bus'], 0),
        ...chonTranh('3.', ['bus', 'boat', 'ball'], 1),
        ...chonTranh('4.', ['car', 'bus', 'bike'], 2),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'M: Popcorn.', 'K: Number two.', 'F: Sea.', 'K: Number three.', 'M: Road.', 'K: Number four.', 'F: Kitten.'),
        mc('1. ___opcorn', ['k', 's', 'p'], 2),
        mc('2. ___ea', ['s', 'r', 'p'], 0),
        mc('3. ___oad', ['p', 'r', 'k'], 1),
        mc('4. ___itten', ['r', 'k', 's'], 1),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', 'M: I like pizza.', 'K: Number two.', 'F: The popcorn is yummy!', 'K: Number three.', 'M: Is he flying a kite?', "F: No, he isn't.", 'K: Number four.', 'M: I can see a road.'),
        text(`1. I like ${ch('pizza', ['pasta', 'popcorn'], 0)}.`),
        text(`2. The ${ch('popcorn', ['pizza'], 1)} is yummy!`),
        text(`3. Is he flying a kite? — ${ch("No, he isn't", ['Yes, he is'], 1)}.`),
        text(`4. I can see a ${ch('road', ['rainbow', 'river'], 2)}.`),
      ], 1),
      B(T.docTranh, [
        ...chonTranh("1. Let's look at the sand!", ['sea', 'kite', 'sand'], 2),
        ...chonTranh('2. I have a kite.', ['kite', 'bike', 'ball'], 0),
        ...chonTranh("3. Let's look at the river!", ['car', 'river', 'dog'], 1),
        ...chonTranh('4. The pasta is yummy!', ['spaghetti', 'cat', 'duck'], 0),
      ], 1),
      B(T.noiHoi, [
        noi(['1. What can you see?', '2. Is she flying a kite?', '3. Is he riding a bike?', "4. Let's look at the rainbow!"], ["a. No, he isn't.", 'b. OK!', 'c. I can see a rainbow.', 'd. Yes, she is.'], [2, 3, 0, 1]),
      ], 1),
      B(T.ds, [
        tranh(['kitten', `I have a kitten. ${ds(true)}`], ['sand', `I can see the sea. ${ds(false)}`], ['bike', `She's flying a kite. ${ds(false)}`], ['river', `There's a river. ${ds(true)}`]),
      ], 1),
      B(T.chuThieu, [chuThieu([`rainbo${dien('w')}`, 'cầu vồng'], [`po${dien('p')}corn`, 'bỏng ngô'], [`${dien('p')}izza`, 'bánh pizza'], [`r${dien('o')}ad`, 'con đường'])], 1),
      B(T.hoanThanh, [
        goiY('kitten', 'sea', 'bike', 'sail'),
        tranh(['kitten', `She's playing with a ${dien('kitten')}.`], ['sea', `I can see the ${dien('sea')}.`], ['bike', `I have a ${dien('bike')}.`], ['boat', `Let's look at the ${dien('sail')}!`]),
      ], 1),
      B(T.xep, [
        xep(1, ['is', 'The pizza', 'yummy', '!'], 'The pizza is yummy!'),
        xep(2, ['riding', "He's", 'a bike', '.'], "He's riding a bike.|He is riding a bike."),
        xep(3, ['popcorn', 'I', 'like', '.'], 'I like popcorn.'),
        xep(4, ['a', "There's", 'road', '.'], "There's a road.|There is a road."),
      ], 1),
    ],
  }),
  deTA({
    ...GIUA,
    so: 3,
    mota: 'Đề giữa học kì 1 Tiếng Anh 2 Global Success (Unit 1–4): nghe chọn tranh, nghe nối tên với tranh, nghe khoanh từ, nghe khoanh chữ cái; nhìn tranh khoanh từ, nối câu hỏi – trả lời, đúng sai; viết chữ cái còn thiếu, xếp chữ thành từ, sắp xếp câu.',
    bai: [
      B(T.chon, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'F: I can see the sea.', 'K: Number two.', 'F: I have a kitten.', 'K: Number three.', "M: Look! He's riding a bike.", 'K: Number four.', "F: Let's look at the sail!"),
        ...chonTranh('1.', ['sand', 'sea', 'kitten'], 1),
        ...chonTranh('2.', ['kitten', 'kite', 'bike'], 0),
        ...chonTranh('3.', ['kite', 'ball', 'bike'], 2),
        ...chonTranh('4.', ['boat', 'car', 'fish'], 0),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "M: I'm Bill. Let's look at the sand!", "F: I'm Mary. Look! I can see a river.", "M: I'm Tom. I have a kite.", "F: I'm Lucy. I like pasta."),
        noi(['1. Bill', '2. Mary', '3. Tom', '4. Lucy'], [img('kite'), img('spaghetti'), img('sand'), img('river')], [2, 3, 0, 1]),
      ], 1),
      B('3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)', [
        nghe('K: Listen and circle.', 'K: Number one.', 'M: The popcorn is yummy!', 'K: Number two.', 'F: I can see a rainbow.', 'K: Number three.', 'M: Is she flying a kite?', 'F: Yes, she is.', 'K: Number four.', 'F: I like pizza.'),
        text(`1. The ${ch('popcorn', ['pasta'], 1)} is yummy!`),
        text(`2. I can see a ${ch('rainbow', ['road', 'river'], 0)}.`),
        text(`3. Is she flying a kite? — ${ch('Yes, she is', ["No, she isn't"], 0)}.`),
        text(`4. I like ${ch('pizza', ['popcorn'], 1)}.`),
      ], 1),
      B('4. Listen and circle the letter. (Nghe và khoanh chữ cái còn thiếu) (1 point)', [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: Pasta.', 'K: Number two.', 'M: Sail.', 'K: Number three.', 'F: Rainbow.', 'K: Number four.', 'M: Kite.'),
        mc('1. ___asta', ['r', 'p', 's'], 1),
        mc('2. ___ail', ['k', 'r', 's'], 2),
        mc('3. ___ainbow', ['r', 'k', 'p'], 0),
        mc('4. ___ite', ['s', 'k', 'r'], 1),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['sea', ch('sea', ['sand'], 0)], ['kitten', ch('kitten', ['kite'], 1)], ['bike', ch('bike', ['kite', 'kitten'], 2)], ['boat', ch('sail', ['road', 'sand'], 0)]),
      ], 1),
      B(T.noiHoi, [
        noi(['1. Is he playing with a kitten?', '2. Is she riding a bike?', "3. Let's look at the rainbow!", '4. What can you see?'], ['a. OK!', 'b. I can see a road.', 'c. Yes, she is.', "d. No, he isn't."], [3, 2, 0, 1]),
      ], 1),
      B(T.ds, [
        tranh(['sea', `Let's look at the sea! ${ds(true)}`], ['bike', `She's flying a kite. ${ds(false)}`], ['river', `There's a road. ${ds(false)}`], ['kitten', `He's playing with a kitten. ${ds(true)}`]),
      ], 1),
      B(T.chuThieu, [chuThieu([`pi${dien('z')}za`, 'bánh pizza'], [`popcor${dien('n')}`, 'bỏng ngô'], [`r${dien('a')}inbow`, 'cầu vồng'], [`${dien('r')}oad`, 'con đường'])], 1),
      B(T.vietTu, [
        tranh(['sand', `n – a – s – d → ${dien('sand')}`], ['river', `v – r – e – i – r → ${dien('river')}`], ['kite', `e – i – k – t → ${dien('kite')}`], ['spaghetti', `s – a – t – p – a → ${dien('pasta')}`]),
      ], 1),
      B(T.xep, [
        xep(1, ['is', 'The pasta', 'yummy', '!'], 'The pasta is yummy!'),
        xep(2, ['have', 'a bike', 'I', '.'], 'I have a bike.'),
        xep(3, ['river', "There's", 'a', '.'], "There's a river.|There is a river."),
        xep(4, ['the sand', 'see', 'I', 'can', '.'], 'I can see the sand.'),
      ], 1),
    ],
  }),
  deTA({
    ...GIUA,
    so: 4,
    mota: 'Đề giữa học kì 1 Tiếng Anh 2 Global Success (Unit 1–4): nghe chọn tranh, nghe nối, nghe khoanh chữ cái, nghe khoanh từ; đọc chọn tranh, nối câu hỏi – trả lời, đúng sai; viết chữ cái còn thiếu, hoàn thành câu, sắp xếp câu.',
    bai: [
      B(T.chon, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'F: Is he flying a kite?', 'M: Yes, he is.', 'K: Number two.', 'M: Look! I can see the sea.', 'K: Number three.', 'F: I have a kitten.', 'K: Number four.', "M: There's a river."),
        ...chonTranh('1.', ['kite', 'bike', 'ball'], 0),
        ...chonTranh('2.', ['sand', 'car', 'sea'], 2),
        ...chonTranh('3.', ['duck', 'kitten', 'fish'], 1),
        ...chonTranh('4.', ['bus', 'dog', 'river'], 2),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "M: Look at Mai. She's riding a bike.", "M: I'm Nam. Let's look at the sand!", "F: I'm Linh. I like pasta.", "M: I'm Minh. I can see the sail."),
        noi(['1. Mai', '2. Nam', '3. Linh', '4. Minh'], [img('sand'), img('boat'), img('bike'), img('spaghetti')], [2, 0, 3, 1]),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: Road.', 'K: Number two.', 'M: Pizza.', 'K: Number three.', 'F: Sea.', 'K: Number four.', 'M: Kitten.'),
        mc('1. ___oad', ['s', 'k', 'r'], 2),
        mc('2. ___izza', ['p', 'r', 's'], 0),
        mc('3. ___ea', ['k', 's', 'p'], 1),
        mc('4. ___itten', ['p', 'r', 'k'], 2),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', 'F: I like pizza.', 'K: Number two.', 'M: The popcorn is yummy!', 'K: Number three.', "F: Look! There's a rainbow.", 'K: Number four.', 'M: Is she playing with a kitten?', "F: No, she isn't."),
        text(`1. I like ${ch('pizza', ['pasta'], 0)}.`),
        text(`2. The ${ch('popcorn', ['pizza', 'pasta'], 1)} is yummy!`),
        text(`3. There's a ${ch('rainbow', ['road'], 1)}.`),
        text(`4. Is she playing with a kitten? — ${ch("No, she isn't", ['Yes, she is'], 1)}.`),
      ], 1),
      B(T.docTranh, [
        ...chonTranh("1. Let's look at the sea!", ['bike', 'sea', 'kite'], 1),
        ...chonTranh("2. He's playing with a kitten.", ['kitten', 'dog', 'bike'], 0),
        ...chonTranh("3. She's flying a kite.", ['ball', 'bike', 'kite'], 2),
        ...chonTranh('4. Look! I can see a river.', ['car', 'river', 'sand'], 1),
      ], 1),
      B(T.noiHoi, [
        noi(['1. Is he riding a bike?', '2. What can you see?', '3. Is she flying a kite?', "4. Let's look at the river!"], ['a. OK!', "b. No, she isn't.", 'c. Yes, he is.', 'd. I can see a road.'], [2, 3, 1, 0]),
      ], 1),
      B(T.ds, [
        tranh(['sand', `I can see the sand. ${ds(true)}`], ['kitten', `I have a kite. ${ds(false)}`], ['bike', `He's riding a bike. ${ds(true)}`], ['sea', `There's a river. ${ds(false)}`]),
      ], 1),
      B(T.chuThieu, [chuThieu([`${dien('p')}opcorn`, 'bỏng ngô'], [`ro${dien('a')}d`, 'con đường'], [`piz${dien('z')}a`, 'bánh pizza'], [`ra${dien('i')}nbow`, 'cầu vồng'])], 1),
      B(T.hoanThanh, [
        goiY('sand', 'pasta', 'bike', 'sail'),
        tranh(['bike', `I have a ${dien('bike')}.`], ['sand', `I can see the ${dien('sand')}.`], ['boat', `Let's look at the ${dien('sail')}!`], ['spaghetti', `The ${dien('pasta')} is yummy!`]),
      ], 1),
      B(T.xep, [
        xep(1, ['popcorn', 'I', 'like', '.'], 'I like popcorn.'),
        xep(2, ['he', 'Is', 'with a kitten', 'playing', '?'], 'Is he playing with a kitten?'),
        xep(3, ['road', "There's", 'a', '.'], "There's a road.|There is a road."),
        xep(4, ['at', "Let's", 'the rainbow', 'look', '!'], "Let's look at the rainbow!"),
      ], 1),
    ],
  }),
  deTA({
    ...GIUA,
    so: 5,
    mota: 'Đề giữa học kì 1 Tiếng Anh 2 Global Success (Unit 1–4): nghe nối số với tranh, nghe chọn tranh, nghe khoanh chữ cái, nghe khoanh từ; nhìn tranh khoanh từ, nối câu hỏi – trả lời, đúng sai; viết chữ cái còn thiếu, xếp chữ thành từ, sắp xếp câu.',
    bai: [
      B(T.so, [
        nghe('K: Listen and number.', 'K: Number one.', "F: Let's look at the sea!", 'K: Number two.', 'M: I have a kitten.', 'K: Number three.', "F: She's riding a bike.", 'K: Number four.', "M: There's a river."),
        noi(SO, [img('river'), img('kitten'), img('bike'), img('sea')], [3, 1, 2, 0]),
      ], 1),
      B(T.chon2, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'F: I can see the sand.', 'K: Number two.', 'F: Is he flying a kite?', 'M: Yes, he is.', 'K: Number three.', 'M: I like pasta.', 'K: Number four.', "F: Let's look at the sail!"),
        ...chonTranh('1.', ['sea', 'kite', 'sand'], 2),
        ...chonTranh('2.', ['kite', 'kitten', 'bike'], 0),
        ...chonTranh('3.', ['cat', 'spaghetti', 'ball'], 1),
        ...chonTranh('4.', ['bus', 'car', 'boat'], 2),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'M: Sand.', 'K: Number two.', 'F: Rainbow.', 'K: Number three.', 'M: Popcorn.', 'K: Number four.', 'F: Bike.'),
        mc('1. ___and', ['p', 's', 'k'], 1),
        mc('2. ___ainbow', ['s', 'k', 'r'], 2),
        mc('3. ___opcorn', ['p', 'r', 's'], 0),
        mc('4. bi___e', ['r', 'k', 'p'], 1),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', 'M: The pizza is yummy!', 'K: Number two.', "F: Let's look at the rainbow!", 'K: Number three.', 'M: Is she flying a kite?', "F: No, she isn't.", 'K: Number four.', 'F: I like popcorn.'),
        text(`1. The ${ch('pizza', ['pasta', 'popcorn'], 0)} is yummy!`),
        text(`2. Let's look at the ${ch('rainbow', ['road'], 1)}!`),
        text(`3. Is she flying a kite? — ${ch("No, she isn't", ['Yes, she is'], 1)}.`),
        text(`4. I like ${ch('popcorn', ['pasta', 'pizza'], 2)}.`),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['sea', ch('sea', ['sand'], 0)], ['kitten', ch('kitten', ['kite', 'bike'], 1)], ['river', ch('river', ['road', 'rainbow'], 0)], ['bike', ch('bike', ['kite'], 1)]),
      ], 1),
      B(T.noiHoi, [
        noi(['1. What can you see?', '2. Is he playing with a kitten?', '3. Is she riding a bike?', "4. Let's look at the river!"], ['a. Yes, she is.', 'b. I can see a road.', "c. No, he isn't.", 'd. OK!'], [1, 2, 0, 3]),
      ], 1),
      B(T.ds, [
        tranh(['sand', `Let's look at the sand! ${ds(true)}`], ['kitten', `She's flying a kite. ${ds(false)}`], ['sea', `There's a river. ${ds(false)}`], ['bike', `I have a bike. ${ds(true)}`]),
      ], 1),
      B(T.chuThieu, [chuThieu([`pizz${dien('a')}`, 'bánh pizza'], [`popc${dien('o')}rn`, 'bỏng ngô'], [`rainb${dien('o')}w`, 'cầu vồng'], [`roa${dien('d')}`, 'con đường'])], 1),
      B(T.vietTu, [
        tranh(['sand', `d – n – a – s → ${dien('sand')}`], ['kite', `t – k – e – i → ${dien('kite')}`], ['spaghetti', `a – p – t – s – a → ${dien('pasta')}`], ['boat', `l – i – a – s → ${dien('sail')}`]),
      ], 1),
      B(T.xep, [
        xep(1, ['pizza', 'like', 'I', '.'], 'I like pizza.'),
        xep(2, ['see', 'I', 'a rainbow', 'can', '.'], 'I can see a rainbow.'),
        xep(3, ['riding', 'Is', 'a bike', 'he', '?'], 'Is he riding a bike?'),
        xep(4, ['a', "There's", 'road', '.'], "There's a road.|There is a road."),
      ], 1),
    ],
  }),

  /* ───────────── CUỐI HỌC KÌ 1 (Unit 1–8) ───────────── */
  deTA({
    ...CUOI,
    so: 1,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe chọn tranh, nghe nối, nghe khoanh chữ cái, nghe khoanh từ; nhìn tranh khoanh từ, nối câu hỏi – trả lời, đúng sai; viết chữ cái, hoàn thành câu, sắp xếp câu.',
    bai: [
      B(T.chon, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'M: Is there a fox?', 'F: Yes, there is.', 'K: Number two.', 'F: Pass me the juice, please.', 'M: Here you are.', 'K: Number three.', 'M: This is a van.', 'K: Number four.', 'F: I can see an ox.'),
        ...chonTranh('1.', ['fox', 'dog', 'cat'], 0),
        ...chonTranh('2.', ['noodle', 'juice', 'fish'], 1),
        ...chonTranh('3.', ['car', 'bus', 'van'], 2),
        ...chonTranh('4.', ['horse', 'ox', 'duck'], 1),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "M: I'm Nam. I can see a river.", "F: I'm Mai. I like pasta.", "M: I'm Ben. Let's look at the sail!", "F: I'm Lucy. I have a kitten."),
        noi(['1. Nam', '2. Mai', '3. Ben', '4. Lucy'], [img('boat'), img('kitten'), img('river'), img('spaghetti')], [2, 3, 0, 1]),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: Quiz.', 'K: Number two.', 'M: Box.', 'K: Number three.', 'F: Jam.', 'K: Number four.', 'M: Village.'),
        mc('1. ___uiz', ['q', 'k', 'j'], 0),
        mc('2. bo___', ['s', 'x', 'k'], 1),
        mc('3. ___am', ['v', 'p', 'j'], 2),
        mc('4. ___illage', ['r', 'v', 'x'], 1),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', "F: What's he doing?", "M: He's doing a quiz.", 'K: Number two.', 'M: Can you draw a van?', "F: No, I can't.", 'K: Number three.', 'F: I like jelly. The jelly is yummy!', 'K: Number four.', 'M: Look! I can see the sea.'),
        text(`1. He's ${ch('doing a quiz', ['answering a question'], 0)}.`),
        text(`2. Can you draw a van? — ${ch("No, I can't", ['Yes, I can'], 1)}.`),
        text(`3. I like ${ch('jelly', ['jam', 'juice'], 2)}.`),
        text(`4. I can see the ${ch('sea', ['sand'], 1)}.`),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['fox', ch('fox', ['ox', 'box'], 0)], ['juice', ch('juice', ['jam'], 1)], ['van', ch('van', ['village'], 0)], ['kite', ch('kite', ['bike', 'kitten'], 2)]),
      ], 1),
      B(T.noiHoi, [
        noi(["1. What's she doing?", '2. Is there an ox?', '3. Can you draw a volleyball?', '4. Pass me the jam, please.'], ['a. Here you are.', 'b. Yes, there is.', "c. She's colouring a square.", 'd. Yes, I can.'], [2, 1, 3, 0]),
      ], 1),
      B(T.ds, [
        tranh(['ox', `Look! There's an ox. ${ds(true)}`], ['juice', `I like jam. ${ds(false)}`], ['van', `This is a village. ${ds(false)}`], ['fox', `I can see a fox. ${ds(true)}`]),
      ], 1),
      B(T.thieu, [tranh(['ox', `o${dien('x')}`], ['kite', `${dien('k')}ite`], ['bike', `bi${dien('k')}e`], ['sand', `sa${dien('n')}d`])], 1),
      B(T.hoanThanh, [
        goiY('pasta', 'sea', 'kitten', 'bike'),
        tranh(['bike', `He's riding a ${dien('bike')}.`], ['sea', `Let's look at the ${dien('sea')}!`], ['spaghetti', `The ${dien('pasta')} is yummy!`], ['kitten', `She's playing with a ${dien('kitten')}.`]),
      ], 1),
      B(T.xep, [
        xep(1, ['doing', "She's", 'a quiz', '.'], "She's doing a quiz.|She is doing a quiz."),
        xep(2, ['there', 'Is', 'a box', '?'], 'Is there a box?'),
        xep(3, ['me', 'Pass', 'the jelly', ', please', '.'], 'Pass me the jelly, please.|Pass me the jelly please.'),
        xep(4, ['draw', 'Can', 'a square', 'you', '?'], 'Can you draw a square?'),
      ], 1),
    ],
  }),
  deTA({
    ...CUOI,
    so: 2,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe nối số với tranh, nghe chọn tranh, nghe khoanh chữ cái, nghe khoanh từ; đọc chọn tranh, đọc nối từ với tranh, đọc đoạn văn đúng sai; viết chữ cái, viết từ, sắp xếp câu.',
    bai: [
      B(T.so, [
        nghe('K: Listen and number.', 'K: Number one.', "M: There's a river.", 'K: Number two.', 'F: I can see a fox.', 'K: Number three.', 'M: Pass me the juice, please.', 'K: Number four.', 'F: Look! I can see a van.'),
        noi(SO, [img('fox'), img('juice'), img('van'), img('river')], [3, 0, 1, 2]),
      ], 1),
      B(T.chon2, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', "F: Look! He's riding a bike.", 'K: Number two.', 'M: Is there an ox?', 'F: Yes, there is.', 'K: Number three.', 'F: The pasta is yummy!', 'K: Number four.', "M: Let's look at the sail!"),
        ...chonTranh('1.', ['kite', 'bike', 'car'], 1),
        ...chonTranh('2.', ['dog', 'sheep', 'ox'], 2),
        ...chonTranh('3.', ['spaghetti', 'fish', 'apple'], 0),
        ...chonTranh('4.', ['bus', 'boat', 'car'], 1),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'M: Question.', 'K: Number two.', 'F: Fox.', 'K: Number three.', 'M: Jelly.', 'K: Number four.', 'F: Van.'),
        mc('1. ___uestion', ['k', 'j', 'q'], 2),
        mc('2. fo___', ['x', 's', 'k'], 0),
        mc('3. ___elly', ['v', 'j', 'r'], 1),
        mc('4. ___an', ['p', 'x', 'v'], 2),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', "M: What's she doing?", "F: She's answering a question.", 'K: Number two.', 'F: Pass me the jam, please.', 'M: Here you are.', 'K: Number three.', 'M: Is there a fox?', "F: No, there isn't.", 'K: Number four.', 'F: This is a village.'),
        text(`1. She's ${ch('answering a question', ['colouring a square'], 1)}.`),
        text(`2. Pass me the ${ch('jam', ['juice', 'jelly'], 0)}, please.`),
        text(`3. Is there a fox? — ${ch("No, there isn't", ['Yes, there is'], 1)}.`),
        text(`4. This is a ${ch('village', ['van', 'volleyball'], 2)}.`),
      ], 1),
      B(T.docTranh, [
        ...chonTranh("1. Look! There's a fox.", ['dog', 'fox', 'horse'], 1),
        ...chonTranh('2. This is a van.', ['van', 'bus', 'bike'], 0),
        ...chonTranh('3. I like juice.', ['chicken', 'fish', 'juice'], 2),
        ...chonTranh('4. I can see an ox.', ['ox', 'cat', 'duck'], 0),
      ], 1),
      B(T.noiTu, [noi(['1. kite', '2. kitten', '3. sand', '4. sea'], [img('sea'), img('kite'), img('sand'), img('kitten')], [1, 3, 2, 0])], 1),
      B(T.doan, [
        text("Look! This is my village. Nam is doing a quiz. Mai is colouring a square. Ben is riding a bike. There's a van on the road.", true),
        text(`1. Nam is doing a quiz. ${ds(true)}`),
        text(`2. Mai is answering a question. ${ds(false)}`),
        text(`3. Ben is flying a kite. ${ds(false)}`),
        text(`4. There's a van on the road. ${ds(true)}`),
      ], 1),
      B(T.thieu, [tranh(['river', `r${dien('i')}ver`], ['kitten', `kitt${dien('e')}n`], ['kite', `ki${dien('t')}e`], ['bike', `${dien('b')}ike`])], 1),
      B(T.vietTu, [
        tranh(['sand', `n – d – a – s → ${dien('sand')}`], ['sea', `a – s – e → ${dien('sea')}`], ['spaghetti', `t – a – p – s – a → ${dien('pasta')}`], ['boat', `i – a – s – l → ${dien('sail')}`]),
      ], 1),
      B(T.xep, [
        xep(1, ['jam', 'like', 'I', '.'], 'I like jam.'),
        xep(2, ['me', 'Pass', 'the jelly', ', please', '.'], 'Pass me the jelly, please.|Pass me the jelly please.'),
        xep(3, ['he', "What's", 'doing', '?'], "What's he doing?|What is he doing?"),
        xep(4, ['draw', 'Can', 'a volleyball', 'you', '?'], 'Can you draw a volleyball?'),
      ], 1),
    ],
  }),
  deTA({
    ...CUOI,
    so: 3,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe chọn tranh, nghe nối tên với tranh, nghe khoanh chữ cái, nghe khoanh từ; nhìn tranh khoanh từ, nối câu hỏi – trả lời, đúng sai; viết chữ cái, hoàn thành câu, sắp xếp câu.',
    bai: [
      B(T.chon, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'M: What can you see?', 'F: I can see an ox.', 'K: Number two.', 'F: The juice is yummy!', 'K: Number three.', "M: Let's look at the sea!", 'K: Number four.', "F: Look! There's a van."),
        ...chonTranh('1.', ['horse', 'duck', 'ox'], 2),
        ...chonTranh('2.', ['juice', 'noodle', 'chicken'], 0),
        ...chonTranh('3.', ['sand', 'sea', 'river'], 1),
        ...chonTranh('4.', ['bike', 'van', 'car'], 1),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "F: I'm Linh. Look! I'm flying a kite.", "M: I'm Tom. I can see a fox.", "F: I'm Mary. I like pasta.", "M: I'm Minh. I can see the sail."),
        noi(['1. Linh', '2. Tom', '3. Mary', '4. Minh'], [img('fox'), img('boat'), img('kite'), img('spaghetti')], [2, 0, 3, 1]),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: Volleyball.', 'K: Number two.', 'M: Jam.', 'K: Number three.', 'F: Road.', 'K: Number four.', 'M: Popcorn.'),
        mc('1. ___olleyball', ['v', 'r', 'p'], 0),
        mc('2. ___am', ['q', 'j', 'x'], 1),
        mc('3. ___oad', ['j', 'v', 'r'], 2),
        mc('4. ___opcorn', ['x', 'p', 'v'], 1),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', "F: What's he doing?", "M: He's colouring a square.", 'K: Number two.', 'M: Is there a box?', 'F: Yes, there is.', 'K: Number three.', 'F: Can you draw a volleyball?', "M: No, I can't.", 'K: Number four.', 'M: I like jam.'),
        text(`1. He's ${ch('colouring a square', ['doing a quiz', 'answering a question'], 0)}.`),
        text(`2. Is there a box? — ${ch('Yes, there is', ["No, there isn't"], 0)}.`),
        text(`3. Can you draw a ${ch('volleyball', ['van', 'village'], 2)}?`),
        text(`4. I like ${ch('jam', ['jelly'], 1)}.`),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['ox', ch('ox', ['box', 'fox'], 2)], ['van', ch('van', ['bike'], 1)], ['juice', ch('juice', ['jelly', 'jam'], 0)], ['sand', ch('sand', ['sea', 'sail'], 1)]),
      ], 1),
      B(T.noiHoi, [
        noi(["1. What's she doing?", '2. Is there a fox?', '3. Can you draw a square?', '4. Is she flying a kite?'], ['a. Yes, I can.', 'b. Yes, she is.', "c. She's doing a quiz.", "d. No, there isn't."], [2, 3, 0, 1]),
      ], 1),
      B(T.ds, [
        tranh(['juice', `Pass me the juice, please. ${ds(true)}`], ['fox', `I can see an ox. ${ds(false)}`], ['van', `This is a van. ${ds(true)}`], ['kitten', `I have a kite. ${ds(false)}`]),
      ], 1),
      B(T.thieu, [tranh(['bike', `${dien('b')}ike`], ['kitten', `kit${dien('t')}en`], ['river', `${dien('r')}iver`], ['fox', `f${dien('o')}x`])], 1),
      B(T.hoanThanh, [
        goiY('sand', 'kite', 'pasta', 'sea'),
        tranh(['sea', `I can see the ${dien('sea')}.`], ['spaghetti', `The ${dien('pasta')} is yummy!`], ['kite', `She's flying a ${dien('kite')}.`], ['sand', `Let's look at the ${dien('sand')}!`]),
      ], 1),
      B(T.xep, [
        xep(1, ['colouring', "She's", 'a square', '.'], "She's colouring a square.|She is colouring a square."),
        xep(2, ['an ox', 'there', 'Is', '?'], 'Is there an ox?'),
        xep(3, ['a village', 'This', 'is', '.'], 'This is a village.'),
        xep(4, ['is', 'The jelly', 'yummy', '!'], 'The jelly is yummy!'),
      ], 1),
    ],
  }),
  deTA({
    ...CUOI,
    so: 4,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe nối số với tranh, nghe chọn tranh, nghe khoanh chữ cái, nghe khoanh từ; đọc chọn tranh, đọc nối câu với tranh, đọc đoạn văn đúng sai; viết chữ cái, viết từ, sắp xếp câu.',
    bai: [
      B(T.so, [
        nghe('K: Listen and number.', 'K: Number one.', "F: She's playing with a kitten.", 'K: Number two.', "M: Look! There's an ox.", 'K: Number three.', 'F: Pass me the juice, please.', 'K: Number four.', 'M: I can draw a van.'),
        noi(SO, [img('van'), img('kitten'), img('juice'), img('ox')], [1, 3, 2, 0]),
      ], 1),
      B(T.chon2, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'F: What can you see?', 'M: I can see a fox.', 'K: Number two.', 'M: I have a bike.', 'K: Number three.', "F: Let's look at the sand!", 'K: Number four.', 'M: I like pasta.'),
        ...chonTranh('1.', ['cat', 'duck', 'fox'], 2),
        ...chonTranh('2.', ['bike', 'kite', 'ball'], 0),
        ...chonTranh('3.', ['sea', 'sand', 'river'], 1),
        ...chonTranh('4.', ['fish', 'spaghetti', 'car'], 1),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'M: Sail.', 'K: Number two.', 'F: Juice.', 'K: Number three.', 'M: Box.', 'K: Number four.', 'F: Village.'),
        mc('1. ___ail', ['s', 'r', 'v'], 0),
        mc('2. ___uice', ['q', 'v', 'j'], 2),
        mc('3. bo___', ['k', 'x', 's'], 1),
        mc('4. ___illage', ['v', 'j', 'r'], 0),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', "M: What's she doing?", "F: She's doing a quiz.", 'K: Number two.', 'F: Pass me the jelly, please.', 'M: Here you are.', 'K: Number three.', "M: There's a road.", 'K: Number four.', 'M: Is there a box?', "F: No, there isn't."),
        text(`1. She's ${ch('doing a quiz', ['colouring a square', 'answering a question'], 1)}.`),
        text(`2. Pass me the ${ch('jelly', ['jam'], 1)}, please.`),
        text(`3. There's a ${ch('road', ['river'], 0)}.`),
        text(`4. Is there a box? — ${ch("No, there isn't", ['Yes, there is'], 0)}.`),
      ], 1),
      B(T.docTranh, [
        ...chonTranh("1. He's flying a kite.", ['bike', 'kite', 'kitten'], 1),
        ...chonTranh("2. Look! There's a fox.", ['fox', 'ox', 'dog'], 0),
        ...chonTranh('3. I like juice.', ['noodle', 'chicken', 'juice'], 2),
        ...chonTranh('4. This is a van.', ['bus', 'van', 'car'], 1),
      ], 1),
      B(T.noiTu, [
        noi(['1. I can see an ox.', "2. Let's look at the sail!", "3. She's riding a bike.", "4. Let's look at the sea!"], [img('bike'), img('sea'), img('boat'), img('ox')], [3, 2, 0, 1]),
      ], 1),
      B(T.doan, [
        text("Hi! I'm Mary. This is my village. I can see a river and a road. There's a van on the road. Is there an ox? Yes, there is. Is there a fox? No, there isn't.", true),
        text(`1. Mary can see a river. ${ds(true)}`),
        text(`2. There's a bike on the road. ${ds(false)}`),
        text(`3. There's an ox. ${ds(true)}`),
        text(`4. There's a fox. ${ds(false)}`),
      ], 1),
      B(T.thieu, [tranh(['river', `ri${dien('v')}er`], ['kite', `k${dien('i')}te`], ['kitten', `kitte${dien('n')}`], ['sea', `${dien('s')}ea`])], 1),
      B(T.vietTu, [
        tranh(['sand', `a – d – s – n → ${dien('sand')}`], ['spaghetti', `t – a – s – a – p → ${dien('pasta')}`], ['boat', `a – s – l – i → ${dien('sail')}`], ['river', `i – r – e – r – v → ${dien('river')}`]),
      ], 1),
      B(T.xep, [
        xep(1, ['answering', "He's", 'a question', '.'], "He's answering a question.|He is answering a question."),
        xep(2, ['draw', 'you', 'a fox', 'Can', '?'], 'Can you draw a fox?'),
        xep(3, ['jelly', 'I', 'like', '.'], 'I like jelly.'),
        xep(4, ['a village', 'is', 'This', '.'], 'This is a village.'),
      ], 1),
    ],
  }),
  deTA({
    ...CUOI,
    so: 5,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe chọn tranh, nghe nối tên với tranh, nghe khoanh chữ cái, nghe khoanh từ; nhìn tranh khoanh từ, nối câu hỏi – trả lời, đúng sai; viết chữ cái, hoàn thành câu, sắp xếp câu.',
    bai: [
      B(T.chon, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', "F: Look! There's an ox.", 'K: Number two.', 'M: Is she flying a kite?', 'F: Yes, she is.', 'K: Number three.', 'M: What can you see?', 'F: I can see a van.', 'K: Number four.', 'F: Is there a fox?', 'M: Yes, there is.'),
        ...chonTranh('1.', ['ox', 'horse', 'sheep'], 0),
        ...chonTranh('2.', ['ball', 'kitten', 'kite'], 2),
        ...chonTranh('3.', ['bus', 'van', 'car'], 1),
        ...chonTranh('4.', ['dog', 'fox', 'cat'], 1),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "M: I'm Ben. I like juice.", "F: I'm Lucy. I have a kitten.", "M: I'm Bill. Let's look at the sand!", "F: I'm Mai. I can see a river."),
        noi(['1. Ben', '2. Lucy', '3. Bill', '4. Mai'], [img('river'), img('juice'), img('sand'), img('kitten')], [1, 3, 2, 0]),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: Pasta.', 'K: Number two.', 'M: Rainbow.', 'K: Number three.', 'F: Fox.', 'K: Number four.', 'M: Jelly.'),
        mc('1. ___asta', ['r', 'p', 'j'], 1),
        mc('2. ___ainbow', ['r', 'v', 's'], 0),
        mc('3. fo___', ['k', 's', 'x'], 2),
        mc('4. ___elly', ['v', 'q', 'j'], 2),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', "F: What's he doing?", "M: He's answering a question.", 'K: Number two.', 'M: Can you draw a box?', 'F: Yes, I can.', 'K: Number three.', 'F: I like jam. The jam is yummy!', 'K: Number four.', 'M: I can see the sea.'),
        text(`1. He's ${ch('answering a question', ['doing a quiz'], 0)}.`),
        text(`2. Can you draw a ${ch('box', ['fox', 'van'], 1)}?`),
        text(`3. The ${ch('jam', ['jelly', 'juice'], 2)} is yummy!`),
        text(`4. I can see the ${ch('sea', ['sail', 'sand'], 1)}.`),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['van', ch('van', ['bus'], 0)], ['fox', ch('fox', ['ox'], 1)], ['juice', ch('juice', ['jam', 'jelly'], 2)], ['kitten', ch('kitten', ['kite'], 1)]),
      ], 1),
      B(T.noiHoi, [
        noi(['1. Is there an ox?', "2. What's she doing?", '3. Can you draw a village?', '4. Pass me the jelly, please.'], ['a. Here you are.', "b. She's answering a question.", "c. No, there isn't.", "d. No, I can't."], [2, 1, 3, 0]),
      ], 1),
      B(T.ds, [
        tranh(['sea', `There's a river. ${ds(false)}`], ['ox', `I can see an ox. ${ds(true)}`], ['van', `This is a bus. ${ds(false)}`], ['juice', `I like juice. ${ds(true)}`]),
      ], 1),
      B(T.thieu, [tranh(['ox', `o${dien('x')}`], ['sea', `s${dien('e')}a`], ['bike', `b${dien('i')}ke`], ['sand', `san${dien('d')}`])], 1),
      B(T.hoanThanh, [
        goiY('sail', 'bike', 'kite', 'pasta'),
        tranh(['kite', `She's flying a ${dien('kite')}.`], ['bike', `He's riding a ${dien('bike')}.`], ['boat', `Let's look at the ${dien('sail')}!`], ['spaghetti', `The ${dien('pasta')} is yummy!`]),
      ], 1),
      B(T.xep, [
        xep(1, ['doing', "She's", 'a quiz', '.'], "She's doing a quiz.|She is doing a quiz."),
        xep(2, ['a box', 'there', 'Is', '?'], 'Is there a box?'),
        xep(3, ['draw', 'I', 'can', 'a van', '.'], 'I can draw a van.'),
        xep(4, ['jam and juice', 'I', 'like', '.'], 'I like jam and juice.'),
      ], 1),
    ],
  }),
];
