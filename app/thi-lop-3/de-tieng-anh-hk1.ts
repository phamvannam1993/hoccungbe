// Đề Tiếng Anh lớp 3 học kì 1 — sách Global Success 3 (Unit 1–10).
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md. Đề 1 cuối kì là MẪU CHUẨN cho mọi lớp.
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
import type { RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (2 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const MOTA_CK = 'Đề cuối học kì 1 Tiếng Anh 3 Global Success (Unit 1–10)';

export const DE_TA_L3_HK1: RawPhieu[] = [
  deTA({
    lop: 3,
    ki: 'cuoi-hk1',
    so: 1,
    units: 'Unit 1–10',
    thoiGian: 35,
    mota: 'Đề cuối học kì 1 Tiếng Anh 3 Global Success (Unit 1–10): nghe chọn tranh, nghe nối, nghe khoanh, nghe điền; đọc nối câu, đọc đoạn chọn đúng sai; viết chữ còn thiếu, sắp xếp câu; phần nói.',
    phan: PHAN,
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            "F: Touch your hair, please.",
            "M: OK. This is my hair.",
            'K: Number two.',
            'M: Is that our library?',
            'F: Yes, it is.',
            'K: Number three.',
            'F: Do you have a ruler?',
            'M: Yes, I do. This is my ruler.',
            'K: Number four.',
            'M: How old are you?',
            "F: I'm nine years old.",
          ),
          ...chonTranh('1.', ['mouth', 'hair', 'face'], 1),
          ...chonTranh('2.', ['library', 'gym', 'playground'], 0),
          ...chonTranh('3.', ['book', 'eraser', 'ruler'], 2),
          ...chonTranh('4.', ['eight', 'ten', 'nine'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            "K: Listen and match. What's your hobby?",
            "F: Hi, I'm Mai. My hobby is singing.",
            "M: I'm Nam. I like swimming.",
            "F: I'm Linh. My hobby is drawing.",
            "M: I'm Ben. I like running.",
          ),
          noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], ['a. running', 'b. singing', 'c. drawing', 'd. swimming'], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "M: What's your name?",
            "F: My name's Lucy.",
            'K: Number two.',
            'F: What colour is it?',
            "M: It's green.",
            'K: Number three.',
            'M: What do you do at break time?',
            'F: I play chess.',
            'K: Number four.',
            'F: Stand up, please.',
          ),
          text(`1. My name's ${ch('Lucy', ['Linh'], 0)}.`),
          text(`2. It's ${ch('green', ['blue'], 1)}.`),
          text(`3. I play ${ch('chess', ['football', 'badminton'], 2)}.`),
          text(`4. ${ch('Stand up', ['Sit down'], 1)}, please.`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: Hello, Ben. How are you?',
            "M: I'm fine, thank you.",
            'F: This is my friend Mary.',
            'M: Hi, Mary. Touch your ear!',
            'F: OK. Open your book, please.',
          ),
          text(`1. I'm ${dien('fine')}, thank you.`),
          text(`2. This is my ${dien('friend')}.`),
          text(`3. Touch your ${dien('ear')}!`),
          text(`4. Open your ${dien('book')}, please.`),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [noi(["1. What's your name?", '2. How old are you?', '3. Is this Ben?', '4. What colour is it?'], ['a. Yes, it is.', "b. It's yellow.", "c. My name's Minh.", "d. I'm eight years old."], [2, 3, 0, 1])],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hello. My name's Nam. I'm eight years old. This is my school. It's big. That's my classroom. I have a pencil, a ruler and a notebook. My hobby is drawing. At break time, I play football with my friends.",
            true,
          ),
          text(`1. Nam is nine years old. ${ds(false)}`),
          text(`2. His school is big. ${ds(true)}`),
          text(`3. He has a pencil and a ruler. ${ds(true)}`),
          text(`4. At break time, he plays chess. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '7. Look and write the missing letters. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('ruler'), word: `r${dien('u')}ler` },
              { img: anh('eraser'), word: `era${dien('s')}er` },
              { img: anh('mouth'), word: `mou${dien('t')}h` },
              { img: anh('library'), word: `li${dien('b')}rary` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Put the words in order. (1 point)',
        [
          xep(1, ['name', 'your', "What's", '?'], "What's your name?|What is your name?"),
          xep(2, ['eight', "I'm", 'old', 'years', '.'], "I'm eight years old.|I am eight years old."),
          xep(3, ['is', 'This', 'school', 'my', '.'], 'This is my school.'),
          xep(4, ['play', 'I', 'badminton', 'at break time', '.'], 'I play badminton at break time.'),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(["What's your name?", 'How old are you?', "What's your hobby?"], ["My name's …", "I'm … years old.", "It's … / I like …"]),
        1,
      ),
      B(
        '10. Point and say. (1 point)',
        noi_hoi(
          ['Bố mẹ chỉ vào mắt, mặt, miệng, tay: “What\'s this?”', 'Bố mẹ chỉ vào một đồ dùng học tập: “Is this your pen?”', '“What colour is your school bag?”'],
          ["It's an eye. / It's a mouth.", "Yes, it is. / No, it isn't.", "It's …"],
        ),
        1,
      ),
    ],
  }),  // ───────────── CUỐI HỌC KÌ 1 — đề 2–5 ─────────────
  deTA({
    lop: 3,
    ki: 'cuoi-hk1',
    so: 2,
    units: 'Unit 1–10',
    thoiGian: 35,
    mota: `${MOTA_CK}: nghe chọn tranh, nghe nối giờ ra chơi, nghe chọn đáp án, nghe điền từ; đọc nối hỏi – đáp, đọc đoạn chọn đáp án; xếp chữ thành từ, điền từ vào hội thoại; phần nói.`,
    phan: PHAN,
    bai: [
      B(
        '1. Listen and tick. (Nghe và đánh dấu) (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            "M: What's this?",
            "F: It's an ear.",
            'K: Number two.',
            "F: Let's go to the gym.",
            "M: OK, let's go.",
            'K: Number three.',
            'M: Do you have an eraser?',
            "F: No, I don't. I have a book.",
            'K: Number four.',
            'F: How old are you, Bill?',
            "M: I'm seven years old.",
          ),
          ...chonTranh('1.', ['eye', 'ear', 'hair'], 1),
          ...chonTranh('2.', ['gym', 'library', 'school'], 0),
          ...chonTranh('3.', ['eraser', 'ruler', 'book'], 2),
          ...chonTranh('4.', ['ten', 'seven', 'eight'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and match. (Nghe và nối) (1 point)',
        [
          nghe(
            'K: Listen and match. What do they do at break time?',
            "F: I'm Linh. I play volleyball at break time.",
            "M: I'm Ben. I play table tennis.",
            "F: I'm Mai. I play chess at break time.",
            "M: I'm Nam. I play basketball.",
          ),
          noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], ['a. volleyball', 'b. chess', 'c. table tennis', 'd. basketball'], [1, 3, 0, 2]),
        ],
        1,
      ),
      B(
        '3. Listen and choose A, B or C. (Nghe và chọn) (1 point)',
        [
          nghe(
            'K: Listen and choose A, B or C.',
            'K: Number one.',
            'M: May I go out?',
            'F: Yes, you can.',
            'K: Number two.',
            'F: What colour is your pencil case?',
            "M: It's orange.",
            'K: Number three.',
            'M: Is this our classroom?',
            "F: No, it isn't. It's the music room.",
            'K: Number four.',
            "F: What's your hobby?",
            "M: It's cooking.",
          ),
          mc('1. May I ___?', ['come in', 'go out', 'speak Vietnamese'], 1),
          mc('2. The pencil case is ___.', ['orange', 'red', 'brown'], 0),
          mc('3. It is the ___.', ['classroom', 'art room', 'music room'], 2),
          mc("4. The boy's hobby is ___.", ['walking', 'cooking', 'swimming'], 1),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (Nghe và điền từ) (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "F: Hi, Minh. I'm Lucy. This is my school bag.",
            "M: It's nice. What colour is it?",
            "F: It's yellow.",
            "M: I have a pencil case. It's black.",
            "F: Let's go to the library.",
            "M: OK, let's go.",
          ),
          text(`1. Lucy has a school ${dien('bag')}.`),
          text(`2. Her school bag is ${dien('yellow')}.`),
          text(`3. Minh's pencil case is ${dien('black')}.`),
          text(`4. Let's go to the ${dien('library')}.`),
        ],
        1,
      ),
      B(
        '5. Read and match. (Đọc và nối) (1 point)',
        [
          noi(
            ['1. Is that Mr Long?', '2. May I come in?', '3. Do you have a pen?', '4. What colour are they?'],
            ['a. Yes, I do.', "b. No, it isn't. It's Ms Hoa.", "c. They're white.", 'd. Yes, you can.'],
            [1, 3, 0, 2],
          ),
        ],
        1,
      ),
      B(
        '6. Read and choose A, B or C. (Đọc và chọn) (1 point)',
        [
          text(
            "Hi. I'm Linh. I'm nine years old. This is my classroom. I have a blue school bag. I have two books and a pencil case in it. At break time, I play badminton with my friend Mary.",
            true,
          ),
          mc('1. Linh is ___ years old.', ['eight', 'ten', 'nine'], 2),
          mc('2. Her school bag is ___.', ['red', 'blue', 'green'], 1),
          mc('3. In her school bag, Linh has ___.', ['a pencil case', 'a ruler', 'an eraser'], 0),
          mc('4. At break time, Linh plays ___.', ['badminton', 'chess', 'football'], 0),
        ],
        1,
      ),
      B(
        '7. Look, reorder the letters and write. (Nhìn, sắp xếp chữ cái và viết từ) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('playground'), word: `(y, a, l, p, g, r, o, u, n, d) → ${dien('playground')}` },
              { img: anh('eraser'), word: `(s, r, e, a, e, r) → ${dien('eraser')}` },
              { img: anh('hair'), word: `(r, i, a, h) → ${dien('hair')}` },
              { img: anh('eight'), word: `(g, h, i, e, t) → ${dien('eight')}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Read and complete. (Đọc và điền từ) (1 point)',
        [
          text('( go out / old / colour / have )', true),
          text(`1. A: How ${dien('old')} are you?  B: I'm ten years old.`),
          text(`2. A: Do you ${dien('have')} a ruler?  B: Yes, I do.`),
          text(`3. A: What ${dien('colour')} is it?  B: It's green.`),
          text(`4. A: May I ${dien('go out')}?  B: No, you can't.`),
        ],
        1,
      ),
      B(
        '9. Let\'s talk. (Hỏi và trả lời) (1 point)',
        noi_hoi(['Do you have a pencil case?', 'What colour is your school bag?', 'What do you do at break time?'], ["Yes, I do. / No, I don't.", "It's …", 'I play … / I chat with my friends.']),
        1,
      ),
      B(
        '10. Listen and do. (Nghe và làm theo) (1 point)',
        noi_hoi(
          ['Bố mẹ nói: “Stand up, please!” rồi “Sit down, please!” — bé làm theo.', 'Bố mẹ nói: “Touch your hair! Open your mouth!” — bé làm theo rồi nói tên bộ phận.', 'Bé hỏi xin phép bố mẹ đi ra ngoài.'],
          ['Bé đứng lên / ngồi xuống đúng lệnh.', "It's my hair. / It's my mouth.", 'May I go out?'],
        ),
        1,
      ),
    ],
  }),
  deTA({
    lop: 3,
    ki: 'cuoi-hk1',
    so: 3,
    units: 'Unit 1–10',
    thoiGian: 35,
    mota: `${MOTA_CK}: nghe chọn tranh, nghe đúng sai, nghe khoanh từ, nghe điền; đọc điền từ vào đoạn văn, đọc nối; viết chữ còn thiếu, sắp xếp câu; phần nói.`,
    phan: PHAN,
    bai: [
      B(
        '1. Listen and tick. (Nghe và đánh dấu) (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'F: Touch your hair, Nam!',
            'M: OK.',
            'K: Number two.',
            "M: Look! This is our library.",
            "F: It's big!",
            'K: Number three.',
            'M: Look! I have a ruler.',
            "F: It's nice.",
            'K: Number four.',
            'F: How old are you, Ben?',
            "M: I'm ten years old.",
          ),
          ...chonTranh('1.', ['ear', 'hair', 'face'], 1),
          ...chonTranh('2.', ['library', 'gym', 'playground'], 0),
          ...chonTranh('3.', ['eraser', 'book', 'ruler'], 2),
          ...chonTranh('4.', ['eight', 'ten', 'nine'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and write T (True) or F (False). (Nghe và ghi Đúng / Sai) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'F: Hi, Nam. What do you do at break time?',
            'M: I play chess. What about you, Mary?',
            'F: I chat with my friends.',
            "M: Let's go to the art room.",
            "F: OK, let's go.",
          ),
          text(`1. Nam plays chess at break time. ${ds(true)}`),
          text(`2. Mary plays football at break time. ${ds(false)}`),
          text(`3. Mary chats with her friends. ${ds(true)}`),
          text(`4. They go to the music room. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: May I come in?',
            'F: Yes, you can.',
            'K: Number two.',
            'F: What colour are they?',
            "M: They're green.",
            'K: Number three.',
            "M: What's your hobby?",
            "F: It's dancing.",
            'K: Number four.',
            'F: Is that Lucy?',
            "M: No, it isn't. It's Mary.",
          ),
          text(`1. May I ${ch('come in', ['go out'], 0)}?`),
          text(`2. They're ${ch('green', ['white', 'orange'], 2)}.`),
          text(`3. It's ${ch('dancing', ['drawing'], 1)}.`),
          text(`4. It's ${ch('Mary', ['Lucy'], 0)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (Nghe và điền từ) (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "F: Hello. My name's Linh. I'm eight years old.",
            'F: My hobby is painting.',
            "F: I have a pencil case. It's red.",
            'F: At break time, I play word puzzles.',
          ),
          text(`1. I'm ${dien('eight')} years old.`),
          text(`2. My hobby is ${dien('painting')}.`),
          text(`3. My pencil case is ${dien('red')}.`),
          text(`4. I play word ${dien('puzzles')} at break time.`),
        ],
        1,
      ),
      B(
        '5. Read and complete. (Đọc và điền từ) (1 point)',
        [
          text('( play / eraser / name / school )', true),
          text(
            `Hi. My ${dien('name')} is Ben. I'm nine years old. Look! This is my ${dien('school')}. I have a pen and an ${dien('eraser')}. At break time, I ${dien('play')} basketball with my friends.`,
          ),
        ],
        1,
      ),
      B(
        '6. Read and match. (Đọc và nối) (1 point)',
        [
          noi(
            ['1. How are you?', '2. Is this our gym?', '3. What do you do at break time?', '4. Do you have a school bag?'],
            ['a. Yes, I do.', 'b. I play volleyball.', "c. No, it isn't.", 'd. Fine, thank you.'],
            [3, 2, 1, 0],
          ),
        ],
        1,
      ),
      B(
        '7. Look and write the missing letters. (Nhìn và viết chữ còn thiếu) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('school'), word: `sc${dien('h')}ool` },
              { img: anh('face'), word: `f${dien('a')}ce` },
              { img: anh('ruler'), word: `ru${dien('l')}er` },
              { img: anh('seven'), word: `s${dien('e')}ven` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Put the words in order. (Sắp xếp từ thành câu) (1 point)',
        [
          xep(1, ['you', 'have', 'Do', 'a ruler', '?'], 'Do you have a ruler?'),
          xep(2, ['our', 'Is', 'library', 'this', '?'], 'Is this our library?'),
          xep(3, ['are', 'colour', 'What', 'they', '?'], 'What colour are they?'),
          xep(4, ['go', "Let's", 'the gym', 'to', '.'], "Let's go to the gym.|Let us go to the gym."),
        ],
        1,
      ),
      B(
        '9. Listen and do. (Nghe và làm theo) (1 point)',
        noi_hoi(
          ['Bố mẹ nói: “Open your book, please!” rồi “Close your book, please!” — bé làm theo.', 'Bố mẹ nói: “Stand up, please!” — bé làm theo.', 'Bố mẹ hỏi: “May I speak Vietnamese?” — bé trả lời như cô giáo.'],
          ['Bé mở / gấp sách đúng lệnh.', 'Bé đứng lên.', "No, you can't."],
        ),
        1,
      ),
      B(
        '10. Let\'s talk. (Hỏi và trả lời) (1 point)',
        noi_hoi(['What colour is your pencil?', "What's your hobby?", 'Is this our classroom? (bố mẹ chỉ vào ảnh lớp học của bé)'], ["It's …", "It's … / My hobby is …", "Yes, it is. / No, it isn't."]),
        1,
      ),
    ],
  }),
  deTA({
    lop: 3,
    ki: 'cuoi-hk1',
    so: 4,
    units: 'Unit 1–10',
    thoiGian: 35,
    mota: `${MOTA_CK}: nghe nối tranh đồ dùng, nghe chọn tranh, nghe chọn đáp án, nghe điền lời cô giáo; đọc tranh ghi đúng sai, đọc đoạn chọn đáp án; nhìn tranh hoàn thành câu, viết theo thẻ thông tin; phần nói.`,
    phan: PHAN,
    bai: [
      B(
        '1. Listen and match. (Nghe và nối) (1 point)',
        [
          nghe(
            'K: Listen and match.',
            "F: I'm Mai. Let's go to the library.",
            "M: I'm Nam. Let's go to the gym.",
            "F: I'm Lucy. Let's go to the playground.",
            "M: I'm Bill. Look! This is our school.",
          ),
          noi(['1. Mai', '2. Nam', '3. Lucy', '4. Bill'], [{ img: anh('playground') }, { img: anh('school') }, { img: anh('library') }, { img: anh('gym') }], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (Nghe và đánh dấu) (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            "F: What's this?",
            "M: It's a face.",
            'K: Number two.',
            'M: Do you have a ruler?',
            'F: Yes, I do. Look!',
            'K: Number three.',
            'M: How old are you, Mary?',
            "F: I'm eight years old.",
            'K: Number four.',
            'F: I have a book.',
            "M: It's nice.",
          ),
          ...chonTranh('1.', ['face', 'hair', 'ear'], 0),
          ...chonTranh('2.', ['book', 'eraser', 'ruler'], 2),
          ...chonTranh('3.', ['eight', 'seven', 'ten'], 0),
          ...chonTranh('4.', ['ruler', 'book', 'eraser'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and choose A, B or C. (Nghe và chọn) (1 point)',
        [
          nghe(
            'K: Listen and choose.',
            'K: Number one.',
            'M: What do you do at break time, Lucy?',
            'F: I play table tennis.',
            'K: Number two.',
            'F: What colour is your school bag, Nam?',
            "M: It's black.",
            'K: Number three.',
            'M: May I speak Vietnamese?',
            "F: No, you can't.",
            'K: Number four.',
            "M: What's your hobby, Linh?",
            "F: It's swimming.",
          ),
          mc('1. Lucy plays ___ at break time.', ['volleyball', 'table tennis', 'badminton'], 1),
          mc("2. Nam's school bag is ___.", ['white', 'brown', 'black'], 2),
          mc('3. May I speak Vietnamese? — ___', ['Yes, you can.', "No, you can't."], 1),
          mc("4. Linh's hobby is ___.", ['swimming', 'running', 'singing'], 0),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (Nghe và điền từ) (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: Hello, class.',
            'M: Hello, Ms Hoa.',
            'F: Sit down, please. Open your books, please.',
            'M: May I come in, Ms Hoa?',
            'F: Yes, you can.',
          ),
          text(`1. ${dien('Sit')} down, please.`),
          text(`2. Open your ${dien('books|book')}, please.`),
          text(`3. May I ${dien('come')} in?`),
          text(`4. Yes, you ${dien('can')}.`),
        ],
        1,
      ),
      B(
        '5. Look and read. Write T (True) or F (False). (Nhìn tranh, đọc và ghi Đúng / Sai) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            numbered: true,
            items: [
              { img: anh('gym'), word: '1' },
              { img: anh('ear'), word: '2' },
              { img: anh('ruler'), word: '3' },
              { img: anh('nine'), word: '4' },
            ],
          },
          text(`1. This is our gym. ${ds(true)}`),
          text(`2. It's an eye. ${ds(false)}`),
          text(`3. I have a ruler. ${ds(true)}`),
          text(`4. I'm ten years old. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '6. Read and choose A, B or C. (Đọc và chọn) (1 point)',
        [
          text(
            "My name's Bill. I'm ten years old. This is my friend Minh. My hobby is running. Minh's hobby is singing. Our school has a library and a gym. At break time, we play football in the playground. I have a brown school bag.",
            true,
          ),
          mc('1. Bill is ___ years old.', ['eight', 'nine', 'ten'], 2),
          mc("2. Bill's hobby is ___.", ['running', 'singing', 'drawing'], 0),
          mc('3. At break time, they play ___.', ['chess', 'football', 'basketball'], 1),
          mc("4. Bill's school bag is ___.", ['black', 'orange', 'brown'], 2),
        ],
        1,
      ),
      B(
        '7. Look and complete. (Nhìn tranh và hoàn thành câu) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('library'), word: `This is our ${dien('library')}.` },
              { img: anh('eye'), word: `It's an ${dien('eye')}.` },
              { img: anh('ten'), word: `I'm ${dien('ten')} years old.` },
              { img: anh('book'), word: `Open your ${dien('book')}, please!` },
            ],
          },
        ],
        1,
      ),
      B(
        "8. Read Mai's card and complete. (Đọc thẻ của Mai và hoàn thành câu) (1 point)",
        [
          text('Name: Mai · Age: eight · Hobby: dancing · Break time: chat with my friends', true),
          text(`1. My name's ${dien('Mai')}.`),
          text(`2. I'm ${dien('eight')} years old.`),
          text(`3. My hobby is ${dien('dancing')}.`),
          text(`4. At break time, I ${dien('chat')} with my friends.`),
        ],
        1,
      ),
      B(
        '9. Let\'s talk. (Hỏi và trả lời) (1 point)',
        noi_hoi(['How old are you?', 'Do you have a ruler?', 'What colour are your pencils?'], ["I'm … years old.", "Yes, I do. / No, I don't.", "They're …"]),
        1,
      ),
      B(
        '10. Point and say. (Chỉ và nói) (1 point)',
        noi_hoi(
          ['Bố mẹ chỉ vào ảnh thư viện / sân chơi: “Is this our library?”', 'Bố mẹ chỉ vào cục tẩy, quyển vở: “What\'s this?”', 'Bé rủ bố mẹ chơi một trò vào giờ ra chơi.'],
          ["Yes, it is. / No, it isn't. It's our playground.", "It's an eraser. / It's a notebook.", "Let's play chess. / Let's play badminton."],
        ),
        1,
      ),
    ],
  }),
  deTA({
    lop: 3,
    ki: 'cuoi-hk1',
    so: 5,
    units: 'Unit 1–10',
    thoiGian: 35,
    mota: `${MOTA_CK}: nghe chọn tranh, nghe nối màu, nghe đúng sai trong lớp học, nghe điền; đọc chọn câu trả lời, đọc điền từ vào đoạn văn; viết từ theo tranh, hoàn thành câu hỏi; phần nói.`,
    phan: PHAN,
    bai: [
      B(
        '1. Listen and tick. (Nghe và đánh dấu) (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'F: Open your eyes, Ben!',
            'M: OK.',
            'K: Number two.',
            'F: Is that our playground?',
            'M: Yes, it is.',
            'K: Number three.',
            'M: Do you have a ruler, Linh?',
            "F: No, I don't. I have an eraser.",
            'K: Number four.',
            'F: How old are you?',
            "M: I'm seven.",
          ),
          ...chonTranh('1.', ['mouth', 'face', 'eye'], 2),
          ...chonTranh('2.', ['gym', 'playground', 'school'], 1),
          ...chonTranh('3.', ['ruler', 'book', 'eraser'], 2),
          ...chonTranh('4.', ['seven', 'eight', 'ten'], 0),
        ],
        1,
      ),
      B(
        '2. Listen and match. (Nghe và nối) (1 point)',
        [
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
        1,
      ),
      B(
        '3. Listen and write T (True) or F (False). (Nghe và ghi Đúng / Sai) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            "M: Good morning, Ms Hoa. I'm Nam. May I come in?",
            'F: Yes, you can. Sit down, please.',
            'M: Thank you.',
            'F: Open your books, please.',
            'M: May I speak Vietnamese?',
            "F: No, you can't.",
          ),
          text(`1. Nam can come in. ${ds(true)}`),
          text(`2. Ms Hoa says "Stand up, please." ${ds(false)}`),
          text(`3. They open their books. ${ds(true)}`),
          text(`4. Nam can speak Vietnamese. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (Nghe và điền từ) (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "F: Hi, I'm Mary. I'm ten years old.",
            "M: What's your hobby, Mary?",
            "F: It's walking. What about you, Tom?",
            'M: My hobby is cooking.',
            'F: What do you do at break time?',
            'M: I play badminton.',
          ),
          text(`1. Mary is ${dien('ten')} years old.`),
          text(`2. Mary's hobby is ${dien('walking')}.`),
          text(`3. Tom's hobby is ${dien('cooking')}.`),
          text(`4. Tom plays ${dien('badminton')} at break time.`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (Đọc và chọn câu trả lời đúng) (1 point)',
        [
          mc("1. A: What's your name?  B: ___", ["I'm fine.", "My name's Lucy.", "I'm nine."], 1),
          mc('2. A: Is this our art room?  B: ___', ["No, it isn't.", 'Yes, I do.', "It's red."], 0),
          mc('3. A: Do you have a pencil?  B: ___', ['Yes, it is.', "It's a pencil.", 'Yes, I do.'], 2),
          mc('4. A: What colour are they?  B: ___', ["It's blue.", "They're blue.", 'Blue, please.'], 1),
        ],
        1,
      ),
      B(
        '6. Read and complete. (Đọc và điền từ) (1 point)',
        [
          text('( friends / volleyball / music / hobby )', true),
          text(
            `Hello. I'm Minh. I'm eight years old. My ${dien('hobby')} is drawing. This is my school. I like the ${dien('music')} room and the art room. At break time, I play ${dien('volleyball')} with my ${dien('friends')}.`,
          ),
        ],
        1,
      ),
      B(
        '7. Look and write. (Nhìn tranh và viết từ) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('nine'), word: `n _ _ _ → ${dien('nine')}` },
              { img: anh('gym'), word: `g _ _ → ${dien('gym')}` },
              { img: anh('mouth'), word: `m _ _ _ _ → ${dien('mouth')}` },
              { img: anh('book'), word: `b _ _ _ → ${dien('book')}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Complete the questions. (Hoàn thành câu hỏi) (1 point)',
        [
          text(`1. ${dien('May')} I go out? — Yes, you can.`),
          text(`2. What do you ${dien('do')} at break time? — I play chess.`),
          text(`3. What ${dien('colour')} is it? — It's yellow.`),
          text(`4. ${dien('Do')} you have a pen? — No, I don't.`),
        ],
        1,
      ),
      B(
        '9. Let\'s talk. (Hỏi và trả lời) (1 point)',
        noi_hoi(['Hello. How are you?', "What's your name? How old are you?", 'What do you do at break time?'], ['Fine, thank you.', "My name's … I'm … years old.", 'I play … at break time.']),
        1,
      ),
      B(
        '10. Point and say. (Chỉ và nói) (1 point)',
        noi_hoi(
          ['Bố mẹ chỉ vào đồ dùng học tập của bé: “What colour is it?”', 'Bé giới thiệu một bạn trong ảnh: “This is …”', 'Bố mẹ hỏi: “Do you have a pencil case?”'],
          ["It's …", 'This is my friend, …', "Yes, I do. / No, I don't."],
        ),
        1,
      ),
    ],
  }),
];
