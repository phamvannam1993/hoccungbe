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
  hoanThanh: '9. Look and complete. (Nhìn tranh, hoàn thành câu) (1 point)',
  vietTu: '9. Look and write the word. (Nhìn tranh, sắp xếp chữ cái thành từ) (1 point)',
  xep: '10. Put the words in order. (Sắp xếp từ thành câu) (1 point)',
};

export const DE_TA_L2_HK1: RawPhieu[] = [
  /* ───────────── GIỮA HỌC KÌ 1 (Unit 1–4) ───────────── */
  deTA({
    ...GIUA,
    so: 1,
    mota: 'Đề giữa học kì 1 Tiếng Anh 2 Global Success (Unit 1–4): nghe chọn tranh, nghe nối, nghe khoanh chữ cái, nghe khoanh từ; nhìn tranh khoanh từ, đọc nối, đọc đúng sai; viết chữ cái còn thiếu, hoàn thành câu, sắp xếp câu.',
    bai: [
      B(T.chon, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'M: I have a kite.', 'K: Number two.', 'F: I can see the sea.', 'K: Number three.', "M: There's a river.", 'K: Number four.', "F: Look! She's playing with a kitten."),
        ...chonTranh('1.', ['bike', 'kite', 'ball'], 1),
        ...chonTranh('2.', ['sea', 'sand', 'kite'], 0),
        ...chonTranh('3.', ['sand', 'bike', 'river'], 2),
        ...chonTranh('4.', ['kitten', 'dog', 'duck'], 0),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "F: Hi, I'm Mai. I have a bike.", "M: I'm Nam. I have a kite.", "F: I'm Linh. I have a kitten.", "M: I'm Ben. I can see the sand."),
        noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], [img('kite'), img('sand'), img('bike'), img('kitten')], [2, 0, 3, 1]),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: Pizza.', 'K: Number two.', 'M: River.', 'K: Number three.', 'F: Sand.', 'K: Number four.', 'M: Kite.'),
        mc('1. ___izza', ['p', 'k', 'r'], 0),
        mc('2. ___iver', ['s', 'r', 'p'], 1),
        mc('3. ___and', ['r', 'k', 's'], 2),
        mc('4. ___ite', ['k', 'p', 's'], 0),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', 'F: I like popcorn.', 'K: Number two.', 'M: Is he riding a bike?', 'F: Yes, he is.', 'K: Number three.', "M: Let's look at the sail!", 'K: Number four.', 'F: What can you see?', 'M: I can see a rainbow.'),
        text(`1. I like ${ch('popcorn', ['pasta'], 1)}.`),
        text(`2. Is he riding a bike? — ${ch('Yes, he is', ["No, he isn't"], 0)}.`),
        text(`3. Let's look at the ${ch('sail', ['sea'], 1)}!`),
        text(`4. I can see a ${ch('rainbow', ['road', 'river'], 2)}.`),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['kite', ch('kite', ['bike'], 0)], ['sea', ch('sea', ['sand'], 1)], ['kitten', ch('kitten', ['kite', 'bike'], 2)], ['river', ch('river', ['road'], 1)]),
      ], 1),
      B(T.noiTu, [noi(['1. sand', '2. bike', '3. river', '4. kitten'], [img('kitten'), img('river'), img('sand'), img('bike')], [2, 3, 1, 0])], 1),
      B(T.ds, [
        tranh(['sea', `I can see the sand. ${ds(false)}`], ['bike', `I have a bike. ${ds(true)}`], ['river', `There's a river. ${ds(true)}`], ['kite', `I have a kitten. ${ds(false)}`]),
      ], 1),
      B(T.thieu, [tranh(['kite', `${dien('k')}ite`], ['sand', `${dien('s')}and`], ['river', `${dien('r')}iver`], ['bike', `bi${dien('k')}e`])], 1),
      B('9. Look and complete. (Nhìn tranh, chọn từ hoàn thành câu) (1 point)', [
        goiY('river', 'kitten', 'sea', 'kite'),
        tranh(['kite', `I have a ${dien('kite')}.`], ['sea', `I can see the ${dien('sea')}.`], ['river', `There's a ${dien('river')}.`], ['kitten', `She's playing with a ${dien('kitten')}.`]),
      ], 1),
      B(T.xep, [
        xep(1, ['like', 'I', 'pizza', '.'], 'I like pizza.'),
        xep(2, ['a kite', 'have', 'I', '.'], 'I have a kite.'),
        xep(3, ['the sea', 'see', 'I', 'can', '.'], 'I can see the sea.'),
        xep(4, ['river', "There's", 'a', '.'], "There's a river.|There is a river."),
      ], 1),
    ],
  }),
  deTA({
    ...GIUA,
    so: 2,
    mota: 'Đề giữa học kì 1 Tiếng Anh 2 Global Success (Unit 1–4): nghe nối số với tranh, nghe chọn tranh, nghe khoanh chữ cái, nghe khoanh từ; đọc chọn tranh, nối câu hỏi – trả lời, đúng sai; viết chữ cái, hoàn thành câu, sắp xếp câu.',
    bai: [
      B(T.so, [
        nghe('K: Listen and number.', 'K: Number one.', 'F: I can see the sand.', 'K: Number two.', "M: Look! He's flying a kite.", 'K: Number three.', "F: There's a river.", 'K: Number four.', 'M: I have a bike.'),
        noi(SO, [img('bike'), img('sand'), img('kite'), img('river')], [1, 2, 3, 0]),
      ], 1),
      B(T.chon2, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'F: Is she playing with a kitten?', 'M: Yes, she is.', 'K: Number two.', "M: Let's look at the sea!", 'K: Number three.', 'F: What can you see?', 'M: I can see a river.', 'K: Number four.', "F: She's riding a bike."),
        ...chonTranh('1.', ['kite', 'kitten', 'fish'], 1),
        ...chonTranh('2.', ['river', 'sand', 'sea'], 2),
        ...chonTranh('3.', ['river', 'bus', 'kite'], 0),
        ...chonTranh('4.', ['car', 'bike', 'bus'], 1),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'M: Popcorn.', 'K: Number two.', 'F: Sea.', 'K: Number three.', 'M: Road.', 'K: Number four.', 'F: Kitten.'),
        mc('1. ___opcorn', ['k', 's', 'p'], 2),
        mc('2. ___ea', ['s', 'r', 'p'], 0),
        mc('3. ___oad', ['p', 'r', 'k'], 1),
        mc('4. ___itten', ['r', 's', 'k'], 2),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', 'M: I like pasta.', 'K: Number two.', 'F: The popcorn is yummy!', 'K: Number three.', 'M: Is he flying a kite?', "F: No, he isn't.", 'K: Number four.', "M: There's a road."),
        text(`1. I like ${ch('pasta', ['pizza', 'popcorn'], 0)}.`),
        text(`2. The ${ch('popcorn', ['pizza'], 1)} is yummy!`),
        text(`3. Is he flying a kite? — ${ch("No, he isn't", ['Yes, he is'], 1)}.`),
        text(`4. There's a ${ch('road', ['rainbow', 'river'], 2)}.`),
      ], 1),
      B(T.docTranh, [
        ...chonTranh('1. I have a kitten.', ['dog', 'kitten', 'duck'], 1),
        ...chonTranh('2. I can see the sand.', ['sea', 'kite', 'sand'], 2),
        ...chonTranh("3. There's a river.", ['river', 'car', 'bike'], 0),
        ...chonTranh("4. He's riding a bike.", ['kite', 'ball', 'bike'], 2),
      ], 1),
      B(T.noiHoi, [
        noi(['1. What can you see?', '2. Is she flying a kite?', '3. Is he riding a bike?', "4. Let's look at the sea!"], ["a. No, he isn't.", 'b. OK!', 'c. I can see a rainbow.', 'd. Yes, she is.'], [2, 3, 0, 1]),
      ], 1),
      B(T.ds, [
        tranh(['kitten', `I have a kitten. ${ds(true)}`], ['sand', `I can see the sea. ${ds(false)}`], ['kite', `I have a bike. ${ds(false)}`], ['river', `I can see a river. ${ds(true)}`]),
      ], 1),
      B(T.thieu, [tranh(['sea', `${dien('s')}ea`], ['kitten', `${dien('k')}itten`], ['kite', `ki${dien('t')}e`], ['sand', `sa${dien('n')}d`])], 1),
      B('9. Look and complete. (Nhìn tranh, chọn từ hoàn thành câu) (1 point)', [
        goiY('kite', 'river', 'bike', 'sand'),
        tranh(['bike', `I have a ${dien('bike')}.`], ['sand', `Let's look at the ${dien('sand')}!`], ['river', `I can see a ${dien('river')}.`], ['kite', `She's flying a ${dien('kite')}.`]),
      ], 1),
      B(T.xep, [
        xep(1, ['is', 'The pizza', 'yummy', '!'], 'The pizza is yummy!'),
        xep(2, ['see', 'I', 'the sand', 'can', '.'], 'I can see the sand.'),
        xep(3, ['flying', 'she', 'a kite', 'Is', '?'], 'Is she flying a kite?'),
        xep(4, ['a', "There's", 'road', '.'], "There's a road.|There is a road."),
      ], 1),
    ],
  }),
  deTA({
    ...GIUA,
    so: 3,
    mota: 'Đề giữa học kì 1 Tiếng Anh 2 Global Success (Unit 1–4): nghe chọn tranh, nghe nối tên với tranh, nghe khoanh từ, nghe khoanh chữ cái; nhìn tranh khoanh từ, đọc nối, đúng sai; viết chữ cái, viết từ, sắp xếp câu.',
    bai: [
      B(T.chon, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'M: What can you see?', 'F: I can see the sand.', 'K: Number two.', 'F: I have a kitten.', 'K: Number three.', "M: Look! He's riding a bike.", 'K: Number four.', "F: Let's look at the river!"),
        ...chonTranh('1.', ['sea', 'sand', 'kitten'], 1),
        ...chonTranh('2.', ['kitten', 'kite', 'bike'], 0),
        ...chonTranh('3.', ['kite', 'ball', 'bike'], 2),
        ...chonTranh('4.', ['sea', 'river', 'sand'], 1),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "M: I'm Bill. I have a kitten.", "F: I'm Mary. I can see the sand.", "M: I'm Tom. I have a bike.", "F: I'm Lucy. Look! There's a river."),
        noi(['1. Bill', '2. Mary', '3. Tom', '4. Lucy'], [img('river'), img('kitten'), img('bike'), img('sand')], [1, 3, 2, 0]),
      ], 1),
      B('3. Listen and circle. (Nghe và khoanh từ đúng) (1 point)', [
        nghe('K: Listen and circle.', 'K: Number one.', 'M: I like popcorn.', 'F: The popcorn is yummy!', 'K: Number two.', "F: Let's look at the sail!", 'K: Number three.', 'M: What can you see?', 'F: I can see a rainbow.', 'K: Number four.', 'M: Is she riding a bike?', 'F: Yes, she is.'),
        text(`1. The ${ch('popcorn', ['pasta'], 1)} is yummy!`),
        text(`2. Let's look at the ${ch('sail', ['sand', 'sea'], 0)}!`),
        text(`3. I can see a ${ch('rainbow', ['river', 'road'], 2)}.`),
        text(`4. Is she riding a bike? — ${ch('Yes, she is', ["No, she isn't"], 0)}.`),
      ], 1),
      B('4. Listen and circle the letter. (Nghe và khoanh chữ cái còn thiếu) (1 point)', [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: Pasta.', 'K: Number two.', 'M: Sail.', 'K: Number three.', 'F: Rainbow.', 'K: Number four.', 'M: Kite.'),
        mc('1. ___asta', ['r', 'p', 's'], 1),
        mc('2. ___ail', ['k', 'r', 's'], 2),
        mc('3. ___ainbow', ['r', 'k', 'p'], 0),
        mc('4. ___ite', ['s', 'k', 'r'], 1),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['bike', ch('bike', ['kite', 'kitten'], 0)], ['sand', ch('sand', ['sea'], 1)], ['river', ch('river', ['road', 'rainbow'], 2)], ['kitten', ch('kitten', ['kite'], 0)]),
      ], 1),
      B(T.noiTu, [noi(['1. kite', '2. sea', '3. kitten', '4. river'], [img('sea'), img('river'), img('kite'), img('kitten')], [2, 0, 3, 1])], 1),
      B(T.ds, [
        tranh(['sea', `Let's look at the sea! ${ds(true)}`], ['bike', `She's flying a kite. ${ds(false)}`], ['river', `There's a road. ${ds(false)}`], ['kitten', `He's playing with a kitten. ${ds(true)}`]),
      ], 1),
      B(T.thieu, [tranh(['river', `${dien('r')}iver`], ['sea', `s${dien('e')}a`], ['bike', `${dien('b')}ike`], ['kitten', `kitt${dien('e')}n`])], 1),
      B(T.vietTu, [
        tranh(['sand', `n – a – s – d → ${dien('sand')}`], ['kite', `e – i – k – t → ${dien('kite')}`], ['sea', `a – e – s → ${dien('sea')}`], ['bike', `k – i – e – b → ${dien('bike')}`]),
      ], 1),
      B(T.xep, [
        xep(1, ['pasta', 'I', 'like', '.'], 'I like pasta.'),
        xep(2, ['have', 'a kitten', 'I', '.'], 'I have a kitten.'),
        xep(3, ['riding', "He's", 'a bike', '.'], "He's riding a bike.|He is riding a bike."),
        xep(4, ['look', 'the sand', 'at', "Let's", '!'], "Let's look at the sand!"),
      ], 1),
    ],
  }),
  deTA({
    ...GIUA,
    so: 4,
    mota: 'Đề giữa học kì 1 Tiếng Anh 2 Global Success (Unit 1–4): nghe chọn tranh, nghe nối, nghe khoanh chữ cái, nghe khoanh từ; đọc chọn tranh, đọc nối câu với tranh, đúng sai; viết chữ cái, hoàn thành câu, sắp xếp câu.',
    bai: [
      B(T.chon, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'F: Is he flying a kite?', 'M: Yes, he is.', 'K: Number two.', 'M: I can see the sea.', 'K: Number three.', 'F: I have a kitten.', 'K: Number four.', "M: There's a river."),
        ...chonTranh('1.', ['kite', 'bike', 'ball'], 0),
        ...chonTranh('2.', ['sand', 'river', 'sea'], 2),
        ...chonTranh('3.', ['duck', 'kitten', 'fish'], 1),
        ...chonTranh('4.', ['bike', 'sand', 'river'], 2),
      ], 1),
      B(T.noi, [
        nghe('K: Listen and match.', "M: Look at Mai. She's flying a kite.", "F: Look at Nam. He's riding a bike.", "M: Look at Linh. She's playing with a kitten.", "F: I'm Minh. I can see the sea."),
        noi(['1. Mai', '2. Nam', '3. Linh', '4. Minh'], [img('kitten'), img('sea'), img('kite'), img('bike')], [2, 3, 0, 1]),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: Road.', 'K: Number two.', 'M: Pizza.', 'K: Number three.', 'F: Sea.', 'K: Number four.', 'M: Kitten.'),
        mc('1. ___oad', ['s', 'k', 'r'], 2),
        mc('2. ___izza', ['p', 'r', 's'], 0),
        mc('3. ___ea', ['k', 's', 'p'], 1),
        mc('4. ___itten', ['p', 'r', 'k'], 2),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', 'F: I like pizza.', 'K: Number two.', 'M: The pasta is yummy!', 'K: Number three.', "F: Look! There's a rainbow.", 'K: Number four.', "M: Let's look at the sand!"),
        text(`1. I like ${ch('pizza', ['pasta'], 0)}.`),
        text(`2. The ${ch('pasta', ['popcorn', 'pizza'], 1)} is yummy!`),
        text(`3. There's a ${ch('rainbow', ['road'], 1)}.`),
        text(`4. Let's look at the ${ch('sand', ['sail', 'sea'], 2)}!`),
      ], 1),
      B(T.docTranh, [
        ...chonTranh("1. Let's look at the sand!", ['river', 'sand', 'kite'], 1),
        ...chonTranh("2. She's playing with a kitten.", ['kitten', 'dog', 'bike'], 0),
        ...chonTranh('3. I have a kite.', ['ball', 'bike', 'kite'], 2),
        ...chonTranh('4. What can you see? — I can see a river.', ['sea', 'river', 'sand'], 1),
      ], 1),
      B(T.noiTu, [
        noi(["1. There's a river.", '2. I have a bike.', '3. I can see the sand.', "4. He's flying a kite."], [img('kite'), img('river'), img('sand'), img('bike')], [1, 3, 2, 0]),
      ], 1),
      B(T.ds, [
        tranh(['sand', `I can see the sand. ${ds(true)}`], ['kitten', `I have a kite. ${ds(false)}`], ['bike', `He's riding a bike. ${ds(true)}`], ['sea', `There's a river. ${ds(false)}`]),
      ], 1),
      B(T.thieu, [tranh(['sand', `s${dien('a')}nd`], ['kite', `${dien('k')}ite`], ['river', `riv${dien('e')}r`], ['sea', `${dien('s')}ea`])], 1),
      B('9. Look and complete. (Nhìn tranh, chọn từ hoàn thành câu) (1 point)', [
        goiY('river', 'kitten', 'bike', 'sea'),
        tranh(['kitten', `I have a ${dien('kitten')}.`], ['sea', `Let's look at the ${dien('sea')}!`], ['bike', `He's riding a ${dien('bike')}.`], ['river', `There's a ${dien('river')}.`]),
      ], 1),
      B(T.xep, [
        xep(1, ['yummy', 'The popcorn', 'is', '!'], 'The popcorn is yummy!'),
        xep(2, ['can', 'What', 'see', 'you', '?'], 'What can you see?'),
        xep(3, ['a bike', 'I', 'have', '.'], 'I have a bike.'),
        xep(4, ['he', 'Is', 'with a kitten', 'playing', '?'], 'Is he playing with a kitten?'),
      ], 1),
    ],
  }),
  deTA({
    ...GIUA,
    so: 5,
    mota: 'Đề giữa học kì 1 Tiếng Anh 2 Global Success (Unit 1–4): nghe nối số với tranh, nghe chọn tranh, nghe khoanh chữ cái, nghe khoanh từ; nhìn tranh khoanh từ, nối câu hỏi – trả lời, đúng sai; viết chữ cái, viết từ, sắp xếp câu.',
    bai: [
      B(T.so, [
        nghe('K: Listen and number.', 'K: Number one.', "F: Let's look at the sea!", 'K: Number two.', 'M: I have a kitten.', 'K: Number three.', "F: She's riding a bike.", 'K: Number four.', "M: There's a river."),
        noi(SO, [img('river'), img('kitten'), img('bike'), img('sea')], [3, 1, 2, 0]),
      ], 1),
      B(T.chon2, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'M: What can you see?', 'F: I can see the sand.', 'K: Number two.', 'F: Is he flying a kite?', 'M: Yes, he is.', 'K: Number three.', 'M: I have a bike.', 'K: Number four.', 'F: Is she playing with a kitten?', 'M: Yes, she is.'),
        ...chonTranh('1.', ['sea', 'kite', 'sand'], 2),
        ...chonTranh('2.', ['kite', 'kitten', 'bike'], 0),
        ...chonTranh('3.', ['car', 'bike', 'bus'], 1),
        ...chonTranh('4.', ['duck', 'fish', 'kitten'], 2),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'M: Sand.', 'K: Number two.', 'F: Rainbow.', 'K: Number three.', 'M: Popcorn.', 'K: Number four.', 'F: Bike.'),
        mc('1. ___and', ['p', 's', 'k'], 1),
        mc('2. ___ainbow', ['s', 'k', 'r'], 2),
        mc('3. ___opcorn', ['p', 'r', 's'], 0),
        mc('4. bi___e', ['r', 'k', 'p'], 1),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', 'M: The pizza is yummy!', 'K: Number two.', "F: Let's look at the rainbow!", 'K: Number three.', 'M: Is she flying a kite?', "F: No, she isn't.", 'K: Number four.', 'F: I can see the sail.'),
        text(`1. The ${ch('pizza', ['pasta', 'popcorn'], 0)} is yummy!`),
        text(`2. Let's look at the ${ch('rainbow', ['road'], 1)}!`),
        text(`3. Is she flying a kite? — ${ch("No, she isn't", ['Yes, she is'], 1)}.`),
        text(`4. I can see the ${ch('sail', ['sand', 'sea'], 2)}.`),
      ], 1),
      B(T.nhinKhoanh, [
        tranh(['sea', ch('sea', ['sand'], 0)], ['kite', ch('kite', ['kitten', 'bike'], 1)], ['river', ch('river', ['road', 'rainbow'], 0)], ['bike', ch('bike', ['kite'], 1)]),
      ], 1),
      B(T.noiHoi, [
        noi(['1. What can you see?', '2. Is he flying a kite?', '3. Is she riding a bike?', '4. The pizza is yummy!'], ['a. Yes, she is.', 'b. I can see a road.', "c. No, he isn't.", 'd. Yes! I like pizza.'], [1, 2, 0, 3]),
      ], 1),
      B(T.ds, [
        tranh(['sand', `Let's look at the sand! ${ds(true)}`], ['kitten', `She's flying a kite. ${ds(false)}`], ['sea', `There's a river. ${ds(false)}`], ['bike', `I have a bike. ${ds(true)}`]),
      ], 1),
      B(T.thieu, [tranh(['kitten', `ki${dien('t')}ten`], ['sea', `se${dien('a')}`], ['bike', `b${dien('i')}ke`], ['sand', `${dien('s')}and`])], 1),
      B(T.vietTu, [
        tranh(['river', `v – r – e – i – r → ${dien('river')}`], ['kitten', `t – n – k – i – e – t → ${dien('kitten')}`], ['sea', `e – a – s → ${dien('sea')}`], ['kite', `t – k – e – i → ${dien('kite')}`]),
      ], 1),
      B(T.xep, [
        xep(1, ['popcorn', 'like', 'I', '.'], 'I like popcorn.'),
        xep(2, ['see', 'I', 'a rainbow', 'can', '.'], 'I can see a rainbow.'),
        xep(3, ['riding', 'Is', 'a bike', 'she', '?'], 'Is she riding a bike?'),
        xep(4, ['look', "Let's", 'the sail', 'at', '!'], "Let's look at the sail!"),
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
        nghe('K: Listen and match.', "M: I'm Nam. I can see a fox.", "F: I'm Mai. I like juice.", "M: I'm Ben. I can draw a van.", "F: I'm Lucy. I have a kitten."),
        noi(['1. Nam', '2. Mai', '3. Ben', '4. Lucy'], [img('van'), img('kitten'), img('fox'), img('juice')], [2, 3, 0, 1]),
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
        noi(["1. What's she doing?", '2. Is there an ox?', '3. Can you draw a van?', '4. Pass me the jam, please.'], ['a. Here you are.', 'b. Yes, there is.', "c. She's colouring a square.", 'd. Yes, I can.'], [2, 1, 3, 0]),
      ], 1),
      B(T.ds, [
        tranh(['ox', `I can see an ox. ${ds(true)}`], ['juice', `I like jam. ${ds(false)}`], ['van', `This is a village. ${ds(false)}`], ['fox', `Is there a fox? — Yes, there is. ${ds(true)}`]),
      ], 1),
      B(T.thieu, [tranh(['fox', `fo${dien('x')}`], ['juice', `${dien('j')}uice`], ['van', `${dien('v')}an`], ['kite', `${dien('k')}ite`])], 1),
      B('9. Look and complete. (Nhìn tranh, chọn từ hoàn thành câu) (1 point)', [
        goiY('juice', 'sea', 'ox', 'van'),
        tranh(['ox', `I can see an ${dien('ox')}.`], ['van', `This is a ${dien('van')}.`], ['juice', `Pass me the ${dien('juice')}, please.`], ['sea', `Let's look at the ${dien('sea')}!`]),
      ], 1),
      B(T.xep, [
        xep(1, ['doing', "She's", 'a quiz', '.'], "She's doing a quiz.|She is doing a quiz."),
        xep(2, ['there', 'Is', 'a fox', '?'], 'Is there a fox?'),
        xep(3, ['me', 'Pass', 'the jam', ', please', '.'], 'Pass me the jam, please.|Pass me the jam please.'),
        xep(4, ['draw', 'Can', 'a van', 'you', '?'], 'Can you draw a van?'),
      ], 1),
    ],
  }),
  deTA({
    ...CUOI,
    so: 2,
    mota: 'Đề cuối học kì 1 Tiếng Anh 2 Global Success (Unit 1–8): nghe nối số với tranh, nghe chọn tranh, nghe khoanh chữ cái, nghe khoanh từ; đọc chọn tranh, đọc nối từ với tranh, đọc đoạn văn đúng sai; viết chữ cái, viết từ, sắp xếp câu.',
    bai: [
      B(T.so, [
        nghe('K: Listen and number.', 'K: Number one.', "M: There's a river.", 'K: Number two.', 'F: I can see a fox.', 'K: Number three.', 'M: I like juice.', 'K: Number four.', 'F: This is a van.'),
        noi(SO, [img('fox'), img('juice'), img('van'), img('river')], [3, 0, 1, 2]),
      ], 1),
      B(T.chon2, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', "F: What's he doing?", "M: He's riding a bike.", 'K: Number two.', 'M: Is there an ox?', 'F: Yes, there is.', 'K: Number three.', 'F: I like juice. It is yummy!', 'K: Number four.', 'M: Can you draw a van?', 'F: Yes, I can.'),
        ...chonTranh('1.', ['kite', 'bike', 'car'], 1),
        ...chonTranh('2.', ['dog', 'sheep', 'ox'], 2),
        ...chonTranh('3.', ['juice', 'noodle', 'apple'], 0),
        ...chonTranh('4.', ['bus', 'van', 'car'], 1),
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
        ...chonTranh('1. I can see a fox.', ['dog', 'fox', 'horse'], 1),
        ...chonTranh('2. This is a van.', ['van', 'bus', 'bike'], 0),
        ...chonTranh('3. I like juice.', ['chicken', 'fish', 'juice'], 2),
        ...chonTranh('4. I can see an ox.', ['ox', 'cat', 'duck'], 0),
      ], 1),
      B(T.noiTu, [noi(['1. ox', '2. juice', '3. van', '4. fox'], [img('fox'), img('ox'), img('van'), img('juice')], [1, 3, 2, 0])], 1),
      B(T.doan, [
        text("Look! This is my village. Nam is doing a quiz. Mai is colouring a square. Ben is riding a bike. There's a van on the road.", true),
        text(`1. Nam is doing a quiz. ${ds(true)}`),
        text(`2. Mai is answering a question. ${ds(false)}`),
        text(`3. Ben is flying a kite. ${ds(false)}`),
        text(`4. There's a van on the road. ${ds(true)}`),
      ], 1),
      B(T.thieu, [tranh(['ox', `o${dien('x')}`], ['juice', `j${dien('u')}ice`], ['van', `v${dien('a')}n`], ['bike', `${dien('b')}ike`])], 1),
      B(T.vietTu, [
        tranh(['fox', `x – o – f → ${dien('fox')}`], ['juice', `c – u – j – e – i → ${dien('juice')}`], ['van', `n – v – a → ${dien('van')}`], ['sea', `a – s – e → ${dien('sea')}`]),
      ], 1),
      B(T.xep, [
        xep(1, ['juice', 'like', 'I', '.'], 'I like juice.'),
        xep(2, ['is', 'This', 'a van', '.'], 'This is a van.'),
        xep(3, ['he', "What's", 'doing', '?'], "What's he doing?|What is he doing?"),
        xep(4, ['see', 'an ox', 'I', 'can', '.'], 'I can see an ox.'),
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
        nghe('K: Listen and match.', "F: I'm Linh. Look! I'm flying a kite.", "M: I'm Tom. I can see a fox.", "F: I'm Mary. I like juice.", "M: I'm Minh. I can draw a van."),
        noi(['1. Linh', '2. Tom', '3. Mary', '4. Minh'], [img('fox'), img('van'), img('kite'), img('juice')], [2, 0, 3, 1]),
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
        noi(["1. What's he doing?", '2. Is there a fox?', '3. Can you draw a square?', '4. Is she flying a kite?'], ['a. Yes, I can.', 'b. Yes, she is.', "c. He's doing a quiz.", "d. No, there isn't."], [2, 3, 0, 1]),
      ], 1),
      B(T.ds, [
        tranh(['juice', `Pass me the juice, please. ${ds(true)}`], ['fox', `I can see an ox. ${ds(false)}`], ['van', `This is a van. ${ds(true)}`], ['kitten', `I have a kite. ${ds(false)}`]),
      ], 1),
      B(T.thieu, [tranh(['van', `va${dien('n')}`], ['ox', `${dien('o')}x`], ['juice', `jui${dien('c')}e`], ['river', `${dien('r')}iver`])], 1),
      B('9. Look and complete. (Nhìn tranh, chọn từ hoàn thành câu) (1 point)', [
        goiY('van', 'kite', 'fox', 'juice'),
        tranh(['fox', `Is there a ${dien('fox')}? — Yes, there is.`], ['juice', `I like ${dien('juice')}.`], ['kite', `She's flying a ${dien('kite')}.`], ['van', `Can you draw a ${dien('van')}?`]),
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
        nghe('K: Listen and number.', 'K: Number one.', "F: She's playing with a kitten.", 'K: Number two.', 'M: Is there an ox?', 'F: Yes, there is.', 'K: Number three.', 'F: Pass me the juice, please.', 'K: Number four.', 'M: This is a van.'),
        noi(SO, [img('van'), img('kitten'), img('juice'), img('ox')], [1, 3, 2, 0]),
      ], 1),
      B(T.chon2, [
        nghe('K: Listen and choose. There are four questions.', 'K: Number one.', 'F: What can you see?', 'M: I can see a fox.', 'K: Number two.', 'M: I have a bike.', 'K: Number three.', "F: Let's look at the sand!", 'K: Number four.', 'M: Can you draw a van?', 'F: Yes, I can.'),
        ...chonTranh('1.', ['cat', 'duck', 'fox'], 2),
        ...chonTranh('2.', ['bike', 'kite', 'ball'], 0),
        ...chonTranh('3.', ['sea', 'sand', 'river'], 1),
        ...chonTranh('4.', ['car', 'van', 'bus'], 1),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'M: Sail.', 'K: Number two.', 'F: Juice.', 'K: Number three.', 'M: Box.', 'K: Number four.', 'F: Village.'),
        mc('1. ___ail', ['s', 'r', 'v'], 0),
        mc('2. ___uice', ['q', 'v', 'j'], 2),
        mc('3. bo___', ['k', 'x', 's'], 1),
        mc('4. ___illage', ['v', 'j', 'r'], 0),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', "M: What's she doing?", "F: She's doing a quiz.", 'K: Number two.', 'F: Pass me the jelly, please.', 'M: Here you are.', 'K: Number three.', "M: There's a road.", 'K: Number four.', 'M: Is there an ox?', 'F: Yes, there is.'),
        text(`1. She's ${ch('doing a quiz', ['colouring a square', 'answering a question'], 1)}.`),
        text(`2. Pass me the ${ch('jelly', ['jam'], 1)}, please.`),
        text(`3. There's a ${ch('road', ['river'], 0)}.`),
        text(`4. Is there an ox? — ${ch('Yes, there is', ["No, there isn't"], 0)}.`),
      ], 1),
      B(T.docTranh, [
        ...chonTranh("1. He's flying a kite.", ['bike', 'kite', 'kitten'], 1),
        ...chonTranh('2. Is there a fox? — Yes, there is.', ['fox', 'ox', 'dog'], 0),
        ...chonTranh('3. Pass me the juice, please.', ['noodle', 'chicken', 'juice'], 2),
        ...chonTranh('4. This is a van.', ['bus', 'van', 'car'], 1),
      ], 1),
      B(T.noiTu, [
        noi(['1. I can see an ox.', '2. I like juice.', "3. She's riding a bike.", "4. Let's look at the sea!"], [img('bike'), img('sea'), img('juice'), img('ox')], [3, 2, 0, 1]),
      ], 1),
      B(T.doan, [
        text("Hi! I'm Mary. This is my village. I can see a river and a road. There's a van on the road. Is there an ox? Yes, there is. Is there a fox? No, there isn't.", true),
        text(`1. Mary can see a river. ${ds(true)}`),
        text(`2. There's a bike on the road. ${ds(false)}`),
        text(`3. There's an ox. ${ds(true)}`),
        text(`4. There's a fox. ${ds(false)}`),
      ], 1),
      B(T.thieu, [tranh(['fox', `${dien('f')}ox`], ['juice', `ju${dien('i')}ce`], ['kitten', `kitte${dien('n')}`], ['sea', `${dien('s')}ea`])], 1),
      B(T.vietTu, [
        tranh(['van', `a – n – v → ${dien('van')}`], ['ox', `x – o → ${dien('ox')}`], ['bike', `i – k – b – e → ${dien('bike')}`], ['sand', `d – n – a – s → ${dien('sand')}`]),
      ], 1),
      B(T.xep, [
        xep(1, ['answering', "He's", 'a question', '.'], "He's answering a question.|He is answering a question."),
        xep(2, ['draw', 'you', 'a fox', 'Can', '?'], 'Can you draw a fox?'),
        xep(3, ['jelly', 'I', 'like', '.'], 'I like jelly.'),
        xep(4, ['can', 'a fox', 'I', 'see', '.'], 'I can see a fox.'),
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
        nghe('K: Listen and match.', "M: I'm Ben. I like juice.", "F: I'm Lucy. I can draw a fox.", "M: I'm Bill. Let's look at the sand!", "F: I'm Mai. This is a van."),
        noi(['1. Ben', '2. Lucy', '3. Bill', '4. Mai'], [img('van'), img('juice'), img('sand'), img('fox')], [1, 3, 2, 0]),
      ], 1),
      B(T.chu, [
        nghe('K: Listen and circle the letter.', 'K: Number one.', 'F: Pasta.', 'K: Number two.', 'M: Rainbow.', 'K: Number three.', 'F: Fox.', 'K: Number four.', 'M: Jelly.'),
        mc('1. ___asta', ['r', 'p', 'j'], 1),
        mc('2. ___ainbow', ['r', 'v', 's'], 0),
        mc('3. fo___', ['k', 's', 'x'], 2),
        mc('4. ___elly', ['v', 'q', 'j'], 2),
      ], 1),
      B(T.khoanh, [
        nghe('K: Listen and circle.', 'K: Number one.', "F: What's he doing?", "M: He's answering a question.", 'K: Number two.', 'M: Can you draw a fox?', 'F: Yes, I can.', 'K: Number three.', 'F: I like jam. The jam is yummy!', 'K: Number four.', 'M: I can see the sea.'),
        text(`1. He's ${ch('answering a question', ['doing a quiz'], 0)}.`),
        text(`2. Can you draw a ${ch('fox', ['box', 'van'], 1)}?`),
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
        tranh(['sea', `There's a river. ${ds(false)}`], ['ox', `Is there an ox? — Yes, there is. ${ds(true)}`], ['van', `This is a bus. ${ds(false)}`], ['juice', `I like juice. ${ds(true)}`]),
      ], 1),
      B(T.thieu, [tranh(['fox', `f${dien('o')}x`], ['juice', `${dien('j')}uice`], ['bike', `bik${dien('e')}`], ['sand', `san${dien('d')}`])], 1),
      B('9. Look and complete. (Nhìn tranh, chọn từ hoàn thành câu) (1 point)', [
        goiY('ox', 'juice', 'kitten', 'van'),
        tranh(['kitten', `She's playing with a ${dien('kitten')}.`], ['ox', `Is there an ${dien('ox')}? — Yes, there is.`], ['van', `I can see a ${dien('van')}.`], ['juice', `The ${dien('juice')} is yummy!`]),
      ], 1),
      B(T.xep, [
        xep(1, ['doing', "What's", 'she', '?'], "What's she doing?|What is she doing?"),
        xep(2, ['a box', 'there', 'Is', '?'], 'Is there a box?'),
        xep(3, ['draw', 'I', 'can', 'a van', '.'], 'I can draw a van.'),
        xep(4, ['jam and juice', 'I', 'like', '.'], 'I like jam and juice.'),
      ], 1),
    ],
  }),
];
