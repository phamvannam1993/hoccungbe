// Đề Tiếng Anh lớp 5 học kì 2 — sách Global Success 5 (Unit 11–20). 40 phút.
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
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
import type { RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';
const CUOI = { 0: 'PART A. LISTENING (3 points)', 3: 'PART B. READING (3 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const C = { lop: 5, ki: 'cuoi-hk2' as const, units: 'Unit 11–20', thoiGian: 40, phan: CUOI };

export const DE_TA_L5_HK2: RawPhieu[] = [

  // ───────────────────────────── CUỐI HỌC KÌ 2 (Unit 11–20) ─────────────────────────────
  deTA({
    ...C,
    so: 1,
    mota: 'Đề cuối học kì 2 Tiếng Anh 5 Global Success (Unit 11–20): nghe chọn tranh, nghe nối, nghe điền; đọc nối câu hỏi – trả lời, đọc đoạn văn đúng sai, chọn đáp án; viết sắp xếp câu, trả lời theo gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'M: How can I get to Dragon Bridge?',
            "F: You can get there by bicycle. It isn't far.",
            'K: Number two.',
            'F: Where are you going to visit this summer, Nam?',
            "M: I'm going to visit Phong Nha Cave.",
            'K: Number three.',
            'M: What are you reading, Mai?',
            "F: I'm reading a story.",
            'M: Who are the main characters?',
            "F: They're the fox and the crow.",
            'K: Number four.',
            'F: What do you usually wear in winter, Tom?',
            'M: I wear a jumper.',
          ),
          ...chonTranh('1. How can the boy get to Dragon Bridge?', ['bus', 'taxi', 'bike'], 2),
          ...chonTranh('2. Where is Nam going to visit this summer?', ['cave', 'island', 'river'], 0),
          ...chonTranh('3. Which animal is in Mai’s story?', ['tortoise', 'crow', 'rabbit'], 1),
          ...chonTranh('4. What does Tom usually wear in winter?', ['skirt', 'sweater', 'sandals'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What are they going to do this summer?',
            "F: I'm Mai. I'm going to join a music club.",
            "M: I'm Nam. I'm going to go camping.",
            "F: I'm Linh. I'm going to visit an eco-farm.",
            "M: I'm Ben. I'm going to practise swimming.",
          ),
          noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], ['a. practise swimming', 'b. join a music club', 'c. visit an eco-farm', 'd. go camping'], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: What do you think of Hoi An Old Town, Tom?',
            "M: I think it's exciting.",
            'F: How far is it from Da Nang to Hoi An?',
            "M: It's about twenty-nine kilometres.",
            'F: How can we get there?',
            'M: We can get there by bus.',
            'F: Do you want to visit Dragon Bridge too?',
            'M: Yes, I do.',
          ),
          text(`1. Tom thinks Hoi An Old Town is ${dien('exciting')}.`),
          text(`2. It's about ${dien('29|twenty-nine')} kilometres from Da Nang to Hoi An.`),
          text(`3. They can get there by ${dien('bus')}.`),
          text(`4. Tom wants to visit ${dien('Dragon')} Bridge too.`),
        ],
        1,
      ),
      B(
        '4. Read and match. (1 point)',
        [
          noi(
            ["1. How's the weather in Ha Noi in autumn?", '2. Who are the main characters in the story?', '3. How can I get to Ngo Mon Square?', '4. What are you going to do this summer?'],
            ['a. You can get there by taxi.', "b. It's cool.", "c. I'm going to visit an eco-farm.", "d. They're Snow White and the seven dwarfs."],
            [1, 3, 0, 2],
          ),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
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
        '6. Read and choose the correct answer. (1 point)',
        [
          mc('1. The tortoise walked slowly, but the hare ran ___.', ['slowly', 'beautifully', 'fast'], 2),
          mc("2. ___ do you think of Ban Gioc Waterfall? – I think it's peaceful.", ['What', 'How', 'Where'], 0),
          mc("3. How ___ is it from Hue to Da Nang? – It's about 100 kilometres.", ['far', 'often', 'many'], 0),
          mc("4. I'm going ___ Phu Quoc Island this summer.", ['visit', 'to visit', 'visiting'], 1),
        ],
        1,
      ),
      B(
        '7. Put the words in order. (1 point)',
        [
          xep(1, ['in summer', 'usually', 'What', 'wear', 'do you', '?'], 'What do you usually wear in summer?'),
          xep(2, ['can get', 'there', 'You', 'by bus', '.'], 'You can get there by bus.'),
          xep(3, ['to join', "I'm going", 'a music club', 'this summer', '.'], "I'm going to join a music club this summer.|I am going to join a music club this summer."),
          xep(4, ["it's", 'I think', 'fantastic', '.'], "I think it's fantastic.|I think it is fantastic."),
        ],
        1,
      ),
      B(
        '8. Answer the questions. Use the words in brackets. (1 point)',
        [
          text(`1. How's the weather in Ha Noi in summer? (hot)  →  ${dien("It's hot.|It is hot.|It's hot in summer.|It is hot in summer.")}`),
          text(`2. How did Snow White cook? (well)  →  ${dien('She cooked well.|Snow White cooked well.')}`),
          text(`3. How far is it from your house to school? (about two kilometres)  →  ${dien("It's about two kilometres.|It is about two kilometres.|It's about 2 kilometres.|It is about 2 kilometres.|It's about two kilometres from my house to school.|It is about two kilometres from my house to school.")}`),
          text(`4. What do you think of Dam Sen Aquarium? (interesting)  →  ${dien("I think it's interesting.|I think it is interesting.|It's interesting.|It is interesting.")}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['What did you do last summer?', 'How do you stay healthy?', 'Which season do you like? Why?'], ['I … / We …', 'I … every day.', "I like … because it's …"]),
        1,
      ),
      B(
        '10. Talk about your summer plan. (1 point)',
        noi_hoi(['Where do you want to visit this summer?', 'How can you get there?', 'What are you going to do there?'], ["I'm going to visit …", 'I can get there by … / on foot.', "I'm going to …"]),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 2,
    mota: 'Đề cuối học kì 2 Tiếng Anh 5 Global Success (Unit 11–20): nghe chọn đáp án, nghe đúng sai, nghe khoanh; đọc điền từ vào đoạn văn, đọc chọn đáp án, nối vế câu; viết sắp xếp câu, chia động từ; phần nói.',
    bai: [
      B(
        '1. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            "M: How's the weather in Ha Noi in spring?",
            "F: It's warm.",
            'M: What do you usually wear in spring?',
            'F: I wear a warm blouse.',
            'K: Number two.',
            'F: What are you reading, Nam?',
            "M: I'm reading a story.",
            'F: Who are the main characters?',
            "M: They're the ant and the grasshopper.",
            'K: Number three.',
            'M: How far is it from Can Tho to Vinh Long?',
            "F: It's about forty kilometres.",
            'K: Number four.',
            'F: What are you going to do this summer, Tom?',
            "M: I'm going to go camping with my father.",
            'F: Sounds fun!',
          ),
          mc('1. What does the girl usually wear in spring?', ['a jumper', 'a warm blouse', 'jeans'], 1),
          mc("2. Who are the main characters in Nam's story?", ['the fox and the crow', 'the tortoise and the hare', 'the ant and the grasshopper'], 2),
          mc('3. How far is it from Can Tho to Vinh Long?', ['about 40 kilometres', 'about 14 kilometres', 'about 400 kilometres'], 0),
          mc('4. What is Tom going to do this summer?', ['join a music club', 'go camping', 'practise swimming'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'F: Where do you want to visit, Ben?',
            'M: I want to visit Ha Noi Opera House.',
            "F: It's far from here. How can we get there?",
            'M: We can get there by taxi.',
            'F: OK. What do you think of Ha Noi?',
            "M: I think it's beautiful.",
          ),
          text(`1. Ben wants to visit Ha Noi Opera House. ${ds(true)}`),
          text(`2. Ha Noi Opera House is near here. ${ds(false)}`),
          text(`3. They can get there by bus. ${ds(false)}`),
          text(`4. Ben thinks Ha Noi is beautiful. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: Did you take photos in Hoi An, Lucy?',
            'F: Yes, I did. I took photos with my sister.',
            'K: Number two.',
            'F: How did the hare run?',
            'M: He ran fast.',
            'K: Number three.',
            'M: How can I get to Hoan Kiem Lake?',
            "F: You can get there on foot. It isn't far.",
            'K: Number four.',
            "F: How's the weather in Ha Noi in winter?",
            "M: It's cold and dry.",
          ),
          text(`1. Lucy took photos with her ${ch('sister', ['brother'], 0)}.`),
          text(`2. The hare ran ${ch('fast', ['well', 'beautifully'], 2)}.`),
          text(`3. You can get to Hoan Kiem Lake ${ch('on foot', ['by bus', 'by bicycle'], 1)}.`),
          text(`4. In winter, it's ${ch('cold', ['cool', 'hot'], 2)} and dry in Ha Noi.`),
        ],
        1,
      ),
      B(
        '4. Read and complete. Use the words in the box. (1 point)',
        [
          text('main characters · worked · sang · cold · hot', true),
          text(
            'My favourite story is The Ant and the Grasshopper. The (1) ___ are an ant and a grasshopper. In summer, the ant (2) ___ hard every day, but the grasshopper didn’t work. He (3) ___ beautifully all day. In winter, the weather was very (4) ___. The ant had a lot of food, but the grasshopper had nothing to eat.',
          ),
          text(`(1) ${dien('main characters')}`),
          text(`(2) ${dien('worked')}`),
          text(`(3) ${dien('sang')}`),
          text(`(4) ${dien('cold')}`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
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
        '6. Read and match. (1 point)',
        [
          noi(
            ["1. It's very cold today, so", '2. Snow White was kind.', '3. The museum is far from here, so', '4. I want to stay healthy, so'],
            ['a. we can get there by taxi.', "b. I'm going to practise swimming this summer.", "c. I'll wear a jumper.", 'd. She cooked for the seven dwarfs every day.'],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '7. Put the words in order. (1 point)',
        [
          xep(1, ['the weather', "How's", 'in autumn', 'in Ha Noi', '?'], "How's the weather in Ha Noi in autumn?|How is the weather in Ha Noi in autumn?"),
          xep(2, ['the ant', 'How', 'work', 'did', '?'], 'How did the ant work?'),
          xep(3, ['is it', 'How far', 'to Hue', 'from Da Nang', '?'], 'How far is it from Da Nang to Hue?'),
          xep(4, ['want to', 'I', 'Dragon Bridge', 'visit', '.'], 'I want to visit Dragon Bridge.'),
        ],
        1,
      ),
      B(
        '8. Write the correct form of the verbs. (1 point)',
        [
          text(`1. In the story, the grasshopper (sing) ${dien('sang')} beautifully.`),
          text(`2. Snow White (cook) ${dien('cooked')} well for the seven dwarfs.`),
          text(`3. This summer, I (be going to / visit) ${dien("am going to visit|'m going to visit")} an eco-farm.`),
          text(`4. My sister usually (wear) ${dien('wears')} jeans in autumn.`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['What do you usually wear in summer?', 'Who is your favourite character in a story? Why?', 'How do you go to school?'], ['I wear …', 'I like … because he / she …', 'I go to school by … / on foot.']),
        1,
      ),
      B(
        '10. Talk about your hometown. (1 point)',
        noi_hoi(["How's the weather in your hometown in winter?", 'What do you think of your hometown?', 'How far is it from your house to school?'], ["It's …", "I think it's …", "It's about … kilometres."]),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 3,
    mota: 'Đề cuối học kì 2 Tiếng Anh 5 Global Success (Unit 11–20): nghe chọn tranh, nghe điền, nghe nối; đọc chọn đáp án, đọc trả lời câu hỏi, sắp xếp hội thoại; viết câu theo gợi ý, đặt câu hỏi; phần nói.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'M: How can I get to the museum, Mum?',
            "F: You can get there by taxi. It's far.",
            'K: Number two.',
            'M: Where are you going to visit this summer, Linh?',
            "F: I'm going to visit Phu Quoc Island.",
            'M: Are you going to visit Huong River?',
            "F: No, I'm not.",
            'K: Number three.',
            'F: Who are the main characters in the story?',
            "M: They're the tortoise and the hare.",
            'K: Number four.',
            'M: What do you think of Ban Gioc Waterfall?',
            "F: I think it's peaceful.",
          ),
          ...chonTranh('1. How can the boy get to the museum?', ['bike', 'bus', 'taxi'], 2),
          ...chonTranh('2. Where is Linh going to visit this summer?', ['river', 'island', 'cave'], 1),
          ...chonTranh('3. Which animal is a main character in the story?', ['tortoise', 'fox', 'crow'], 0),
          ...chonTranh('4. Which place does the girl think is peaceful?', ['beach', 'cave', 'waterfall'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: Do you like Snow White, Tom?',
            "M: Yes, I do. She's kind.",
            'F: How did she cook?',
            'M: She cooked well.',
            'F: Who worked hard in the story?',
            'M: The seven dwarfs. They worked hard every day.',
          ),
          text(`1. Tom thinks Snow White is ${dien('kind')}.`),
          text(`2. Snow White cooked ${dien('well')}.`),
          text(`3. The seven ${dien('dwarfs')} worked hard.`),
          text(`4. They worked ${dien('hard')} every day.`),
        ],
        1,
      ),
      B(
        '3. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What do they think of these places?',
            "F: I'm Mai. I think Hoi An Old Town is exciting.",
            "M: I'm Nam. I think Ban Gioc Waterfall is peaceful.",
            "F: I'm Lucy. I think Sydney Opera House is beautiful.",
            "M: I'm Bill. I think Petronas Twin Towers are fantastic.",
          ),
          noi(
            ['1. Mai – Hoi An Old Town', '2. Nam – Ban Gioc Waterfall', '3. Lucy – Sydney Opera House', '4. Bill – Petronas Twin Towers'],
            ['a. beautiful', 'b. fantastic', 'c. peaceful', 'd. exciting'],
            [3, 2, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '4. Read and choose the correct answer. (1 point)',
        [
          mc('1. What do you usually wear ___ winter?', ['in', 'on', 'at'], 0),
          mc("2. How ___ is it from Hue to Hoi An? – It's about 129 kilometres.", ['many', 'far', 'often'], 1),
          mc("3. You can get there ___ foot. It isn't far.", ['on', 'by', 'in'], 0),
          mc('4. The tortoise and the hare are the main ___ in the story.', ['places', 'characters', 'seasons'], 1),
        ],
        1,
      ),
      B(
        '5. Read and answer the questions. (1 point)',
        [
          text(
            "Hello, I'm Lucy. I live in Sydney. In Sydney, it's cold in July because it's winter. I usually wear jeans and a jumper. Last July, my family visited Viet Nam. It was summer, and it was very hot in Ha Noi! We went to Ha Noi Opera House by taxi and then walked to Hoan Kiem Lake. I think Ha Noi is exciting.",
            true,
          ),
          text(`1. How's the weather in Sydney in July?  →  It's ${dien('cold')}.`),
          text(`2. What does Lucy usually wear in winter?  →  She wears jeans and a ${dien('jumper')}.`),
          text(`3. How did they get to Ha Noi Opera House?  →  By ${dien('taxi')}.`),
          text(`4. What does Lucy think of Ha Noi?  →  She thinks it's ${dien('exciting')}.`),
        ],
        1,
      ),
      B(
        '6. Read and put the dialogue in order (1–5). (1 point)',
        [
          text(`a. Thank you very much.  ${dien('5')}`),
          text(`b. Where do you want to go?  ${dien('2')}`),
          text("c. Excuse me! I'm lost.  1 (example)"),
          text(`d. You can get there by bus. The bus stop is over there.  ${dien('4')}`),
          text(`e. I want to go to Dragon Bridge. How can I get there?  ${dien('3')}`),
        ],
        1,
      ),
      B(
        '7. Write sentences using the words given. (1 point)',
        [
          text(`1. It / be / cool / in autumn  →  ${dien("It's cool in autumn.|It is cool in autumn.")}`),
          text(`2. Yesterday / my brother / run / fast  →  ${dien('Yesterday, my brother ran fast.|Yesterday my brother ran fast.|My brother ran fast yesterday.')}`),
          text(`3. I / be going to / visit / Dam Sen Aquarium / this summer  →  ${dien("I'm going to visit Dam Sen Aquarium this summer.|I am going to visit Dam Sen Aquarium this summer.")}`),
          text(`4. You / can / get / there / by bicycle  →  ${dien('You can get there by bicycle.')}`),
        ],
        1,
      ),
      B(
        '8. Read the answers and write the questions. (1 point)',
        [
          text(`1. (How / the weather / in Ha Noi / in summer)  →  ${dien("How's the weather in Ha Noi in summer?|How is the weather in Ha Noi in summer?")}  – It's hot.`),
          text(`2. (What / you / think of / Hoi An Old Town)  →  ${dien('What do you think of Hoi An Old Town?')}  – I think it's exciting.`),
          text(`3. (How / I / get to / Ngo Mon Square)  →  ${dien('How can I get to Ngo Mon Square?')}  – You can get there by taxi.`),
          text(`4. (What / you / be going to / do / this summer)  →  ${dien('What are you going to do this summer?')}  – I'm going to join a music club.`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['What did you do with your family last weekend?', 'What do you think of Ha Long Bay?', 'Where do you want to visit in Viet Nam?'], ['We …', "I think it's …", 'I want to visit …']),
        1,
      ),
      B(
        '10. Talk about your favourite story. (1 point)',
        noi_hoi(['What story do you like?', "What's the main character like?", 'Do you like him / her? Why?'], ['I like …', "He's / She's kind / clever / lazy …", 'Yes, I do. / No, I don\'t. Because he / she …']),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 4,
    mota: 'Đề cuối học kì 2 Tiếng Anh 5 Global Success (Unit 11–20): nghe đánh số, nghe chọn đáp án, nghe điền; đọc nối câu hỏi – trả lời, đọc đoạn văn đúng sai, chọn từ điền thư; viết sắp xếp câu, trả lời theo gợi ý; phần nói.',
    bai: [
      B(
        '1. Listen and number (1–4). (1 point)',
        [
          nghe(
            'K: Listen and number.',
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
          text(`a. I'm going to visit an eco-farm.  ${dien('3')}`),
          text(`b. He sang beautifully.  ${dien('4')}`),
          text(`c. It's cool.  ${dien('1')}`),
          text(`d. It's about 100 kilometres.  ${dien('2')}`),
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
          mc("2. How does Minh's grandfather stay healthy?", ['He does yoga.', 'He drinks fresh juice.', 'He plays sports.'], 2),
          mc('3. Where does Mary want to visit?', ['Dragon Bridge', 'Ho Chi Minh City Museum', 'Ngo Mon Square'], 1),
          mc('4. What does the boy usually wear in autumn?', ['jeans', 'trousers', 'a jumper'], 0),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'M: What did you do last summer, Linh?',
            'F: I grew vegetables on the farm with my grandparents.',
            'M: And this summer?',
            "F: I'm going to join a music club.",
            'M: Sounds interesting! Where are you going to visit?',
            "F: I'm going to visit Huong River with my parents.",
          ),
          text(`1. Last summer, Linh grew ${dien('vegetables')} on the farm.`),
          text(`2. She was on the farm with her ${dien('grandparents')}.`),
          text(`3. This summer, she's going to join a ${dien('music')} club.`),
          text(`4. She's going to visit Huong ${dien('River')}.`),
        ],
        1,
      ),
      B(
        '4. Read and match. (1 point)',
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
        '5. Read and write True (T) or False (F). (1 point)',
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
        '6. Read and choose the correct word for each blank. (1 point)',
        [
          text(
            "Dear Ben,\nI'm in Da Nang now. It's summer, so the weather is (1) ___. Yesterday, I (2) ___ Dragon Bridge. It isn't far from my hotel, so I got there (3) ___ foot. Tomorrow, I'm going (4) ___ visit Hoi An. See you soon!\nMai",
            true,
          ),
          mc('(1)', ['hot', 'cold', 'cool'], 0),
          mc('(2)', ['visit', 'will visit', 'visited'], 2),
          mc('(3)', ['on', 'by', 'in'], 0),
          mc('(4)', ['at', 'in', 'to'], 2),
        ],
        1,
      ),
      B(
        '7. Put the words in order. (1 point)',
        [
          xep(1, ['can', 'How', 'get to', 'I', 'the museum', '?'], 'How can I get to the museum?'),
          xep(2, ['cooked', 'Snow White', 'well', '.'], 'Snow White cooked well.'),
          xep(3, ['going to', "We're", 'go camping', 'this summer', '.'], "We're going to go camping this summer.|We are going to go camping this summer."),
          xep(4, ['do you', 'What', 'think of', 'Ha Long Bay', '?'], 'What do you think of Ha Long Bay?'),
        ],
        1,
      ),
      B(
        '8. Answer the questions. Use the words in brackets. (1 point)',
        [
          text(`1. What do you usually wear in winter? (a jumper)  →  ${dien('I wear a jumper.|I usually wear a jumper.|I wear a jumper in winter.|I usually wear a jumper in winter.')}`),
          text(`2. How can I get to Dragon Bridge? (by bus)  →  ${dien('You can get there by bus.|You can get to Dragon Bridge by bus.')}`),
          text(`3. How did the hare run? (fast)  →  ${dien('He ran fast.|The hare ran fast.|It ran fast.')}`),
          text(`4. What is your sister going to do this summer? (practise swimming)  →  ${dien("She's going to practise swimming.|She is going to practise swimming.|She's going to practise swimming this summer.|She is going to practise swimming this summer.")}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(["How's the weather in your hometown in summer?", 'What do you do to stay healthy?', 'Where will you go for Tet?'], ["It's …", 'I … every day.', "I'll go to …"]),
        1,
      ),
      B(
        '10. Talk about a place of interest. (1 point)',
        noi_hoi(['Which place in Viet Nam do you like?', 'How can you get there?', 'What do you think of it?'], ['I want to visit …', 'I can get there by … / on foot.', "I think it's …"]),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 5,
    mota: 'Đề cuối học kì 2 Tiếng Anh 5 Global Success (Unit 11–20): nghe nối, nghe chọn tranh, nghe khoanh; đọc điền từ vào thư, đọc đoạn văn chọn đáp án, nối câu hỏi – trả lời; viết đặt câu hỏi, nhìn tranh viết; phần nói.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. How can they get there?',
            "F: I'm Mai. I want to go to Hoan Kiem Lake. I can get there on foot.",
            "M: I'm Ben. I want to go to Dragon Bridge. I can get there by bicycle.",
            "F: I'm Lucy. I want to go to Ha Noi Opera House. I can get there by taxi.",
            "M: I'm Minh. I want to go to Dam Sen Water Park. I can get there by bus.",
          ),
          noi(['1. Mai – Hoan Kiem Lake', '2. Ben – Dragon Bridge', '3. Lucy – Ha Noi Opera House', '4. Minh – Dam Sen Water Park'], ['a. by bus', 'b. on foot', 'c. by taxi', 'd. by bicycle'], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'F: What are you going to do this summer, Nam?',
            "M: I'm going to practise swimming.",
            'F: Are you going to join a music club?',
            "M: No, I'm not.",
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
          ...chonTranh('1. What is Nam going to do this summer?', ['drum', 'farm', 'swimming pool'], 2),
          ...chonTranh('2. How can the boy get to Ngo Mon Square?', ['plane', 'bus', 'bike'], 1),
          ...chonTranh('3. What does Bill usually wear in winter?', ['sweater', 'swimsuit', 'sandals'], 0),
          ...chonTranh('4. What’s the matter with Mary?', ['tooth', 'stomach', 'head'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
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
        '4. Read and complete. Use the words in the box. (1 point)',
        [
          text('kilometres · far · by · think · often', true),
          text(
            "Hi Tom,\nNext week, my class is going to visit Ha Noi Opera House. It's about ten (1) ___ from our school. It's (2) ___, so we're going to get there (3) ___ bus. My teacher says it's beautiful. What do you (4) ___ of it?\nLove, Linh",
          ),
          text(`(1) ${dien('kilometres')}`),
          text(`(2) ${dien('far')}`),
          text(`(3) ${dien('by')}`),
          text(`(4) ${dien('think')}`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          text(
            "Last weekend, my family went to Phong Nha Cave. We got there by bus. The cave was very big and beautiful. My little brother didn't come with us because he had a stomach ache. He stayed at home with my grandmother. This summer, we're going to visit Phu Quoc Island. I'm going to practise swimming there.",
            true,
          ),
          mc('1. How did the family get to Phong Nha Cave?', ['by bus', 'by taxi', 'by bicycle'], 0),
          mc("2. Why didn't the little brother go with them?", ['He had a toothache.', 'He had a stomach ache.', 'He had a sore throat.'], 1),
          mc('3. Who stayed at home with the little brother?', ['the father', 'the mother', 'the grandmother'], 2),
          mc('4. What is the writer going to do in Phu Quoc?', ['practise swimming', 'go camping', 'join a music club'], 0),
        ],
        1,
      ),
      B(
        '6. Read and match. (1 point)',
        [
          noi(
            ["1. How's the weather in Sydney in winter?", '2. How did the grasshopper sing?', '3. Where do you want to visit?', "4. What's the matter with Tom?"],
            ['a. I want to visit Huong River.', 'b. He has a sore throat.', "c. It's cold.", 'd. He sang beautifully.'],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '7. Read the answers and write the questions. (1 point)',
        [
          text(`1. (How / the weather / in Ha Noi / in winter)  →  ${dien("How's the weather in Ha Noi in winter?|How is the weather in Ha Noi in winter?")}  – It's cold and dry.`),
          text(`2. (Who / the main characters / in the story)  →  ${dien('Who are the main characters in the story?')}  – They're Snow White and the seven dwarfs.`),
          text(`3. (How far / it / from Can Tho to Vinh Long)  →  ${dien('How far is it from Can Tho to Vinh Long?')}  – It's about forty kilometres.`),
          text(`4. (What / you / think of / Phong Nha Cave)  →  ${dien('What do you think of Phong Nha Cave?')}  – I think it's fantastic.`),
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
              { img: anh('bus'), word: `I can get there by ${dien('bus')}.` },
              { img: anh('sweater'), word: `In winter, I wear a ${dien('jumper|sweater')}.` },
              { img: anh('island'), word: `I'm going to visit Phu Quoc ${dien('Island')}.` },
              { img: anh('tortoise'), word: `The ${dien('tortoise')} and the hare are the main characters.` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(["What will you do on Children's Day?", 'What do you think of your school?', 'How far is it from your house to the park?'], ["We'll …", "I think it's …", "It's about … kilometres."]),
        1,
      ),
      B(
        '10. Talk about the seasons. (1 point)',
        noi_hoi(['Which season do you like?', "How's the weather in that season?", 'What do you usually wear in that season?'], ['I like …', "It's … (hot / cool / cold / warm)", 'I wear …']),
        1,
      ),
    ],
  }),
];
