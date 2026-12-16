// Đề Tiếng Anh lớp 5 học kì 2 — sách Global Success 5 (Unit 11–20). 35 phút.
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// KHUÔN CHUẨN (vòng 3, 12/2026) — giống cuối HK1 (xem chú thích đầu de-tieng-anh-hk1.ts): 4 kĩ năng × 2,5 điểm,
//   mỗi câu 0,25; bài viết 35 phút; phần nói 3 phần (Getting to know each other 0,5 · Talk about familiar topics /
//   Look and answer 1 · Answer the questions 1).
//   LISTENING: 1. Listen and number (4) · 2. Listen and choose the correct answer / picture (4) · 3. Listen T/F (2)
//   READING:   4. Odd one out / Look and read T–F / chọn từ (2) · 5. Read and match / complete (4) · 6. Đọc đoạn văn (4)
//   WRITING:   7. Look at the letters and write the words (2) · 8. Viết câu / điền một từ (4) · 9. Rearrange (4)
// Đề tham khảo cuối HK2 (đã đọc cấu trúc, không chép câu):
//   https://hoatieu.vn/de-thi-cuoi-ki-2-tieng-anh-5-global-success-249206   (ma trận GS5: L-R-W-S mỗi phần 2,5đ, nói 3 phần,
//     L1 30% · L2 50% · L3 20%; dạng: Listen and circle the picture, Listen and number, Listen and write; Look and read
//     tick/cross, Read and answer; Look and write one word, Write about…; Interview, Talk about familiar topics, Describe a picture)
//   https://www.vietjack.com/de-kiem-tra-lop-5/de-thi-tieng-anh-lop-5-hoc-ki-2-global-success.jsp   (đề 1: 5 phần, không nói)
//   https://vietjack.com/de-kiem-tra-lop-5/de-cuong-on-tap-hoc-ki-2-tieng-anh-lop-5-global-success.jsp   (đề mẫu 5 phần × 2đ)
//   https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-5-global-success-de-so-1-a181985.html
//   https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-5-global-success-de-so-2-a182844.html
//   https://loigiaihay.com/de-thi-hoc-ki-2-tieng-anh-5-global-success-de-so-4-a182914.html
//   https://cdn.thuvienphapluat.vn/phap-luat/2022-2/TTKP/ta5-de1.docx   (đề HK2 "Global Success", nội dung còn sách cũ)
//   Đề luyện của các trang không có phần nói → theo ma trận của trường (4 × 2,5) như cuối HK1.
//
// Đối chiếu sách (VietJack, 12/2026) — từ vựng: https://www.vietjack.com/tieng-anh-5-moi/tu-vung-unit-{11..20}-lop-5.jsp,
// mẫu câu Lesson 1–2: https://www.vietjack.com/tieng-anh-5-moi/lesson-{1,2}-unit-{11..20}-lop-5.jsp
//   Unit 11 Family time — Where were you? / Did you swim? Yes, I did. / What did your family do in …? We bought souvenirs.
//   Unit 12 Our Tet holiday — Will you decorate the house? Yes, I will. / No, I won't. / Where will you go for Tet? I'll go to …
//   Unit 13 Our special days — What will you do on Children's Day? We'll dance. / What food/drink will you have at the party?
//   Unit 14 Staying healthy — How does she stay healthy? She does morning exercise. / How often does he …? Twice a week.
//   Unit 15 Our health — What's the matter? I have a toothache. / You should go to the dentist. Thanks for your advice.
//   Unit 16 Seasons and the weather — How's the weather in Ha Noi in summer? It's hot. / What do you usually wear in winter?
//   Unit 17 Stories for children — Who are the main characters in the story? / How did she cook? She cooked well.
//   Unit 18 Means of transport — Where do you want to visit? / How can I get to …? You can get there by bus / on foot.
//   Unit 19 Places of interest — What do you think of …? I think it's peaceful. / How far is it from … to …? It's about … kilometres.
//   Unit 20 Our summer holiday — Where are you going to visit this summer? / What are you going to do this summer?
import type { RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, deTA, dien, ds, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';

const CUOI = { 0: 'PART A. LISTENING (2.5 points)', 3: 'PART B. READING (2.5 points)', 6: 'PART C. WRITING (2.5 points)', 9: 'PART D. SPEAKING (2.5 points)' };
const C = { lop: 5, ki: 'cuoi-hk2' as const, units: 'Unit 11–20', thoiGian: 35, phan: CUOI };
/** Ô đánh số 1–4 (Listen and number). */
const so = (n: number) => `[[T:${n}/1|2|3|4]]`;
/** Tranh A–D, dưới mỗi tranh một ô đánh số. `cap`: [từ có ảnh, số thứ tự nghe được]. */
const soTranh = (cap: [string, number][]): RawBlock => ({ t: 'cards', cols: 4, items: cap.map(([w, n], i) => ({ img: anh(w), word: `${'ABCD'[i]}. ${so(n)}` })) });
/** Tranh có số cho bài nhìn tranh đọc đúng sai / phần nói. */
const tranh = (tu: string[]): RawBlock => ({ t: 'cards', cols: Math.max(4, tu.length), numbered: true, items: tu.map((w, i) => ({ img: anh(w), word: String(i + 1) })) });

export const DE_TA_L5_HK2: RawPhieu[] = [

  // ───────────────────────────── CUỐI HỌC KÌ 2 (Unit 11–20) ─────────────────────────────
  deTA({
    ...C,
    so: 1,
    mota: 'Đề cuối học kì 2 Tiếng Anh 5 Global Success (Unit 11–20), 4 kĩ năng mỗi kĩ năng 2,5 điểm: nghe đánh số tranh, nghe chọn đáp án, nghe đúng sai; tìm từ khác loại, nối câu hỏi – trả lời, đọc đoạn văn đúng sai; viết từ từ chữ cái, trả lời theo gợi ý, sắp xếp câu; phần nói 3 phần.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number the pictures.',
            'K: Number one.',
            'M: How can I get to Dragon Bridge?',
            "F: You can get there by bicycle. It isn't far.",
            'K: Number two.',
            'F: Where are you going to visit this summer, Nam?',
            "M: I'm going to visit Phong Nha Cave.",
            'K: Number three.',
            'M: What are you reading, Mai?',
            "F: I'm reading The Fox and the Crow. I like the crow.",
            'K: Number four.',
            'F: What do you usually wear in winter, Tom?',
            'M: I wear a jumper.',
          ),
          soTranh([['sweater', 4], ['bike', 1], ['crow', 3], ['cave', 2]]),
        ],
        1,
      ),
      B(
        '2. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'F: What did your family do in Nha Trang, Ben?',
            'M: We swam in the sea and bought souvenirs.',
            'K: Number two.',
            'M: Where will you go for Tet, Linh?',
            "F: I'll go to my grandparents' house in Hue.",
            'K: Number three.',
            'F: How does your mother stay healthy, Minh?',
            'M: She does morning exercise every day.',
            'K: Number four.',
            "M: What's the matter, Mary?",
            'F: I have a toothache.',
            'M: You should go to the dentist.',
          ),
          mc("1. What did Ben's family do in Nha Trang?", ['They visited a museum.', 'They swam and bought souvenirs.', 'They went camping.'], 1),
          mc('2. Where will Linh go for Tet?', ['To Ha Noi.', 'To Da Nang.', 'To Hue.'], 2),
          mc("3. How does Minh's mother stay healthy?", ['She does morning exercise.', 'She plays sports.', 'She goes for a walk.'], 0),
          mc('4. What should Mary do?', ['Go to the doctor.', 'Go to bed early.', 'Go to the dentist.'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (0.5 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: What are you going to do this summer, Ben?',
            "M: I'm going to practise swimming. And I'm going to join a music club.",
            'F: Sounds great!',
          ),
          text(`1. Ben is going to practise swimming this summer. ${ds(true)}`),
          text(`2. Ben is going to go camping this summer. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '4. Circle the odd one out. (0.5 point)',
        [
          mc('1.', ['spring', 'autumn', 'winter', 'jumper'], 3),
          mc('2.', ['cave', 'bus', 'taxi', 'train'], 0),
        ],
        0.5,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ["1. How's the weather in Ha Noi in autumn?", '2. How did Snow White cook?', '3. How can I get to Ngo Mon Square?', "4. What will you do on Children's Day?"],
            ['a. You can get there by taxi.', "b. It's cool.", "c. We'll dance and sing.", 'd. She cooked well.'],
            [1, 3, 0, 2],
          ),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "My name is Bill. I live in Sydney. In Sydney, it's hot in December because it's summer there. In July, it's winter, so it's cold and I usually wear a jumper. This summer, I'm going to visit Viet Nam with my parents. We're going to visit Ha Long Bay and Hoi An Old Town. My father thinks Hoi An is beautiful.",
            true,
          ),
          text(`1. It's summer in Sydney in December. ${ds(true)}`),
          text(`2. Bill usually wears a jumper in July. ${ds(true)}`),
          text(`3. Bill is going to visit Viet Nam alone. ${ds(false)}`),
          text(`4. Bill's father thinks Hoi An is exciting. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '7. Look at the letters and write the words. (0.5 point)',
        [
          text(`1. (e c a u l p e f) → I think Ban Gioc Waterfall is quiet and ${dien('peaceful')}.`),
          text(`2. (v u n i s e r o s) → We bought some ${dien('souvenirs')} in Hoi An.`),
        ],
        0.5,
      ),
      B(
        '8. Answer the questions. Use the words in brackets. (1 point)',
        [
          text(`1. How's the weather in Ha Noi in summer? (hot)  →  ${dien("It's hot.|It is hot.|It's hot in summer.|It is hot in summer.")}`),
          text(`2. How often does your father play sports? (twice a week)  →  ${dien('He plays sports twice a week.|My father plays sports twice a week.|Twice a week.')}`),
          text(`3. How far is it from your house to school? (about two kilometres)  →  ${dien("It's about two kilometres.|It is about two kilometres.|It's about 2 kilometres.|It is about 2 kilometres.|It's about two kilometres from my house to school.|It is about two kilometres from my house to school.")}`),
          text(`4. What do you think of Dam Sen Aquarium? (interesting)  →  ${dien("I think it's interesting.|I think it is interesting.|It's interesting.|It is interesting.")}`),
        ],
        1,
      ),
      B(
        '9. Rearrange the words to make sentences. (1 point)',
        [
          xep(1, ['can get', 'there', 'You', 'by bus', '.'], 'You can get there by bus.'),
          xep(2, ["it's", 'I think', 'fantastic', '.'], "I think it's fantastic.|I think it is fantastic."),
          xep(3, ['decorate', 'Will', 'the house', 'you', '?'], 'Will you decorate the house?'),
          xep(4, ['should', 'You', 'go to bed', 'early', '.'], 'You should go to bed early.'),
        ],
        1,
      ),
      B(
        '10. Getting to know each other. (0.5 point)',
        noi_hoi(['Can you tell me about yourself?', 'What did you do with your family last weekend?'], ["I'm … I'm in class …", 'We …']),
        0.5,
      ),
      B(
        '11. Talk about your summer plan. (1 point)',
        noi_hoi(
          ['Where are you going to visit this summer?', 'How can you get there?', 'What are you going to do there?', 'What do you think of that place?'],
          ["I'm going to visit …", 'I can get there by … / on foot.', "I'm going to …", "I think it's …"],
        ),
        1,
      ),
      B(
        '12. Answer the questions. (1 point)',
        noi_hoi(
          ['What will you do at Tet?', 'How do you stay healthy?', 'Which season do you like?', 'What do you usually wear in that season?'],
          ["I'll decorate the house / visit my grandparents …", 'I do morning exercise / eat healthy food …', 'I like …', 'I wear …'],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 2,
    mota: 'Đề cuối học kì 2 Tiếng Anh 5 Global Success (Unit 11–20), 4 kĩ năng mỗi kĩ năng 2,5 điểm: nghe đánh số câu, nghe chọn đáp án, nghe đúng sai; nhìn tranh đúng sai, đọc điền từ vào truyện, đọc hiểu chọn đáp án; viết từ từ chữ cái, chia động từ, sắp xếp câu; phần nói 3 phần.',
    bai: [
      B(
        '1. Listen and number the sentences. (1 point)',
        [
          nghe(
            'K: Listen and number the sentences.',
            'K: Number one.',
            "F: How's the weather in Ha Noi in spring?",
            "M: It's warm.",
            'K: Number two.',
            "M: What will you do on Children's Day, Lucy?",
            "F: We'll have a party.",
            'K: Number three.',
            'F: How often does your brother play football?',
            'M: Twice a week.',
            'K: Number four.',
            'M: How far is it from Can Tho to Vinh Long?',
            "F: It's about forty kilometres.",
          ),
          text(`a. He plays football twice a week.  ${so(3)}`),
          text(`b. It's warm in Ha Noi in spring.  ${so(1)}`),
          text(`c. It's about 40 kilometres.  ${so(4)}`),
          text(`d. They'll have a party on Children's Day.  ${so(2)}`),
        ],
        1,
      ),
      B(
        '2. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            "M: What's the matter, Lucy?",
            'F: I have a stomach ache.',
            'K: Number two.',
            'F: How does your grandfather stay healthy, Nam?',
            'M: He goes for a walk every morning.',
            'K: Number three.',
            'F: Where were you last weekend, Minh?',
            'M: We were at the beach. We swam there.',
            'K: Number four.',
            'F: What are you going to do this summer, Tom?',
            "M: I'm going to go camping with my father.",
          ),
          mc("1. What's the matter with Lucy?", ['She has a headache.', 'She has a stomach ache.', 'She has a toothache.'], 1),
          mc("2. How does Nam's grandfather stay healthy?", ['He plays sports.', 'He does morning exercise.', 'He goes for a walk.'], 2),
          mc('3. What did Minh do at the beach?', ['He swam.', 'He bought souvenirs.', 'He took photos.'], 0),
          mc('4. What is Tom going to do this summer?', ['join a music club', 'go camping', 'practise swimming'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (0.5 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Where do you want to visit, Ben?',
            'M: I want to visit Ha Noi Opera House.',
            "F: It's far from here. How can we get there?",
            'M: We can get there by taxi.',
          ),
          text(`1. Ben wants to visit Ha Noi Opera House. ${ds(true)}`),
          text(`2. They can get there by bus. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '4. Look and read. Write True (T) or False (F). (0.5 point)',
        [
          tranh(['train', 'beach']),
          text(`1. You can get to Hue by train. ${ds(true)}`),
          text(`2. This summer, I'm going to visit a cave. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '5. Read and complete. Use the words in the box. There is one extra word. (1 point)',
        [
          { t: 'lines', items: ['main characters', 'worked', 'sang', 'cold', 'hot'], cols: 5, boxed: true },
          text(
            'My favourite story is The Ant and the Grasshopper. The (1) ___ are an ant and a grasshopper. In summer, the ant (2) ___ hard every day, but the grasshopper didn’t work. He (3) ___ beautifully all day. In winter, the weather was very (4) ___. The ant had a lot of food, but the grasshopper had nothing to eat.',
            true,
          ),
          text(`(1) ${dien('main characters')}`),
          text(`(2) ${dien('worked')}`),
          text(`(3) ${dien('sang')}`),
          text(`(4) ${dien('cold')}`),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text(
            "Hi, I'm Mai. This summer, my family is going to visit Phong Nha Cave. It's far from Ha Noi, so we're going to get there by bus. My brother saw some photos of the cave. He thinks it's fantastic. After that, we're going to visit Hue. My mother wants to visit Ngo Mon Square. It's very hot in Hue in summer, so we're going to take a lot of water.",
            true,
          ),
          mc("1. Where is Mai's family going to visit first?", ['Phong Nha Cave', 'Ngo Mon Square', 'Ha Long Bay'], 0),
          mc('2. How are they going to get to Phong Nha Cave?', ['by taxi', 'on foot', 'by bus'], 2),
          mc("3. What does Mai's brother think of the cave?", ["It's peaceful.", "It's fantastic.", "It's beautiful."], 1),
          mc('4. Why are they going to take a lot of water?', ["Because it's hot in Hue.", "Because it's cold in Hue.", 'Because Hue is near.'], 0),
        ],
        1,
      ),
      B(
        '7. Look at the letters and write the words. (0.5 point)',
        [
          text(`1. (p u m j e r) → It's cold today. I'll wear a ${dien('jumper')}.`),
          text(`2. (c e r o t a d e) → Will you ${dien('decorate')} the house for Tet?`),
        ],
        0.5,
      ),
      B(
        '8. Write the correct form of the verbs. (1 point)',
        [
          text(`1. Last weekend, we (buy) ${dien('bought')} souvenirs in Hoi An.`),
          text(`2. Snow White (cook) ${dien('cooked')} well for the seven dwarfs.`),
          text(`3. This summer, I (be going to / visit) ${dien("am going to visit|'m going to visit")} an eco-farm.`),
          text(`4. My sister usually (wear) ${dien('wears')} jeans in autumn.`),
        ],
        1,
      ),
      B(
        '9. Rearrange the words to make sentences. (1 point)',
        [
          xep(1, ['the weather', "How's", 'in autumn', 'in Ha Noi', '?'], "How's the weather in Ha Noi in autumn?|How is the weather in Ha Noi in autumn?"),
          xep(2, ['the hare', 'How', 'run', 'did', '?'], 'How did the hare run?'),
          xep(3, ['is it', 'How far', 'to Hue', 'from Da Nang', '?'], 'How far is it from Da Nang to Hue?'),
          xep(4, ['want to', 'I', 'Dragon Bridge', 'visit', '.'], 'I want to visit Dragon Bridge.'),
        ],
        1,
      ),
      B(
        '10. Getting to know each other. (0.5 point)',
        noi_hoi(['What class are you in?', 'How do you go to school?'], ["I'm in class 5…", 'I go to school by … / on foot.']),
        0.5,
      ),
      B(
        '11. Talk about your hometown. (1 point)',
        noi_hoi(
          ["How's the weather in your hometown in winter?", 'What do you usually wear in winter?', 'What do you think of your hometown?', 'How far is it from your house to school?'],
          ["It's …", 'I wear …', "I think it's …", "It's about … kilometres."],
        ),
        1,
      ),
      B(
        '12. Answer the questions. (1 point)',
        noi_hoi(
          ["What will you do on Children's Day?", 'Who is your favourite character in a story?', "What's he / she like?", 'What are you going to do this summer?'],
          ["We'll …", 'I like …', "He's / She's kind / clever …", "I'm going to …"],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 3,
    mota: 'Đề cuối học kì 2 Tiếng Anh 5 Global Success (Unit 11–20), 4 kĩ năng mỗi kĩ năng 2,5 điểm: nghe đánh số tranh, nghe chọn đáp án, nghe đúng sai; chọn từ đúng, đọc đoạn văn trả lời, sắp xếp hội thoại; viết từ từ chữ cái, viết câu theo gợi ý, sắp xếp câu; phần nói 3 phần.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number the pictures.',
            'K: Number one.',
            'M: How can I get to the museum, Mum?',
            "F: You can get there by taxi. It's far.",
            'K: Number two.',
            'M: Where are you going to visit this summer, Linh?',
            "F: I'm going to visit Phu Quoc Island.",
            'K: Number three.',
            'F: Who are the main characters in the story?',
            "M: They're the tortoise and the hare.",
            'K: Number four.',
            'M: What do you think of Ban Gioc Waterfall?',
            "F: I think it's peaceful.",
          ),
          soTranh([['island', 2], ['waterfall', 4], ['taxi', 1], ['tortoise', 3]]),
        ],
        1,
      ),
      B(
        '2. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'F: Where were you last summer, Tom?',
            'M: I was in Nha Trang with my family.',
            'F: Did you swim?',
            'M: Yes, I did.',
            'K: Number two.',
            'M: What will you do at Tet, Mai?',
            "F: I'll decorate the house with my mum.",
            'K: Number three.',
            'F: What drink will you have at the party?',
            "M: We'll have orange juice.",
            'K: Number four.',
            "M: What's the matter, Lucy?",
            'F: I have a sore throat.',
          ),
          mc('1. Where was Tom last summer?', ['In Hue.', 'In Nha Trang.', 'In Sa Pa.'], 1),
          mc('2. What will Mai do at Tet?', ['decorate the house', 'go to the beach', 'go camping'], 0),
          mc('3. What drink will they have at the party?', ['milk', 'lemonade', 'orange juice'], 2),
          mc("4. What's the matter with Lucy?", ['She has a fever.', 'She has a sore throat.', 'She has a headache.'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (0.5 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Do you like Snow White, Tom?',
            "M: Yes, I do. She's kind.",
            'F: How did she cook?',
            'M: She cooked well.',
          ),
          text(`1. Tom thinks Snow White is kind. ${ds(true)}`),
          text(`2. Tom doesn't like Snow White. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '4. Read and choose the correct word. (0.5 point)',
        [
          mc("1. It's very hot in summer. I usually wear a ___.", ['jumper', 'coat', 'T-shirt'], 2),
          mc("2. The museum isn't far. You can get there ___ foot.", ['on', 'by', 'in'], 0),
        ],
        0.5,
      ),
      B(
        '5. Read and answer the questions. Write ONE word. (1 point)',
        [
          text(
            "Hello, I'm Lucy. I live in Sydney. In Sydney, it's cold in July because it's winter. I usually wear jeans and a jumper. Last July, my family visited Viet Nam. It was summer, and it was very hot in Ha Noi! We went to Ha Noi Opera House by bus and then walked to Hoan Kiem Lake. I think Ha Noi is exciting.",
            true,
          ),
          text(`1. How's the weather in Sydney in July?  →  It's ${dien('cold')}.`),
          text(`2. What does Lucy usually wear in winter?  →  She wears jeans and a ${dien('jumper')}.`),
          text(`3. How did they get to Ha Noi Opera House?  →  By ${dien('bus')}.`),
          text(`4. What does Lucy think of Ha Noi?  →  She thinks it's ${dien('exciting')}.`),
        ],
        1,
      ),
      B(
        '6. Read and put the dialogue in order (1–5). (1 point)',
        [
          text("c. Excuse me! I'm lost.  1 (example)"),
          text(`a. Thank you very much.  ${dien('5')}`),
          text(`b. Where do you want to go?  ${dien('2')}`),
          text(`d. You can get there by bus. The bus stop is over there.  ${dien('4')}`),
          text(`e. I want to go to Dragon Bridge. How can I get there?  ${dien('3')}`),
        ],
        1,
      ),
      B(
        '7. Look at the letters and write the words. (0.5 point)',
        [
          text(`1. (t r e s k i l o m e) → It's about ten ${dien('kilometres')} from my house to the zoo.`),
          text(`2. (t h y l e a h) → I eat fruit and vegetables to stay ${dien('healthy')}.`),
        ],
        0.5,
      ),
      B(
        '8. Write sentences. Use the words given. (1 point)',
        [
          text(`1. It / be / cool / in autumn  →  ${dien("It's cool in autumn.|It is cool in autumn.")}`),
          text(`2. Yesterday / my brother / run / fast  →  ${dien('Yesterday, my brother ran fast.|Yesterday my brother ran fast.|My brother ran fast yesterday.')}`),
          text(`3. I / be going to / visit / Dam Sen Aquarium / this summer  →  ${dien("I'm going to visit Dam Sen Aquarium this summer.|I am going to visit Dam Sen Aquarium this summer.")}`),
          text(`4. You / can / get / there / by bicycle  →  ${dien('You can get there by bicycle.')}`),
        ],
        1,
      ),
      B(
        '9. Rearrange the words to make sentences. (1 point)',
        [
          xep(1, ['you', 'What', 'think of', 'do', 'Hoi An', '?'], 'What do you think of Hoi An?'),
          xep(2, ['stay healthy', 'How', 'does', 'she', '?'], 'How does she stay healthy?'),
          xep(3, ['going to', "I'm", 'visit', 'my grandparents', '.'], "I'm going to visit my grandparents.|I am going to visit my grandparents."),
          xep(4, ['the dentist', 'should', 'You', 'go to', '.'], 'You should go to the dentist.'),
        ],
        1,
      ),
      B(
        '10. Getting to know each other. (0.5 point)',
        noi_hoi(['Can you tell me about your family?', 'Where were you last weekend?'], ['There are … people in my family …', 'I was at …']),
        0.5,
      ),
      B(
        '11. Talk about your favourite story. (1 point)',
        noi_hoi(
          ['What story do you like?', 'Who are the main characters?', "What's the main character like?", 'Do you like him / her? Why?'],
          ['I like …', "They're …", "He's / She's kind / clever / lazy …", "Yes, I do. / No, I don't. Because he / she …"],
        ),
        1,
      ),
      B(
        '12. Answer the questions. (1 point)',
        noi_hoi(
          ['What did you do with your family last summer?', 'What do you think of Ha Long Bay?', 'Where do you want to visit in Viet Nam?', 'How can you get there?'],
          ['We …', "I think it's …", 'I want to visit …', 'I can get there by …'],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 4,
    mota: 'Đề cuối học kì 2 Tiếng Anh 5 Global Success (Unit 11–20), 4 kĩ năng mỗi kĩ năng 2,5 điểm: nghe đánh số câu, nghe chọn đáp án, nghe đúng sai; tìm từ khác loại, nối câu hỏi – trả lời, đọc đoạn văn đúng sai; viết từ từ chữ cái, trả lời theo gợi ý, sắp xếp câu; phần nói 3 phần.',
    bai: [
      B(
        '1. Listen and number the sentences. (1 point)',
        [
          nghe(
            'K: Listen and number the sentences.',
            'K: Number one.',
            "M: How's the weather in Ha Noi in autumn?",
            "F: It's cool.",
            'K: Number two.',
            'F: How far is it from Hue to Da Nang?',
            "M: It's about one hundred kilometres.",
            'K: Number three.',
            'M: What are you going to do this summer?',
            "F: I'm going to visit an eco-farm.",
            'K: Number four.',
            'F: How did the grasshopper sing?',
            'M: He sang beautifully.',
          ),
          text(`a. I'm going to visit an eco-farm.  ${so(3)}`),
          text(`b. He sang beautifully.  ${so(4)}`),
          text(`c. It's cool.  ${so(1)}`),
          text(`d. It's about 100 kilometres.  ${so(2)}`),
        ],
        1,
      ),
      B(
        '2. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            "M: What will you do on Children's Day, Lucy?",
            "F: We'll have a party and dance.",
            'M: What food will you have?',
            "F: We'll have pizza.",
            'K: Number two.',
            'F: How does your grandfather stay healthy, Minh?',
            'M: He plays sports. He also eats healthy food.',
            'K: Number three.',
            'M: Where do you want to visit, Mary?',
            'F: I want to visit Ho Chi Minh City Museum.',
            'K: Number four.',
            'F: What do you usually wear in autumn?',
            'M: I wear jeans.',
          ),
          mc("1. What food will they have on Children's Day?", ['burgers', 'pizza', 'spring rolls'], 1),
          mc("2. How does Minh's grandfather stay healthy?", ['He does morning exercise.', 'He goes for a walk.', 'He plays sports.'], 2),
          mc('3. Where does Mary want to visit?', ['Dragon Bridge', 'Ho Chi Minh City Museum', 'Ngo Mon Square'], 1),
          mc('4. What does the boy usually wear in autumn?', ['jeans', 'trousers', 'a jumper'], 0),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (0.5 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'M: What did you do last summer, Linh?',
            'F: I grew vegetables on the farm with my grandparents.',
            'M: And this summer?',
            "F: I'm going to join a music club.",
          ),
          text(`1. Linh grew vegetables last summer. ${ds(true)}`),
          text(`2. This summer, Linh is going to visit her grandparents. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '4. Circle the odd one out. (0.5 point)',
        [
          mc('1.', ['headache', 'toothache', 'sore throat', 'dentist'], 3),
          mc('2.', ['kind', 'slowly', 'fast', 'well'], 0),
        ],
        0.5,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ['1. What do you usually wear in spring?', '2. How did the ant work?', '3. What do you think of Sydney Opera House?', '4. How far is it from your house to the bus stop?'],
            ['a. He worked hard.', "b. It's about one kilometre.", 'c. I wear a warm blouse.', "d. I think it's beautiful."],
            [2, 0, 3, 1],
          ),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Last Sunday, Nam and his friends visited Hoi An Old Town. It's about twenty-nine kilometres from Da Nang, so they got there by bus. In the morning, they saw some interesting places and took photos. In the afternoon, it was hot, so they drank fresh juice. Nam thinks Hoi An is peaceful, but his friend Tom thinks it's exciting.",
            true,
          ),
          text(`1. Nam visited Hoi An Old Town with his family. ${ds(false)}`),
          text(`2. They went to Hoi An by bus. ${ds(true)}`),
          text(`3. It was cold in the afternoon. ${ds(false)}`),
          text(`4. Tom thinks Hoi An is exciting. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Look at the letters and write the words. (0.5 point)',
        [
          text(`1. (p i n g m a c) → We're going to go ${dien('camping')} in the mountains this summer.`),
          text(`2. (c e w i t) → My brother plays football ${dien('twice')} a week.`),
        ],
        0.5,
      ),
      B(
        '8. Answer the questions. Use the words in brackets. (1 point)',
        [
          text(`1. What do you usually wear in winter? (a jumper)  →  ${dien('I wear a jumper.|I usually wear a jumper.|I wear a jumper in winter.|I usually wear a jumper in winter.')}`),
          text(`2. How can I get to Dragon Bridge? (by bus)  →  ${dien('You can get there by bus.|You can get to Dragon Bridge by bus.')}`),
          text(`3. How did the hare run? (fast)  →  ${dien('He ran fast.|The hare ran fast.|It ran fast.')}`),
          text(`4. What's the matter with you? (a headache)  →  ${dien('I have a headache.|I have got a headache.|I\'ve got a headache.')}`),
        ],
        1,
      ),
      B(
        '9. Rearrange the words to make sentences. (1 point)',
        [
          xep(1, ['can', 'How', 'get to', 'I', 'the museum', '?'], 'How can I get to the museum?'),
          xep(2, ['cooked', 'Snow White', 'well', '.'], 'Snow White cooked well.'),
          xep(3, ['going to', "We're", 'visit', 'Ha Long Bay', 'this summer', '.'], "We're going to visit Ha Long Bay this summer.|We are going to visit Ha Long Bay this summer."),
          xep(4, ['do you', 'What', 'think of', 'Phong Nha Cave', '?'], 'What do you think of Phong Nha Cave?'),
        ],
        1,
      ),
      B(
        '10. Getting to know each other. (0.5 point)',
        noi_hoi(['Can you tell me about yourself?', 'How often do you play sports?'], ["I'm … I'm in class …", 'I play sports once / twice a week / every day.']),
        0.5,
      ),
      B(
        '11. Talk about a place of interest. (1 point)',
        noi_hoi(
          ['Which place in Viet Nam do you want to visit?', 'How far is it from your home?', 'How can you get there?', 'What do you think of it?'],
          ['I want to visit …', "It's about … kilometres.", 'I can get there by … / on foot.', "I think it's …"],
        ),
        1,
      ),
      B(
        '12. Answer the questions. (1 point)',
        noi_hoi(
          ["How's the weather in your hometown in summer?", 'What do you do to stay healthy?', 'Where will you go for Tet?', 'What should you do when you have a toothache?'],
          ["It's …", 'I … every day.', "I'll go to …", 'I should go to the dentist.'],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 5,
    mota: 'Đề cuối học kì 2 Tiếng Anh 5 Global Success (Unit 11–20), 4 kĩ năng mỗi kĩ năng 2,5 điểm: nghe đánh số tranh, nghe khoanh đáp án, nghe đúng sai; nhìn tranh đúng sai, đọc điền từ vào thư, đọc hiểu chọn đáp án; viết từ từ chữ cái, viết câu hỏi, sắp xếp câu; phần nói 3 phần.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number the pictures.',
            'K: Number one.',
            'F: What are you going to do this summer, Nam?',
            "M: I'm going to practise swimming.",
            'K: Number two.',
            'M: How can I get to Ngo Mon Square?',
            'F: You can get there by bus.',
            'K: Number three.',
            'F: What do you usually wear in winter, Bill?',
            'M: I wear a jumper.',
            'K: Number four.',
            "M: What's the matter, Mary?",
            'F: I have a headache.',
          ),
          soTranh([['head', 4], ['swimming pool', 1], ['bus', 2], ['sweater', 3]]),
        ],
        1,
      ),
      B(
        '2. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: How far is it from Hue to Hoi An?',
            "F: It's about one hundred and twenty-nine kilometres.",
            'K: Number two.',
            'F: Who are the main characters in your story, Tom?',
            "M: They're the fox and the crow.",
            'K: Number three.',
            "M: How's the weather in Ha Noi in spring?",
            "F: It's warm.",
            'K: Number four.',
            'M: Where are you going to visit this summer, Linh?',
            "F: I'm going to visit Dam Sen Aquarium.",
          ),
          text(`1. It's about ${ch('129', ['29', '100'], 1)} kilometres from Hue to Hoi An.`),
          text(`2. The main characters are the fox and the ${ch('crow', ['ant'], 1)}.`),
          text(`3. In spring, it's ${ch('warm', ['cool', 'hot'], 0)} in Ha Noi.`),
          text(`4. Linh is going to visit ${ch('Dam Sen Aquarium', ['Phong Nha Cave', 'Phu Quoc Island'], 2)}.`),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (0.5 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Where were you last weekend, Minh?',
            'M: I was at the beach with my family.',
            'F: Did you swim?',
            "M: No, I didn't. We took photos.",
          ),
          text(`1. Minh was at the beach with his family. ${ds(true)}`),
          text(`2. Minh swam last weekend. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '4. Look and read. Write True (T) or False (F). (0.5 point)',
        [
          tranh(['boat', 'tortoise']),
          text(`1. We can get to the island by boat. ${ds(true)}`),
          text(`2. This is the hare in the story. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '5. Read and complete. Use the words in the box. There is one extra word. (1 point)',
        [
          { t: 'lines', items: ['kilometres', 'far', 'by', 'think', 'often'], cols: 5, boxed: true },
          text(
            "Hi Tom, Next week, my class is going to visit Ha Noi Opera House. It's about ten (1) ___ from our school. It's (2) ___, so we're going to get there (3) ___ bus. My teacher says it's beautiful. What do you (4) ___ of it? Love, Linh",
            true,
          ),
          text(`(1) ${dien('kilometres')}`),
          text(`(2) ${dien('far')}`),
          text(`(3) ${dien('by')}`),
          text(`(4) ${dien('think')}`),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text(
            "Last weekend, my family went to Phong Nha Cave. We got there by car. The cave was very big and beautiful. My little brother didn't come with us because he had a stomach ache. He stayed at home with my grandmother. This summer, we're going to visit Phu Quoc Island. I'm going to go camping there.",
            true,
          ),
          mc('1. How did the family get to Phong Nha Cave?', ['by car', 'by taxi', 'by bicycle'], 0),
          mc("2. Why didn't the little brother go with them?", ['He had a toothache.', 'He had a stomach ache.', 'He had a sore throat.'], 1),
          mc('3. Who stayed at home with the little brother?', ['the father', 'the mother', 'the grandmother'], 2),
          mc('4. What is the writer going to do in Phu Quoc?', ['join a music club', 'go camping', 'visit a museum'], 1),
        ],
        1,
      ),
      B(
        '7. Look at the letters and write the words. (0.5 point)',
        [
          text(`1. (e w t a h r e) → How's the ${dien('weather')} in Sa Pa in winter?`),
          text(`2. (t a r c h e r a c) → Snow White is the main ${dien('character')} in the story.`),
        ],
        0.5,
      ),
      B(
        '8. Read the answers and write the questions. (1 point)',
        [
          text(`1. (How often / you / play sports)  →  ${dien('How often do you play sports?')}  – Twice a week.`),
          text(`2. (What / you / do / on Children's Day)  →  ${dien("What will you do on Children's Day?|What are you going to do on Children's Day?")}  – We'll sing and dance.`),
          text(`3. (How far / it / from Can Tho to Vinh Long)  →  ${dien('How far is it from Can Tho to Vinh Long?')}  – It's about forty kilometres.`),
          text(`4. (What / you / think of / Ha Long Bay)  →  ${dien('What do you think of Ha Long Bay?')}  – I think it's fantastic.`),
        ],
        1,
      ),
      B(
        '9. Rearrange the words to make sentences. (1 point)',
        [
          xep(1, ['want to', 'Where', 'do you', 'visit', '?'], 'Where do you want to visit?'),
          xep(2, ['ran', 'The hare', 'fast', '.'], 'The hare ran fast.'),
          xep(3, ['will', 'We', 'have', 'a party', '.'], "We will have a party.|We'll have a party."),
          xep(4, ['the matter', "What's", 'with you', '?'], "What's the matter with you?|What is the matter with you?"),
        ],
        1,
      ),
      B(
        '10. Getting to know each other. (0.5 point)',
        noi_hoi(['What class are you in?', 'Where will you go for Tet?'], ["I'm in class 5…", "I'll go to …"]),
        0.5,
      ),
      B(
        '11. Look at the pictures and answer. (1 point)',
        [
          tranh(['bus', 'bike', 'plane', 'train']),
          ...noi_hoi(
            ['(Tranh 1, 2) How do you go to school?', '(Tranh 3) Where do you want to go by plane?', '(Tranh 4) How far is it from your home to the train station?', 'Which one do you like? Why?'],
            ['I go to school by bus / by bike / on foot.', 'I want to go to …', "It's about … kilometres.", "I like … because it's …"],
          ),
        ],
        1,
      ),
      B(
        '12. Talk about the seasons. (1 point)',
        noi_hoi(
          ['Which season do you like?', "How's the weather in that season?", 'What do you usually wear in that season?', 'What are you going to do this summer?'],
          ['I like …', "It's … (hot / cool / cold / warm)", 'I wear …', "I'm going to …"],
        ),
        1,
      ),
    ],
  }),
];
