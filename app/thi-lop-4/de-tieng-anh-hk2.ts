// Đề Tiếng Anh lớp 4 học kì 2 — sách Global Success 4 (Unit 11–20; giữa kì: Unit 11–15). 40 phút.
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// Đã đối chiếu sách (VietJack, 12/2026) — tên Unit, từ vựng, mẫu câu Lesson 1–2:
//   Unit 11 My home — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-11-lop-4.jsp, lesson-1/2-unit-11-lop-4.jsp
//     Where do you live? – I live in / at … Street. What's the street like? – It's a busy / quiet / noisy / big street.
//   Unit 12 Jobs — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-12-lop-4.jsp, lesson-1/2-unit-12-lop-4.jsp
//     What does he / she do? – He's a policeman. Where does she work? – She works at a nursing home / hospital / factory / farm.
//   Unit 13 Appearance — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-13-lop-4.jsp, lesson-1/2-unit-13-lop-4.jsp
//     What does he look like? – He's tall / short / slim / big. – She has long hair / short hair / a round face / big eyes.
//   Unit 14 Daily activities — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-14-lop-4.jsp, lesson-1/2-unit-14-lop-4.jsp
//     When do you watch TV? – I watch TV in the evening. What do you do in the morning? – I wash the clothes / clean the floor…
//   Unit 15 My family's weekends — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-15-lop-4.jsp, lesson-1/2-unit-15-lop-4.jsp
//     Where does he go on Saturdays? – He goes to the sports centre. What does she do on Sundays? – She does yoga.
//   Unit 16 Weather — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-16-lop-4.jsp, lesson-1/2-unit-16-lop-4.jsp
//     What was the weather like yesterday? – It was sunny. Do you want to go to the water park? – Great! Let's go. / Sorry, I can't.
//   Unit 17 In the city — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-17-lop-4.jsp, lesson-1/2-unit-17-lop-4.jsp
//     What does it say? – It says "turn left". How can I get to the bookshop? – Go straight / Turn right / Turn round.
//   Unit 18 At the shopping centre — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-18-lop-4.jsp, lesson-1/2-unit-18-lop-4.jsp
//     Where's the bookshop? – It's near / opposite / behind / between … How much is the skirt? – It's … thousand dong.
//   Unit 19 The animal world — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-19-lop-4.jsp, lesson-1/2-unit-19-lop-4.jsp
//     What are these animals? – They're giraffes. Why do you like lions? – Because they roar loudly.
//   Unit 20 At summer camp — https://vietjack.com/tieng-anh-4-moi/tu-vung-unit-20-lop-4.jsp, lesson-1/2-unit-20-lop-4.jsp
//     What's he doing? – He's putting up a tent. What are they doing? – They're playing tug of war.
import type { RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';

const PHAN_GIUA = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };
const PHAN_CUOI = { 0: 'PART A. LISTENING (3 points)', 3: 'PART B. READING (3 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const GIUA = { lop: 4, ki: 'giua-hk2' as const, units: 'Unit 11–15', thoiGian: 40, phan: PHAN_GIUA };
const CUOI = { lop: 4, ki: 'cuoi-hk2' as const, units: 'Unit 11–20', thoiGian: 40, phan: PHAN_CUOI };

export const DE_TA_L4_HK2: RawPhieu[] = [
  // ───────────────────────── GIỮA HỌC KÌ 2 ─────────────────────────
  deTA({
    ...GIUA,
    so: 1,
    mota: 'Đề giữa học kì 2 Tiếng Anh 4 Global Success (Unit 11–15): nghe chọn tranh, nghe nối, nghe khoanh, nghe điền; đọc nối câu hỏi – trả lời, đọc đoạn đúng sai, chọn từ đúng; viết từ theo tranh, sắp xếp câu, điền từ.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'M: This is my father.',
            'F: What does he do?',
            "M: He's a farmer.",
            'K: Number two.',
            'F: My mother is a nurse.',
            'M: Where does she work?',
            'F: She works at a hospital.',
            'K: Number three.',
            'M: Where does your brother go on Saturdays?',
            'F: He goes to the swimming pool.',
            'K: Number four.',
            'F: What does your uncle do, Tom?',
            "M: He's a policeman.",
          ),
          ...chonTranh('1.', ['worker', 'farmer', 'nurse'], 1),
          ...chonTranh('2.', ['factory', 'farm', 'hospital'], 2),
          ...chonTranh('3.', ['swimming pool', 'cinema', 'supermarket'], 0),
          ...chonTranh('4.', ['nurse', 'police officer', 'worker'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What do they look like?',
            'F: Hi. I am Mai. This is my grandmother. She has short hair.',
            'M: Is that your father, Mai?',
            "F: Yes, it is. He's tall.",
            'M: What does your sister look like?',
            'F: She has long hair. And my brother is slim.',
          ),
          noi(['1. grandmother', '2. father', '3. sister', '4. brother'], ['a. tall', 'b. slim', 'c. short hair', 'd. long hair'], [2, 0, 3, 1]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: Where do you live, Linh?',
            'F: I live in Quang Trung Street.',
            'K: Number two.',
            "F: What's your village like, Nam?",
            "M: It's a quiet village.",
            'K: Number three.',
            'M: When do you watch TV, Mai?',
            'F: I watch TV in the evening.',
            'K: Number four.',
            'F: What do you do in the afternoon, Ben?',
            'M: I clean the floor.',
          ),
          text(`1. Linh lives in ${ch('Quang Trung Street', ['Tran Phu Street'], 1)}.`),
          text(`2. Nam's village is ${ch('quiet', ['noisy'], 0)}.`),
          text(`3. Mai watches TV ${ch('in the evening', ['in the morning', 'at noon'], 2)}.`),
          text(`4. Ben ${ch('cleans the floor', ['washes the dishes'], 1)} in the afternoon.`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: Hi, Tom. What does your mother do?',
            "M: She's a nurse.",
            'F: Where does she work?',
            'M: She works at a nursing home.',
            'F: What does she look like?',
            "M: She's slim. She has long hair.",
          ),
          text(`1. Tom's mother is a ${dien('nurse')}.`),
          text(`2. She works at a ${dien('nursing home')}.`),
          text(`3. She is ${dien('slim')}.`),
          text(`4. She has ${dien('long')} hair.`),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ['1. Where do you live?', '2. What does your sister do?', '3. What does your father look like?', '4. Where does your mother go on Sundays?'],
            ['a. She goes to the shopping centre.', 'b. I live at 25 Hai Ba Trung Street.', "c. She's an office worker.", "d. He's tall and slim."],
            [1, 2, 3, 0],
          ),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hi, I'm Minh. I live in a small village. It's a quiet village. My father is a farmer. He works at a farm. My mother is a worker. She works at a factory. On Saturdays, my family goes to the cinema.",
            true,
          ),
          text(`1. Minh lives in a city. ${ds(false)}`),
          text(`2. His village is quiet. ${ds(true)}`),
          text(`3. His mother works at a farm. ${ds(false)}`),
          text(`4. His family goes to the cinema on Saturdays. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Read and choose the correct answer. (1 point)',
        [
          mc('1. What ___ your brother do?', ['do', 'does', 'is'], 1),
          mc('2. My sister ___ long hair.', ['have', 'is', 'has'], 2),
          mc('3. I wash the dishes ___ the evening.', ['in', 'at', 'on'], 0),
          mc('4. He goes to the sports centre ___ Saturdays.', ['in', 'at', 'on'], 2),
        ],
        1,
      ),
      B(
        '8. Look and write the words. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('factory'), word: `f${dien('actory')}` },
              { img: anh('hospital'), word: `h${dien('ospital')}` },
              { img: anh('farmer'), word: `f${dien('armer')}` },
              { img: anh('cinema'), word: `c${dien('inema')}` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['does', 'your', 'What', 'father', 'do', '?'], 'What does your father do?'),
          xep(2, ['works', 'He', 'a', 'at', 'factory', '.'], 'He works at a factory.'),
          xep(3, ['has', 'She', 'a', 'face', 'round', '.'], 'She has a round face.'),
          xep(4, ['do', 'When', 'watch', 'you', 'TV', '?'], 'When do you watch TV?'),
        ],
        1,
      ),
      B(
        '10. Complete the sentences with the words in the box. (1 point)',
        [
          { t: 'lines', items: ['quiet · cooking · yoga · office'], boxed: true },
          text(`1. My uncle is an ${dien('office')} worker.`),
          text(`2. I live in Le Loi Street. It's a ${dien('quiet')} street.`),
          text(`3. In the morning, I help with the ${dien('cooking')}.`),
          text(`4. My mother does ${dien('yoga')} on Sundays.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 2,
    mota: 'Đề giữa học kì 2 Tiếng Anh 4 Global Success (Unit 11–15): nghe chọn câu trả lời, nghe chọn tranh, nghe đúng sai, nghe điền; chọn từ đúng, đọc đoạn trả lời câu hỏi, nối câu; viết câu theo gợi ý, sắp xếp câu, trả lời câu hỏi.',
    bai: [
      B(
        '1. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'F: Where do you live, Bill?',
            'M: I live at nine Hoa Binh Road.',
            'F: Nine Hoa Binh Road?',
            "M: Yes, that's right.",
            'K: Number two.',
            'M: What does your aunt do, Mary?',
            "F: She's an office worker.",
            'K: Number three.',
            'F: What do you do at noon, Nam?',
            'M: I wash the dishes.',
            'F: And in the evening?',
            'M: I watch TV with my family.',
            'K: Number four.',
            'M: What does your sister look like, Lucy?',
            "F: She's tall. She has short hair.",
          ),
          mc('1. Where does Bill live?', ['at 9 Hoa Binh Street', 'at 9 Hoa Binh Road', 'at 5 Hoa Binh Road'], 1),
          mc("2. What does Mary's aunt do?", ['an office worker', 'a nurse', 'an actor'], 0),
          mc('3. What does Nam do at noon?', ['He watches TV.', 'He cleans the floor.', 'He washes the dishes.'], 2),
          mc("4. What does Lucy's sister look like?", ['She is short. She has long hair.', 'She is tall. She has short hair.', 'She is slim. She has big eyes.'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: Where does your father go on Sundays?',
            'F: He goes to the cinema.',
            'K: Number two.',
            'F: Where does your uncle work?',
            'M: He works at a factory.',
            'K: Number three.',
            'M: Who is that man?',
            "F: He's my brother. He's a policeman.",
            'K: Number four.',
            'F: What does your grandfather do?',
            "M: He's a farmer. He works at a farm.",
          ),
          ...chonTranh('1.', ['swimming pool', 'supermarket', 'cinema'], 2),
          ...chonTranh('2.', ['factory', 'hospital', 'school'], 0),
          ...chonTranh('3.', ['worker', 'police officer', 'doctor'], 1),
          ...chonTranh('4.', ['nurse', 'driver', 'farmer'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'M: Hi, Mary. Where do you live?',
            'F: I live in a big city.',
            "M: What's the city like?",
            "F: It's very noisy. My street is busy too.",
            'M: What do you do in the evening?',
            'F: I read books.',
          ),
          text(`1. Mary lives in a village. ${ds(false)}`),
          text(`2. The city is noisy. ${ds(true)}`),
          text(`3. Her street is quiet. ${ds(false)}`),
          text(`4. She reads books in the evening. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'M: Linh, where does your mother go on Saturdays?',
            'F: She goes to the sports centre.',
            'M: What does she do there?',
            'F: She plays tennis.',
            'M: And what does your father do on Sundays?',
            'F: He goes to the shopping centre. Then he watches films.',
          ),
          text(`1. Linh's mother goes to the ${dien('sports centre')} on Saturdays.`),
          text(`2. She plays ${dien('tennis')} there.`),
          text(`3. On Sundays, her father goes to the ${dien('shopping centre')}.`),
          text(`4. Then he watches ${dien('films')}.`),
        ],
        1,
      ),
      B(
        '5. Read and circle the correct words. (1 point)',
        [
          text(`1. He ${ch('works', ['work', 'working'], 2)} at a farm.`),
          text(`2. What does your grandmother ${ch('look', ['looks'], 0)} like?`),
          text(`3. I listen to music ${ch('at', ['in'], 1)} noon.`),
          text(`4. My sister ${ch('has', ['have'], 1)} big eyes.`),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text(
            "My name is Ben. I live at 12 Green Street. It's a busy street. There are four people in my family. My father is a policeman. My mother is a nurse. She works at a hospital. On Sundays, my family goes to the swimming pool.",
            true,
          ),
          mc('1. Where does Ben live?', ['in a village', 'in Green Street', 'in Le Loi Street'], 1),
          mc("2. What's his street like?", ['busy', 'quiet', 'big'], 0),
          mc('3. Where does his mother work?', ['at a factory', 'at a farm', 'at a hospital'], 2),
          mc('4. Where does his family go on Sundays?', ['to the cinema', 'to the swimming pool', 'to the sports centre'], 1),
        ],
        1,
      ),
      B(
        '7. Read and match. (1 point)',
        [
          noi(
            ['1. My father is a farmer.', '2. My aunt is a nurse.', '3. I like watching TV.', '4. My mother goes to the cinema on Saturdays.'],
            ['a. She watches films there.', 'b. He works at a farm.', 'c. I watch TV in the evening.', 'd. She works at a nursing home.'],
            [1, 3, 2, 0],
          ),
        ],
        1,
      ),
      B(
        '8. Use the words to write sentences. (1 point)',
        [
          text(`1. she / a nurse  →  ${dien("She's a nurse.|She is a nurse.")}`),
          text(`2. he / work / at a factory  →  ${dien('He works at a factory.')}`),
          text(`3. she / have / long hair  →  ${dien('She has long hair.')}`),
          text(`4. I / wash / the clothes / in the morning  →  ${dien('I wash the clothes in the morning.')}`),
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['street', 'the', 'like', "What's", '?'], "What's the street like?|What is the street like?"),
          xep(2, ['live', 'I', 'in', 'village', 'a', 'quiet', '.'], 'I live in a quiet village.'),
          xep(3, ['he', 'does', 'Where', 'work', '?'], 'Where does he work?'),
          xep(4, ['goes', 'She', 'to', 'the', 'cinema', 'on Sundays', '.'], 'She goes to the cinema on Sundays.'),
        ],
        1,
      ),
      B(
        '10. Read and answer the questions. (1 point)',
        [
          text(
            "Hello, I'm Nam. My father is an actor. He is tall and slim. He has short hair. In the afternoon, I help with the cooking. In the evening, my family watches TV together.",
            true,
          ),
          text(`1. What does Nam's father do?  ${dien("He's an actor.|He is an actor.|An actor.|Nam's father is an actor.|His father is an actor.")}`),
          text(`2. What does he look like?  ${dien("He's tall and slim.|He is tall and slim.|Tall and slim.|He's tall and slim. He has short hair.|He is tall and slim. He has short hair.|He's tall and slim and he has short hair.|He is tall and slim and he has short hair.")}`),
          text(`3. What does Nam do in the afternoon?  ${dien('He helps with the cooking.|He helps with the cooking in the afternoon.|Nam helps with the cooking.|Nam helps with the cooking in the afternoon.|In the afternoon, he helps with the cooking.|Help with the cooking.|Helps with the cooking.')}`),
          text(`4. When does Nam's family watch TV?  ${dien("In the evening.|They watch TV in the evening.|They watch TV together in the evening.|Nam's family watches TV in the evening.|His family watches TV in the evening.")}`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 3,
    mota: 'Đề giữa học kì 2 Tiếng Anh 4 Global Success (Unit 11–15): nghe nối tranh nơi làm việc, nghe chọn tranh, nghe chọn câu, nghe điền; tìm từ khác loại, điền đoạn văn, nối câu hỏi – trả lời; sửa lỗi sai, sắp xếp câu, viết câu trả lời.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. Where do they work?',
            "F: I'm Linh. My father is a worker. He works at a factory.",
            "M: I'm Tom. My aunt is a nurse. She works at a hospital.",
            "F: I'm Mai. My grandfather is a farmer. He works at a farm.",
            "M: I'm Bill. My uncle is a teacher. He works at a school.",
          ),
          noi(
            ["1. Linh's father", "2. Tom's aunt", "3. Mai's grandfather", "4. Bill's uncle"],
            [{ img: anh('farm') }, { img: anh('school') }, { img: anh('factory') }, { img: anh('hospital') }],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: Where does your sister go on Sundays?',
            'F: She goes to the swimming pool.',
            'K: Number two.',
            'F: What does your mother do, Ben?',
            "M: She's a nurse.",
            'K: Number three.',
            'M: Where does your uncle work?',
            'F: He works at a farm.',
            'K: Number four.',
            'F: Where do you go on Saturdays?',
            'M: I go to the cinema with my dad.',
          ),
          ...chonTranh('1.', ['cinema', 'swimming pool', 'hospital'], 1),
          ...chonTranh('2.', ['nurse', 'farmer', 'police officer'], 0),
          ...chonTranh('3.', ['factory', 'school', 'farm'], 2),
          ...chonTranh('4.', ['swimming pool', 'cinema', 'supermarket'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'M: When do you do housework, Linh?',
            'F: I do housework in the afternoon.',
            'K: Number two.',
            'F: What does your grandfather look like?',
            "M: He's short and big.",
            'K: Number three.',
            "M: What's your village like, Mai?",
            "F: It's a big village. It's very quiet.",
            'K: Number four.',
            'F: What does your father do on Sundays?',
            'M: He plays tennis. And my mother does yoga.',
          ),
          mc('1. Linh does housework ___.', ['in the morning', 'at noon', 'in the afternoon'], 2),
          mc("2. The boy's grandfather is ___.", ['tall and slim', 'short and big', 'tall and big'], 1),
          mc("3. Mai's village is big and ___.", ['quiet', 'busy', 'noisy'], 0),
          mc("4. On Sundays, the boy's father ___.", ['does yoga', 'cooks meals', 'plays tennis'], 2),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "F: Hello, I'm Lucy. I live at twenty Nguyen Du Street.",
            "F: It's a noisy street.",
            'F: In the morning, I wash the clothes.',
            'F: At noon, I listen to music.',
          ),
          text(`1. Lucy lives at ${dien('20|twenty')} Nguyen Du Street.`),
          text(`2. It's a ${dien('noisy')} street.`),
          text(`3. In the morning, she washes the ${dien('clothes')}.`),
          text(`4. At noon, she listens to ${dien('music')}.`),
        ],
        1,
      ),
      B(
        '5. Circle the odd one out. (1 point)',
        [
          mc('1.', ['street', 'road', 'village', 'nurse'], 3),
          mc('2.', ['farmer', 'actor', 'hospital', 'policeman'], 2),
          mc('3.', ['hair', 'tall', 'slim', 'short'], 0),
          mc('4.', ['morning', 'cinema', 'evening', 'afternoon'], 1),
        ],
        1,
      ),
      B(
        '6. Read and complete with the words in the box. (1 point)',
        [
          { t: 'lines', items: ['busy · has · works · goes'], boxed: true },
          text(
            `My name is Phong. I live in a big city. My street is very ${dien('busy')}. My father is a policeman. He is tall and he ${dien('has')} short hair. My mother ${dien('works')} at a hospital. On Saturdays, she ${dien('goes')} to the shopping centre.`,
          ),
        ],
        1,
      ),
      B(
        '7. Read and match. (1 point)',
        [
          noi(
            ['1. What does your brother look like?', '2. When do you listen to music?', '3. Where does she go on Saturdays?', '4. Is your mother a nurse?'],
            ['a. I listen to music at noon.', "b. No, she isn't. She's a farmer.", "c. He's slim. He has big eyes.", 'd. She goes to the sports centre.'],
            [2, 0, 3, 1],
          ),
        ],
        1,
      ),
      B(
        '8. Find the mistake and write the correct sentence. (1 point)',
        [
          text(`1. He work at a farm.  →  ${dien('He works at a farm.')}`),
          text(`2. She have long hair.  →  ${dien('She has long hair.')}`),
          text(`3. I watch TV on the evening.  →  ${dien('I watch TV in the evening.')}`),
          text(`4. My father go to the cinema on Sundays.  →  ${dien('My father goes to the cinema on Sundays.')}`),
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['do', 'Where', 'live', 'you', '?'], 'Where do you live?'),
          xep(2, ['look', 'What', 'she', 'does', 'like', '?'], 'What does she look like?'),
          xep(3, ['help', 'I', 'the cooking', 'with', '.'], 'I help with the cooking.'),
          xep(4, ['a', "It's", 'street', 'noisy', '.'], "It's a noisy street.|It is a noisy street."),
        ],
        1,
      ),
      B(
        '10. Look at the words and write the answers. (1 point)',
        [
          text(`1. What does your uncle do? (office worker)  →  ${dien("He's an office worker.|He is an office worker.")}`),
          text(`2. Where does your aunt work? (nursing home)  →  ${dien('She works at a nursing home.')}`),
          text(`3. What does your sister do on Sundays? (do yoga)  →  ${dien('She does yoga.|She does yoga on Sundays.')}`),
          text(`4. What's your street like? (quiet)  →  ${dien("It's a quiet street.|It is a quiet street.|It's quiet.|It is quiet.")}`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 4,
    mota: 'Đề giữa học kì 2 Tiếng Anh 4 Global Success (Unit 11–15): nghe nối giờ – việc nhà, nghe chọn tranh, nghe khoanh, nghe đúng sai; đọc đúng sai, chọn từ, hoàn thành hội thoại; sắp xếp câu, viết câu hỏi, viết câu theo gợi ý.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What does Minh do every day?',
            'F: What do you do in the morning, Minh?',
            'M: I wash the clothes.',
            'F: What about at noon?',
            'M: At noon, I help with the cooking. In the afternoon, I clean the floor. And in the evening, I wash the dishes.',
          ),
          noi(['1. in the morning', '2. at noon', '3. in the afternoon', '4. in the evening'], ['a. clean the floor', 'b. wash the dishes', 'c. wash the clothes', 'd. help with the cooking'], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'F: What does your brother do?',
            "M: He's a policeman. He works in the city.",
            'K: Number two.',
            'M: Where does your mother work, Linh?',
            'F: She works at a school.',
            'K: Number three.',
            'F: What does he look like?',
            'M: He has a round face and big eyes.',
            'K: Number four.',
            'M: Where does your sister go on Saturdays?',
            'F: She goes to the swimming pool.',
          ),
          ...chonTranh('1.', ['police officer', 'nurse', 'farmer'], 0),
          ...chonTranh('2.', ['hospital', 'school', 'farm'], 1),
          ...chonTranh('3.', ['hair', 'ear', 'face'], 2),
          ...chonTranh('4.', ['cinema', 'swimming pool', 'school'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: Where do you live, Mary?',
            'F: I live in High Street. It is a big street.',
            'K: Number two.',
            'F: What does your aunt do, Nam? Is she an actor?',
            "M: No, she isn't. She's an office worker.",
            'K: Number three.',
            'M: What does your mother look like?',
            "F: She's short and slim.",
            'K: Number four.',
            'F: What do you do on Sundays?',
            'M: I watch films with my family.',
          ),
          text(`1. Mary lives in ${ch('High Street', ['Green Street', 'Le Loi Street'], 0)}.`),
          text(`2. Nam's aunt is ${ch('an office worker', ['an actor'], 1)}.`),
          text(`3. The girl's mother is ${ch('short', ['tall', 'big'], 2)} and slim.`),
          text(`4. On Sundays, the boy ${ch('watches films', ['plays tennis'], 0)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Hi, Bill. Where does your father go on Saturdays?',
            'M: He goes to the sports centre. He plays tennis there.',
            'F: And your mother?',
            "M: She's at home. She cooks meals for us.",
            'F: What do you do on Saturdays?',
            'M: I read books.',
          ),
          text(`1. Bill's father goes to the sports centre. ${ds(true)}`),
          text(`2. His father plays badminton there. ${ds(false)}`),
          text(`3. His mother goes to the shopping centre. ${ds(false)}`),
          text(`4. Bill reads books on Saturdays. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "My name is Lucy. I have a brother. His name is Tom. He's tall and slim. He has short hair and big eyes. He's an office worker. In the evening, he listens to music. On Sundays, he goes to the swimming pool.",
            true,
          ),
          text(`1. Tom is Lucy's brother. ${ds(true)}`),
          text(`2. Tom has long hair. ${ds(false)}`),
          text(`3. He listens to music in the morning. ${ds(false)}`),
          text(`4. He goes to the swimming pool on Sundays. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '6. Read and circle the correct words. (1 point)',
        [
          text(`1. I live ${ch('at', ['on', 'to'], 0)} 30 Tran Hung Dao Street.`),
          text(`2. ${ch('Where', ['What', 'Who'], 2)} does your father work?`),
          text(`3. My grandmother has a round ${ch('face', ['hair'], 1)}.`),
          text(`4. She ${ch('does', ['plays', 'goes'], 0)} yoga on Sundays.`),
        ],
        1,
      ),
      B(
        '7. Read and complete the conversation. (1 point)',
        [
          { t: 'lines', items: ['nurse · look · work · live'], boxed: true },
          text(`Mai: Where do you ${dien('live')}, Ben?`),
          text('Ben: I live in Hoa Binh Street.'),
          text(`Mai: What does your mother do? Is she a ${dien('nurse')}?`),
          text(`Ben: Yes, she is. She works at a nursing home. Where does your father ${dien('work')}?`),
          text(`Mai: He works at a factory. He's tall. What does your father ${dien('look')} like?`),
          text("Ben: He's short and big."),
        ],
        1,
      ),
      B(
        '8. Put the words in order. (1 point)',
        [
          xep(1, ['your', 'like', 'village', "What's", '?'], "What's your village like?|What is your village like?"),
          xep(2, ['an', 'is', 'actor', 'My', 'uncle', '.'], 'My uncle is an actor.'),
          xep(3, ['you', 'read', 'books', 'When', 'do', '?'], 'When do you read books?'),
          xep(4, ['cooks', 'meals', 'Sundays', 'He', 'on', '.'], 'He cooks meals on Sundays.'),
        ],
        1,
      ),
      B(
        '9. Write the questions. (1 point)',
        [
          text(`1. ${dien('Where do you live?')}  –  I live at 15 Ly Thai To Street.`),
          text(`2. (your father) ${dien('What does your father do?')}  –  He's a policeman.`),
          text(`3. (your sister) ${dien('What does your sister look like?')}  –  She's tall. She has long hair.`),
          text(`4. (your aunt) ${dien('Where does your aunt work?')}  –  She works at a hospital.`),
        ],
        1,
      ),
      B(
        '10. Use the words to write sentences. (1 point)',
        [
          text(`1. my street / noisy  →  ${dien("My street is noisy.|My street's noisy.|My street is a noisy street.|It's a noisy street.")}`),
          text(`2. he / have / big eyes  →  ${dien('He has big eyes.')}`),
          text(`3. I / listen to music / at noon  →  ${dien('I listen to music at noon.')}`),
          text(`4. she / go / the shopping centre / on Saturdays  →  ${dien('She goes to the shopping centre on Saturdays.')}`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 5,
    mota: 'Đề giữa học kì 2 Tiếng Anh 4 Global Success (Unit 11–15): nghe nối người – nơi cuối tuần, nghe chọn tranh, nghe chọn câu, nghe điền; đọc hội thoại chọn đáp án, tìm từ khác loại, nối câu; viết từ theo tranh, sắp xếp câu, đáp lại câu hỏi.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. Where do they go on Saturdays?',
            'M: Where does your mother go on Saturdays, Mai?',
            'F: She goes to the shopping centre.',
            'M: And your father?',
            'F: He goes to the sports centre. My brother goes to the swimming pool, and my sister goes to the cinema.',
          ),
          noi(['1. mother', '2. father', '3. brother', '4. sister'], ['a. the cinema', 'b. the swimming pool', 'c. the shopping centre', 'd. the sports centre'], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: Is your father a farmer?',
            "F: No, he isn't. He's a policeman.",
            'K: Number two.',
            'F: Where does your aunt work, Tom?',
            'M: She works at a hospital.',
            'K: Number three.',
            'M: What does your sister look like?',
            'F: She has long hair.',
            'K: Number four.',
            'F: Where does your uncle work?',
            'M: He works at a factory.',
          ),
          ...chonTranh('1.', ['farmer', 'police officer', 'nurse'], 1),
          ...chonTranh('2.', ['hospital', 'farm', 'school'], 0),
          ...chonTranh('3.', ['eye', 'face', 'hair'], 2),
          ...chonTranh('4.', ['farm', 'cinema', 'factory'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            "F: What's the road like, Bill?",
            "M: It's a busy road. It's very noisy.",
            'K: Number two.',
            'M: When do you listen to music, Linh?',
            'F: I listen to music in the morning.',
            'K: Number three.',
            'F: What does your father do?',
            "M: He's an actor. He works in the city.",
            'K: Number four.',
            'M: What do you do in the afternoon, Mary?',
            'F: I help my mother with the cooking.',
          ),
          mc("1. Bill's road is ___.", ['quiet', 'busy', 'big'], 1),
          mc('2. Linh listens to music ___.', ['in the morning', 'at noon', 'in the evening'], 0),
          mc("3. The boy's father is ___.", ['a farmer', 'a worker', 'an actor'], 2),
          mc('4. In the afternoon, Mary ___.', ['cleans the floor', 'helps with the cooking', 'washes the dishes'], 1),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'M: Hello. My name is Minh. I live in a village.',
            "M: It's a quiet village.",
            'M: My grandmother is a farmer. She has a round face.',
            'M: On Sundays, she cooks meals for my family.',
          ),
          text(`1. Minh lives in a ${dien('village')}.`),
          text(`2. His grandmother is a ${dien('farmer')}.`),
          text(`3. She has a ${dien('round')} face.`),
          text(`4. On Sundays, she cooks ${dien('meals')} for the family.`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          text('Nam: Hi, Lucy. What does your sister do?', true),
          text("Lucy: She's a nurse. She works at a nursing home.", true),
          text('Nam: What does she look like?', true),
          text("Lucy: She's tall and slim. She has big eyes.", true),
          text('Nam: What does she do on Sundays?', true),
          text('Lucy: She does yoga. Then she watches films with me.', true),
          mc("1. Lucy's sister is a ___.", ['nurse', 'farmer', 'worker'], 0),
          mc('2. She works at a ___.', ['hospital', 'factory', 'nursing home'], 2),
          mc('3. She is ___.', ['short and big', 'tall and slim', 'short and slim'], 1),
          mc('4. On Sundays, she does yoga and ___.', ['watches films', 'plays tennis', 'cooks meals'], 0),
        ],
        1,
      ),
      B(
        '6. Circle the odd one out. (1 point)',
        [
          mc('1.', ['busy', 'quiet', 'noisy', 'street'], 3),
          mc('2.', ['factory', 'farm', 'actor', 'hospital'], 2),
          mc('3.', ['tennis', 'long', 'round', 'big'], 0),
          mc('4.', ['cinema', 'noon', 'sports centre', 'swimming pool'], 1),
        ],
        1,
      ),
      B(
        '7. Read and match. (1 point)',
        [
          noi(
            ['1. My brother is a worker.', '2. I live in a big city.', '3. I help my mother in the evening.', '4. On Saturdays, my mother goes to the sports centre.'],
            ['a. I wash the dishes.', 'b. She plays tennis there.', "c. It's very noisy.", 'd. He works at a factory.'],
            [3, 2, 0, 1],
          ),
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
              { img: anh('nurse'), word: `She's a ${dien('nurse')}.` },
              { img: anh('farm'), word: `He works at a ${dien('farm')}.` },
              { img: anh('swimming pool'), word: `She goes to the swimming ${dien('pool')}.` },
              { img: anh('police officer'), word: `He's a ${dien('policeman|police officer')}.` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['go', 'Where', 'he', 'on Saturdays', 'does', '?'], 'Where does he go on Saturdays?'),
          xep(2, ['the floor', 'I', 'in the morning', 'clean', '.'], 'I clean the floor in the morning.'),
          xep(3, ['short', 'My', 'has', 'hair', 'sister', '.'], 'My sister has short hair.'),
          xep(4, ['lives', 'He', 'at', '8 Le Loi Street', '.'], 'He lives at 8 Le Loi Street.'),
        ],
        1,
      ),
      B(
        '10. Read and write the answers. (1 point)',
        [
          text(`1. Where does a farmer work?  →  He works at a ${dien('farm')}.`),
          text(`2. Where does a nurse work?  →  ${dien('She works at a hospital.|He works at a hospital.|A nurse works at a hospital.|She works at a nursing home.|He works at a nursing home.|A nurse works at a nursing home.|At a hospital.|At a nursing home.')}`),
          text(`3. What do you do in the evening? (watch TV)  →  ${dien('I watch TV in the evening.|I watch TV.')}`),
          text(`4. Where does your mother go on Saturdays? (the cinema)  →  ${dien('She goes to the cinema.|She goes to the cinema on Saturdays.')}`),
        ],
        1,
      ),
    ],
  }),

  // ───────────────────────── CUỐI HỌC KÌ 2 ─────────────────────────
  deTA({
    ...CUOI,
    so: 1,
    mota: 'Đề cuối học kì 2 Tiếng Anh 4 Global Success (Unit 11–20): nghe chọn tranh, nghe nối, nghe điền; đọc nối câu hỏi – trả lời, đọc đoạn đúng sai, chọn đáp án; sắp xếp câu, viết câu theo gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'M: What are these animals?',
            "F: They're lions. I like them.",
            'K: Number two.',
            'F: Do you want to go to the bakery?',
            "M: Great! Let's go.",
            'K: Number three.',
            'M: Excuse me. How much is the skirt?',
            "F: It's eighty thousand dong.",
            'K: Number four.',
            'F: Where does your mother work?',
            'M: She works at a hospital.',
          ),
          ...chonTranh('1.', ['crocodile', 'lion', 'bird'], 1),
          ...chonTranh('2.', ['bakery', 'supermarket', 'cinema'], 0),
          ...chonTranh('3.', ['jacket', 'sweater', 'skirt'], 2),
          ...chonTranh('4.', ['school', 'hospital', 'factory'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What are they doing at the campsite?',
            "M: Look at the campsite! What's Mai doing?",
            "F: She's taking a photo.",
            "M: And what's Nam doing?",
            "F: He's putting up a tent. Linh is telling a story, and Ben is building a campfire.",
          ),
          noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], ['a. putting up a tent', 'b. building a campfire', 'c. taking a photo', 'd. telling a story'], [2, 0, 3, 1]),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: Excuse me. How can I get to the bookshop?',
            'M: Go straight and turn left.',
            "F: Is it near the bakery?",
            "M: No. It's opposite the gift shop.",
            'F: Thank you very much.',
          ),
          text(`1. The girl wants to go to the ${dien('bookshop')}.`),
          text(`2. Go straight and turn ${dien('left')}.`),
          text(`3. The bookshop is ${dien('opposite')} the gift shop.`),
          text(`4. The girl says, "Thank you very ${dien('much')}."`),
        ],
        1,
      ),
      B(
        '4. Read and match. (1 point)',
        [
          noi(
            ['1. What was the weather like yesterday?', '2. How much is the T-shirt?', '3. Why do you like birds?', '4. What are they doing?'],
            ["a. They're playing tug of war.", 'b. Because they sing merrily.', 'c. It was windy.', "d. It's fifty thousand dong."],
            [2, 3, 1, 0],
          ),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "This is my class at a summer camp last weekend. It was sunny. Nam and Tom are playing tug of war. Mary is telling a story. Lucy and I are singing songs. Our teacher is taking photos. It was great fun!",
            true,
          ),
          text(`1. It was rainy last weekend. ${ds(false)}`),
          text(`2. Mary is telling a story. ${ds(true)}`),
          text(`3. Nam and Tom are playing card games. ${ds(false)}`),
          text(`4. Their teacher is taking photos. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          mc('1. Why do you like lions? – Because they ___ loudly.', ['run', 'sing', 'roar'], 2),
          mc('2. Where is the gift shop? – It is ___ the bakery and the bookshop.', ['between', 'near', 'behind'], 0),
          mc("3. What's he doing? – He ___ a photo.", ['takes', 'is taking', 'take'], 1),
          mc('4. What does the sign say? – It says "___".', ['go straight', 'quickly', 'merrily'], 0),
        ],
        1,
      ),
      B(
        '7. Put the words in order. (1 point)',
        [
          xep(1, ['the', 'was', 'What', 'like', 'weather', 'yesterday', '?'], 'What was the weather like yesterday?'),
          xep(2, ['get', 'How', 'I', 'can', 'the supermarket', 'to', '?'], 'How can I get to the supermarket?'),
          xep(3, ['is', 'skirt', 'much', 'How', 'the', '?'], 'How much is the skirt?'),
          xep(4, ['singing', "They're", 'songs', '.'], "They're singing songs.|They are singing songs."),
        ],
        1,
      ),
      B(
        '8. Look at the words and write the answers. (1 point)',
        [
          text(`1. What are these animals? (crocodiles)  →  ${dien("They're crocodiles.|They are crocodiles.")}`),
          text(`2. Where's the bakery? (near / the cinema)  →  ${dien("It's near the cinema.|It is near the cinema.|The bakery is near the cinema.|The bakery's near the cinema.")}`),
          text(`3. What's she doing? (tell a story)  →  ${dien("She's telling a story.|She is telling a story.")}`),
          text(`4. What was the weather like last Sunday? (rainy)  →  ${dien('It was rainy.|It was rainy last Sunday.')}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['Where do you live?', 'What does your father do?', 'What was the weather like yesterday?', 'What animal do you like? Why?'], ['I live in / at …', "He's a …", 'It was sunny / rainy …', 'I like … because they …']),
        1,
      ),
      B(
        '10. Talk about your summer camp. (1 point)',
        noi_hoi(
          ['Bố mẹ hỏi: “What do you do at a summer camp?”', 'Bố mẹ chỉ một bạn trong ảnh / tranh: “What\'s he / she doing?”', '“Do you want to go to the water park?”'],
          ['We put up a tent / sing songs …', "He's / She's taking a photo …", "Great! Let's go. / Sorry, I can't."],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 2,
    mota: 'Đề cuối học kì 2 Tiếng Anh 4 Global Success (Unit 11–20): nghe chọn câu trả lời, nghe chọn tranh, nghe đúng sai; chọn từ đúng, đọc đoạn trả lời câu hỏi, điền từ vào đoạn văn; viết câu theo gợi ý, sắp xếp câu; phần nói.',
    bai: [
      B(
        '1. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'F: What was the weather like in Da Nang last weekend?',
            'M: It was cloudy. And it was windy too.',
            'K: Number two.',
            'M: Excuse me. How much is the T-shirt?',
            "F: It's seventy thousand dong.",
            'K: Number three.',
            "F: Where's the gift shop?",
            "M: It's behind the bakery.",
            'K: Number four.',
            "M: What's Mary doing?",
            "F: She's playing card games with Lucy.",
          ),
          mc('1. Last weekend in Da Nang, it was ___.', ['sunny and windy', 'rainy and cloudy', 'cloudy and windy'], 2),
          mc('2. The T-shirt is ___.', ['70,000 dong', '17,000 dong', '60,000 dong'], 0),
          mc('3. The gift shop is ___ the bakery.', ['near', 'behind', 'opposite'], 1),
          mc('4. Mary is ___.', ['playing card games', 'singing songs', 'taking a photo'], 0),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: What are those animals?',
            "F: They're crocodiles.",
            'K: Number two.',
            'F: Do you want to go to the supermarket?',
            "M: OK. Let's go.",
            'K: Number three.',
            'M: Where does your father go on Saturdays?',
            'F: He goes to the swimming pool.',
            'K: Number four.',
            'F: What does your uncle do?',
            "M: He's a farmer.",
          ),
          ...chonTranh('1.', ['lion', 'bird', 'crocodile'], 2),
          ...chonTranh('2.', ['bakery', 'supermarket', 'hospital'], 1),
          ...chonTranh('3.', ['swimming pool', 'cinema', 'school'], 0),
          ...chonTranh('4.', ['worker', 'nurse', 'farmer'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            "M: Hi, Linh. Let's go to the zoo.",
            'F: Great! I like giraffes. They run quickly.',
            'M: I like lions. They roar loudly.',
            'F: Look! What are those birds doing?',
            "M: They're singing merrily.",
          ),
          text(`1. Linh likes hippos. ${ds(false)}`),
          text(`2. The boy likes lions. ${ds(true)}`),
          text(`3. The boy likes crocodiles. ${ds(false)}`),
          text(`4. The birds are singing. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '4. Read and circle the correct words. (1 point)',
        [
          text(`1. It ${ch('was', ['is', 'were'], 0)} sunny yesterday.`),
          text(`2. The bookshop is ${ch('between', ['behind'], 1)} the bakery and the cinema.`),
          text(`3. Why do you like peacocks? – ${ch('Because', ['And', 'But'], 2)} they dance beautifully.`),
          text(`4. What are they doing? – They're ${ch('dancing', ['dance'], 1)} around the campfire.`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          text(
            "Hi, I'm Tom. Last Sunday, it was sunny. My mother and I were at the shopping centre. The bookshop is near the food stall. There is a nice book in the bookshop. It is forty thousand dong. The gift shop is opposite the bookshop.",
            true,
          ),
          mc('1. What was the weather like last Sunday?', ['It was rainy.', 'It was sunny.', 'It was windy.'], 1),
          mc('2. Where is the bookshop?', ['near the food stall', 'behind the bakery', 'opposite the cinema'], 0),
          mc('3. How much is the book?', ['14,000 dong', '50,000 dong', '40,000 dong'], 2),
          mc('4. Where is the gift shop?', ['near the food stall', 'opposite the bookshop', 'between the bookshop and the cinema'], 1),
        ],
        1,
      ),
      B(
        '6. Read and complete with the words in the box. (1 point)',
        [
          { t: 'lines', items: ['tent · campfire · photos · songs'], boxed: true },
          text(
            `Today, we are at a summer camp. Nam and Ben are putting up a ${dien('tent')}. Mai is taking ${dien('photos')} of the trees. In the evening, we are building a ${dien('campfire')}. We are singing ${dien('songs')} around it.`,
          ),
        ],
        1,
      ),
      B(
        '7. Use the words to write sentences. (1 point)',
        [
          text(`1. it / be / windy / yesterday  →  ${dien('It was windy yesterday.')}`),
          text(`2. the cinema / opposite / the bakery  →  ${dien("The cinema is opposite the bakery.|The cinema's opposite the bakery.|It's opposite the bakery.|It is opposite the bakery.")}`),
          text(`3. he / build / a campfire (now)  →  ${dien("He's building a campfire.|He is building a campfire.")}`),
          text(`4. I / like / peacocks / because / they / dance beautifully  →  ${dien('I like peacocks because they dance beautifully.|I like peacocks, because they dance beautifully.')}`),
        ],
        1,
      ),
      B(
        '8. Put the words in order. (1 point)',
        [
          xep(1, ['you', 'Do', 'go', 'want', 'to', 'the water park', 'to', '?'], 'Do you want to go to the water park?'),
          xep(2, ['round', 'Turn', 'and', 'go straight', '.'], 'Turn round and go straight.'),
          xep(3, ['these', 'What', 'animals', 'are', '?'], 'What are these animals?'),
          xep(4, ['does', 'it', 'What', 'say', '?'], 'What does it say?'),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['What does your mother look like?', 'What do you do in the evening?', 'Where does your family go on Sundays?', 'How much is your school bag?'], ["She's … / She has …", 'I …', 'We go to …', "It's … thousand dong."]),
        1,
      ),
      B(
        '10. Point and say. (1 point)',
        noi_hoi(
          ['Bố mẹ vẽ biển “rẽ trái / rẽ phải / dừng lại”, hỏi: “What does it say?”', 'Bố mẹ hỏi đường: “How can I get to the bakery?”', 'Bố mẹ chỉ tranh con vật: “Why do you like them?”'],
          ['It says "turn left" / "stop" …', 'Go straight and turn right …', 'Because they run quickly / roar loudly …'],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 3,
    mota: 'Đề cuối học kì 2 Tiếng Anh 4 Global Success (Unit 11–20): nghe nối con vật – lí do, nghe khoanh, nghe điền; tìm từ khác loại, hoàn thành hội thoại, đọc đoạn đúng sai; sắp xếp câu, đọc và trả lời câu hỏi; phần nói.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. Why do they like these animals?',
            'M: Why do you like lions, Mai?',
            'F: Because they roar loudly.',
            'M: And why does Linh like birds?',
            'F: Because they sing merrily. Tom likes giraffes because they run quickly. And Ben likes peacocks because they dance beautifully.',
          ),
          noi(['1. lions', '2. birds', '3. giraffes', '4. peacocks'], ['a. dance beautifully', 'b. run quickly', 'c. roar loudly', 'd. sing merrily'], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '2. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: What was the weather like yesterday?',
            'M: It was rainy all day.',
            'K: Number two.',
            "M: Where's the food stall?",
            "F: It's near the cinema.",
            'K: Number three.',
            "F: What's your brother doing?",
            "M: He's telling a story.",
            'K: Number four.',
            'M: How much is the skirt?',
            "F: It's ninety thousand dong.",
          ),
          text(`1. It was ${ch('rainy', ['sunny', 'cloudy'], 2)} yesterday.`),
          text(`2. The food stall is ${ch('near', ['behind'], 0)} the cinema.`),
          text(`3. He's ${ch('telling a story', ['taking a photo'], 1)}.`),
          text(`4. The skirt is ${ch('ninety', ['nineteen', 'nine'], 1)} thousand dong.`),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'M: Excuse me. Is there a supermarket near here?',
            "F: Yes. There's a supermarket in Hai Ba Trung Street.",
            'M: How can I get there?',
            'F: Go straight and turn right. It is behind the bakery.',
          ),
          text(`1. The boy wants to go to the ${dien('supermarket')}.`),
          text(`2. It's in Hai Ba Trung ${dien('Street')}.`),
          text(`3. Go straight and turn ${dien('right')}.`),
          text(`4. The supermarket is ${dien('behind')} the bakery.`),
        ],
        1,
      ),
      B(
        '4. Circle the odd one out. (1 point)',
        [
          mc('1.', ['sunny', 'rainy', 'windy', 'bakery'], 3),
          mc('2.', ['giraffe', 'quickly', 'hippo', 'lion'], 1),
          mc('3.', ['skirt', 'near', 'behind', 'opposite'], 0),
          mc('4.', ['loudly', 'merrily', 'tent', 'beautifully'], 2),
        ],
        1,
      ),
      B(
        '5. Read and complete the conversation. (1 point)',
        [
          { t: 'lines', items: ['want · much · can\'t · thousand'], boxed: true },
          text(`Lucy: It's sunny today. Do you ${dien('want')} to go to the water park?`),
          text(`Nam: Sorry, I ${dien("can't|cannot")}. I'm doing my homework.`),
          text('Lucy: OK. Let\'s go to the gift shop tomorrow. I want a new T-shirt.'),
          text(`Nam: How ${dien('much')} is a T-shirt there?`),
          text(`Lucy: It's sixty ${dien('thousand')} dong.`),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            'My name is Mary. I like animals. Last Saturday, I was at the zoo with my father. It was cloudy. The hippos are very big. The crocodiles are in the water. My father likes the crocodiles, but I like the giraffes. They are tall.',
            true,
          ),
          text(`1. Mary was at the zoo with her mother. ${ds(false)}`),
          text(`2. It was cloudy last Saturday. ${ds(true)}`),
          text(`3. The hippos are small. ${ds(false)}`),
          text(`4. Her father likes the crocodiles. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Put the words in order. (1 point)',
        [
          xep(1, ['near', 'is', 'The bakery', 'the bookshop', '.'], 'The bakery is near the bookshop.'),
          xep(2, ['like', 'Why', 'you', 'do', 'hippos', '?'], 'Why do you like hippos?'),
          xep(3, ['putting', "She's", 'a tent', 'up', '.'], "She's putting up a tent.|She is putting up a tent."),
          xep(4, ['says', 'It', '"stop"', '.'], 'It says "stop".|It says stop.'),
        ],
        1,
      ),
      B(
        '8. Read again (Exercise 6) and answer the questions. (1 point)',
        [
          text(`1. Where was Mary last Saturday?  ${dien('She was at the zoo.|She was at the zoo with her father.|Mary was at the zoo.|At the zoo.|The zoo.')}`),
          text(`2. Where are the crocodiles?  ${dien("They're in the water.|They are in the water.|The crocodiles are in the water.|In the water.")}`),
          text(`3. What animals does Mary like?  ${dien('She likes giraffes.|She likes the giraffes.|Mary likes giraffes.|Mary likes the giraffes.|Giraffes.|The giraffes.')}`),
          text(`4. What are the giraffes like?  ${dien("They're tall.|They are tall.|The giraffes are tall.|Tall.")}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['What does your best friend look like?', 'When do you do your homework?', 'Where do you go on Saturdays?', 'What was the weather like last weekend?'], ["He's / She's … He / She has …", 'I do my homework in the …', 'I go to …', 'It was …']),
        1,
      ),
      B(
        '10. Look and say. (1 point)',
        noi_hoi(
          ['Bố mẹ đóng vai người bán: “Can I help you?” — con hỏi giá một món đồ.', 'Bố mẹ hỏi: “Where is the cinema in your town?”', 'Bố mẹ chỉ tranh trại hè: “What are they doing?”'],
          ['How much is the T-shirt? …', "It's near / opposite / behind …", "They're singing songs / playing tug of war …"],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 4,
    mota: 'Đề cuối học kì 2 Tiếng Anh 4 Global Success (Unit 11–20): nghe chọn tranh, nghe chọn câu, nghe điền giá tiền; đọc nối câu, đọc đoạn chọn đáp án, chọn từ đúng; nhìn tranh viết từ, viết câu hỏi; phần nói.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "F: What's that bird doing?",
            "M: It's singing merrily.",
            'K: Number two.',
            'M: Where does your sister work?',
            'F: She works at a farm. She is a farmer.',
            'K: Number three.',
            'F: How much is the jacket?',
            "M: It's ninety thousand dong.",
            'K: Number four.',
            'M: Do you want to go to the swimming pool, Linh?',
            "F: Great! Let's go.",
          ),
          ...chonTranh('1.', ['bird', 'lion', 'crocodile'], 0),
          ...chonTranh('2.', ['factory', 'hospital', 'farm'], 2),
          ...chonTranh('3.', ['skirt', 'jacket', 'raincoat'], 1),
          ...chonTranh('4.', ['cinema', 'swimming pool', 'supermarket'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'M: Look at the sign. What does it say?',
            'F: It says "turn round".',
            'K: Number two.',
            'F: What are the boys doing?',
            "M: They're playing tug of war.",
            'K: Number three.',
            'M: Where were you last Sunday?',
            'F: I was in Sa Pa. It was windy.',
            'K: Number four.',
            "F: Where's the bookshop?",
            "M: It's between the gift shop and the bakery.",
          ),
          mc('1. The sign says ___.', ['"stop"', '"turn left"', '"turn round"'], 2),
          mc('2. The boys are ___.', ['playing tug of war', 'playing card games', 'singing songs'], 0),
          mc('3. Last Sunday in Sa Pa, it was ___.', ['sunny', 'windy', 'rainy'], 1),
          mc('4. The bookshop is between ___.', ['the cinema and the bakery', 'the gift shop and the bakery', 'the gift shop and the cinema'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: Excuse me. How much is this T-shirt?',
            "M: It's fifty thousand dong.",
            'F: And how much is that skirt?',
            "M: It's eighty thousand dong.",
            'F: OK. And the hat? How much is it?',
            "M: It's thirty thousand dong.",
          ),
          text(`1. The T-shirt is ${dien('50|fifty')} thousand dong.`),
          text(`2. The ${dien('skirt')} is eighty thousand dong.`),
          text(`3. The hat is ${dien('30|thirty')} thousand dong.`),
          text(`4. The girl asks, "How ${dien('much')} is it?"`),
        ],
        1,
      ),
      B(
        '4. Read and match. (1 point)',
        [
          noi(
            ["1. What's he doing?", '2. Do you want to go to the food stall?', '3. How can I get to the bookshop?', '4. What are those animals?'],
            ["a. Great! Let's go.", "b. They're hippos.", "c. He's building a campfire.", 'd. Go straight and turn left.'],
            [2, 0, 3, 1],
          ),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          text(
            "Hello, I'm Bill. I live in a big city. Yesterday it was rainy, so I was at home. Today it is sunny. My sister and I want to go to the water park. It is opposite the supermarket. We go straight and turn right. Then we can see it.",
            true,
          ),
          mc('1. Where does Bill live?', ['in a village', 'in a big city', 'in the countryside'], 1),
          mc('2. What was the weather like yesterday?', ['It was rainy.', 'It was sunny.', 'It was windy.'], 0),
          mc('3. Where is the water park?', ['behind the supermarket', 'near the bakery', 'opposite the supermarket'], 2),
          mc('4. How can they get to the water park?', ['Go straight and turn left.', 'Turn round.', 'Go straight and turn right.'], 2),
        ],
        1,
      ),
      B(
        '6. Read and circle the correct words. (1 point)',
        [
          text(`1. Peacocks dance ${ch('beautifully', ['beautiful'], 0)}.`),
          text(`2. What ${ch('are', ['is', 'do'], 1)} they doing?`),
          text(`3. It ${ch('says', ['say'], 1)} "stop".`),
          text(`4. What was the weather like ${ch('last weekend', ['tomorrow', 'now'], 2)}?`),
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
              { img: anh('crocodile'), word: `c${dien('rocodile')}` },
              { img: anh('bakery'), word: `b${dien('akery')}` },
              { img: anh('skirt'), word: `s${dien('kirt')}` },
              { img: anh('lion'), word: `l${dien('ion')}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Write the questions. (1 point)',
        [
          text(`1. ${dien("What's she doing?|What is she doing?|What's she doing now?|What is she doing now?")}  –  She's taking a photo.`),
          text(`2. ${dien('How much is the skirt?|How much is it?|How much is this skirt?|How much is that skirt?')}  –  The skirt is seventy thousand dong.`),
          text(`3. ${dien('What was the weather like yesterday?')}  –  It was sunny yesterday.`),
          text(`4. ${dien('Why do you like lions?')}  –  I like lions because they roar loudly.`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['What does your mother do? Where does she work?', 'What do you do in the morning?', 'What animal do you like? Why?', 'What do you like doing at a summer camp?'], ["She's a … She works at …", 'I …', 'I like … because they …', 'I like putting up a tent / singing songs …']),
        1,
      ),
      B(
        '10. Talk about the shopping centre. (1 point)',
        noi_hoi(
          ['Bố mẹ vẽ sơ đồ ba cửa hàng cạnh nhau, hỏi: “Where\'s the bookshop?”', 'Bố mẹ hỏi: “How much is your T-shirt?”', '“Do you want to go to the shopping centre this weekend?”'],
          ["It's between … and …", "It's … thousand dong.", "Great! Let's go. / Sorry, I can't."],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 5,
    mota: 'Đề cuối học kì 2 Tiếng Anh 4 Global Success (Unit 11–20): nghe nối người – hoạt động trại hè, nghe chọn tranh, nghe đúng sai; đọc chọn từ điền đoạn văn, nối câu, đọc đúng sai; sắp xếp câu, viết câu theo gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What are they doing?',
            "F: Look at the photo, Dad. That's Tom. He's playing card games.",
            "M: Who's that girl?",
            "F: That's Lucy. She's singing songs. Bill is dancing around the campfire, and Mary is putting up a tent.",
          ),
          noi(['1. Tom', '2. Lucy', '3. Bill', '4. Mary'], ['a. putting up a tent', 'b. singing songs', 'c. playing card games', 'd. dancing around the campfire'], [2, 1, 3, 0]),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: Where do you want to go?',
            'F: I want to go to the bakery. I want some cakes.',
            'K: Number two.',
            'F: What are these animals?',
            "M: They're crocodiles. They swim well.",
            'K: Number three.',
            'M: Where does your brother go on Sundays?',
            'F: He goes to the cinema. He likes films.',
            'K: Number four.',
            'F: What does your father do?',
            "M: He's a policeman.",
          ),
          ...chonTranh('1.', ['supermarket', 'bakery', 'hospital'], 1),
          ...chonTranh('2.', ['lion', 'crocodile', 'bird'], 1),
          ...chonTranh('3.', ['cinema', 'swimming pool', 'school'], 0),
          ...chonTranh('4.', ['farmer', 'worker', 'police officer'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Hi, Nam. What was the weather like in Hue yesterday?',
            'M: It was sunny.',
            'F: Where were you?',
            'M: I was at the shopping centre with my mother. She wants a new skirt for my sister.',
            'F: How much is it?',
            "M: It's sixty thousand dong.",
          ),
          text(`1. It was sunny in Hue yesterday. ${ds(true)}`),
          text(`2. Nam was at the zoo. ${ds(false)}`),
          text(`3. His mother wants a T-shirt. ${ds(false)}`),
          text(`4. The skirt is sixty thousand dong. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '4. Read and choose the correct words to complete the passage. (1 point)',
        [
          text(
            "My name is Linh. I live in a quiet village. Look at this picture. It's my class at a summer camp last summer. It was sunny. Nam and Ben are (1) ___ up a tent. Mai and Lucy are (2) ___ songs. Our teacher is telling a (3) ___. Some boys are playing (4) ___ of war. It was fun!",
            true,
          ),
          mc('(1)', ['taking', 'putting', 'singing'], 1),
          mc('(2)', ['singing', 'playing', 'telling'], 0),
          mc('(3)', ['photo', 'song', 'story'], 2),
          mc('(4)', ['card', 'tug', 'games'], 1),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ['1. I like hippos', '2. Excuse me, where is', '3. It was rainy yesterday,', '4. The gift shop is between'],
            ['a. so we were at home.', 'b. the bookshop and the bakery.', 'c. because they swim well.', 'd. the food stall?'],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hello, I'm Ben. My town has a big shopping centre. There is a cinema. The bakery is near the cinema. The bookshop is opposite the bakery. I like the bookshop very much. A book is about thirty thousand dong. On Sundays, my family goes there.",
            true,
          ),
          text(`1. There is a big shopping centre in Ben's town. ${ds(true)}`),
          text(`2. The bakery is behind the cinema. ${ds(false)}`),
          text(`3. The bookshop is opposite the bakery. ${ds(true)}`),
          text(`4. Ben's family goes there on Saturdays. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '7. Put the words in order. (1 point)',
        [
          xep(1, ['were', 'Where', 'last weekend', 'you', '?'], 'Where were you last weekend?'),
          xep(2, ['the cinema', 'How', 'get to', 'can', 'I', '?'], 'How can I get to the cinema?'),
          xep(3, ['merrily', 'Birds', 'sing', '.'], 'Birds sing merrily.'),
          xep(4, ['is', 'He', 'a story', 'telling', '.'], "He is telling a story.|He's telling a story."),
        ],
        1,
      ),
      B(
        '8. Use the words to write sentences. (1 point)',
        [
          text(`1. it / be / cloudy / last Saturday  →  ${dien('It was cloudy last Saturday.')}`),
          text(`2. the jacket / be / 90,000 dong  →  ${dien("The jacket is ninety thousand dong.|The jacket's ninety thousand dong.|The jacket is 90,000 dong.|The jacket is 90.000 dong.|The jacket is 90000 dong.|It's ninety thousand dong.|It is ninety thousand dong.")}`),
          text(`3. they / play / card games (now)  →  ${dien("They're playing card games.|They are playing card games.")}`),
          text(`4. the bookshop / behind / the supermarket  →  ${dien("The bookshop is behind the supermarket.|The bookshop's behind the supermarket.|It's behind the supermarket.|It is behind the supermarket.")}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['What does your father look like?', 'What do you do on Sundays?', 'What was the weather like yesterday?', 'Do you want to go to a summer camp? What do you want to do there?'], ["He's … / He has …", 'I …', 'It was …', 'Yes, I do. I want to …']),
        1,
      ),
      B(
        '10. Talk about your town. (1 point)',
        noi_hoi(
          ['“Where do you live? What\'s the street like?”', '“Where\'s the supermarket near your home?”', '“How can I get to your school from your home?”'],
          ["I live in … It's a busy / quiet street.", "It's near / opposite …", 'Go straight and turn left / right …'],
        ),
        1,
      ),
    ],
  }),
];
