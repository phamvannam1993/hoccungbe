// Đề Tiếng Anh lớp 4 cuối học kì 1 — sách Global Success 4 (Unit 1–10). 35 phút + phần nói.
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// KHUÔN CHUẨN (vòng 3, 12/2026) — rút từ đề cuối HK1 lớp 4 Global Success trên mạng (năm 2023–2026):
//   PART A. LISTENING (3 điểm): 1. Listen and number (một số đề: Listen and tick) · 2. Listen and match / draw lines
//     · 3. Listen and complete — mỗi bài 4 câu × 0,25. (Dạng ba bài number – match – complete có ở hầu hết đề.)
//   PART B. READING (3 điểm): 4. Read and choose A, B or C · 5. Read and write T (True) or F (False) (đoạn văn)
//     · 6. Read and complete. Use the given words (ô từ có một từ thừa).
//   PART C. WRITING (2 điểm): 7. Reorder the words to make correct sentences · 8. Write suitable answers using the
//     words in brackets / Write suitable questions for the answers / Make sentences using the words given.
//   PART D. SPEAKING (2 điểm): 9. Getting to know each other (trả lời câu hỏi về bản thân)
//     · 10. Look, point and say / Let's talk (chỉ tranh nói, hoặc nói về một chủ đề).
//   Thời gian 35 phút (đa số đề ghi 35'; nghe ~15', đọc – viết ~20'), phần nói kiểm tra riêng với giáo viên.
//   Nguồn khác nhau: ma trận Hoatieu (TT27) cho Nghe 4 – Đọc 2–2,5 – Viết 1,5 – Nói 2 với 4 bài nghe; đề END-OF-TERM
//   TEST (thuvienphapluat) cho Nghe 3 – Đọc/Viết 4,5 – Nói 2,5. Khuôn này lấy Nghe 3 bài (phổ biến nhất), Nói 2 (đa số).
//   Đề tham khảo:
//     https://vietjack.com/de-kiem-tra-lop-4/de-thi-tieng-anh-lop-4-hoc-ki-1-global-success.jsp (Đề 1, Đề 2)
//     https://loigiaihay.com/de-thi-hoc-ki-1-tieng-anh-4-global-success-de-so-1-a152491.html
//     https://loigiaihay.com/de-thi-hoc-ki-1-tieng-anh-4-global-success-de-so-4-a152631.html
//     https://loigiaihay.com/de-thi-hoc-ki-1-tieng-anh-4-global-success-de-so-6-a178835.html
//     https://loigiaihay.com/de-thi-hoc-ki-1-tieng-anh-4-global-success-de-so-8-a178978.html
//     https://hoatieu.vn/de-thi-hoc-ki-1-tieng-anh-4-ket-noi-tri-thuc-voi-cuoc-song-223723 (ma trận + đề số 1, 35')
//     https://hoatieu.vn/de-thi-ki-1-tieng-anh-lop-4-228399 (ma trận Global Success: 40 câu, Nghe 4 – Nói 2)
//     https://cdn.thuvienphapluat.vn/uploads/Hoidapphapluat/2024/TTTT/241220/TA4-globall/Globall4-3.doc (đề + ma trận, 35')
//     https://cdn.thuvienphapluat.vn/uploads/Hoidapphapluat/2024/TTTT/241220/TA4-globall/Globall4-5.doc (END-OF-TERM TEST 1, 35')
//     https://cdn.thuvienphapluat.vn/uploads/Hoidapphapluat/2024/TTTT/241220/TA4-globall/Globall4-6.doc (END-OF-TERM TEST 2, 35')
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
import { anh, B, chonTranh, deTA, dien, ds, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';
const CUOI = { 0: 'PART A. LISTENING (3 points)', 3: 'PART B. READING (3 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const C = { lop: 4, units: 'Unit 1–10', thoiGian: 35, phan: CUOI } as const;

/** Thẻ tranh để bé ghi số thứ tự nghe được (Listen and number). */
const so = (tu: string, n: number) => ({ img: anh(tu), word: dien(String(n)) });
/** Khung từ cho bài Read and complete. */
const hop = (tu: string[]) => ({ t: 'lines' as const, items: [tu.join('  ·  ')], boxed: true });
/** Tranh cho phần nói (bố mẹ chỉ tranh hỏi). */
const tranhNoi = (tu: string[]) => ({ t: 'cards' as const, cols: 4, items: tu.map((w) => ({ img: anh(w), word: '' })) });

export const DE_TA_L4_HK1: RawPhieu[] = [

  // ───────────────────────────── CUỐI HỌC KÌ 1 (Unit 1–10) ─────────────────────────────
  deTA({
    ...C,
    ki: 'cuoi-hk1',
    so: 1,
    mota: 'Đề cuối học kì 1 Tiếng Anh 4 Global Success (Unit 1–10) theo khuôn đề thật: nghe đánh số tranh, nghe nối môn học, nghe điền; đọc chọn A/B/C, đọc đoạn đúng sai, điền từ cho sẵn; sắp xếp câu, trả lời theo từ gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number. There are four pictures.',
            'K: Number one.',
            'M: Where were you last weekend, Mai?',
            'F: I was at the beach.',
            'K: Number two.',
            'F: Can your brother ride a horse, Tom?',
            'M: Yes, he can.',
            'K: Number three.',
            'M: Why do you like music, Linh?',
            'F: Because I want to be a singer.',
            'K: Number four.',
            'F: How many playgrounds are there at your school, Ben?',
            'M: There is one.',
          ),
          { t: 'cards', cols: 4, items: [so('playground', 4), so('singer', 3), so('beach', 1), so('horse', 2)] },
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
        '4. Read and choose A, B or C. (1 point)',
        [
          mc('1. How many buildings ___ there at your school? – There are three.', ['is', 'are', 'am'], 1),
          mc("2. Is your sports day in June? – No, it ___. It's in July.", ["isn't", 'is', "aren't"], 0),
          mc('3. ___ you at the campsite last weekend? – Yes, I was.', ['Was', 'Are', 'Were'], 2),
          mc('4. I have English ___ Tuesdays.', ['on', 'in', 'at'], 0),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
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
        '6. Read and complete. Use the given words. (1 point)',
        [
          hop(['gardens', 'from', 'Tuesdays', 'swim', 'birthday']),
          text(
            `Hi, I'm Lucy. I'm (1) ${dien('from')} Britain. I'm in Class 4A. My (2) ${dien('birthday')} is in March. I can (3) ${dien('swim')}, but I can't ride a bike. My school is in the city. There are two (4) ${dien('gardens')} at my school.`,
          ),
        ],
        1,
      ),
      B(
        '7. Reorder the words to make correct sentences. (1 point)',
        [
          xep(1, ['your', "When's", 'sports day', '?'], "When's your sports day?|When is your sports day?"),
          xep(2, ['have', 'When', 'you', 'do', 'science', '?'], 'When do you have science?'),
          xep(3, ['in Bangkok', 'I', 'last summer', 'was', '.'], 'I was in Bangkok last summer.|Last summer, I was in Bangkok.|Last summer I was in Bangkok.'),
          xep(4, ['are', 'How many', 'there', 'computer rooms', 'at your school', '?'], 'How many computer rooms are there at your school?'),
        ],
        1,
      ),
      B(
        '8. Write suitable answers to the questions, using the words in brackets. (1 point)',
        [
          text(`1. Where's your school? (village)  →  ${dien("It's in the village.|It is in the village.|My school is in the village.|My school's in the village.")}`),
          text(`2. What's your favourite subject? (maths)  →  ${dien("It's maths.|It is maths.|My favourite subject is maths.|Maths is my favourite subject.")}`),
          text(`3. Were you at the zoo last weekend? (No)  →  ${dien("No, I wasn't.|No, I was not.")}`),
          text(`4. What time do you get up? (6:00)  →  ${dien("I get up at six o'clock.|I get up at six.|I get up at 6:00.|I get up at 6 o'clock.")}`),
        ],
        1,
      ),
      B(
        '9. Speaking – Getting to know each other. (1 point)',
        noi_hoi(['Where are you from?', 'What subjects do you have today?', "What's your favourite subject? Why?"], ["I'm from …", 'I have … and …', "It's … Because I want to be …"]),
        1,
      ),
      B(
        '10. Speaking – Look, point and say. (1 point)',
        [
          tranhNoi(['beach', 'zoo', 'mountain', 'playground']),
          ...noi_hoi(
            ['Bố mẹ chỉ từng tranh, hỏi: “What\'s this?”', 'Bố mẹ chỉ tranh bãi biển: “Were you at the beach last summer?”', 'Bố mẹ chỉ tranh sân chơi: “How many playgrounds are there at your school?”'],
            ["It's a beach / a zoo …", "Yes, I was. / No, I wasn't. I was in / at …", 'There is one. / There are two.'],
          ),
        ],
        1,
      ),
    ],
  }),
  deTA({
    ...C,
    ki: 'cuoi-hk1',
    so: 2,
    mota: 'Đề cuối học kì 1 Tiếng Anh 4 Global Success (Unit 1–10) theo khuôn đề thật: nghe chọn tranh, nghe nối tên – nước, nghe điền; đọc chọn câu trả lời, đọc đoạn đúng sai, điền từ cho sẵn; sắp xếp câu, viết câu hỏi cho câu trả lời; phần nói.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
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
          ...chonTranh('1. Bill wants to be a …', ['teacher', 'doctor', 'singer'], 0),
          ...chonTranh("2. How many playgrounds are there at Lucy's school?", ['two', 'one', 'four'], 1),
          ...chonTranh('3. Where was Tom last weekend?', ['zoo', 'beach', 'mountain'], 2),
          ...chonTranh('4. Where was Mai yesterday?', ['school', 'zoo', 'beach'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and draw lines. (1 point)',
        [
          nghe(
            'K: Listen and draw lines. Where are they from?',
            "F: Hello, I'm Lucy. I'm from Britain.",
            "M: Hi, I'm Tom. I'm from America.",
            "F: I'm Mary. I'm from Australia.",
            "F: And I'm Linh. I'm from Viet Nam.",
          ),
          noi(['1. Lucy', '2. Tom', '3. Mary', '4. Linh'], ['a. Viet Nam', 'b. Britain', 'c. Australia', 'd. America'], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'K: Number one.',
            "M: Where's your school, Linh?",
            "F: It's in the mountains.",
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
          text(`1. Linh's school is in the ${dien('mountains')}.`),
          text(`2. Nam has art on Tuesdays and ${dien('Fridays|Friday')}.`),
          text(`3. Mary was at the ${dien('campsite')} last weekend.`),
          text(`4. Ben's sports day is in ${dien('December')}.`),
        ],
        1,
      ),
      B(
        '4. Read and choose A, B or C. (1 point)',
        [
          mc('1. What subjects do you have today?', ['I have it on Mondays.', 'I have maths and music.', "It's music."], 1),
          mc('2. Were you at the beach last weekend?', ['Yes, I was.', 'Yes, I am.', 'Yes, it is.'], 0),
          mc('3. Why do you like art?', ['Because I like music.', "It's art.", 'Because I want to be a painter.'], 2),
          mc('4. How many gardens are there at your school?', ["It's in the town.", 'There is one.', 'Yes, it is.'], 1),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hello, I'm Lucy. Last summer, I was in Tokyo with my family. Tokyo is a big city in Japan. My brother Tom wasn't in Tokyo. He was at a campsite with his friends. My favourite subject is music.",
            true,
          ),
          text(`1. Lucy was in Tokyo last summer. ${ds(true)}`),
          text(`2. Tokyo is a small city. ${ds(false)}`),
          text(`3. Tom was in Tokyo too. ${ds(false)}`),
          text(`4. Lucy's favourite subject is music. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '6. Read and complete. Use the given words. (1 point)',
        [
          hop(['city', 'Thursdays', 'favourite', 'teacher', 'Sydney']),
          text(
            `Hi, I'm Ben. My school is in the (1) ${dien('city')}. I have music on (2) ${dien('Thursdays')}. My (3) ${dien('favourite')} subject is English. I want to be an English (4) ${dien('teacher')}.`,
          ),
        ],
        1,
      ),
      B(
        '7. Reorder the words to make correct sentences. (1 point)',
        [
          xep(1, ['from', 'Where', 'you', 'are', '?'], 'Where are you from?'),
          xep(2, ['art', 'I', 'on Fridays', 'have', '.'], 'I have art on Fridays.|On Fridays, I have art.|On Fridays I have art.'),
          xep(3, ['were', 'at the beach', 'We', 'last weekend', '.'], 'We were at the beach last weekend.|Last weekend, we were at the beach.|Last weekend we were at the beach.'),
          xep(4, ['subject', 'favourite', 'is', 'My', 'English', '.'], 'My favourite subject is English.|English is my favourite subject.'),
        ],
        1,
      ),
      B(
        '8. Write suitable questions for the answers given. (1 point)',
        [
          text(`1. (music) ${dien('When do you have music?')}  –  I have it on Wednesdays.`),
          text(`2. (school) ${dien("Where's your school?|Where is your school?")}  –  It's in the village.`),
          text(`3. (English) ${dien('Why do you like English?')}  –  Because I want to be an English teacher.`),
          text(`4. (last summer) ${dien('Where were you last summer?')}  –  I was in Bangkok.`),
        ],
        1,
      ),
      B(
        '9. Speaking – Getting to know each other. (1 point)',
        noi_hoi(['What time do you get up?', 'When do you have English?', 'Where were you last summer?'], ['I get up at …', 'I have it on …', 'I was in / at …']),
        1,
      ),
      B(
        "10. Speaking – Let's talk. (1 point)",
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
    mota: 'Đề cuối học kì 1 Tiếng Anh 4 Global Success (Unit 1–10) theo khuôn đề thật: nghe đánh số tranh, nghe nối nơi đi hè, nghe điền; đọc chọn A/B/C, đọc đoạn đúng sai, điền hội thoại; sắp xếp câu, viết câu theo từ cho sẵn; phần nói.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number. There are four pictures.',
            'K: Number one.',
            'F: What can you do, Bill?',
            'M: I can ride a bike.',
            'K: Number two.',
            "M: Where's your school, Linh?",
            "F: It's in the mountains.",
            'K: Number three.',
            'F: Where were you last Sunday, Tom?',
            'M: I was at the zoo.',
            'K: Number four.',
            'M: Why do you like English, Lucy?',
            'F: Because I want to be an English teacher.',
          ),
          { t: 'cards', cols: 4, items: [so('zoo', 3), so('teacher', 4), so('bike', 1), so('mountain', 2)] },
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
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
        '4. Read and choose A, B or C. (1 point)',
        [
          mc('1. What ___ do you have today? – I have maths and art.', ['subjects', 'day', 'time'], 0),
          mc('2. ___ do you have PE? – I have it on Thursdays.', ['What', 'When', 'Where'], 1),
          mc("3. Can you play the piano? – No, I ___.", ['can', "can't", "don't"], 1),
          mc('4. Where ___ you last summer? – I was in the countryside.', ['was', 'are', 'were'], 2),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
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
        '6. Read and complete the conversation. Use the given words. (1 point)',
        [
          hop(['were', 'on', 'because', 'many']),
          text(`A: How ${dien('many')} playgrounds are there at your school?  –  B: There are two.`),
          text(`A: When do you have English?  –  B: I have it ${dien('on')} Mondays.`),
          text(`A: Why do you like music?  –  B: ${dien('Because')} I want to be a singer.`),
          text(`A: Where ${dien('were')} you last weekend?  –  B: I was at the beach.`),
        ],
        1,
      ),
      B(
        '7. Reorder the words to make correct sentences. (1 point)',
        [
          xep(1, ['your', 'Where', 'school', 'is', '?'], "Where is your school?|Where's your school?"),
          xep(2, ['can', 'I', 'roller skate', '.'], 'I can roller skate.'),
          xep(3, ['birthday', 'When', 'is', 'your', '?'], "When is your birthday?|When's your birthday?"),
          xep(4, ['like', 'Why', 'you', 'art', 'do', '?'], 'Why do you like art?'),
        ],
        1,
      ),
      B(
        '8. Make sentences using the words given. (1 point)',
        [
          text(`1. I / have / maths / Mondays  →  ${dien('I have maths on Mondays.|On Mondays, I have maths.|On Mondays I have maths.')}`),
          text(`2. There / three / buildings / my school  →  ${dien('There are three buildings at my school.|There are three buildings in my school.')}`),
          text(`3. My sports day / December  →  ${dien("My sports day is in December.|My sports day's in December.")}`),
          text(`4. I / at / the campsite / last weekend  →  ${dien('I was at the campsite last weekend.|Last weekend, I was at the campsite.|Last weekend I was at the campsite.')}`),
        ],
        1,
      ),
      B(
        '9. Speaking – Getting to know each other. (1 point)',
        noi_hoi(['Where are you from?', 'What can you do?', 'What time do you go to bed?'], ["I'm from …", 'I can …', 'I go to bed at …']),
        1,
      ),
      B(
        '10. Speaking – Look, point and say. (1 point)',
        [
          tranhNoi(['beach', 'mountain', 'zoo', 'swimming pool']),
          ...noi_hoi(
            ['Bố mẹ chỉ từng tranh, hỏi: “What\'s this?”', 'Bố mẹ chỉ một tranh: “Were you at the … last summer?”', '“Where were you last summer?”'],
            ["It's a beach / a mountain …", "Yes, I was. / No, I wasn't.", 'I was in / at …'],
          ),
        ],
        1,
      ),
    ],
  }),
  deTA({
    ...C,
    ki: 'cuoi-hk1',
    so: 4,
    mota: 'Đề cuối học kì 1 Tiếng Anh 4 Global Success (Unit 1–10) theo khuôn đề thật: nghe chọn tranh, nghe nối nơi đặt trường, nghe điền; đọc chọn A/B/C, đọc đoạn đúng sai, điền từ cho sẵn; sắp xếp câu hỏi, viết câu hỏi cho câu trả lời; phần nói.',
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
        '2. Listen and match. (1 point)',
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
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "M: When's your sports day, Linh?",
            "F: It's in November. Is your sports day in November too, Ben?",
            "M: No, it isn't. It's in October.",
            'F: When do you have PE?',
            'M: I have it on Mondays and Fridays.',
            "F: Oh, what's your favourite subject?",
            "M: It's PE, of course!",
          ),
          text(`1. Linh's sports day is in ${dien('November')}.`),
          text(`2. Ben's sports day is in ${dien('October')}.`),
          text(`3. Ben has PE on Mondays and ${dien('Fridays|Friday')}.`),
          text(`4. Ben's favourite subject is ${dien('PE')}.`),
        ],
        1,
      ),
      B(
        '4. Read and choose A, B or C. (1 point)',
        [
          mc('1. Why do you like music? – ___ I want to be a singer.', ['Because', 'Why', 'And'], 0),
          mc("2. When's your sports day? – It's ___ August.", ['on', 'in', 'at'], 1),
          mc('3. I ___ in Tokyo last summer.', ['am', 'were', 'was'], 2),
          mc('4. There ___ one garden at my school.', ['are', 'is', 'am'], 1),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "My name is Nam. I'm from Viet Nam. My school is in a village. It isn't big, but it has a garden. My favourite subject is art because I want to be a painter. Last weekend, I was at the campsite with my class.",
            true,
          ),
          text(`1. Nam is from Viet Nam. ${ds(true)}`),
          text(`2. His school is big. ${ds(false)}`),
          text(`3. His favourite subject is music. ${ds(false)}`),
          text(`4. He was at the campsite last weekend. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '6. Read and complete. Use the given words. (1 point)',
        [
          hop(['school', 'listen', 'get up', 'Saturdays', 'chips']),
          text(
            `My name is Tom. I (1) ${dien('get up')} at six o'clock. I go to (2) ${dien('school')} at six forty-five. On (3) ${dien('Saturdays')}, I do housework. On Sundays, I (4) ${dien('listen')} to music.`,
          ),
        ],
        1,
      ),
      B(
        '7. Reorder the words to make correct sentences. (1 point)',
        [
          xep(1, ['favourite', "What's", 'subject', 'your', '?'], "What's your favourite subject?|What is your favourite subject?"),
          xep(2, ['like', 'Why', 'you', 'English', 'do', '?'], 'Why do you like English?'),
          xep(3, ['sports day', 'Is', 'your', 'in June', '?'], 'Is your sports day in June?'),
          xep(4, ['the zoo', 'Were', 'at', 'you', 'yesterday', '?'], 'Were you at the zoo yesterday?'),
        ],
        1,
      ),
      B(
        '8. Write suitable questions for the answers given. (1 point)',
        [
          text(`1. (from) ${dien('Where are you from?')}  –  I'm from Australia.`),
          text(`2. (get up) ${dien('What time do you get up?')}  –  I get up at six fifteen.`),
          text(`3. (guitar) ${dien('Can you play the guitar?')}  –  Yes, I can.`),
          text(`4. (gardens) ${dien('How many gardens are there at your school?|How many gardens are there in your school?|How many gardens are there?')}  –  There are two.`),
        ],
        1,
      ),
      B(
        '9. Speaking – Getting to know each other. (1 point)',
        noi_hoi(['What do you do on Saturdays?', "What's your favourite subject?", "When's your sports day?"], ['I do housework. / I listen to music.', "It's …", "It's in …"]),
        1,
      ),
      B(
        '10. Speaking – Look, point and say. (1 point)',
        [
          tranhNoi(['bike', 'horse', 'singer', 'teacher']),
          ...noi_hoi(
            ['Bố mẹ chỉ tranh xe đạp: “Can you ride a bike?”', 'Bố mẹ chỉ tranh con ngựa: “Can you ride a horse?”', 'Bố mẹ chỉ tranh ca sĩ / cô giáo: “Who\'s this?”'],
            ["Yes, I can. / No, I can't.", "Yes, I can. / No, I can't, but I can …", "She's a singer. / She's a teacher."],
          ),
        ],
        1,
      ),
    ],
  }),
  deTA({
    ...C,
    ki: 'cuoi-hk1',
    so: 5,
    mota: 'Đề cuối học kì 1 Tiếng Anh 4 Global Success (Unit 1–10) theo khuôn đề thật: nghe đánh số câu trả lời, nghe nối thời khoá biểu, nghe điền; đọc chọn câu trả lời, đọc đoạn đúng sai, điền từ cho sẵn; sắp xếp câu, trả lời theo từ gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and number (1–4). (1 point)',
        [
          nghe(
            'K: Listen and number.',
            'K: Number one.',
            'F: What subjects do you have today, Ben?',
            'M: I have English, maths and IT.',
            'K: Number two.',
            'M: Where were you last summer, Mai?',
            'F: I was in Sydney.',
            'K: Number three.',
            'F: Why do you like music, Nam?',
            'M: Because I want to be a singer.',
            'K: Number four.',
            'M: How many buildings are there at your school, Linh?',
            'F: There are four.',
          ),
          text(`a. There are four.  ${dien('4')}`),
          text(`b. I have English, maths and IT.  ${dien('1')}`),
          text(`c. Because I want to be a singer.  ${dien('3')}`),
          text(`d. I was in Sydney.  ${dien('2')}`),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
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
        '3. Listen and complete. (1 point)',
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
        '4. Read and choose A, B or C. (1 point)',
        [
          mc("1. Where's your school?", ["It's in the city.", 'There are two.', 'I have it on Mondays.'], 0),
          mc('2. Is your sports day in July?', ['Yes, I was.', "No, it isn't.", "No, I can't."], 1),
          mc('3. Were you in Bangkok last summer?', ['Yes, it is.', 'Yes, I do.', 'Yes, I was.'], 2),
          mc("4. What's your favourite subject?", ['Because I want to be a teacher.', "It's science.", 'I have it on Fridays.'], 1),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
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
        '6. Read and complete. Use the given words. (1 point)',
        [
          hop(['computer', 'Tuesdays', 'favourite', 'August', 'Sydney']),
          text(
            `My name is Linh. There is one (1) ${dien('computer')} room at my school. I have IT on (2) ${dien('Tuesdays')}. IT is my (3) ${dien('favourite')} subject. Our sports day is in (4) ${dien('August')}.`,
          ),
        ],
        1,
      ),
      B(
        '7. Reorder the words to make correct sentences. (1 point)',
        [
          xep(1, ['is', 'What', 'it', 'time', '?'], 'What time is it?'),
          xep(2, ['go to bed', 'I', "at nine o'clock", '.'], "I go to bed at nine o'clock.|At nine o'clock, I go to bed.|At nine o'clock I go to bed."),
          xep(3, ['on Saturdays', 'do', 'What', 'you', 'do', '?'], 'What do you do on Saturdays?'),
          xep(4, ['ride', "can't", 'My sister', 'a horse', '.'], "My sister can't ride a horse.|My sister cannot ride a horse."),
        ],
        1,
      ),
      B(
        '8. Write suitable answers to the questions, using the words in brackets. (1 point)',
        [
          text(`1. When do you have Vietnamese? (Mondays and Wednesdays)  →  ${dien('I have it on Mondays and Wednesdays.|I have Vietnamese on Mondays and Wednesdays.')}`),
          text(`2. Why do you like English? (an English teacher)  →  ${dien('Because I want to be an English teacher.')}`),
          text(`3. How many gardens are there at your school? (1)  →  ${dien("There is one.|There's one.|There is one garden.|There's one garden.|There is one garden at my school.|There's one garden at my school.")}`),
          text(`4. Were you on the beach last weekend? (Yes)  →  ${dien('Yes, I was.')}`),
        ],
        1,
      ),
      B(
        '9. Speaking – Getting to know each other. (1 point)',
        noi_hoi(['What day is it today?', 'Why do you like your favourite subject?', 'How many computer rooms are there at your school?'], ["It's …", 'Because I want to be …', 'There is one. / There are …']),
        1,
      ),
      B(
        "10. Speaking – Let's talk. (1 point)",
        noi_hoi(
          ['Bố mẹ hỏi: “What subjects do you have today?”', '“When do you have PE?”', '“When do you have English?”'],
          ['I have … and …', 'I have it on …', 'I have it on … and …'],
        ),
        1,
      ),
    ],
  }),
];
