// Đề Tiếng Anh lớp 4 học kì 1 — sách Global Success 4 (Unit 1–10; giữa kì: Unit 1–5). 40 phút.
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

const GIUA = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };
const CUOI = { 0: 'PART A. LISTENING (3 points)', 3: 'PART B. READING (3 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const G = { lop: 4, units: 'Unit 1–5', thoiGian: 40, phan: GIUA } as const;
const C = { lop: 4, units: 'Unit 1–10', thoiGian: 40, phan: CUOI } as const;

export const DE_TA_L4_HK1: RawPhieu[] = [
  // ───────────────────────────── GIỮA HỌC KÌ 1 (Unit 1–5) ─────────────────────────────
  deTA({
    ...G,
    ki: 'giua-hk1',
    so: 1,
    mota: 'Đề giữa học kì 1 Tiếng Anh 4 Global Success (Unit 1–5): nghe chọn tranh, nghe nối quốc gia, nghe khoanh, nghe điền; đọc nối câu hỏi, chọn đáp án, đọc đoạn đúng sai; viết từ theo tranh, sắp xếp câu, điền từ.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'F: What time do you get up, Nam?',
            "M: I get up at six o'clock.",
            "F: Six o'clock? That's early!",
            'K: Number two.',
            'M: Can you ride a horse, Linh?',
            "F: No, I can't. But I can ride a bike.",
            'K: Number three.',
            'F: What time do you go to bed, Ben?',
            "M: I go to bed at nine o'clock.",
            'K: Number four.',
            'M: What time is it, Mary?',
            "F: It's eleven o'clock.",
          ),
          ...chonTranh('1. Nam gets up at …', ['five', 'six', 'seven'], 1),
          ...chonTranh('2. What can Linh ride?', ['horse', 'bike', 'car'], 1),
          ...chonTranh('3. Ben goes to bed at …', ['eight', 'ten', 'nine'], 2),
          ...chonTranh('4. What time is it?', ['eleven', 'twelve', 'ten'], 0),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. Where are they from?',
            "F: Hello. My name's Mary. I'm from America.",
            "M: Hi, Mary. I'm Bill. I'm from Australia.",
            "F: This is my friend Lucy. She's from Britain.",
            "M: And this is Tom. He's from Singapore.",
          ),
          noi(['1. Mary', '2. Bill', '3. Lucy', '4. Tom'], ['a. Singapore', 'b. America', 'c. Britain', 'd. Australia'], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "M: When's your birthday, Linh?",
            "F: It's in April.",
            "M: April? My birthday's in April too!",
            'K: Number two.',
            'F: What day is it today, Nam?',
            "M: It's Wednesday.",
            'F: Not Tuesday?',
            "M: No. It's Wednesday.",
            'K: Number three.',
            'F: What do you do on Saturdays, Ben?',
            'M: I do housework. And you?',
            'F: I listen to music.',
            'K: Number four.',
            'M: Would you like some chips, Mary?',
            'F: No, thanks. I want some grapes.',
          ),
          text(`1. Linh's birthday is in ${ch('April', ['March', 'May'], 2)}.`),
          text(`2. Today is ${ch('Wednesday', ['Tuesday', 'Thursday'], 0)}.`),
          text(`3. Ben: On Saturdays, I ${ch('do housework', ['listen to music', 'study at school'], 1)}.`),
          text(`4. Mary wants some ${ch('grapes', ['chips', 'jam'], 2)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "F: Hi. I'm Mai. I'm from Viet Nam. Where are you from?",
            "M: Hello, Mai. My name's Tom. I'm from Australia.",
            'F: What time do you get up, Tom?',
            'M: I get up at six fifteen.',
            'F: Can you play the guitar?',
            'M: Yes, I can.',
          ),
          text(`1. Mai is from ${dien('Viet Nam|Vietnam')}.`),
          text(`2. Tom is from ${dien('Australia')}.`),
          text(`3. Tom gets up at six ${dien('fifteen')}.`),
          text(`4. Tom can play the ${dien('guitar')}.`),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ['1. Where are you from?', '2. What time do you go to school?', "3. When's your birthday?", '4. Can you roller skate?'],
            ['a. Yes, I can.', "b. I'm from Malaysia.", "c. It's in February.", 'd. I go to school at six forty-five.'],
            [1, 3, 2, 0],
          ),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          mc("1. What ___ is it today? – It's Friday.", ['time', 'day', 'month'], 1),
          mc('2. What do you want to ___? – I want some lemonade.', ['eat', 'do', 'drink'], 2),
          mc('3. She ___ ride a horse, but she can ride a bike.', ["can't", 'can', 'is'], 0),
          mc("4. I get up ___ six o'clock.", ['in', 'on', 'at'], 2),
        ],
        1,
      ),
      B(
        '7. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hi, I'm Lucy. I'm from Britain. My birthday is in January. I get up at six thirty and I go to school at seven fifteen. On Saturdays, I do housework with my mother. I can ride a bike, but I can't play the piano.",
            true,
          ),
          text(`1. Lucy is from America. ${ds(false)}`),
          text(`2. Her birthday is in January. ${ds(true)}`),
          text(`3. She goes to school at seven fifteen. ${ds(true)}`),
          text(`4. She can play the piano. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '8. Look and write. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('horse'), word: `ride a ${dien('horse')}` },
              { img: anh('bike'), word: `ride a ${dien('bike')}` },
              { img: anh('juice'), word: `some ${dien('juice')}` },
              { img: anh('six'), word: `${dien('six')} o'clock` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['from', 'are', 'Where', 'you', '?'], 'Where are you from?'),
          xep(2, ['at', 'I', 'go to bed', "nine o'clock", '.'], "I go to bed at nine o'clock."),
          xep(3, ['birthday', "When's", 'your', '?'], "When's your birthday?|When is your birthday?"),
          xep(4, ['can', 'swim', 'My brother', '.'], 'My brother can swim.'),
        ],
        1,
      ),
      B(
        '10. Read and complete. Use the words in the box. (1 point)',
        [
          text('Box: America · seven · Sundays · cook · March', true),
          text(`1. Hi. I'm Mary. I'm from ${dien('America')}.`),
          text(`2. My birthday is in ${dien('March')}.`),
          text(`3. I go to school at ${dien('seven')} o'clock.`),
          text(`4. I can ${dien('cook')}, but I can't swim.`),
        ],
        1,
      ),
    ],
  }),
  deTA({
    ...G,
    ki: 'giua-hk1',
    so: 2,
    mota: 'Đề giữa học kì 1 Tiếng Anh 4 Global Success (Unit 1–5): nghe chọn đáp án, nghe chọn tranh, nghe đúng sai, nghe điền; đọc chọn câu trả lời, điền hội thoại, đọc đoạn trả lời; viết sắp xếp chữ cái, sắp xếp câu, trả lời theo gợi ý.',
    bai: [
      B(
        '1. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'M: What time is it, Mary?',
            "F: It's two thirty.",
            "M: Two thirty? Let's go!",
            'K: Number two.',
            "F: My birthday is in February. When's your birthday, Bill?",
            "M: It's in May.",
            'K: Number three.',
            "M: Look at that girl. Where's she from?",
            "F: She's from Thailand.",
            'K: Number four.',
            'F: Can you play the piano, Nam?',
            "M: No, I can't. But I can play the guitar.",
          ),
          mc('1. What time is it?', ['2:15', '2:30', '2:45'], 1),
          mc("2. When is Bill's birthday?", ['February', 'March', 'May'], 2),
          mc('3. Where is the girl from?', ['Thailand', 'Singapore', 'Malaysia'], 0),
          mc('4. What can Nam play?', ['the piano', 'the guitar', 'football'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'F: What time do you have breakfast, Ben?',
            "M: I have breakfast at six o'clock.",
            'K: Number two.',
            'F: Can your sister ride a horse, Tom?',
            "M: No, she can't, but she can ride a bike.",
            'K: Number three.',
            'M: What time is it?',
            "F: It's twelve o'clock.",
            'K: Number four.',
            'M: Would you like some chicken, Linh?',
            'F: No, thanks.',
            'M: What do you want to eat?',
            'F: I want some rice.',
          ),
          ...chonTranh('1. Ben has breakfast at …', ['six', 'seven', 'eight'], 0),
          ...chonTranh("2. What can Tom's sister ride?", ['car', 'horse', 'bike'], 2),
          ...chonTranh('3. What time is it?', ['ten', 'twelve', 'eleven'], 1),
          ...chonTranh('4. What does Linh want to eat?', ['chicken', 'egg', 'rice'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            "M: Hello. I'm Nam. I'm from Viet Nam. I get up at five forty-five. On Sundays, I listen to music. My birthday is in January. I can swim, but I can't roller skate.",
          ),
          text(`1. Nam gets up at five forty-five. ${ds(true)}`),
          text(`2. On Sundays, he does housework. ${ds(false)}`),
          text(`3. His birthday is in February. ${ds(false)}`),
          text(`4. He can swim. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: What day is it today, Ben?',
            "M: It's Thursday.",
            'F: What do you do on Thursdays?',
            'M: I study at school. And on Saturdays, I do housework.',
            'F: What time do you go to bed?',
            'M: At nine thirty.',
          ),
          text(`1. Today is ${dien('Thursday')}.`),
          text(`2. On Thursdays, Ben studies at ${dien('school')}.`),
          text(`3. On Saturdays, he does ${dien('housework')}.`),
          text(`4. He goes to bed at nine ${dien('thirty')}.`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          mc("1. Where's he from?", ["He's from Australia.", "He's nine.", 'He can swim.'], 0),
          mc('2. Would you like some grapes?', ['Yes, I can.', 'Yes, please.', "It's in May."], 1),
          mc('3. What do you do on Fridays?', ["It's Friday.", "At six o'clock.", 'I study at school.'], 2),
          mc('4. Can she cook?', ["No, she isn't.", 'Yes, she can.', 'Yes, I do.'], 1),
        ],
        1,
      ),
      B(
        '6. Read and complete the conversation. Use the words in the box. (1 point)',
        [
          text('Box: from · time · want · Can', true),
          text(`A: Hi, I'm Mai. Where are you ${dien('from')}?  –  B: I'm from Malaysia.`),
          text(`A: What ${dien('time')} do you get up?  –  B: At six o'clock.`),
          text(`A: What do you ${dien('want')} to eat?  –  B: Some chips, please.`),
          text(`A: ${dien('Can')} you dance?  –  B: Yes, I can.`),
        ],
        1,
      ),
      B(
        '7. Read and choose the correct answer. (1 point)',
        [
          text(
            "Hi, I'm Ben. I'm from Australia. My friend Linh is from Viet Nam. Her birthday is in April. At her birthday party, she wants some jam and lemonade. Linh can sing and dance, but she can't play the guitar. I can play the guitar.",
            true,
          ),
          mc('1. Where is Ben from?', ['Viet Nam', 'Australia', 'Britain'], 1),
          mc("2. When is Linh's birthday?", ['in April', 'in May', 'in March'], 0),
          mc('3. What does Linh want to drink?', ['jam', 'water', 'lemonade'], 2),
          mc('4. Who can play the guitar?', ['Linh', 'Ben', 'Linh and Ben'], 1),
        ],
        1,
      ),
      B(
        '8. Reorder the letters to make words. (1 point)',
        [
          text(`1. r – h – a – m – c  →  ${dien('March')}`),
          text(`2. p – a – n – a – j  →  ${dien('Japan')}`),
          text(`3. e – s – d – t – u – y – a  →  ${dien('Tuesday')}`),
          text(`4. k – o – c – o  →  ${dien('cook')}`),
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['Thailand', 'from', "She's", '.'], "She's from Thailand.|She is from Thailand."),
          xep(2, ['you', 'What time', 'get up', 'do', '?'], 'What time do you get up?'),
          xep(3, ['some', 'want', 'I', 'grapes', '.'], 'I want some grapes.'),
          xep(4, ["can't", 'He', 'the piano', 'play', '.'], "He can't play the piano.|He cannot play the piano."),
        ],
        1,
      ),
      B(
        '10. Look and answer the questions. (1 point)',
        [
          text(`1. What time is it? (7:45)  →  ${dien("It's seven forty-five.|It is seven forty-five.|It's 7:45.|It is 7:45.")}`),
          text(`2. Where are you from? (Viet Nam)  →  ${dien("I'm from Viet Nam.|I am from Viet Nam.|I'm from Vietnam.|I am from Vietnam.")}`),
          text(`3. When's your birthday? (February)  →  ${dien("It's in February.|It is in February.|My birthday is in February.|My birthday's in February.")}`),
          text(`4. Can you ride a horse? (No)  →  ${dien("No, I can't.|No, I cannot.")}`),
        ],
        1,
      ),
    ],
  }),
  deTA({
    ...G,
    ki: 'giua-hk1',
    so: 3,
    mota: 'Đề giữa học kì 1 Tiếng Anh 4 Global Success (Unit 1–5): nghe nối giờ, nghe khoanh, nghe chọn tranh, nghe đúng sai; đọc chọn từ, nối câu, đọc đoạn điền; viết chữ còn thiếu, sắp xếp câu, viết câu theo gợi ý.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            "K: Listen and match. What time does Minh do these things?",
            "M: Hi, I'm Minh. I get up at six o'clock. I have breakfast at six thirty. I go to school at six forty-five. And I go to bed at nine fifteen.",
          ),
          noi(['1. get up', '2. have breakfast', '3. go to school', '4. go to bed'], ['a. 9:15', 'b. 6:30', 'c. 6:00', 'd. 6:45'], [2, 1, 3, 0]),
        ],
        1,
      ),
      B(
        '2. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "F: When's your birthday, Tom?",
            "M: It's in February.",
            'F: Oh, my birthday is in March.',
            'K: Number two.',
            'M: What do you want to drink, Lucy?',
            'F: I want some lemonade.',
            'M: Lemonade? Me too.',
            'K: Number three.',
            'F: Can your brother cook, Bill?',
            "M: No, he can't, but he can draw.",
            'K: Number four.',
            'M: Where are you from, Lucy?',
            "F: I'm from Britain. And my friend Ben is from Australia.",
          ),
          text(`1. Tom's birthday is in ${ch('February', ['March', 'January'], 0)}.`),
          text(`2. Lucy wants some ${ch('lemonade', ['water', 'juice'], 2)}.`),
          text(`3. Bill's brother can ${ch('draw', ['cook', 'swim'], 1)}.`),
          text(`4. Lucy is from ${ch('Britain', ['America', 'Australia'], 2)}.`),
        ],
        1,
      ),
      B(
        '3. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: What time do you get up, Mai?',
            "F: I get up at five o'clock.",
            'M: Five? Wow!',
            'K: Number two.',
            'F: Would you like some meat, Nam?',
            'M: No, thanks. I want some eggs.',
            'K: Number three.',
            'F: Can you ride a horse, Ben?',
            "M: Yes, I can. But I can't ride a bike.",
            'K: Number four.',
            'M: What time is it?',
            "F: It's ten o'clock.",
          ),
          ...chonTranh('1. Mai gets up at …', ['four', 'five', 'six'], 1),
          ...chonTranh('2. What does Nam want?', ['meat', 'chicken', 'egg'], 2),
          ...chonTranh('3. What can Ben ride?', ['horse', 'bike', 'motorbike'], 0),
          ...chonTranh('4. What time is it?', ['ten', 'two', 'eight'], 0),
        ],
        1,
      ),
      B(
        '4. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Hello, Bill. Where are you from?',
            "M: I'm from America.",
            'F: Can you swim?',
            'M: Yes, I can. And I can roller skate too.',
            'F: What do you do on Sundays?',
            'M: I listen to music.',
          ),
          text(`1. Bill is from Australia. ${ds(false)}`),
          text(`2. Bill can swim. ${ds(true)}`),
          text(`3. Bill can't roller skate. ${ds(false)}`),
          text(`4. On Sundays, Bill listens to music. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct word. (1 point)',
        [
          mc("1. Where ___ she from? – She's from Japan.", ['is', 'are', 'am'], 0),
          mc('2. I listen ___ music on Sundays.', ['at', 'in', 'to'], 2),
          mc('3. My birthday is ___ April.', ['on', 'in', 'at'], 1),
          mc("4. ___ you play the guitar? – No, I can't.", ['Are', 'Do', 'Can'], 2),
        ],
        1,
      ),
      B(
        '6. Read and match. (1 point)',
        [
          noi(
            ['1. What day is it today?', '2. What do you want to eat?', "3. Where's he from?", '4. What time is it?'],
            ["a. He's from Singapore.", "b. It's four forty-five.", "c. It's Tuesday.", 'd. I want some chips.'],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '7. Read and complete. Write ONE word. (1 point)',
        [
          text(
            "Hello, I'm Linh. I'm from Viet Nam. My best friend is Mary. She is from America. Mary's birthday is in March. At her birthday party, we have grapes and chips, and we drink lemonade. Mary can play the piano. I can't play the piano, but I can sing.",
            true,
          ),
          text(`1. Mary is from ${dien('America')}.`),
          text(`2. Mary's birthday is in ${dien('March')}.`),
          text(`3. At the party, they drink ${dien('lemonade')}.`),
          text(`4. Linh can't play the piano, but she can ${dien('sing')}.`),
        ],
        1,
      ),
      B(
        '8. Write the missing letters. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { word: `W${dien('e')}dnesday` },
              { word: `Feb${dien('r')}uary` },
              { word: `Austr${dien('a')}lia` },
              { word: `g${dien('u')}itar` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['do', 'What', 'you', 'on Saturdays', 'do', '?'], 'What do you do on Saturdays?'),
          xep(2, ['have breakfast', 'I', 'at', 'six thirty', '.'], 'I have breakfast at six thirty.'),
          xep(3, ['is', 'My birthday', 'January', 'in', '.'], 'My birthday is in January.'),
          xep(4, ['ride', 'Can', 'a bike', 'you', '?'], 'Can you ride a bike?'),
        ],
        1,
      ),
      B(
        '10. Write sentences. Use the words given. (1 point)',
        [
          text(`1. Mai / from / Viet Nam  →  ${dien("Mai is from Viet Nam.|Mai's from Viet Nam.|Mai is from Vietnam.|Mai's from Vietnam.")}`),
          text(`2. I / get up / six o'clock  →  ${dien("I get up at six o'clock.")}`),
          text(`3. He / can / cook / but / can't / swim  →  ${dien("He can cook, but he can't swim.|He can cook but he can't swim.|He can cook, but he cannot swim.|He can cook but he cannot swim.|He can cook, but can't swim.|He can cook but can't swim.|He can cook, but cannot swim.|He can cook but cannot swim.")}`),
          text(`4. I / want / some / water  →  ${dien('I want some water.')}`),
        ],
        1,
      ),
    ],
  }),
  deTA({
    ...G,
    ki: 'giua-hk1',
    so: 4,
    mota: 'Đề giữa học kì 1 Tiếng Anh 4 Global Success (Unit 1–5): nghe chọn giờ, nghe nối ngày sinh, nghe khoanh, nghe điền; đọc đoạn đúng sai, nối câu, chọn từ khác loại; viết sắp xếp chữ cái, sắp xếp câu, trả lời theo gợi ý.',
    bai: [
      B(
        '1. Listen and choose the correct time. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct time.',
            'K: Number one.',
            'F: What time is it, Bill?',
            "M: It's four fifteen.",
            'F: Four fifteen? Oh, no!',
            'K: Number two.',
            'M: What time do you go to bed, Linh?',
            "F: At nine o'clock.",
            "M: I go to bed at ten o'clock.",
            'K: Number three.',
            'F: What time do you have breakfast, Tom?',
            'M: I have breakfast at six forty-five.',
            'K: Number four.',
            'M: What time do you go to school, Mai?',
            'F: At seven fifteen.',
          ),
          mc('1. It is …', ['4:15', '4:30', '4:45'], 0),
          mc('2. Linh goes to bed at …', ['10:00', '9:00', '9:30'], 1),
          mc('3. Tom has breakfast at …', ['6:15', '6:30', '6:45'], 2),
          mc('4. Mai goes to school at …', ['7:45', '6:15', '7:15'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. When are their birthdays?',
            'F: Hi, I am Mary. My birthday is in May.',
            'M: I am Nam. My birthday is in January.',
            'F: I am Linh. My birthday is in March.',
            'M: I am Bill. My birthday is in April.',
          ),
          noi(['1. Mary', '2. Nam', '3. Linh', '4. Bill'], ['a. March', 'b. April', 'c. May', 'd. January'], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: What do you do on Sundays, Lucy?',
            'F: I do housework.',
            'M: Do you listen to music?',
            "F: No, I don't.",
            'K: Number two.',
            'F: Can you roller skate, Ben?',
            "M: No, I can't. But I can ride a bike.",
            'K: Number three.',
            "M: Where's your friend from, Mai?",
            "F: She's from Malaysia.",
            'K: Number four.',
            'F: What do you want to eat, Tom?',
            'M: I want some chips.',
            'F: Would you like some grapes?',
            'M: No, thanks.',
          ),
          text(`1. On Sundays, Lucy ${ch('does housework', ['listens to music'], 0)}.`),
          text(`2. Ben can ${ch('ride a bike', ['roller skate'], 1)}.`),
          text(`3. Mai's friend is from ${ch('Malaysia', ['Singapore', 'Thailand'], 1)}.`),
          text(`4. Tom wants some ${ch('chips', ['grapes', 'jam'], 2)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "M: Hello. I'm Ben. I'm from Britain.",
            "F: Hi, Ben. I'm Mai. What day is it today?",
            "M: It's Monday. I study at school on Mondays.",
            'F: Can you play the piano, Ben?',
            'M: Yes, I can. I can play the guitar too.',
          ),
          text(`1. Ben is from ${dien('Britain')}.`),
          text(`2. Today is ${dien('Monday')}.`),
          text(`3. Ben studies at ${dien('school')} on Mondays.`),
          text(`4. Ben can play the ${dien('piano')} and the guitar.`),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hi. My name is Tom. I'm from Australia. I get up at six o'clock and I go to school at seven o'clock. On Saturdays and Sundays, I don't go to school. I listen to music and I do housework with my mother. I can cook, but I can't swim.",
            true,
          ),
          text(`1. Tom is from Britain. ${ds(false)}`),
          text(`2. He goes to school at seven o'clock. ${ds(true)}`),
          text(`3. On Sundays, he goes to school. ${ds(false)}`),
          text(`4. He can cook. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '6. Read and match. (1 point)',
        [
          noi(
            ['1. Can your sister swim?', '2. Where is Ben from?', '3. What time do you go to bed?', '4. Would you like some lemonade?'],
            ['a. Yes, please.', 'b. I go to bed at nine thirty.', "c. No, she can't, but she can dance.", "d. He's from Britain."],
            [2, 3, 1, 0],
          ),
        ],
        1,
      ),
      B(
        '7. Choose the odd one out. (1 point)',
        [
          mc('1.', ['Monday', 'March', 'Friday', 'Sunday'], 1),
          mc('2.', ['chips', 'grapes', 'jam', 'Japan'], 3),
          mc('3.', ['lemonade', 'cook', 'swim', 'dance'], 0),
          mc('4.', ['thirty', 'fifteen', 'Malaysia', 'forty-five'], 2),
        ],
        1,
      ),
      B(
        '8. Reorder the letters to make words. (1 point)',
        [
          text(`1. y – a – d – r – f – i  →  ${dien('Friday')}`),
          text(`2. n – a – l – h – t – a – i – d  →  ${dien('Thailand')}`),
          text(`3. p – s – h – c – i  →  ${dien('chips')}`),
          text(`4. o – n – i – p – a  →  ${dien('piano')}`),
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['he', "Where's", 'from', '?'], "Where's he from?|Where is he from?"),
          xep(2, ['to school', 'go', 'I', 'at', "seven o'clock", '.'], "I go to school at seven o'clock."),
          xep(3, ['you', 'What', 'do', 'want', 'to drink', '?'], 'What do you want to drink?'),
          xep(4, ['can', 'My sister', 'roller skate', '.'], 'My sister can roller skate.'),
        ],
        1,
      ),
      B(
        '10. Look and answer the questions. (1 point)',
        [
          text(`1. What day is it today? (Saturday)  →  ${dien("It's Saturday.|It is Saturday.|Today is Saturday.")}`),
          text(`2. What time do you get up? (6:15)  →  ${dien('I get up at six fifteen.|I get up at 6:15.')}`),
          text(`3. Where's she from? (Japan)  →  ${dien("She's from Japan.|She is from Japan.")}`),
          text(`4. Can he play the guitar? (Yes)  →  ${dien('Yes, he can.')}`),
        ],
        1,
      ),
    ],
  }),
  deTA({
    ...G,
    ki: 'giua-hk1',
    so: 5,
    mota: 'Đề giữa học kì 1 Tiếng Anh 4 Global Success (Unit 1–5): nghe chọn tranh, nghe chọn đáp án, nghe nối khả năng, nghe điền; đọc chọn từ điền hội thoại, đọc đoạn chọn đáp án, điền giới từ; viết từ theo tranh, sắp xếp câu, viết câu hỏi.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'F: What time is it, Nam?',
            "M: It's three o'clock.",
            'K: Number two.',
            'M: What do you want to eat, Lucy?',
            'F: I want some chicken.',
            'M: Some eggs?',
            'F: No, thanks.',
            'K: Number three.',
            'F: Can your brother ride a bike, Bill?',
            "M: No, he can't. But he can ride a horse.",
            'K: Number four.',
            "F: What time do you go to bed, Tom? At eight o'clock?",
            "M: No. I go to bed at ten o'clock.",
          ),
          ...chonTranh('1. What time is it?', ['two', 'three', 'four'], 1),
          ...chonTranh('2. What does Lucy want to eat?', ['egg', 'meat', 'chicken'], 2),
          ...chonTranh("3. What can Bill's brother ride?", ['bike', 'horse', 'car'], 1),
          ...chonTranh('4. Tom goes to bed at …', ['ten', 'nine', 'eight'], 0),
        ],
        1,
      ),
      B(
        '2. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            "M: Who's that boy? Where's he from?",
            "F: He's from Singapore.",
            'K: Number two.',
            "F: Hi, I'm Lucy. I'm from Britain. Where are you from?",
            "M: I'm from America.",
            'K: Number three.',
            "M: Look at that girl. Where's she from?",
            "F: She's from Japan.",
            'K: Number four.',
            "M: When's your birthday, Linh?",
            "F: It's in April.",
            'M: My birthday is in May.',
          ),
          mc('1. Where is the boy from?', ['Malaysia', 'Thailand', 'Singapore'], 2),
          mc("2. Lucy is from Britain. Where is the boy from?", ['Britain', 'America', 'Australia'], 1),
          mc('3. Where is the girl from?', ['Japan', 'Australia', 'Viet Nam'], 0),
          mc("4. When is Linh's birthday?", ['in March', 'in April', 'in May'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What can they do?',
            "M: Hi, I'm Tom. I can play the guitar.",
            "F: I'm Mary. I can't swim, but I can cook.",
            "M: I'm Nam. I can roller skate.",
            "F: I'm Linh. I can play the piano.",
          ),
          noi(['1. Tom', '2. Mary', '3. Nam', '4. Linh'], ['a. cook', 'b. play the guitar', 'c. play the piano', 'd. roller skate'], [1, 0, 3, 2]),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: What do you do on Saturdays, Nam?',
            'M: I do housework. What about you?',
            'F: I listen to music. What time do you get up on Saturdays?',
            'M: At seven thirty. What day is it today?',
            "F: It's Friday.",
          ),
          text(`1. Nam does ${dien('housework')} on Saturdays.`),
          text(`2. The girl listens to ${dien('music')} on Saturdays.`),
          text(`3. Nam gets up at seven ${dien('thirty')} on Saturdays.`),
          text(`4. Today is ${dien('Friday')}.`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          mc("1. A: ___ is she from?  B: She's from Australia.", ['What', 'Where', 'When'], 1),
          mc("2. A: What time ___ it?  B: It's five o'clock.", ['is', 'are', 'do'], 0),
          mc('3. A: What do you want to drink?  B: I want some ___.', ['chips', 'grapes', 'water'], 2),
          mc('4. A: Can he ride a horse?  B: No, he ___.', ['can', "can't", "isn't"], 1),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text(
            "This is my friend Ben. He is from Australia. His birthday is in February. Ben gets up at six o'clock every day. On Sundays, he listens to music. Ben can ride a horse, but he can't roller skate.",
            true,
          ),
          mc('1. Where is Ben from?', ['Britain', 'America', 'Australia'], 2),
          mc("2. When is Ben's birthday?", ['in February', 'in January', 'in March'], 0),
          mc('3. What does Ben do on Sundays?', ['He does housework.', 'He listens to music.', 'He studies at school.'], 1),
          mc('4. What can Ben do?', ['ride a horse', 'roller skate', 'play the piano'], 0),
        ],
        1,
      ),
      B(
        '7. Read and complete. Use the words in the box. (1 point)',
        [
          text('Box: at · in · on · from', true),
          text(`1. I'm ${dien('from')} Thailand.`),
          text(`2. My birthday is ${dien('in')} May.`),
          text(`3. I get up ${dien('at')} six thirty.`),
          text(`4. I listen to music ${dien('on')} Sundays.`),
        ],
        1,
      ),
      B(
        '8. Look and write. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('twelve'), word: `${dien('twelve')} o'clock` },
              { img: anh('school'), word: `study at ${dien('school')}` },
              { img: anh('rice'), word: `some ${dien('rice')}` },
              { img: anh('four'), word: `${dien('four')} fifteen` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['is', 'What', 'it', 'time', '?'], 'What time is it?'),
          xep(2, ['from', "I'm", 'Singapore', '.'], "I'm from Singapore.|I am from Singapore."),
          xep(3, ['on Sundays', 'I', 'housework', 'do', '.'], 'I do housework on Sundays.|On Sundays, I do housework.|On Sundays I do housework.'),
          xep(4, ['some', 'like', 'Would', 'you', 'chips', '?'], 'Would you like some chips?'),
        ],
        1,
      ),
      B(
        '10. Read the answers and write the questions. (1 point)',
        [
          text(`1. ${dien('Where are you from?')}  –  I'm from Malaysia.`),
          text(`2. ${dien("When's your birthday?|When is your birthday?")}  –  It's in January.`),
          text(`3. ${dien('What time do you get up?')}  –  I get up at six o'clock.`),
          text(`4. ${dien('Can you swim?')}  –  Yes, I can. I can swim.`),
        ],
        1,
      ),
    ],
  }),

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
