// Đề Tiếng Anh lớp 4 cuối học kì 2 — sách Global Success 4 (Unit 11–20). 35 phút + phần nói.
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// KHUÔN CHUẨN (vòng 3, 12/2026) — rút từ đề cuối HK2 lớp 4 Global Success trên mạng (năm 2023–2026):
//   PART A. LISTENING (3 điểm): 1. Listen and number (một số đề: Listen and tick / circle) · 2. Listen and match /
//     draw lines · 3. Listen and complete — mỗi bài 4 câu × 0,25. (Ma trận Hoatieu HK2: nghe 12 câu = 3 điểm.)
//   PART B. READING (3 điểm): 4. Read and choose A, B or C · 5. Read and write T (True) or F (False) (đoạn văn)
//     · 6. Read and complete. Use the given words (ô từ có một từ thừa).
//   PART C. WRITING (2 điểm): 7. Reorder the words to make correct sentences · 8. Write suitable answers using the
//     words in brackets / Write suitable questions for the answers / Make sentences using the words given.
//   PART D. SPEAKING (2 điểm): 9. Getting to know each other / Interview · 10. Look, point and say / Let's talk.
//   Thời gian 35 phút (nghe 15', đọc 10', viết 10' theo ma trận Hoatieu), phần nói kiểm tra riêng.
//   Nguồn khác nhau: ma trận Hoatieu cho Đọc 2,5 – Viết 2,5 (thêm Read and match, Read and tick the picture); các đề
//   loigiaihay / VietJack không ghi điểm và không có phần nói. Khuôn này giữ Đọc 3 – Viết 2 cho khớp đề cuối HK1.
//   Đề tham khảo:
//     https://www.vietjack.com/de-kiem-tra-lop-4/de-thi-tieng-anh-lop-4-hoc-ki-2-global-success.jsp (Đề 1)
//     https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-4-global-success-de-so-1-a160166.html
//     https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-4-global-success-de-so-2-a160252.html
//     https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-4-global-success-de-so-4-a160292.html
//     https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-4-global-success-de-so-7-a183290.html
//     https://hoatieu.vn/de-thi-hoc-ki-2-tieng-anh-4-ket-noi-tri-thuc-225080 (ma trận + đề số 1, 35', Nói 2 điểm)
//     https://hoatieu.vn/de-thi-hoc-ki-2-tieng-anh-lop-4-208130 (ma trận Global Success: 40 câu, Nghe 3 – Nói 2)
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
import { anh, B, chonTranh, deTA, dien, ds, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';
const PHAN_CUOI = { 0: 'PART A. LISTENING (3 points)', 3: 'PART B. READING (3 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const CUOI = { lop: 4, ki: 'cuoi-hk2' as const, units: 'Unit 11–20', thoiGian: 35, phan: PHAN_CUOI };

/** Thẻ tranh để bé ghi số thứ tự nghe được (Listen and number). */
const so = (tu: string, n: number) => ({ img: anh(tu), word: dien(String(n)) });
/** Khung từ cho bài Read and complete. */
const hop = (tu: string[]) => ({ t: 'lines' as const, items: [tu.join('  ·  ')], boxed: true });
/** Tranh cho phần nói (bố mẹ chỉ tranh hỏi). */
const tranhNoi = (tu: string[]) => ({ t: 'cards' as const, cols: 4, items: tu.map((w) => ({ img: anh(w), word: '' })) });

export const DE_TA_L4_HK2: RawPhieu[] = [

  // ───────────────────────── CUỐI HỌC KÌ 2 ─────────────────────────
  deTA({
    ...CUOI,
    so: 1,
    mota: 'Đề cuối học kì 2 Tiếng Anh 4 Global Success (Unit 11–20) theo khuôn đề thật: nghe đánh số tranh, nghe nối hoạt động trại hè, nghe điền; đọc chọn A/B/C, đọc đoạn đúng sai, điền từ cho sẵn; sắp xếp câu, trả lời theo từ gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number. There are four pictures.',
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
          { t: 'cards', cols: 4, items: [so('hospital', 4), so('lion', 1), so('skirt', 3), so('bakery', 2)] },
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
            'F: Is it near the bakery?',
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
        '4. Read and choose A, B or C. (1 point)',
        [
          mc('1. Why do you like lions? – Because they ___ loudly.', ['run', 'sing', 'roar'], 2),
          mc('2. Where is the gift shop? – It is ___ the bakery and the bookshop.', ['between', 'near', 'behind'], 0),
          mc("3. What's he doing? – He ___ a photo.", ['takes', 'is taking', 'take'], 1),
          mc('4. What does the sign say? – It says "___".', ['go straight', 'quickly', 'merrily'], 0),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            'This is my class at a summer camp last weekend. It was sunny. Nam and Tom are playing tug of war. Mary is telling a story. Lucy and I are singing songs. Our teacher is taking photos. It was great fun!',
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
        '6. Read and complete. Use the given words. (1 point)',
        [
          hop(['hospital', 'roar', 'Street', 'farmer', 'quiet']),
          text(
            `Hi, I'm Linh. I live in Tran Phu (1) ${dien('Street')}. It's a (2) ${dien('quiet')} street. My father is a (3) ${dien('farmer')}. My mother is a nurse. She works at a (4) ${dien('hospital')}.`,
          ),
        ],
        1,
      ),
      B(
        '7. Reorder the words to make correct sentences. (1 point)',
        [
          xep(1, ['the', 'was', 'What', 'like', 'weather', 'yesterday', '?'], 'What was the weather like yesterday?'),
          xep(2, ['get', 'How', 'I', 'can', 'the supermarket', 'to', '?'], 'How can I get to the supermarket?'),
          xep(3, ['is', 'T-shirt', 'much', 'How', 'the', '?'], 'How much is the T-shirt?'),
          xep(4, ['singing', "They're", 'songs', '.'], "They're singing songs.|They are singing songs."),
        ],
        1,
      ),
      B(
        '8. Write suitable answers to the questions, using the words in brackets. (1 point)',
        [
          text(`1. What are these animals? (crocodiles)  →  ${dien("They're crocodiles.|They are crocodiles.")}`),
          text(`2. Where's the bakery? (near / the cinema)  →  ${dien("It's near the cinema.|It is near the cinema.|The bakery is near the cinema.|The bakery's near the cinema.")}`),
          text(`3. What's she doing? (tell a story)  →  ${dien("She's telling a story.|She is telling a story.")}`),
          text(`4. What was the weather like last Sunday? (rainy)  →  ${dien('It was rainy.|It was rainy last Sunday.')}`),
        ],
        1,
      ),
      B(
        '9. Speaking – Getting to know each other. (1 point)',
        noi_hoi(['Where do you live?', 'What does your father do?', 'What was the weather like yesterday?', 'What animal do you like? Why?'], ['I live in / at …', "He's a …", 'It was sunny / rainy …', 'I like … because they …']),
        1,
      ),
      B(
        '10. Speaking – Look, point and say. (1 point)',
        [
          tranhNoi(['lion', 'crocodile', 'bird']),
          ...noi_hoi(
            ['Bố mẹ chỉ từng tranh, hỏi: “What are these animals?”', 'Bố mẹ chỉ tranh sư tử: “Why do you like lions?”', '“What animal do you like?”'],
            ["They're lions / crocodiles / birds.", 'Because they roar loudly.', 'I like … because they …'],
          ),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 2,
    mota: 'Đề cuối học kì 2 Tiếng Anh 4 Global Success (Unit 11–20) theo khuôn đề thật: nghe chọn tranh, nghe nối nơi làm việc, nghe điền; đọc chọn A/B/C, đọc đoạn đúng sai, điền từ cho sẵn; sắp xếp câu, viết câu theo từ cho sẵn; phần nói.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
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
        '2. Listen and draw lines. (1 point)',
        [
          nghe(
            'K: Listen and draw lines. Where do they work?',
            "F: I'm Mai. My father is a worker. He works at a factory.",
            "M: I'm Nam. My mother is a nurse. She works at a hospital.",
            "F: I'm Linh. My aunt works at a nursing home.",
            "M: I'm Ben. My grandfather works at a farm.",
          ),
          noi(["1. Mai's father", "2. Nam's mother", "3. Linh's aunt", "4. Ben's grandfather"], ['a. at a farm', 'b. at a nursing home', 'c. at a factory', 'd. at a hospital'], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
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
          text(`1. Last weekend in Da Nang, it was cloudy and ${dien('windy')}.`),
          text(`2. The T-shirt is ${dien('seventy|70')} thousand dong.`),
          text(`3. The gift shop is ${dien('behind')} the bakery.`),
          text(`4. Mary is playing ${dien('card games|cards')} with Lucy.`),
        ],
        1,
      ),
      B(
        '4. Read and choose A, B or C. (1 point)',
        [
          mc('1. It ___ sunny yesterday.', ['is', 'was', 'were'], 1),
          mc('2. The bookshop is ___ the bakery and the cinema.', ['behind', 'near', 'between'], 2),
          mc('3. Why do you like peacocks? – ___ they dance beautifully.', ['Because', 'And', 'But'], 0),
          mc("4. What are they doing? – They're ___ around the campfire.", ['dance', 'dancing', 'dances'], 1),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hi, I'm Tom. Last Sunday, it was sunny. My mother and I were at the shopping centre. The bookshop is near the food stall. There is a nice book in the bookshop. It is forty thousand dong. The gift shop is opposite the bookshop.",
            true,
          ),
          text(`1. It was sunny last Sunday. ${ds(true)}`),
          text(`2. Tom was at the shopping centre with his father. ${ds(false)}`),
          text(`3. The book is forty thousand dong. ${ds(true)}`),
          text(`4. The gift shop is behind the bookshop. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '6. Read and complete. Use the given words. (1 point)',
        [
          hop(['tent', 'campfire', 'photos', 'songs', 'quiet']),
          text(
            `Today, we are at a summer camp. Nam and Ben are putting up a (1) ${dien('tent')}. Mai is taking (2) ${dien('photos')} of the trees. In the evening, we are building a (3) ${dien('campfire')}. We are singing (4) ${dien('songs')} around it.`,
          ),
        ],
        1,
      ),
      B(
        '7. Reorder the words to make correct sentences. (1 point)',
        [
          xep(1, ['you', 'Do', 'go', 'want', 'to', 'the water park', 'to', '?'], 'Do you want to go to the water park?'),
          xep(2, ['round', 'Turn', 'and', 'go straight', '.'], 'Turn round and go straight.'),
          xep(3, ['these', 'What', 'animals', 'are', '?'], 'What are these animals?'),
          xep(4, ['does', 'it', 'What', 'say', '?'], 'What does it say?'),
        ],
        1,
      ),
      B(
        '8. Make sentences using the words given. (1 point)',
        [
          text(`1. it / be / windy / yesterday  →  ${dien('It was windy yesterday.|Yesterday, it was windy.|Yesterday it was windy.')}`),
          text(`2. the cinema / opposite / the bakery  →  ${dien("The cinema is opposite the bakery.|The cinema's opposite the bakery.|It's opposite the bakery.|It is opposite the bakery.")}`),
          text(`3. he / build / a campfire (now)  →  ${dien("He's building a campfire.|He is building a campfire.|He's building a campfire now.|He is building a campfire now.")}`),
          text(`4. I / like / peacocks / because / they / dance beautifully  →  ${dien('I like peacocks because they dance beautifully.|I like peacocks, because they dance beautifully.')}`),
        ],
        1,
      ),
      B(
        '9. Speaking – Getting to know each other. (1 point)',
        noi_hoi(['What does your mother look like?', 'What do you do in the evening?', 'Where does your family go on Sundays?', 'How much is your school bag?'], ["She's … / She has …", 'I …', 'We go to …', "It's … thousand dong."]),
        1,
      ),
      B(
        "10. Speaking – Let's talk. (1 point)",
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
    mota: 'Đề cuối học kì 2 Tiếng Anh 4 Global Success (Unit 11–20) theo khuôn đề thật: nghe đánh số câu trả lời, nghe nối con vật – lí do, nghe điền; đọc chọn A/B/C, đọc đoạn đúng sai, điền hội thoại; sắp xếp câu, trả lời theo từ gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and number (1–4). (1 point)',
        [
          nghe(
            'K: Listen and number.',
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
          text(`a. He's telling a story.  ${dien('3')}`),
          text(`b. It's ninety thousand dong.  ${dien('4')}`),
          text(`c. It was rainy all day.  ${dien('1')}`),
          text(`d. It's near the cinema.  ${dien('2')}`),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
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
        '4. Read and choose A, B or C. (1 point)',
        [
          mc("1. What does your father ___ like? – He's tall and slim.", ['look', 'looks', 'do'], 0),
          mc('2. My mother ___ the clothes in the morning.', ['wash', 'washes', 'washing'], 1),
          mc('3. ___ the weather like yesterday? – It was sunny.', ["What's", 'What was', 'How was'], 1),
          mc('4. Where does your brother go ___ Saturdays? – He goes to the sports centre.', ['in', 'at', 'on'], 2),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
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
        '6. Read and complete the conversation. Use the given words. (1 point)',
        [
          hop(['want', 'much', "can't", 'thousand']),
          text(`Lucy: It's sunny today. Do you ${dien('want')} to go to the water park?`),
          text(`Nam: Sorry, I ${dien("can't|cannot")}. I'm doing my homework.`),
          text("Lucy: OK. Let's go to the gift shop tomorrow. I want a new T-shirt."),
          text(`Nam: How ${dien('much')} is a T-shirt there?`),
          text(`Lucy: It's sixty ${dien('thousand')} dong.`),
        ],
        1,
      ),
      B(
        '7. Reorder the words to make correct sentences. (1 point)',
        [
          xep(1, ['near', 'is', 'The bakery', 'the bookshop', '.'], 'The bakery is near the bookshop.'),
          xep(2, ['like', 'Why', 'you', 'do', 'hippos', '?'], 'Why do you like hippos?'),
          xep(3, ['putting', "She's", 'a tent', 'up', '.'], "She's putting up a tent.|She is putting up a tent.|She's putting a tent up.|She is putting a tent up."),
          xep(4, ['says', 'It', '"stop"', '.'], 'It says "stop".|It says stop.'),
        ],
        1,
      ),
      B(
        '8. Write suitable answers to the questions, using the words in brackets. (1 point)',
        [
          text(`1. What does your mother do? (nurse)  →  ${dien("She's a nurse.|She is a nurse.|My mother is a nurse.|My mother's a nurse.")}`),
          text(`2. What's the street like? (busy)  →  ${dien("It's a busy street.|It is a busy street.|It's busy.|It is busy.")}`),
          text(`3. When do you watch TV? (in the evening)  →  ${dien('I watch TV in the evening.|I watch it in the evening.|In the evening, I watch TV.|In the evening I watch TV.')}`),
          text(`4. What does your brother look like? (tall)  →  ${dien("He's tall.|He is tall.|My brother is tall.|My brother's tall.")}`),
        ],
        1,
      ),
      B(
        '9. Speaking – Getting to know each other. (1 point)',
        noi_hoi(['What does your best friend look like?', 'When do you do your homework?', 'Where do you go on Saturdays?', 'What was the weather like last weekend?'], ["He's / She's … He / She has …", 'I do my homework in the …', 'I go to …', 'It was …']),
        1,
      ),
      B(
        "10. Speaking – Let's talk. (1 point)",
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
    mota: 'Đề cuối học kì 2 Tiếng Anh 4 Global Success (Unit 11–20) theo khuôn đề thật: nghe chọn tranh, nghe nối người – nơi đi cuối tuần, nghe điền giá tiền; đọc chọn A/B/C, đọc đoạn đúng sai, điền từ cho sẵn; sắp xếp câu, viết câu hỏi; phần nói.',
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
        '2. Listen and match. (1 point)',
        [
          nghe(
            "K: Listen and match. Where do Ben's family members go on Saturdays?",
            "M: Hi, I'm Ben. On Saturdays, my father goes to the sports centre. My mother goes to the supermarket. My brother goes to the cinema. And my sister goes to the bookshop.",
          ),
          noi(['1. father', '2. mother', '3. brother', '4. sister'], ['a. the cinema', 'b. the sports centre', 'c. the supermarket', 'd. the bookshop'], [1, 2, 0, 3]),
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
        '4. Read and choose A, B or C. (1 point)',
        [
          mc('1. Peacocks dance ___.', ['beautiful', 'beautifully', 'quick'], 1),
          mc('2. What ___ they doing?', ['are', 'is', 'do'], 0),
          mc('3. It ___ "stop".', ['say', 'says', 'saying'], 1),
          mc('4. What was the weather like ___?', ['tomorrow', 'now', 'last weekend'], 2),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hello, I'm Bill. I live in a big city. Yesterday it was rainy, so I was at home. Today it is sunny. My sister and I want to go to the water park. It is opposite the supermarket. We go straight and turn right. Then we can see it.",
            true,
          ),
          text(`1. Bill lives in a village. ${ds(false)}`),
          text(`2. It was rainy yesterday. ${ds(true)}`),
          text(`3. The water park is opposite the supermarket. ${ds(true)}`),
          text(`4. They turn left to get to the water park. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '6. Read and complete. Use the given words. (1 point)',
        [
          hop(['watches', 'long', 'tall', 'morning', 'roar']),
          text(
            `This is my sister Mai. She is (1) ${dien('tall')} and slim. She has (2) ${dien('long')} hair and big eyes. In the (3) ${dien('morning')}, she brushes her teeth and has breakfast. In the evening, she (4) ${dien('watches')} TV.`,
          ),
        ],
        1,
      ),
      B(
        '7. Reorder the words to make correct sentences. (1 point)',
        [
          xep(1, ['does', 'What', 'look like', 'she', '?'], 'What does she look like?'),
          xep(2, ['live', 'I', 'in Le Loi Street', '.'], 'I live in Le Loi Street.'),
          xep(3, ['does', 'Where', 'work', 'your mother', '?'], 'Where does your mother work?'),
          xep(4, ['turn', 'Go straight', 'and', 'left', '.'], 'Go straight and turn left.'),
        ],
        1,
      ),
      B(
        '8. Write suitable questions for the answers given. (1 point)',
        [
          text(`1. ${dien("What's she doing?|What is she doing?|What's she doing now?|What is she doing now?")}  –  She's taking a photo.`),
          text(`2. ${dien('How much is the skirt?|How much is it?|How much is this skirt?|How much is that skirt?')}  –  The skirt is seventy thousand dong.`),
          text(`3. ${dien('What was the weather like yesterday?')}  –  It was sunny yesterday.`),
          text(`4. ${dien('Why do you like lions?')}  –  I like lions because they roar loudly.`),
        ],
        1,
      ),
      B(
        '9. Speaking – Getting to know each other. (1 point)',
        noi_hoi(['What does your mother do? Where does she work?', 'What do you do in the morning?', 'What animal do you like? Why?', 'What do you like doing at a summer camp?'], ["She's a … She works at …", 'I …', 'I like … because they …', 'I like putting up a tent / singing songs …']),
        1,
      ),
      B(
        "10. Speaking – Let's talk. (1 point)",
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
    mota: 'Đề cuối học kì 2 Tiếng Anh 4 Global Success (Unit 11–20) theo khuôn đề thật: nghe đánh số tranh, nghe nối người – hoạt động trại hè, nghe điền; đọc chọn từ điền đoạn văn, đọc đoạn đúng sai, điền từ cho sẵn; sắp xếp câu, viết câu theo từ cho sẵn; phần nói.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number. There are four pictures.',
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
          { t: 'cards', cols: 4, items: [so('cinema', 3), so('police officer', 4), so('bakery', 1), so('crocodile', 2)] },
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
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
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: Hi, Nam. What was the weather like in Hue yesterday?',
            'M: It was sunny.',
            'F: Where were you?',
            'M: I was at the shopping centre with my mother. She wants a new skirt for my sister.',
            'F: How much is it?',
            "M: It's sixty thousand dong.",
          ),
          text(`1. It was ${dien('sunny')} in Hue yesterday.`),
          text(`2. Nam was at the shopping ${dien('centre|center')} with his mother.`),
          text(`3. His mother wants a new ${dien('skirt')} for his sister.`),
          text(`4. The skirt is ${dien('sixty|60')} thousand dong.`),
        ],
        1,
      ),
      B(
        '4. Read and choose A, B or C. (1 point)',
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
        '5. Read and write True (T) or False (F). (1 point)',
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
        '6. Read and complete. Use the given words. (1 point)',
        [
          hop(['noisy', 'works', 'factory', 'nurse', 'tent']),
          text(
            `Hello, I'm Minh. I live in a big city. My street is busy and (1) ${dien('noisy')}. My father is a worker. He (2) ${dien('works')} at a (3) ${dien('factory')}. My mother is a (4) ${dien('nurse')}.`,
          ),
        ],
        1,
      ),
      B(
        '7. Reorder the words to make correct sentences. (1 point)',
        [
          xep(1, ['were', 'Where', 'last weekend', 'you', '?'], 'Where were you last weekend?'),
          xep(2, ['the cinema', 'How', 'get to', 'can', 'I', '?'], 'How can I get to the cinema?'),
          xep(3, ['merrily', 'Birds', 'sing', '.'], 'Birds sing merrily.'),
          xep(4, ['is', 'He', 'a story', 'telling', '.'], "He is telling a story.|He's telling a story."),
        ],
        1,
      ),
      B(
        '8. Make sentences using the words given. (1 point)',
        [
          text(`1. it / be / cloudy / last Saturday  →  ${dien('It was cloudy last Saturday.|Last Saturday, it was cloudy.|Last Saturday it was cloudy.')}`),
          text(`2. the jacket / be / 90,000 dong  →  ${dien("The jacket is ninety thousand dong.|The jacket's ninety thousand dong.|The jacket is 90,000 dong.|The jacket is 90.000 dong.|The jacket is 90000 dong.|It's ninety thousand dong.|It is ninety thousand dong.")}`),
          text(`3. they / play / card games (now)  →  ${dien("They're playing card games.|They are playing card games.|They're playing card games now.|They are playing card games now.")}`),
          text(`4. the bookshop / behind / the supermarket  →  ${dien("The bookshop is behind the supermarket.|The bookshop's behind the supermarket.|It's behind the supermarket.|It is behind the supermarket.")}`),
        ],
        1,
      ),
      B(
        '9. Speaking – Getting to know each other. (1 point)',
        noi_hoi(['What does your father look like?', 'What do you do on Sundays?', 'What was the weather like yesterday?', 'Do you want to go to a summer camp? What do you want to do there?'], ["He's … / He has …", 'I …', 'It was …', 'Yes, I do. I want to …']),
        1,
      ),
      B(
        '10. Speaking – Look, point and say. (1 point)',
        [
          tranhNoi(['supermarket', 'bakery', 'cinema', 'hospital']),
          ...noi_hoi(
            ['Bố mẹ chỉ từng tranh, hỏi: “What\'s this?”', 'Bố mẹ chỉ tranh tiệm bánh: “How can I get to the bakery?”', '“Where do you live? What\'s the street like?”'],
            ["It's a supermarket / a bakery …", 'Go straight and turn left / right …', "I live in … It's a busy / quiet street."],
          ),
        ],
        1,
      ),
    ],
  }),
];
