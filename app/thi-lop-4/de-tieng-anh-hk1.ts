// Đề Tiếng Anh lớp 4 học kì 1 — sách Global Success 4 (Unit 1–10). 40 phút.
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// Đối chiếu sách (VietJack, 12/2026) — tên Unit, từ vựng, mẫu câu Lesson 1–2:
//   Unit 1  My friends                — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-1-lop-4.jsp, lesson-1-unit-1-lop-4.jsp, lesson-2-unit-1-lop-4.jsp
//           (America, Australia, Britain, Japan, Malaysia, Singapore, Thailand, Viet Nam; Where are you from? / Where's he/she from?)
//   Unit 2  Time and daily routines   — …/tu-vung-unit-2-lop-4.jsp, lesson-1-unit-2-lop-4.jsp, lesson-2-unit-2-lop-4.jsp
//           (What time is it? It's six fifteen. What time do you get up / have breakfast / go to school / go to bed?)
//   Unit 3  My week                   — …/tu-vung-unit-3-lop-4.jsp, lesson-2-unit-3-lop-4.jsp
//           (What day is it today? What do you do on Saturdays? I do housework / study at school / listen to music.)
//   Unit 4  My birthday party         — …/tu-vung-unit-4-lop-4.jsp, lesson-1-unit-4-lop-4.jsp, lesson-2-unit-4-lop-4.jsp
//           (January–May; When's your birthday? What do you want to eat/drink? I want some chips. Would you like some …?)
//   Unit 5  Things we can do          — …/tu-vung-unit-5-lop-4.jsp, lesson-1-unit-5-lop-4.jsp, lesson-2-unit-5-lop-4.jsp
//           (cook, swim, roller skate, ride a bike/horse, play the piano/guitar; Can you …? Can he …? No, he can't, but he can …)
//   Unit 6  Our school facilities     — …/tu-vung-unit-6-lop-4.jsp, lesson-2-unit-6-lop-4.jsp
//           (city, town, village, mountains; Where's your school? How many … are there at your school? There is one / There are two.)
//   Unit 7  Our timetable             — …/tu-vung-unit-7-lop-4.jsp, lesson-1-unit-7-lop-4.jsp, lesson-2-unit-7-lop-4.jsp
//           (What subjects do you have today? When do you have art? I have it on Mondays.)
//   Unit 8  My favourite subjects     — …/tu-vung-unit-8-lop-4.jsp, lesson-1-unit-8-lop-4.jsp, lesson-2-unit-8-lop-4.jsp
//           (IT, PE; What's your favourite subject? Why do you like …? Because I want to be a singer / painter / maths teacher.)
//   Unit 9  Our sports day            — …/tu-vung-unit-9-lop-4.jsp, lesson-1-unit-9-lop-4.jsp, lesson-2-unit-9-lop-4.jsp
//           (June–December; When's your sports day? Is your sports day in …? Yes, it is. / No, it isn't. It's in …)
//   Unit 10 Our summer holidays       — …/tu-vung-unit-10-lop-4.jsp, lesson-1-unit-10-lop-4.jsp, lesson-2-unit-10-lop-4.jsp
//           (beach, campsite, countryside, Bangkok, Sydney, Tokyo; Were you at the zoo last weekend? Where were you last summer?)
import type { RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';
const CUOI = { 0: 'PART A. LISTENING (3 points)', 3: 'PART B. READING (3 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const C = { lop: 4, units: 'Unit 1–10', thoiGian: 40, phan: CUOI } as const;

export const DE_TA_L4_HK1: RawPhieu[] = [

  // ───────────────────────────── CUỐI HỌC KÌ 1 (Unit 1–10) ─────────────────────────────
  deTA({
    ...C,
    ki: 'cuoi-hk1',
    so: 1,
    mota: 'Đề cuối học kì 1 Tiếng Anh 4 Global Success (Unit 1–10): nghe chọn tranh, nghe nối môn học yêu thích, nghe điền; đọc nối câu, chọn từ, đọc đoạn đúng sai; viết sắp xếp câu, trả lời theo gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'F: How many computer rooms are there at your school, Nam?',
            'M: There are three.',
            'K: Number two.',
            'M: Why do you like music, Linh?',
            'F: Because I want to be a singer.',
            'K: Number three.',
            'F: Were you at the zoo last weekend, Ben?',
            "M: No, I wasn't. I was at the beach.",
            'K: Number four.',
            'M: Can your brother ride a bike, Mai?',
            "F: No, he can't, but he can ride a horse.",
          ),
          ...chonTranh("1. How many computer rooms are there at Nam's school?", ['two', 'four', 'three'], 2),
          ...chonTranh('2. Linh wants to be a …', ['teacher', 'singer', 'doctor'], 1),
          ...chonTranh('3. Where was Ben last weekend?', ['beach', 'zoo', 'mountain'], 0),
          ...chonTranh("4. What can Mai's brother ride?", ['bike', 'car', 'horse'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What are their favourite subjects?',
            "F: Hi, I'm Mai. My favourite subject is art.",
            "M: I'm Nam. My favourite subject is IT.",
            "F: I'm Lucy. I like music. It's my favourite subject.",
            "M: I'm Bill. My favourite subject is PE.",
          ),
          noi(['1. Mai', '2. Nam', '3. Lucy', '4. Bill'], ['a. PE', 'b. IT', 'c. art', 'd. music'], [2, 1, 3, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: What subjects do you have today, Tom?',
            'M: I have maths and science.',
            'F: When do you have music?',
            'M: I have it on Wednesdays.',
            "F: When's your sports day?",
            "M: It's in October. Where's your school, Linh?",
            "F: It's in the town.",
          ),
          text(`1. Today Tom has maths and ${dien('science')}.`),
          text(`2. Tom has music on ${dien('Wednesdays|Wednesday')}.`),
          text(`3. His sports day is in ${dien('October')}.`),
          text(`4. Linh's school is in the ${dien('town')}.`),
        ],
        1,
      ),
      B(
        '4. Read and match. (1 point)',
        [
          noi(
            ['1. What subjects do you have today?', '2. When do you have PE?', '3. Why do you like English?', '4. Where were you last summer?'],
            ['a. Because I want to be an English teacher.', 'b. I was in Sydney.', 'c. I have Vietnamese and art.', 'd. I have it on Mondays and Thursdays.'],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          mc('1. How many buildings ___ there at your school? – There are three.', ['is', 'are', 'am'], 1),
          mc("2. Is your sports day in June? – No, it ___. It's in July.", ["isn't", 'is', "aren't"], 0),
          mc('3. ___ you at the campsite last weekend? – Yes, I was.', ['Was', 'Are', 'Were'], 2),
          mc('4. I have English ___ Tuesdays.', ['on', 'in', 'at'], 0),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            'My name is Mai. My school is in the city. There are four buildings and two playgrounds. I have Vietnamese, maths and English on Mondays. My favourite subject is English because I want to be an English teacher. Our sports day is in November.',
            true,
          ),
          text(`1. Mai's school is in the village. ${ds(false)}`),
          text(`2. There are two playgrounds at her school. ${ds(true)}`),
          text(`3. Her favourite subject is maths. ${ds(false)}`),
          text(`4. Their sports day is in November. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Put the words in order. (1 point)',
        [
          xep(1, ['your', "When's", 'sports day', '?'], "When's your sports day?|When is your sports day?"),
          xep(2, ['have', 'When', 'you', 'do', 'science', '?'], 'When do you have science?'),
          xep(3, ['in Bangkok', 'I', 'last summer', 'was', '.'], 'I was in Bangkok last summer.|Last summer, I was in Bangkok.|Last summer I was in Bangkok.'),
          xep(4, ['are', 'How many', 'there', 'computer rooms', 'at your school', '?'], 'How many computer rooms are there at your school?'),
        ],
        1,
      ),
      B(
        '8. Look and answer the questions. (1 point)',
        [
          text(`1. Where's your school? (village)  →  ${dien("It's in the village.|It is in the village.|My school is in the village.")}`),
          text(`2. What's your favourite subject? (maths)  →  ${dien("It's maths.|It is maths.|My favourite subject is maths.")}`),
          text(`3. Were you at the zoo last weekend? (No)  →  ${dien("No, I wasn't.|No, I was not.")}`),
          text(`4. What time do you get up? (6:00)  →  ${dien("I get up at six o'clock.|I get up at six.|I get up at 6:00.")}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['Where are you from?', 'What subjects do you have today?', "What's your favourite subject? Why?"], ["I'm from …", 'I have … and …', "It's … Because I want to be …"]),
        1,
      ),
      B(
        '10. Talk about your school. (1 point)',
        noi_hoi(
          ['Bố mẹ hỏi: “Where\'s your school?”', '“How many playgrounds are there at your school?”', '“When\'s your sports day?”'],
          ["It's in the town / city / village …", 'There is one. / There are two.', "It's in …"],
        ),
        1,
      ),
    ],
  }),
  deTA({
    ...C,
    ki: 'cuoi-hk1',
    so: 2,
    mota: 'Đề cuối học kì 1 Tiếng Anh 4 Global Success (Unit 1–10): nghe chọn đáp án, nghe chọn tranh, nghe đúng sai; đọc chọn câu trả lời, điền đoạn văn, đọc đoạn chọn đáp án; viết từ theo tranh, viết câu hỏi; phần nói.',
    bai: [
      B(
        '1. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            "M: Where's your school, Linh?",
            "F: It's in the mountains.",
            'M: The mountains? Wow!',
            'K: Number two.',
            'F: When do you have art, Nam?',
            'M: I have it on Tuesdays and Fridays.',
            'K: Number three.',
            'M: Were you in the countryside last weekend, Mary?',
            "F: No, I wasn't. I was at the campsite.",
            'K: Number four.',
            'F: Is your sports day in September, Ben?',
            "M: No, it isn't. It's in December.",
          ),
          mc("1. Where is Linh's school?", ['in the town', 'in the city', 'in the mountains'], 2),
          mc('2. When does Nam have art?', ['on Tuesdays and Fridays', 'on Mondays and Fridays', 'on Tuesdays and Thursdays'], 0),
          mc('3. Where was Mary last weekend?', ['in the countryside', 'at the campsite', 'at the beach'], 1),
          mc("4. When is Ben's sports day?", ['in September', 'in November', 'in December'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'F: Why do you like maths, Bill?',
            'M: Because I want to be a maths teacher.',
            'K: Number two.',
            'M: How many playgrounds are there at your school, Lucy?',
            'F: There is one.',
            'K: Number three.',
            'F: Were you on the beach last weekend, Tom?',
            "M: No, I wasn't. I was in the mountains.",
            'K: Number four.',
            'M: Were you at the zoo yesterday, Mai?',
            'F: Yes, I was.',
          ),
          ...chonTranh('1. Bill wants to be a …', ['teacher', 'farmer', 'singer'], 0),
          ...chonTranh("2. How many playgrounds are there at Lucy's school?", ['two', 'one', 'four'], 1),
          ...chonTranh('3. Where was Tom last weekend?', ['zoo', 'beach', 'mountain'], 2),
          ...chonTranh('4. Where was Mai yesterday?', ['school', 'zoo', 'beach'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            "M: Hi, I'm Minh. My school is in the town. There are three buildings and one garden. My favourite subject is IT. I have IT on Wednesdays. Our sports day is in September.",
          ),
          text(`1. Minh's school is in the town. ${ds(true)}`),
          text(`2. There are two gardens at his school. ${ds(false)}`),
          text(`3. His favourite subject is PE. ${ds(false)}`),
          text(`4. His sports day is in September. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '4. Read and choose the correct answer. (1 point)',
        [
          mc('1. What subjects do you have today?', ['I have it on Mondays.', 'I have maths and music.', "It's music."], 1),
          mc('2. Were you at the beach last weekend?', ['Yes, I was.', 'Yes, I am.', 'Yes, it is.'], 0),
          mc('3. Why do you like art?', ['Because I like music.', "It's art.", 'Because I want to be a painter.'], 2),
          mc('4. How many gardens are there at your school?', ["It's in the town.", 'There is one.', 'Yes, it is.'], 1),
        ],
        1,
      ),
      B(
        '5. Read and complete. Use the words in the box. (1 point)',
        [
          text('Box: city · Thursdays · favourite · teacher · Sydney', true),
          text(`Hi, I'm Ben. My school is in the (1) ${dien('city')}.`),
          text(`I have music on (2) ${dien('Thursdays')}.`),
          text(`My (3) ${dien('favourite')} subject is English.`),
          text(`I want to be an English (4) ${dien('teacher')}.`),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text(
            "Hello, I'm Lucy. Last summer, I was in Tokyo with my family. Tokyo is a big city in Japan. My brother Tom wasn't in Tokyo. He was at a campsite with his friends. My favourite subject is music.",
            true,
          ),
          mc('1. Where was Lucy last summer?', ['in Sydney', 'in Tokyo', 'in Bangkok'], 1),
          mc('2. Was Tom in Tokyo?', ['Yes, he was.', "No, he wasn't.", 'Yes, he is.'], 1),
          mc('3. Where was Tom?', ['at a campsite', 'at the beach', 'in the city'], 0),
          mc("4. What is Lucy's favourite subject?", ['art', 'English', 'music'], 2),
        ],
        1,
      ),
      B(
        '7. Look and write. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('playground'), word: `${dien('playground')}` },
              { img: anh('library'), word: `${dien('library')}` },
              { img: anh('singer'), word: `a ${dien('singer')}` },
              { img: anh('beach'), word: `on the ${dien('beach')}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Read the answers and write the questions. (1 point)',
        [
          text(`1. (music) ${dien('When do you have music?')}  –  I have it on Fridays.`),
          text(`2. (school) ${dien("Where's your school?|Where is your school?")}  –  It's in the village.`),
          text(`3. (music) ${dien('Why do you like music?')}  –  Because I want to be a singer.`),
          text(`4. (last summer) ${dien('Where were you last summer?')}  –  I was in Bangkok.`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['What time do you get up?', 'When do you have English?', 'Where were you last summer?'], ['I get up at …', 'I have it on …', 'I was in / at …']),
        1,
      ),
      B(
        '10. Talk about your favourite subject. (1 point)',
        noi_hoi(
          ['Nói môn em thích nhất: “My favourite subject is …”', 'Nói em học môn đó vào thứ mấy: “I have it on …”', 'Nói vì sao em thích: “Because I want to be …”'],
          ['My favourite subject is art.', 'I have it on Mondays.', 'Because I want to be a painter.'],
        ),
        1,
      ),
    ],
  }),
  deTA({
    ...C,
    ki: 'cuoi-hk1',
    so: 3,
    mota: 'Đề cuối học kì 1 Tiếng Anh 4 Global Success (Unit 1–10): nghe nối nơi đi hè, nghe khoanh, nghe điền; đọc chọn từ khác loại, điền hội thoại, đọc đoạn đúng sai; viết sắp xếp chữ cái, viết câu theo gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. Where were they last summer?',
            "F: Hi, I'm Mary. Last summer, I was in Sydney.",
            "M: I'm Nam. Last summer, I was in the countryside.",
            "F: I'm Linh. I was in Bangkok.",
            "M: I'm Ben. I was at the beach.",
          ),
          noi(['1. Mary', '2. Nam', '3. Linh', '4. Ben'], ['a. at the beach', 'b. in Bangkok', 'c. in Sydney', 'd. in the countryside'], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '2. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: What subjects do you have today, Mai?',
            'F: I have Vietnamese and science.',
            'M: No maths?',
            'F: No.',
            'K: Number two.',
            "F: When's your sports day, Tom?",
            "M: It's in June.",
            'F: In July?',
            'M: No. In June.',
            'K: Number three.',
            'M: How many gardens are there at your school, Lucy?',
            'F: There are two.',
            'K: Number four.',
            'F: Why do you like art, Bill?',
            'M: Because I want to be a painter.',
          ),
          text(`1. Mai has Vietnamese and ${ch('science', ['maths', 'music'], 1)} today.`),
          text(`2. Tom's sports day is in ${ch('June', ['July', 'January'], 0)}.`),
          text(`3. There ${ch('are two gardens', ['is one garden'], 1)} at Lucy's school.`),
          text(`4. Bill wants to be a ${ch('painter', ['singer', 'teacher'], 2)}.`),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "M: Where's your school, Lucy?",
            "F: It's in the city. There are five buildings.",
            "M: What's your favourite subject?",
            "F: It's PE.",
            'M: Were you at the zoo yesterday?',
            'F: Yes, I was.',
          ),
          text(`1. Lucy's school is in the ${dien('city')}.`),
          text(`2. There are ${dien('five|5')} buildings at her school.`),
          text(`3. Her favourite subject is ${dien('PE')}.`),
          text(`4. She was at the ${dien('zoo')} yesterday.`),
        ],
        1,
      ),
      B(
        '4. Choose the odd one out. (1 point)',
        [
          mc('1.', ['October', 'December', 'Wednesday', 'June'], 2),
          mc('2.', ['village', 'science', 'music', 'IT'], 0),
          mc('3.', ['Tokyo', 'beach', 'Bangkok', 'Sydney'], 1),
          mc('4.', ['town', 'city', 'PE', 'village'], 2),
        ],
        1,
      ),
      B(
        '5. Read and complete the conversation. Use the words in the box. (1 point)',
        [
          text('Box: were · on · because · many', true),
          text(`A: How ${dien('many')} playgrounds are there at your school?  –  B: There are two.`),
          text(`A: When do you have English?  –  B: I have it ${dien('on')} Mondays.`),
          text(`A: Why do you like music?  –  B: ${dien('Because')} I want to be a singer.`),
          text(`A: Where ${dien('were')} you last weekend?  –  B: I was at the beach.`),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hi, I'm Bill. I'm from Australia. My school is in a small town. There are two buildings and one computer room. I have IT on Tuesdays and Thursdays. IT is my favourite subject. Last summer, I was in the countryside with my grandparents.",
            true,
          ),
          text(`1. Bill is from America. ${ds(false)}`),
          text(`2. There is one computer room at his school. ${ds(true)}`),
          text(`3. He has IT on Mondays. ${ds(false)}`),
          text(`4. He was in the countryside last summer. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Reorder the letters to make words. (1 point)',
        [
          text(`1. e – c – i – n – e – c – s  →  ${dien('science')}`),
          text(`2. b – o – t – r – e – c – o  →  ${dien('October')}`),
          text(`3. g – e – l – l – a – i – v  →  ${dien('village')}`),
          text(`4. h – c – a – e – b  →  ${dien('beach')}`),
        ],
        1,
      ),
      B(
        '8. Write sentences. Use the words given. (1 point)',
        [
          text(`1. I / have / maths / Mondays  →  ${dien('I have maths on Mondays.')}`),
          text(`2. There / three / buildings / my school  →  ${dien('There are three buildings at my school.|There are three buildings in my school.')}`),
          text(`3. My sports day / December  →  ${dien("My sports day is in December.|My sports day's in December.")}`),
          text(`4. I / at / the campsite / last weekend  →  ${dien('I was at the campsite last weekend.|Last weekend, I was at the campsite.|Last weekend I was at the campsite.')}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(["When's your birthday?", 'What can you do?', 'Were you at the zoo last weekend?'], ["It's in …", 'I can …', "Yes, I was. / No, I wasn't."]),
        1,
      ),
      B(
        '10. Talk about your summer holiday. (1 point)',
        noi_hoi(
          ['Bố mẹ hỏi: “Where were you last summer?”', '“Were you at the beach?”', 'Nói thêm một câu về nơi đó: “It is a big city. / It is beautiful.”'],
          ['I was in / at …', "Yes, I was. / No, I wasn't.", 'It is …'],
        ),
        1,
      ),
    ],
  }),
  deTA({
    ...C,
    ki: 'cuoi-hk1',
    so: 4,
    mota: 'Đề cuối học kì 1 Tiếng Anh 4 Global Success (Unit 1–10): nghe chọn tranh, nghe đúng sai, nghe nối nơi đặt trường; đọc nối câu, chọn từ, đọc đoạn chọn đáp án; viết từ theo tranh, sắp xếp câu hỏi; phần nói.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'F: Were you at the beach yesterday, Tom?',
            "M: No, I wasn't. I was at the zoo.",
            'K: Number two.',
            'M: Why do you like Vietnamese, Mai?',
            'F: Because I want to be a teacher.',
            'K: Number three.',
            'F: How many computer rooms are there at your school?',
            'M: There is one.',
            'K: Number four.',
            'M: What time do you go to school, Linh?',
            "F: At seven o'clock.",
          ),
          ...chonTranh('1. Where was Tom yesterday?', ['beach', 'zoo', 'school'], 1),
          ...chonTranh('2. Mai wants to be a …', ['singer', 'doctor', 'teacher'], 2),
          ...chonTranh('3. How many computer rooms are there?', ['one', 'three', 'two'], 0),
          ...chonTranh('4. Linh goes to school at …', ['six', 'seven', 'nine'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            "M: When's your sports day, Linh?",
            "F: It's in November. Is your sports day in November too, Ben?",
            "M: No, it isn't. It's in October.",
            'F: When do you have PE?',
            'M: I have it on Mondays and Fridays.',
          ),
          text(`1. Linh's sports day is in November. ${ds(true)}`),
          text(`2. Ben's sports day is in November too. ${ds(false)}`),
          text(`3. Ben's sports day is in October. ${ds(true)}`),
          text(`4. Ben has PE on Mondays and Fridays. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '3. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. Where are their schools?',
            "F: I'm Mai. My school is in the city.",
            "M: I'm Minh. My school is in the mountains.",
            "F: I'm Mary. My school is in a town.",
            "M: I'm Nam. My school is in the village.",
          ),
          noi(['1. Mai', '2. Minh', '3. Mary', '4. Nam'], ['a. in the village', 'b. in the city', 'c. in the mountains', 'd. in a town'], [1, 2, 3, 0]),
        ],
        1,
      ),
      B(
        '4. Read and match. (1 point)',
        [
          noi(
            ['1. Where were you last summer?', '2. Were you at the campsite last weekend?', '3. When do you have art?', '4. How many playgrounds are there at your school?'],
            ['a. I have it on Wednesdays.', 'b. I was in Sydney.', 'c. There are two.', "d. No, I wasn't."],
            [1, 3, 0, 2],
          ),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          mc('1. Why do you like music? – ___ I want to be a singer.', ['Because', 'Why', 'And'], 0),
          mc("2. When's your sports day? – It's ___ August.", ['on', 'in', 'at'], 1),
          mc('3. I ___ in Tokyo last summer.', ['am', 'were', 'was'], 2),
          mc('4. There ___ one garden at my school.', ['are', 'is', 'am'], 1),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text(
            "My name is Nam. I'm from Viet Nam. My school is in a village. It isn't big, but it has a garden. My favourite subject is art because I want to be a painter. Last weekend, I was at the campsite with my class.",
            true,
          ),
          mc("1. Where is Nam's school?", ['in a town', 'in a village', 'in the city'], 1),
          mc("2. What is Nam's favourite subject?", ['art', 'music', 'maths'], 0),
          mc('3. What does Nam want to be?', ['a teacher', 'a singer', 'a painter'], 2),
          mc('4. Where was Nam last weekend?', ['at the campsite', 'at the zoo', 'at the beach'], 0),
        ],
        1,
      ),
      B(
        '7. Look and write. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('zoo'), word: `at the ${dien('zoo')}` },
              { img: anh('teacher'), word: `a maths ${dien('teacher')}` },
              { img: anh('seven'), word: `${dien('seven')} o'clock` },
              { img: anh('school'), word: `go to ${dien('school')}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Put the words in order. (1 point)',
        [
          xep(1, ['favourite', "What's", 'subject', 'your', '?'], "What's your favourite subject?|What is your favourite subject?"),
          xep(2, ['like', 'Why', 'you', 'English', 'do', '?'], 'Why do you like English?'),
          xep(3, ['sports day', 'Is', 'your', 'in June', '?'], 'Is your sports day in June?'),
          xep(4, ['the zoo', 'Were', 'at', 'you', 'yesterday', '?'], 'Were you at the zoo yesterday?'),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['What do you do on Saturdays?', "What's your favourite subject?", "When's your sports day?"], ['I do housework. / I listen to music.', "It's …", "It's in …"]),
        1,
      ),
      B(
        '10. Ask your parents. (1 point)',
        noi_hoi(
          ['Em hỏi bố mẹ: “Where were you last weekend?”', 'Em hỏi: “Can you play the guitar?”', 'Em hỏi: “What time do you go to bed?”'],
          ['Đặt câu hỏi rõ ràng, đúng ngữ điệu', 'Nghe và nhắc lại câu trả lời của bố mẹ', 'Ví dụ: “Can you play the guitar?” – “Yes, I can.”'],
        ),
        1,
      ),
    ],
  }),
  deTA({
    ...C,
    ki: 'cuoi-hk1',
    so: 5,
    mota: 'Đề cuối học kì 1 Tiếng Anh 4 Global Success (Unit 1–10): nghe chọn đáp án, nghe điền, nghe nối thời khoá biểu; đọc chọn câu trả lời, điền đoạn văn, đọc đoạn đúng sai; viết chữ còn thiếu, trả lời theo gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'F: What subjects do you have today, Ben?',
            'M: I have English, maths and IT.',
            'K: Number two.',
            'M: Where were you last summer, Mai?',
            'F: I was in Sydney.',
            'M: Sydney? Wow!',
            'K: Number three.',
            'F: Why do you like music, Nam?',
            'M: Because I want to be a singer.',
            'K: Number four.',
            'M: How many buildings are there at your school, Linh?',
            'F: There are four.',
            'M: Four? There are two at my school.',
          ),
          mc('1. What subjects does Ben have today?', ['English, maths and IT', 'English, maths and art', 'English, music and IT'], 0),
          mc('2. Where was Mai last summer?', ['in Tokyo', 'in Bangkok', 'in Sydney'], 2),
          mc('3. Nam wants to be …', ['a painter', 'a singer', 'a teacher'], 1),
          mc("4. How many buildings are there at Linh's school?", ['two', 'three', 'four'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "F: Hello, I'm Mary. I'm from America. My school is in the town. I have science on Thursdays. Our sports day is in September. Last weekend, I was in the countryside.",
          ),
          text(`1. Mary is from ${dien('America')}.`),
          text(`2. She has science on ${dien('Thursdays|Thursday')}.`),
          text(`3. Her sports day is in ${dien('September')}.`),
          text(`4. Last weekend, she was in the ${dien('countryside')}.`),
        ],
        1,
      ),
      B(
        '3. Listen and match. (1 point)',
        [
          nghe(
            "K: Listen and match. This is Tom's timetable.",
            "M: Hi, I'm Tom. I have English on Mondays. I have art on Tuesdays. I have music on Wednesdays. And I have PE on Fridays.",
          ),
          noi(['1. Monday', '2. Tuesday', '3. Wednesday', '4. Friday'], ['a. music', 'b. PE', 'c. English', 'd. art'], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '4. Read and choose the correct answer. (1 point)',
        [
          mc("1. Where's your school?", ["It's in the city.", 'There are two.', 'I have it on Mondays.'], 0),
          mc('2. Is your sports day in July?', ['Yes, I was.', "No, it isn't.", "No, I can't."], 1),
          mc('3. Were you in Bangkok last summer?', ['Yes, it is.', 'Yes, I do.', 'Yes, I was.'], 2),
          mc("4. What's your favourite subject?", ['Because I want to be a teacher.', "It's science.", 'I have it on Fridays.'], 1),
        ],
        1,
      ),
      B(
        '5. Read and complete. Use the words in the box. (1 point)',
        [
          text('Box: computer · Tuesdays · favourite · August · Sydney', true),
          text(`My name is Linh. There is one (1) ${dien('computer')} room at my school.`),
          text(`I have IT on (2) ${dien('Tuesdays')}.`),
          text(`IT is my (3) ${dien('favourite')} subject.`),
          text(`Our sports day is in (4) ${dien('August')}.`),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hello, I'm Minh. Last summer, I was in Bangkok with my family. Bangkok is a big city in Thailand. My sister wasn't in Bangkok. She was at a campsite with her class. Our sports day is in December.",
            true,
          ),
          text(`1. Minh was in Bangkok last summer. ${ds(true)}`),
          text(`2. Bangkok is in Japan. ${ds(false)}`),
          text(`3. His sister was in Bangkok too. ${ds(false)}`),
          text(`4. Their sports day is in December. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Write the missing letters. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { word: `Sep${dien('t')}ember` },
              { word: `scien${dien('c')}e` },
              { word: `co${dien('m')}puter room` },
              { word: `count${dien('r')}yside` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Look and answer the questions. (1 point)',
        [
          text(`1. When do you have Vietnamese? (Mondays and Wednesdays)  →  ${dien('I have it on Mondays and Wednesdays.|I have Vietnamese on Mondays and Wednesdays.')}`),
          text(`2. Why do you like English? (an English teacher)  →  ${dien('Because I want to be an English teacher.')}`),
          text(`3. How many gardens are there at your school? (1)  →  ${dien("There is one.|There's one.|There is one garden.|There's one garden.")}`),
          text(`4. Were you on the beach last weekend? (Yes)  →  ${dien('Yes, I was.')}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['What day is it today?', 'Why do you like your favourite subject?', 'How many computer rooms are there at your school?'], ["It's …", 'Because I want to be …', 'There is one. / There are …']),
        1,
      ),
      B(
        '10. Talk about your timetable. (1 point)',
        noi_hoi(
          ['Bố mẹ hỏi: “What subjects do you have today?”', '“When do you have PE?”', '“When do you have English?”'],
          ['I have … and …', 'I have it on …', 'I have it on … and …'],
        ),
        1,
      ),
    ],
  }),
];
