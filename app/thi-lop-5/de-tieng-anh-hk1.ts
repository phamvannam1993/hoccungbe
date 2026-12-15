// Đề Tiếng Anh lớp 5 học kì 1 — sách Global Success 5 (Unit 1–10; giữa kì: Unit 1–5). Soạn bằng hàm ở ../thi-lop-1/ta.ts,
// theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// Đối chiếu sách (12/2026) — tên Unit, từ vựng, mẫu câu Lesson 1–2:
//   Mục lục + từ vựng: https://www.vietjack.com/tieng-anh-5-moi/tong-hop-tu-vung-tieng-anh-lop-5.jsp
//   Unit 1 All about me — tu-vung-unit-1-lop-5.jsp, lesson-1-unit-1-lop-5.jsp, lesson-2-unit-1-lop-5.jsp
//     (Can you tell me about yourself? I'm in class 5A. I live in the city / countryside. What's your favourite …? It's …)
//   Unit 2 Our homes — lesson-1-unit-2-lop-5.jsp, lesson-2-unit-2-lop-5.jsp
//     (Do you live in this house / flat / building / tower? What's your address? It's 23 Queen Street. Is it far from here?)
//   Unit 3 My foreign friends — lesson-1-unit-3-lop-5.jsp, lesson-2-unit-3-lop-5.jsp
//     (What nationality is he / she? American, Australian, Japanese, Malaysian. What's he / she like? friendly, helpful, clever, active)
//   Unit 4 Our free-time activities — lesson-1-unit-4-lop-5.jsp, lesson-2-unit-4-lop-5.jsp
//     (What do you like doing in your free time? I like + V-ing. What do you do at the weekend? I always / usually / often / sometimes …)
//   Unit 5 My future job — tu-vung-unit-5-lop-5.jsp, lesson-1-unit-5-lop-5.jsp, lesson-2-unit-5-lop-5.jsp
//     (What would you like to be in the future? I'd like to be a … Why …? Because I'd like to write stories / report the news / grow flowers / teach children.)
//   Unit 6 Our school rooms — lesson-1-unit-6-lop-5.jsp, lesson-2-unit-6-lop-5.jsp
//     (Where's the art / music / computer room, library? It's on the ground / first / second / third floor. Could you tell me the way to …? Go upstairs / downstairs / past … turn left / right.)
//   Unit 7 Our favourite school activities — tu-vung-unit-7-lop-5.jsp, lesson-1-unit-7-lop-5.jsp, lesson-2-unit-7-lop-5.jsp
//     (What school activity does he / she like? solving maths problems, doing projects, reading books, playing games. Why? Because it's fun / useful / interesting / good for group work.)
//   Unit 8 In our classroom — tu-vung-unit-8-lop-5.jsp, lesson-1-unit-8-lop-5.jsp, lesson-2-unit-8-lop-5.jsp
//     (Where are the …? They're beside / under / above / in front of … Whose crayon / glue stick / set square / pencil sharpener is this? It's Bill's.)
//   Unit 9 Our outdoor activities — tu-vung-unit-9-lop-5.jsp, lesson-1-unit-9-lop-5.jsp, lesson-2-unit-9-lop-5.jsp
//     (Were you at the … yesterday? funfair, campsite, aquarium, theatre. What did you do there? listened to music, watched the fish, danced around the campfire, played chess)
//   Unit 10 Our school trip — tu-vung-unit-10-lop-5.jsp, lesson-1-unit-10-lop-5.jsp, lesson-2-unit-10-lop-5.jsp
//     (Did they go to …? Where did they go? Bai Dinh Pagoda, Ba Na Hills, Hoan Kiem Lake, Suoi Tien Theme Park. What did they do there? planted trees, played games, visited the buildings, walked around the lake)
//   (mọi trang trên ở https://www.vietjack.com/tieng-anh-5-moi/)
import type { RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';

const GK = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };
const CK = { 0: 'PART A. LISTENING (3 points)', 3: 'PART B. READING (3 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const hop = (tu: string[]) => ({ t: 'lines' as const, items: tu, cols: tu.length, boxed: true });

export const DE_TA_L5_HK1: RawPhieu[] = [
  /* ============================ GIỮA HỌC KÌ 1 (Unit 1–5) ============================ */
  deTA({
    lop: 5,
    ki: 'giua-hk1',
    so: 1,
    units: 'Unit 1–5',
    thoiGian: 40,
    mota: 'Đề giữa học kì 1 Tiếng Anh 5 Global Success (Unit 1–5): nghe chọn tranh, nghe nối quốc tịch, nghe khoanh, nghe điền; đọc nối câu, đọc đoạn đúng sai, đọc chọn từ; viết từ theo tranh, sắp xếp câu, trả lời câu hỏi.',
    phan: GK,
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            "M: What's your favourite animal, Linh?",
            "F: It's a dolphin. It jumps and dances beautifully.",
            'K: Number two.',
            "F: What's your favourite food, Nam?",
            "M: It's chicken. I don't like noodles.",
            'K: Number three.',
            'F: What would you like to be in the future?',
            "M: I'd like to be a firefighter.",
            'K: Number four.',
            'M: Would you like to be a doctor, Mai?',
            "F: No, I wouldn't. I'd like to be a teacher.",
          ),
          ...chonTranh('1.', ['panda', 'dolphin', 'monkey'], 1),
          ...chonTranh('2.', ['noodle', 'rice', 'chicken'], 2),
          ...chonTranh('3.', ['firefighter', 'teacher', 'doctor'], 0),
          ...chonTranh('4.', ['doctor', 'teacher', 'dentist'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. Mai is talking about her foreign friends.',
            "M: Who's this, Mai?",
            "F: That's Tom. He's American.",
            "M: And who's that girl?",
            "F: That's Lily. She's Australian.",
            'M: What nationality is Akio?',
            "F: He's Japanese.",
            'M: Is Zara from Japan, too?',
            "F: No, she isn't. She's Malaysian.",
          ),
          noi(['1. Tom', '2. Lily', '3. Akio', '4. Zara'], ['a. Malaysian', 'b. American', 'c. Japanese', 'd. Australian'], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: Can you tell me about yourself, Minh?',
            "M: Sure. I'm in class 5B. I live in the countryside.",
            'K: Number two.',
            'F: Do you live in this house, Ben?',
            "M: No, I don't. I live in that flat.",
            'K: Number three.',
            "M: What's Lucy like?",
            "F: She's helpful. She often helps her friends.",
            'K: Number four.',
            'F: What does your brother do at the weekend?',
            'M: He usually goes for a walk with my dad.',
          ),
          text(`1. Minh is in class ${ch('5B', ['5D'], 0)}.`),
          text(`2. Ben lives in a ${ch('flat', ['house'], 1)}.`),
          text(`3. Lucy is ${ch('helpful', ['clever', 'active'], 2)}.`),
          text(`4. His brother usually ${ch('goes for a walk', ['waters the flowers', 'surfs the Internet'], 0)} at the weekend.`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "F: What's your address, Nam?",
            "M: It's twenty-three Queen Street.",
            'F: Is it far from here?',
            "M: No, it isn't. It's near here. What would you like to be in the future, Mai?",
            "F: I'd like to be a writer.",
            'M: Why?',
            "F: Because I'd like to write stories.",
          ),
          text(`1. Nam's address is ${dien('23|twenty-three')} Queen Street.`),
          text(`2. His home is ${dien('near')} here.`),
          text(`3. Mai would like to be a ${dien('writer')}.`),
          text(`4. She'd like to write ${dien('stories')}.`),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ['1. What nationality is Akio?', '2. Do you live in this flat?', '3. What do you like doing in your free time?', '4. Why would you like to be a reporter?'],
            ["a. Because I'd like to report the news.", "b. He's Japanese.", 'c. I like watering the flowers.', "d. No, I don't. I live in that house."],
            [1, 3, 2, 0],
          ),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hi, I'm Phong. I'm in class 5C. I live in a big flat in the city. My best friend is Jack. He's from Australia. He's very active and he plays sports every day. In my free time, I like surfing the Internet. In the future, I'd like to be a reporter because I'd like to report the news.",
            true,
          ),
          text(`1. Phong lives in the countryside. ${ds(false)}`),
          text(`2. Jack is Australian. ${ds(true)}`),
          text(`3. Jack doesn't like sports. ${ds(false)}`),
          text(`4. Phong would like to report the news in the future. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Read and choose the correct answer. (1 point)',
        [
          text(
            "Hello. My name's Lucy. I'm from America, so I'm (1) ___. I'm in class 5A at an international school in Ha Noi. I (2) ___ in a flat near my school. My best friend Akio is from Japan. He's (3) ___. He's very (4) ___. He always helps me carry my heavy school bag.",
            true,
          ),
          mc('(1)', ['Australian', 'American', 'Japanese'], 1),
          mc('(2)', ['live', 'lives', 'living'], 0),
          mc('(3)', ['Malaysian', 'American', 'Japanese'], 2),
          mc('(4)', ['active', 'helpful', 'clever'], 1),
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
              { img: anh('dolphin'), word: dien('dolphin') },
              { img: anh('firefighter'), word: dien('firefighter') },
              { img: anh('panda'), word: dien('panda') },
              { img: anh('teacher'), word: dien('teacher') },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['your', "What's", 'favourite', 'colour', '?'], "What's your favourite colour?"),
          xep(2, ['is', 'nationality', 'What', 'she', '?'], 'What nationality is she?'),
          xep(3, ['like', 'I', 'surfing', 'the Internet', '.'], 'I like surfing the Internet.'),
          xep(4, ['in', 'I', 'class 5A', 'am', '.'], "I am in class 5A.|I'm in class 5A."),
        ],
        1,
      ),
      B(
        '10. Read and complete the answers. (1 point)',
        [
          text('Name: Hoa  ·  Class: 5D  ·  Home: a house in the countryside  ·  Favourite animal: panda  ·  Future job: writer', true),
          text(`1. Which class is Hoa in? → She's in class ${dien('5D')}.`),
          text(`2. Where does she live? → She lives in a house in the ${dien('countryside')}.`),
          text(`3. What's her favourite animal? → It's the ${dien('panda')}.`),
          text(`4. What would she like to be in the future? → She'd like to be a ${dien('writer')}.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    lop: 5,
    ki: 'giua-hk1',
    so: 2,
    units: 'Unit 1–5',
    thoiGian: 40,
    mota: 'Đề giữa học kì 1 Tiếng Anh 5 Global Success (Unit 1–5): nghe chọn đáp án, nghe chọn tranh, nghe nối hoạt động, nghe đúng sai; đọc điền từ, đọc hiểu chọn đáp án, nối câu hỏi; viết câu theo gợi ý, viết từ theo tranh, sắp xếp câu.',
    phan: GK,
    bai: [
      B(
        '1. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'F: Are you in class 5A, Bill?',
            "M: No, I'm not. I'm in class 5C. My cousin Mary is in class 5A.",
            'K: Number two.',
            "M: What's your favourite sport, Linh?",
            "F: It's table tennis. I don't like swimming.",
            'K: Number three.',
            'F: Where do you live, Tom?',
            'M: I live in a flat in Star Tower.',
            'F: Is it far from here?',
            "M: Yes, it is. It's about five kilometres from here.",
            'K: Number four.',
            'M: What does your brother do at the weekend?',
            'F: He often plays the violin. He sometimes watches cartoons.',
          ),
          mc('1. Which class is Bill in?', ['Class 5A.', 'Class 5C.', 'Class 5D.'], 1),
          mc("2. What's Linh's favourite sport?", ['Swimming.', 'Football.', 'Table tennis.'], 2),
          mc("3. How far is Tom's flat from here?", ['About five kilometres.', 'About ten kilometres.', "It's near here."], 0),
          mc('4. What does her brother often do at the weekend?', ['He watches cartoons.', 'He plays the violin.', 'He goes for a walk.'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'F: What would Nam like to be in the future?',
            "M: He'd like to be a doctor. He'd like to help people.",
            'K: Number two.',
            "M: What's your favourite animal?",
            "F: It's the panda. I don't like tigers.",
            'K: Number three.',
            "M: What's your favourite food, Mai?",
            "F: It's noodles. I have noodles every day.",
            'K: Number four.',
            'F: Would you like to be a teacher, Ben?',
            "M: No, I wouldn't. I'd like to be a firefighter.",
          ),
          ...chonTranh('1.', ['teacher', 'firefighter', 'doctor'], 2),
          ...chonTranh('2.', ['panda', 'dolphin', 'tiger'], 0),
          ...chonTranh('3.', ['chicken', 'noodle', 'rice'], 1),
          ...chonTranh('4.', ['firefighter', 'teacher', 'dentist'], 0),
        ],
        1,
      ),
      B(
        '3. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What do they like doing in their free time?',
            'F: What do you like doing in your free time, Ben?',
            'M: I like surfing the Internet.',
            'M: How about you, Lucy?',
            'F: I like playing the violin.',
            'F: Does Nam like watching cartoons?',
            "M: No, he doesn't. He likes watering the flowers.",
            'M: And Mary?',
            'F: She likes going for a walk in the park.',
          ),
          noi(['1. Ben', '2. Lucy', '3. Nam', '4. Mary'], ['a. going for a walk', 'b. watering the flowers', 'c. surfing the Internet', 'd. playing the violin'], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '4. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False. Mai is talking about her new friend.',
            "M: Who's that girl, Mai?",
            "F: That's Sarah. She's my new friend.",
            'M: What nationality is she?',
            "F: She's Australian.",
            "M: What's she like?",
            "F: She's clever. She learns things quickly.",
            'M: Where does she live?',
            'F: She lives in a flat near our school.',
          ),
          text(`1. Sarah is Mai's new friend. ${ds(true)}`),
          text(`2. Sarah is American. ${ds(false)}`),
          text(`3. Sarah learns things quickly. ${ds(true)}`),
          text(`4. Sarah lives far from the school. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '5. Read and complete. Use the words in the box. (1 point)',
        [
          hop(['tell', 'address', 'favourite', 'nationality', 'future']),
          text(`A: Can you (1) ${dien('tell')} me about yourself?`),
          text("B: Sure. I'm Hoa. I'm in class 5A.", true),
          text(`A: What's your (2) ${dien('address')}?`),
          text("B: It's 116 Tran Phu Street.", true),
          text(`A: What's your (3) ${dien('favourite')} colour?`),
          text("B: It's pink.", true),
          text(`A: What would you like to be in the (4) ${dien('future')}?`),
          text("B: I'd like to be a gardener.", true),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text(
            "My name is Minh. I live in a house in the countryside with my family. My friend Jack is from America. He visits me every summer. He's very active. He likes playing football and going for a walk with me. At the weekend, I usually water the flowers in my garden. In the future, I'd like to be a gardener because I'd like to grow flowers.",
            true,
          ),
          mc('1. Where does Minh live?', ['In a flat in the city.', 'In a house in the countryside.', 'In a tower.'], 1),
          mc('2. What nationality is Jack?', ["He's American.", "He's Japanese.", "He's Australian."], 0),
          mc('3. What does Minh usually do at the weekend?', ['He plays the violin.', 'He surfs the Internet.', 'He waters the flowers.'], 2),
          mc('4. Why would Minh like to be a gardener?', ['Because he likes football.', "Because he'd like to grow flowers.", 'Because he lives in the city.'], 1),
        ],
        1,
      ),
      B(
        '7. Read and match. (1 point)',
        [
          noi(
            ['1. Do you live in this building?', "2. What's Linda like?", '3. What does your sister do at the weekend?', '4. Would you like to be a reporter?'],
            ["a. Yes, I would. I'd like to report the news.", "b. She's friendly.", 'c. She usually reads stories.', "d. No, I don't. I live in that house."],
            [3, 1, 2, 0],
          ),
        ],
        1,
      ),
      B(
        '8. Write sentences. Use the words given. (1 point)',
        [
          text(`1. He / like / play / the violin. → ${dien('He likes playing the violin.|He likes to play the violin.')}`),
          text(`2. I / would like / be / a writer. → ${dien("I'd like to be a writer.|I would like to be a writer.")}`),
          text(`3. My friend / live / in a flat / near here. → ${dien('My friend lives in a flat near here.')}`),
          text(`4. Where / your best friend / live? → ${dien('Where does your best friend live?')}`),
        ],
        1,
      ),
      B(
        '9. Look and write the jobs. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('doctor'), word: dien('doctor') },
              { img: anh('teacher'), word: dien('teacher') },
              { img: anh('farmer'), word: dien('farmer') },
              { img: anh('firefighter'), word: dien('firefighter') },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Put the words in order. (1 point)',
        [
          xep(1, ['do', 'What', 'at the weekend', 'you', 'do', '?'], 'What do you do at the weekend?'),
          xep(2, ['Japanese', 'is', 'My', 'friend', 'new', '.'], 'My new friend is Japanese.'),
          xep(3, ['is', 'Mai', 'What', 'like', '?'], "What is Mai like?|What's Mai like?"),
          xep(4, ['like', 'I', 'to', 'be', 'would', 'a gardener', '.'], 'I would like to be a gardener.'),
        ],
        1,
      ),
    ],
  }),

  deTA({
    lop: 5,
    ki: 'giua-hk1',
    so: 3,
    units: 'Unit 1–5',
    thoiGian: 40,
    mota: 'Đề giữa học kì 1 Tiếng Anh 5 Global Success (Unit 1–5): nghe khoanh, nghe chọn tranh, nghe nối tính cách, nghe điền; đọc nối câu, đọc đoạn đúng sai, đọc chọn từ; viết quốc tịch, sắp xếp câu, viết câu hỏi.',
    phan: GK,
    bai: [
      B(
        '1. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: Do you live in the city, Peter?',
            "M: No, I don't. I live in the countryside. My grandparents live in the city.",
            'K: Number two.',
            "M: What's your favourite colour, Mary?",
            "F: It's pink. I don't like green.",
            'K: Number three.',
            "F: What's Tom like?",
            "M: He's active. He plays sports every day.",
            'K: Number four.',
            'M: Would you like to be a writer, Linh?',
            "F: No, I wouldn't. I'd like to be a reporter.",
          ),
          text(`1. Peter lives in the ${ch('countryside', ['city'], 1)}.`),
          text(`2. Mary's favourite colour is ${ch('pink', ['green', 'blue'], 0)}.`),
          text(`3. Tom is ${ch('active', ['friendly', 'helpful'], 2)}.`),
          text(`4. Linh would like to be a ${ch('reporter', ['writer', 'teacher'], 1)}.`),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "F: What's Nam's favourite animal?",
            "M: It's the monkey. He doesn't like tigers.",
            'K: Number two.',
            "M: What's your favourite food, Lucy?",
            "F: It's chicken. I don't like rice.",
            'K: Number three.',
            'M: Would you like to be a teacher, Hoa?',
            "F: Yes, I would. I'd like to teach children.",
            'K: Number four.',
            'F: What would your brother like to be?',
            "M: He'd like to be a firefighter.",
          ),
          ...chonTranh('1.', ['tiger', 'monkey', 'dolphin'], 1),
          ...chonTranh('2.', ['rice', 'noodle', 'chicken'], 2),
          ...chonTranh('3.', ['teacher', 'doctor', 'firefighter'], 0),
          ...chonTranh('4.', ['dentist', 'firefighter', 'doctor'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and match. (1 point)',
        [
          nghe(
            "K: Listen and match. What are Nam's friends like?",
            "F: What's Ben like, Nam?",
            "M: He's clever. He learns things quickly.",
            'F: And Mai?',
            "M: She's friendly. She talks to everyone.",
            'F: Is Akio active?',
            "M: No, he isn't. He's helpful. He always helps his friends.",
            'F: What about Lily?',
            "M: She's very active. She plays sports every day.",
          ),
          noi(['1. Ben', '2. Mai', '3. Akio', '4. Lily'], ['a. helpful', 'b. active', 'c. clever', 'd. friendly'], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: What do you do at the weekend, Phong?',
            'M: I always ride my bike in the morning. In the afternoon, I sometimes watch cartoons.',
            'F: What about your sister?',
            'M: She usually plays the violin. She often reads stories in the evening.',
          ),
          text(`1. Phong ${dien('always')} rides his bike in the morning.`),
          text(`2. He sometimes watches ${dien('cartoons')}.`),
          text(`3. His sister usually plays the ${dien('violin')}.`),
          text(`4. She often reads ${dien('stories')} in the evening.`),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ["1. I'd like to be a writer", "2. I'd like to be a teacher", "3. I'd like to be a gardener", "4. I'd like to be a reporter"],
            ["a. because I'd like to grow flowers.", "b. because I'd like to report the news.", "c. because I'd like to write stories.", "d. because I'd like to teach children."],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hi. I'm Linh. I'm in class 5D at Hoa Binh Primary School. My family lives in a flat in Sun Tower. It's near my school, so I walk to school every day. In my free time, I like playing the violin. My best friend is Yumi. She's from Japan. She's very friendly and helpful. At the weekend, we often go for a walk in the park.",
            true,
          ),
          text(`1. Linh lives in a house. ${ds(false)}`),
          text(`2. Linh's home is far from her school. ${ds(false)}`),
          text(`3. Yumi is Japanese. ${ds(true)}`),
          text(`4. Linh and Yumi often go for a walk at the weekend. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Read and choose the correct answer. (1 point)',
        [
          text(
            "Nam: Hi, I'm Nam. Can you tell me about (1) ___? Bill: Sure. I'm Bill. I'm (2) ___ class 5A. I'm from America. Nam: What's your favourite (3) ___? Bill: It's basketball. Nam: What would you like (4) ___ in the future? Bill: A reporter.",
            true,
          ),
          mc('(1)', ['you', 'your', 'yourself'], 2),
          mc('(2)', ['in', 'on', 'at'], 0),
          mc('(3)', ['food', 'sport', 'animal'], 1),
          mc('(4)', ['be', 'being', 'to be'], 2),
        ],
        1,
      ),
      B(
        '8. Read and write the nationality. (1 point)',
        [
          text(`1. Akio is from Japan. He's ${dien('Japanese')}.`),
          text(`2. Lucy is from America. She's ${dien('American')}.`),
          text(`3. Jack is from Australia. He's ${dien('Australian')}.`),
          text(`4. Zara is from Malaysia. She's ${dien('Malaysian')}.`),
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['live', 'Do', 'in', 'you', 'this', 'flat', '?'], 'Do you live in this flat?'),
          xep(2, ['favourite', 'His', 'food', 'chicken', 'is', '.'], 'His favourite food is chicken.'),
          xep(3, ['in', 'your', 'What', 'do', 'like doing', 'you', 'free time', '?'], 'What do you like doing in your free time?'),
          xep(4, ['he', 'Why', 'like', 'would', 'to be', 'a writer', '?'], 'Why would he like to be a writer?'),
        ],
        1,
      ),
      B(
        '10. Write the questions for the answers. (1 point)',
        [
          text(`1. ${dien('Where do you live?')} — I live in a flat near here.`),
          text(`2. ${dien("What's she like?|What is she like?")} — She's friendly.`),
          text(`3. ${dien("What nationality is he?|What's his nationality?|What is his nationality?")} — He's Australian.`),
          text(`4. ${dien("What's your address?|What is your address?")} — It's 23 Le Loi Street.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    lop: 5,
    ki: 'giua-hk1',
    so: 4,
    units: 'Unit 1–5',
    thoiGian: 40,
    mota: 'Đề giữa học kì 1 Tiếng Anh 5 Global Success (Unit 1–5): nghe chọn tranh, nghe đúng sai, nghe điền, nghe chọn đáp án; đọc nối câu, đọc hiểu chọn đáp án, đọc điền từ; viết câu theo gợi ý, sắp xếp câu, hoàn thành câu theo thẻ thông tin.',
    phan: GK,
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "F: What's your favourite animal, Ben?",
            "M: It's the tiger. It's big and strong.",
            'K: Number two.',
            'M: Would you like to be a doctor, Linh?',
            "F: No, I wouldn't. I'd like to be a farmer.",
            'K: Number three.',
            "F: What's your favourite food?",
            "M: It's rice. I don't like chicken.",
            'K: Number four.',
            'M: What would your sister like to be?',
            "F: She'd like to be a teacher. She'd like to teach children.",
          ),
          ...chonTranh('1.', ['monkey', 'tiger', 'panda'], 1),
          ...chonTranh('2.', ['doctor', 'teacher', 'farmer'], 2),
          ...chonTranh('3.', ['rice', 'chicken', 'noodle'], 0),
          ...chonTranh('4.', ['firefighter', 'doctor', 'teacher'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'M: Do you live in this building, Lucy?',
            "F: No, I don't. I live in that house.",
            "M: What's your address?",
            "F: It's thirty-eight Hai Ba Trung Street.",
            'M: Is it far from here?',
            "F: No, it isn't. It's near here.",
          ),
          text(`1. Lucy lives in this building. ${ds(false)}`),
          text(`2. Lucy lives in a house. ${ds(true)}`),
          text(`3. Her address is 83 Hai Ba Trung Street. ${ds(false)}`),
          text(`4. Her house is near here. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "F: Who's that boy, Nam?",
            "M: That's Mike. He's my new friend.",
            'F: What nationality is he?',
            "M: He's American.",
            "F: What's he like?",
            "M: He's clever and active. He likes playing basketball.",
          ),
          text(`1. Mike is Nam's new ${dien('friend')}.`),
          text(`2. Mike is ${dien('American')}.`),
          text(`3. He's clever and ${dien('active')}.`),
          text(`4. He likes playing ${dien('basketball')}.`),
        ],
        1,
      ),
      B(
        '4. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'F: Can you tell me about yourself?',
            "M: I'm Quan. I'm in class 5E. I live in the countryside.",
            'K: Number two.',
            'M: What do you do at the weekend, Mary?',
            'F: I usually go for a walk with my dog. I sometimes water the flowers.',
            'K: Number three.',
            'F: Why would you like to be a writer, Tom?',
            "M: Because I'd like to write stories for children.",
            'K: Number four.',
            "M: What's your favourite colour, Hoa?",
            "F: It's green. My sister's favourite colour is pink.",
          ),
          mc('1. Which class is Quan in?', ['Class 5A.', 'Class 5E.', 'Class 5C.'], 1),
          mc('2. What does Mary usually do at the weekend?', ['She waters the flowers.', 'She watches cartoons.', 'She goes for a walk.'], 2),
          mc('3. Why would Tom like to be a writer?', ["He'd like to report the news.", "He'd like to write stories.", "He'd like to teach children."], 1),
          mc("4. What's Hoa's favourite colour?", ['Green.', 'Pink.', 'Blue.'], 0),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ['1. Is your new friend from Malaysia?', "2. What's your favourite sport?", '3. Where do you live?', "4. What's Tom like?"],
            ["a. He's helpful.", 'b. I live in a flat near here.', "c. Yes, she is.", "d. It's table tennis."],
            [2, 3, 1, 0],
          ),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text(
            "Akio is from Japan. Now he lives in Ha Noi with his family. Their flat is in Lotus Tower, near his school. Akio is very friendly, so he has a lot of friends in his class. In his free time, he likes playing the violin and surfing the Internet. He always reads stories before bed. He'd like to be a writer in the future.",
            true,
          ),
          mc('1. What nationality is Akio?', ['American.', 'Malaysian.', 'Japanese.'], 2),
          mc('2. Where does Akio live now?', ['In a house in Japan.', 'In a flat in Ha Noi.', 'In a house in the countryside.'], 1),
          mc('3. Why does Akio have a lot of friends?', ["Because he's friendly.", 'Because he plays the violin.', 'Because he lives in a flat.'], 0),
          mc('4. What would Akio like to be?', ['A writer.', 'A reporter.', 'A teacher.'], 0),
        ],
        1,
      ),
      B(
        '7. Read and complete. Use the words in the box. (1 point)',
        [
          hop(['always', 'live', 'Australian', 'friendly', 'favourite']),
          text(`My name is Jack. I'm from Australia, so I'm (1) ${dien('Australian')}.`),
          text(`I (2) ${dien('live')} in a big house with my family.`),
          text(`My sister Lily is very (3) ${dien('friendly')}. She talks to everyone.`),
          text(`At the weekend, we (4) ${dien('always')} go for a walk together. We never stay at home.`),
        ],
        1,
      ),
      B(
        '8. Write sentences. Use the words given. (1 point)',
        [
          text(`1. Nam / live / in / the countryside. → ${dien('Nam lives in the countryside.')}`),
          text(`2. My brother / like / surf / the Internet. → ${dien('My brother likes surfing the Internet.|My brother likes to surf the Internet.')}`),
          text(`3. Why / you / would / like / be / a teacher? → ${dien('Why would you like to be a teacher?')}`),
          text(`4. She / often / water / the flowers / at the weekend. → ${dien('She often waters the flowers at the weekend.')}`),
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['live', 'Do', 'this', 'in', 'you', 'house', '?'], 'Do you live in this house?'),
          xep(2, ['like', 'is', 'What', 'she', '?'], "What is she like?|What's she like?"),
          xep(3, ['favourite', 'My', 'is', 'pink', 'colour', '.'], 'My favourite colour is pink.'),
          xep(4, ['be', 'would', 'like', 'to', 'a firefighter', 'He', '.'], 'He would like to be a firefighter.'),
        ],
        1,
      ),
      B(
        '10. Read the card and complete the answers. (1 point)',
        [
          text('Name: Zara  ·  Nationality: Malaysian  ·  Personality: helpful  ·  Free time: watering the flowers  ·  Future job: reporter', true),
          text(`1. What nationality is Zara? → She's ${dien('Malaysian')}.`),
          text(`2. Is she friendly? → No, she isn't. She's ${dien('helpful')}.`),
          text(`3. What does she like doing in her free time? → She likes ${dien('watering the flowers')}.`),
          text(`4. What would she like to be in the future? → She'd like to be a ${dien('reporter')}.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    lop: 5,
    ki: 'giua-hk1',
    so: 5,
    units: 'Unit 1–5',
    thoiGian: 40,
    mota: 'Đề giữa học kì 1 Tiếng Anh 5 Global Success (Unit 1–5): nghe nối tranh nghề nghiệp, nghe khoanh, nghe chọn tranh, nghe đúng sai; đọc chọn đáp án, đọc điền thẻ thông tin, nối câu hỏi; viết từ theo tranh, sắp xếp câu, trả lời câu hỏi theo gợi ý.',
    phan: GK,
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What would they like to be in the future?',
            'M: What would you like to be in the future, Mai?',
            "F: I'd like to be a teacher. I'd like to teach children.",
            'F: How about you, Nam?',
            "M: I'd like to be a firefighter.",
            'M: Would Linh like to be a farmer?',
            "F: No, she wouldn't. She'd like to be a doctor.",
            'F: And Ben?',
            "M: He'd like to be a farmer.",
          ),
          noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], [{ img: anh('doctor') }, { img: anh('farmer') }, { img: anh('teacher') }, { img: anh('firefighter') }], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '2. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "F: Hi, I'm Lucy. I'm in class 5D. I live in the city.",
            'K: Number two.',
            'M: Is your new friend from Australia?',
            "F: No, she isn't. She's from America.",
            'K: Number three.',
            'F: Do you often play the violin at the weekend?',
            "M: No, I don't. I often surf the Internet.",
            'K: Number four.',
            "F: What's your address, Minh?",
            "M: It's one hundred and sixteen Tran Hung Dao Street.",
          ),
          text(`1. Lucy is in class ${ch('5D', ['5B'], 1)}.`),
          text(`2. Her new friend is ${ch('American', ['Australian'], 0)}.`),
          text(`3. He often ${ch('surfs the Internet', ['plays the violin', 'reads stories'], 2)} at the weekend.`),
          text(`4. Minh's address is ${ch('116', ['106', '160'], 1)} Tran Hung Dao Street.`),
        ],
        1,
      ),
      B(
        '3. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "M: What's your favourite animal?",
            "F: I love dolphins. They're clever.",
            'K: Number two.',
            "F: What's your brother's favourite food?",
            "M: It's chicken.",
            'K: Number three.',
            "M: What's your sister's favourite animal?",
            "F: It's the panda. She doesn't like monkeys.",
            'K: Number four.',
            'F: Would you like to be a doctor, Tom?',
            "M: Yes, I would. My father is a doctor, too.",
          ),
          ...chonTranh('1.', ['panda', 'monkey', 'dolphin'], 2),
          ...chonTranh('2.', ['rice', 'chicken', 'noodle'], 1),
          ...chonTranh('3.', ['tiger', 'monkey', 'panda'], 2),
          ...chonTranh('4.', ['doctor', 'teacher', 'firefighter'], 0),
        ],
        1,
      ),
      B(
        '4. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'M: What do you like doing in your free time, Linh?',
            'F: I like watering the flowers in my garden.',
            'M: Do you often go for a walk at the weekend?',
            'F: Yes, I do. I usually go for a walk with my mum. I sometimes watch cartoons with my brother.',
          ),
          text(`1. Linh likes watering the flowers. ${ds(true)}`),
          text(`2. Linh never goes for a walk at the weekend. ${ds(false)}`),
          text(`3. She usually goes for a walk with her dad. ${ds(false)}`),
          text(`4. She sometimes watches cartoons with her brother. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          mc("1. What ___ is she? – She's Malaysian.", ['nationality', 'address', 'colour'], 0),
          mc("2. He'd like to be a ___ because he'd like to grow flowers.", ['reporter', 'gardener', 'writer'], 1),
          mc('3. I like ___ the Internet in my free time.', ['surf', 'surfs', 'surfing'], 2),
          mc('4. Mai ___ in a flat near our school.', ['live', 'lives', 'living'], 1),
        ],
        1,
      ),
      B(
        '6. Read and complete the card. (1 point)',
        [
          text(
            "Hello! I'm Tony. I'm from Australia, but now I live in Viet Nam with my parents. I'm in class 5B at Sao Mai School. My best friend in class is Minh. He's very helpful. He always helps me with my Vietnamese. In my free time, I play the violin. In the future, I'd like to be a writer because I'd like to write stories about Viet Nam.",
            true,
          ),
          text(`1. Nationality: ${dien('Australian')}`),
          text(`2. Class: ${dien('5B')}`),
          text(`3. Best friend: Minh — He's ${dien('helpful')}.`),
          text(`4. Future job: a ${dien('writer')}`),
        ],
        1,
      ),
      B(
        '7. Read and match. (1 point)',
        [
          noi(
            ['1. What do you do at the weekend?', '2. Would you like to be a reporter?', '3. Why would you like to be a teacher?', "4. What's your favourite sport?"],
            ["a. It's table tennis.", "b. Because I'd like to teach children.", 'c. I sometimes read stories.', "d. No, I wouldn't."],
            [2, 3, 1, 0],
          ),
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
              { img: anh('monkey'), word: dien('monkey') },
              { img: anh('chicken'), word: dien('chicken') },
              { img: anh('teacher'), word: dien('teacher') },
              { img: anh('tiger'), word: dien('tiger') },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['tell', 'Can', 'me', 'yourself', 'you', 'about', '?'], 'Can you tell me about yourself?'),
          xep(2, ['far', 'it', 'Is', 'here', 'from', '?'], 'Is it far from here?'),
          xep(3, ['go', 'I', 'for a walk', 'usually', 'at the weekend', '.'], 'I usually go for a walk at the weekend.'),
          xep(4, ['she', 'Why', 'like', 'to be', 'would', 'a gardener', '?'], 'Why would she like to be a gardener?'),
        ],
        1,
      ),
      B(
        '10. Answer the questions. Use the words in brackets. (1 point)',
        [
          text(`1. What's your favourite food? (noodles) → ${dien("It's noodles.|It is noodles.|My favourite food is noodles.")}`),
          text(`2. Where does Mary live? (in a flat near here) → ${dien('She lives in a flat near here.')}`),
          text(`3. What's Mai like? (friendly) → ${dien("She's friendly.|She is friendly.")}`),
          text(`4. What would Nam like to be? (a firefighter) → ${dien("He'd like to be a firefighter.|He would like to be a firefighter.")}`),
        ],
        1,
      ),
    ],
  }),

  /* ============================ CUỐI HỌC KÌ 1 (Unit 1–10) ============================ */
  deTA({
    lop: 5,
    ki: 'cuoi-hk1',
    so: 1,
    units: 'Unit 1–10',
    thoiGian: 40,
    mota: 'Đề cuối học kì 1 Tiếng Anh 5 Global Success (Unit 1–10): nghe chọn tranh, nghe nối nơi chốn, nghe chọn đáp án; đọc nối câu, đọc đoạn đúng sai, đọc chọn từ; sắp xếp câu, trả lời câu hỏi theo gợi ý; phần nói.',
    phan: CK,
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            "M: I can't find my notebook.",
            "F: Is it under the desk?",
            "M: Yes, it is. Thank you.",
            'K: Number two.',
            'F: Did your class go to the zoo on the school trip?',
            "M: No, we didn't. We went to the farm. We planted trees there.",
            'K: Number three.',
            'M: What do you do at break time?',
            'F: I read books in the library.',
            'K: Number four.',
            'F: What would you like to be in the future?',
            "M: I'd like to be a doctor.",
          ),
          ...chonTranh('1.', ['ruler', 'notebook', 'crayon'], 1),
          ...chonTranh('2.', ['zoo', 'park', 'farm'], 2),
          ...chonTranh('3.', ['gym', 'library', 'swimming pool'], 1),
          ...chonTranh('4.', ['doctor', 'firefighter', 'teacher'], 0),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. Where were they yesterday?',
            'M: Were you at the theatre yesterday, Mai?',
            "F: No, I wasn't. I was at the aquarium. I watched the fish.",
            'F: Where were you, Nam?',
            'M: I was at the campsite. We danced around the campfire.',
            'M: Was Linh at the funfair?',
            'F: No, she was at the theatre.',
            'F: And Ben?',
            'M: He was at the funfair. He played games there.',
          ),
          noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], ['a. funfair', 'b. theatre', 'c. aquarium', 'd. campsite'], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            "F: Where's the computer room?",
            "M: It's on the second floor. The art room is on the first floor.",
            'K: Number two.',
            'M: What school activity does Phong like?',
            'F: He likes solving maths problems.',
            'M: Why does he like it?',
            "F: Because he thinks it's interesting.",
            'K: Number three.',
            'F: What did you do at Hoan Kiem Lake?',
            "M: We walked around the lake. We didn't play games.",
            'K: Number four.',
            "M: Is this Mai's set square?",
            "F: No, it isn't. It's Linh's.",
          ),
          mc("1. Where's the computer room?", ['On the ground floor.', 'On the first floor.', 'On the second floor.'], 2),
          mc('2. Why does Phong like solving maths problems?', ["Because it's fun.", "Because it's interesting.", "Because it's useful."], 1),
          mc('3. What did they do at Hoan Kiem Lake?', ['They walked around the lake.', 'They planted trees.', 'They played games.'], 0),
          mc('4. Whose set square is it?', ["It's Mai's.", "It's Lucy's.", "It's Linh's."], 2),
        ],
        1,
      ),
      B(
        '4. Read and match. (1 point)',
        [
          noi(
            ["1. Where's the art room?", '2. Why do you like doing projects?', '3. Where were you yesterday?', '4. What did they do there?'],
            ["a. Because it's good for group work.", 'b. They played games.', "c. It's on the third floor.", 'd. I was at the aquarium.'],
            [2, 0, 3, 1],
          ),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            'Last Saturday, the pupils in class 5A went on a school trip to Ba Na Hills. In the morning, they visited the old buildings. In the afternoon, they played games with their teachers. Mai liked the trip very much. She would like to go there again next year.',
            true,
          ),
          text(`1. Class 5A went to Ba Na Hills on their school trip. ${ds(true)}`),
          text(`2. They played games in the morning. ${ds(false)}`),
          text(`3. They visited the old buildings. ${ds(true)}`),
          text(`4. Mai didn't like the trip. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text(
            "This is our classroom. It's (1) ___ the second floor. Our teacher's desk is (2) ___ front of the board. We put our school bags (3) ___ our desks, on the floor. Look! There are some crayons on the table. (4) ___ crayons are these? They're Bill's.",
            true,
          ),
          mc('(1)', ['on', 'in', 'at'], 0),
          mc('(2)', ['on', 'in', 'at'], 1),
          mc('(3)', ['above', 'on', 'under'], 2),
          mc('(4)', ['Where', 'Whose', 'What'], 1),
        ],
        1,
      ),
      B(
        '7. Put the words in order. (1 point)',
        [
          xep(1, ['the way', 'Could', 'you', 'to the library', 'tell me', ', please', '?'], 'Could you tell me the way to the library, please?|Could you tell me the way to the library please?'),
          xep(2, ['were', 'Where', 'last Sunday', 'you', '?'], 'Where were you last Sunday?'),
          xep(3, ['planted', 'We', 'at the farm', 'trees', '.'], 'We planted trees at the farm.'),
          xep(4, ['is', 'Whose', 'this', 'glue stick', '?'], 'Whose glue stick is this?'),
        ],
        1,
      ),
      B(
        '8. Answer the questions. Use the words in brackets. (1 point)',
        [
          text(`1. Where's the music room? (second floor) → ${dien("It's on the second floor.|It is on the second floor.")}`),
          text(`2. Where are the pencils? (beside the book) → ${dien("They're beside the book.|They are beside the book.")}`),
          text(`3. What did you do at the campsite? (danced around the campfire) → ${dien('We danced around the campfire.|I danced around the campfire.')}`),
          text(`4. Why does she like reading books? (useful) → ${dien("Because she thinks it's useful.|Because she thinks it is useful.|Because it's useful.|Because it is useful.")}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(
          ['Can you tell me about yourself?', 'What school activity do you like? Why?', 'Where did you go on your last school trip? What did you do there?'],
          ["I'm … I'm in class … I live in …", "I like … Because it's fun / useful / interesting.", 'We went to … We …'],
        ),
        1,
      ),
      B(
        '10. Point and say. (1 point)',
        noi_hoi(
          ['Bố mẹ chỉ một đồ dùng trong nhà / lớp: “Where are the books / crayons?”', 'Bố mẹ cầm một đồ dùng của người trong nhà: “Whose … is this?”', '“Where were you last Sunday? What did you do there?”'],
          ["They're beside / under / above / in front of the …", "It's Mum's / Dad's / my brother's.", 'I was at the … I …'],
        ),
        1,
      ),
    ],
  }),

  deTA({
    lop: 5,
    ki: 'cuoi-hk1',
    so: 2,
    units: 'Unit 1–10',
    thoiGian: 40,
    mota: 'Đề cuối học kì 1 Tiếng Anh 5 Global Success (Unit 1–10): nghe khoanh, nghe chọn tranh, nghe đúng sai; đọc điền từ, đọc hiểu chọn đáp án, nối câu hỏi; viết câu hỏi, trả lời theo sơ đồ trường; phần nói.',
    phan: CK,
    bai: [
      B(
        '1. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: Is the gym on the first floor?',
            "M: No, it isn't. It's on the ground floor.",
            'K: Number two.',
            'M: Could you tell me the way to the computer room, please?',
            'F: Go upstairs and turn left.',
            'K: Number three.',
            'M: Were you at the theatre yesterday?',
            "F: No, I wasn't. I was at the aquarium. I watched the fish.",
            'K: Number four.',
            'F: Why would you like to be a reporter?',
            "M: Because I'd like to report the news.",
          ),
          text(`1. The gym is on the ${ch('ground', ['first', 'third'], 0)} floor.`),
          text(`2. ${ch('Go upstairs', ['Go downstairs'], 1)} and turn left.`),
          text(`3. She was at the ${ch('aquarium', ['theatre', 'campsite'], 2)} yesterday.`),
          text(`4. He'd like to ${ch('report the news', ['write stories', 'grow flowers'], 1)}.`),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'F: Where did they go last weekend?',
            "M: They went to the farm. They didn't go to the zoo.",
            'K: Number two.',
            "M: I'm looking for my pencil sharpener.",
            "F: Look! It's under your chair.",
            'K: Number three.',
            "F: Excuse me. I'm looking for the gym.",
            'M: Go past the library and turn right.',
            'K: Number four.',
            'M: Where were you last Sunday?',
            'F: We were at the park. We listened to music there.',
          ),
          ...chonTranh('1.', ['zoo', 'farm', 'lake'], 1),
          ...chonTranh('2.', ['notebook', 'sharpener', 'ruler'], 1),
          ...chonTranh('3.', ['library', 'swimming pool', 'gym'], 2),
          ...chonTranh('4.', ['park', 'zoo', 'farm'], 0),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: What school activity does your brother like, Nam?',
            'M: He likes playing games.',
            'F: Why does he like playing games?',
            "M: Because he thinks it's fun. He doesn't like solving maths problems. He thinks it's difficult.",
            'F: What about you?',
            "M: I like doing projects. It's good for group work.",
          ),
          text(`1. Nam's brother likes playing games. ${ds(true)}`),
          text(`2. His brother thinks solving maths problems is easy. ${ds(false)}`),
          text(`3. Nam likes reading books. ${ds(false)}`),
          text(`4. Nam thinks doing projects is good for group work. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '4. Read and complete. Use the words in the box. There are two extra words. (1 point)',
        [
          hop(['Whose', 'crayons', 'floor', 'upstairs', 'campsite', 'funfair']),
          text(`1. A: ${dien('Whose')} glue stick is this?  B: It's Lucy's.`),
          text(`2. A: Where are my ${dien('crayons')}?  B: They're in your school bag.`),
          text(`3. A: Is your classroom on the first floor?  B: No, it isn't. It's on the second ${dien('floor')}.`),
          text(`4. A: Could you tell me the way to the art room?  B: Go ${dien('upstairs')}. It's on the third floor.`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          text(
            "Last Sunday, Linh and her cousin Hoa were at the funfair. In the morning, they played games and listened to music. In the afternoon, they went to the aquarium near the funfair and watched the fish. Hoa liked the fish very much. Linh's brother wasn't with them. He was at the sports centre with his friends.",
            true,
          ),
          mc('1. Where were Linh and Hoa in the morning?', ['At the theatre.', 'At the funfair.', 'At the sports centre.'], 1),
          mc('2. What did they do in the morning?', ['They watched the fish.', 'They danced around the campfire.', 'They played games and listened to music.'], 2),
          mc('3. Where did they watch the fish?', ['At the aquarium.', 'At the funfair.', 'At the campsite.'], 0),
          mc("4. Where was Linh's brother?", ['At the funfair.', 'At the sports centre.', 'At the aquarium.'], 1),
        ],
        1,
      ),
      B(
        '6. Read and match. (1 point)',
        [
          noi(
            ["1. What's he like?", '2. What school activity does she like?', '3. Did they go to Bai Dinh Pagoda?', '4. Would you like to be a reporter?'],
            ['a. Yes, I would.', "b. He's friendly and helpful.", "c. No, they didn't.", 'd. She likes reading books.'],
            [1, 3, 2, 0],
          ),
        ],
        1,
      ),
      B(
        '7. Write the questions for the answers. (1 point)',
        [
          text(`1. ${dien('What school activity do you like?|What do you like doing at school?')} — I like solving maths problems.`),
          text(`2. ${dien('Where are the glue sticks?|Where are my glue sticks?|Where are your glue sticks?')} — The glue sticks are under the desk.`),
          text(`3. ${dien('Whose set square is this?|Whose set square is it?|Whose set square is that?')} — It's Mary's set square.`),
          text(`4. ${dien('Where did you go?|Where did you go on your school trip?|Where did you go on the school trip?|Where did your class go?|Where did your class go on the school trip?')} — We went to Suoi Tien Theme Park.`),
        ],
        1,
      ),
      B(
        '8. Look at the school plan and answer the questions. (1 point)',
        [
          text('Ground floor: library  ·  First floor: computer room  ·  Second floor: music room  ·  Third floor: art room', true),
          text(`1. Where's the library? → ${dien("It's on the ground floor.|It is on the ground floor.")}`),
          text(`2. Where's the music room? → ${dien("It's on the second floor.|It is on the second floor.")}`),
          text(`3. Where's the art room? → ${dien("It's on the third floor.|It is on the third floor.")}`),
          text(`4. Where's the computer room? → ${dien("It's on the first floor.|It is on the first floor.")}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(
          ["What's your address?", 'What would you like to be in the future? Why?', 'Where were you yesterday? What did you do there?'],
          ["It's … Street.", "I'd like to be a … Because I'd like to …", 'I was at … I …'],
        ),
        1,
      ),
      B(
        '10. Talk about your school. (1 point)',
        noi_hoi(
          ['“Where\'s your classroom?”', '“Could you tell me the way to the library, please?” (bé chỉ đường trong trường)', '“What did your class do on the last school trip?”'],
          ["It's on the … floor.", 'Go upstairs / downstairs. Go past the … and turn left / right.', 'We visited … / We played games / We planted trees.'],
        ),
        1,
      ),
    ],
  }),

  deTA({
    lop: 5,
    ki: 'cuoi-hk1',
    so: 3,
    units: 'Unit 1–10',
    thoiGian: 40,
    mota: 'Đề cuối học kì 1 Tiếng Anh 5 Global Success (Unit 1–10): nghe nối chuyến đi, nghe chọn đáp án, nghe điền; đọc chọn đáp án, đọc đoạn đúng sai, đọc thư điền từ; sắp xếp câu, viết câu theo gợi ý; phần nói.',
    phan: CK,
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. Where did they go on their school trip?',
            'F: Where did you go on your school trip, Minh?',
            'M: We went to Bai Dinh Pagoda.',
            'M: Did your class go to Ba Na Hills, Lucy?',
            "F: No, we didn't. We went to Hoan Kiem Lake.",
            "F: What about Tom's class?",
            'M: They went to Suoi Tien Theme Park.',
            "M: And Hoa's class?",
            'F: They went to Ba Na Hills.',
          ),
          noi(['1. Minh', '2. Lucy', '3. Tom', '4. Hoa'], ['a. Ba Na Hills', 'b. Suoi Tien Theme Park', 'c. Bai Dinh Pagoda', 'd. Hoan Kiem Lake'], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '2. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            'M: Where are the set squares?',
            "F: They're in front of the books.",
            'K: Number two.',
            'F: Could you tell me the way to the library, please?',
            "M: Go downstairs. It's on the ground floor.",
            'K: Number three.',
            'M: What did you do at the campsite?',
            'F: I danced around the campfire. My brother played the guitar.',
            'K: Number four.',
            'F: Do you usually surf the Internet at the weekend?',
            "M: No, I don't. I usually read stories.",
          ),
          mc('1. Where are the set squares?', ['Beside the books.', 'In front of the books.', 'Under the books.'], 1),
          mc("2. Where's the library?", ['On the ground floor.', 'On the first floor.', 'On the third floor.'], 0),
          mc('3. What did the girl do at the campsite?', ['She played the guitar.', 'She played chess.', 'She danced around the campfire.'], 2),
          mc('4. What does the boy usually do at the weekend?', ['He surfs the Internet.', 'He watches films.', 'He reads stories.'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'M: Did you go on a school trip last week, Lucy?',
            'F: Yes, I did. We went to Hoan Kiem Lake.',
            'M: What did you do there?',
            'F: We walked around the lake. Then we visited the old buildings.',
            'M: Did you like it?',
            'F: Yes, I did. It was great.',
          ),
          text(`1. Lucy went on a school trip last ${dien('week')}.`),
          text(`2. Her class went to Hoan Kiem ${dien('Lake')}.`),
          text(`3. They walked ${dien('around')} the lake.`),
          text(`4. They visited the old ${dien('buildings')}.`),
        ],
        1,
      ),
      B(
        '4. Read and choose the correct answer. (1 point)',
        [
          mc("1. ___ pencil sharpener is this? – It's Nam's.", ['Whose', 'Where', 'What'], 0),
          mc('2. Where ___ you last weekend? – I was at the theatre.', ['were', 'was', 'are'], 0),
          mc('3. We ___ trees on our school trip yesterday.', ['plant', 'planting', 'planted'], 2),
          mc("4. I like doing projects ___ it's good for group work.", ['but', 'because', 'or'], 1),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Bill is a new pupil at Hoa Sen School. His classroom is on the second floor. The library is on the first floor, so Bill goes downstairs to read books at break time. He likes reading books because he thinks it's interesting. He doesn't like solving maths problems. He thinks it's difficult. His favourite school activity is doing projects with his friends.",
            true,
          ),
          text(`1. Bill's classroom is on the first floor. ${ds(false)}`),
          text(`2. Bill goes downstairs to the library. ${ds(true)}`),
          text(`3. Bill thinks solving maths problems is easy. ${ds(false)}`),
          text(`4. Bill likes doing projects with his friends. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '6. Read the letter and complete the sentences. (1 point)',
        [
          text(
            'Dear Ben, Last Saturday was our school trip. We went to Suoi Tien Theme Park. In the morning, we played games. In the afternoon, we walked around the lake in the park. It was great! Where were you last Saturday? Love, Mai',
            true,
          ),
          text(`1. Mai's school trip was last ${dien('Saturday')}.`),
          text(`2. Her class went to Suoi Tien Theme ${dien('Park')}.`),
          text(`3. In the morning, they played ${dien('games')}.`),
          text(`4. In the afternoon, they walked around the ${dien('lake')}.`),
        ],
        1,
      ),
      B(
        '7. Put the words in order. (1 point)',
        [
          xep(1, ['music room', 'Where', 'the', 'is', '?'], "Where is the music room?|Where's the music room?"),
          xep(2, ['are', 'in front of', 'The pencils', 'the books', '.'], 'The pencils are in front of the books.'),
          xep(3, ['you', 'school activity', 'What', 'do', 'like', '?'], 'What school activity do you like?'),
          xep(4, ['go', 'Did', 'to Ba Na Hills', 'they', '?'], 'Did they go to Ba Na Hills?'),
        ],
        1,
      ),
      B(
        '8. Write sentences. Use the words given. (1 point)',
        [
          text(`1. Mary / like / play games / because / it / be / fun. → ${dien("Mary likes playing games because it's fun.|Mary likes playing games because it is fun.")}`),
          text(`2. We / be / at the aquarium / yesterday. → ${dien('We were at the aquarium yesterday.')}`),
          text(`3. The glue stick / be / beside / the notebook. → ${dien('The glue stick is beside the notebook.')}`),
          text(`4. They / visit / the buildings / last week. → ${dien('They visited the buildings last week.')}`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(
          ['What nationality is your favourite foreign friend / film star? What\'s he / she like?', 'What do you like doing in your free time?', 'Were you at the funfair last weekend? Where were you?'],
          ["He's / She's American / Japanese … He's / She's friendly / clever …", 'I like …', "Yes, I was. / No, I wasn't. I was at …"],
        ),
        1,
      ),
      B(
        '10. Point and say. (1 point)',
        noi_hoi(
          ['Bố mẹ chỉ quyển sách, cái bút, bộ bút sáp trong nhà: “Where are the …?”', '“Whose school bag is this?”', '“Why do you like reading books / playing games?”'],
          ["They're on / under / beside / in front of the …", "It's my school bag. / It's my brother's.", "Because it's fun / useful / interesting."],
        ),
        1,
      ),
    ],
  }),

  deTA({
    lop: 5,
    ki: 'cuoi-hk1',
    so: 4,
    units: 'Unit 1–10',
    thoiGian: 40,
    mota: 'Đề cuối học kì 1 Tiếng Anh 5 Global Success (Unit 1–10): nghe chọn tranh, nghe đúng sai, nghe điền chỉ đường; đọc nối nửa câu, đọc hiểu chọn đáp án, đọc điền từ; chia động từ quá khứ, sắp xếp câu; phần nói.',
    phan: CK,
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "M: What's that above the board?",
            "F: It's a clock.",
            'K: Number two.',
            'F: Did you go to Hoan Kiem Lake on your school trip?',
            "M: No, we didn't. We went to the zoo.",
            'K: Number three.',
            "M: Excuse me. I'm looking for the library.",
            "F: Go upstairs. It's on the first floor.",
            'K: Number four.',
            'F: Why would you like to be a firefighter?',
            "M: Because I'd like to help people.",
          ),
          ...chonTranh('1.', ['map', 'clock', 'window'], 1),
          ...chonTranh('2.', ['lake', 'farm', 'zoo'], 2),
          ...chonTranh('3.', ['library', 'gym', 'swimming pool'], 0),
          ...chonTranh('4.', ['doctor', 'firefighter', 'teacher'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Where were you last weekend, Ben?',
            'M: I was at the campsite with my family.',
            'F: What did you do there?',
            'M: In the evening, we danced around the campfire. My dad played the guitar.',
            'F: Did you play chess?',
            "M: No, I didn't.",
          ),
          text(`1. Ben was at the campsite last weekend. ${ds(true)}`),
          text(`2. He was there with his friends. ${ds(false)}`),
          text(`3. His dad played the guitar. ${ds(true)}`),
          text(`4. Ben played chess at the campsite. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: Excuse me. Could you tell me the way to the art room, please?',
            "M: Sure. Go upstairs. It's on the third floor.",
            "F: Thank you. And where's the computer room?",
            "M: It's on the second floor. Go past the music room and turn left.",
          ),
          text(`1. The art room is on the ${dien('third')} floor.`),
          text(`2. To get to the art room, go ${dien('upstairs')}.`),
          text(`3. For the computer room, go past the ${dien('music')} room.`),
          text(`4. Then turn ${dien('left')}.`),
        ],
        1,
      ),
      B(
        '4. Read and match. (1 point)',
        [
          noi(
            ['1. I like doing projects', '2. We were at the aquarium', '3. Could you tell me', '4. We went to Bai Dinh Pagoda'],
            ['a. the way to the gym, please?', 'b. and visited the buildings.', "c. because it's good for group work.", 'd. and watched the fish.'],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          text(
            "Hi, I'm Tom. I'm from America. This is my classroom. It's on the first floor. There are two maps above the board. My desk is beside the window. My friend Nam sits in front of me. Yesterday, Nam looked for his set square. It was under my desk! Nam's favourite school activity is solving maths problems, so he needs his set square every day.",
            true,
          ),
          mc("1. Where's Tom's classroom?", ['On the ground floor.', 'On the first floor.', 'On the second floor.'], 1),
          mc('2. Where are the maps?', ['Above the board.', 'Beside the window.', 'Under the desk.'], 0),
          mc("3. Where was Nam's set square?", ['In his school bag.', 'Beside the window.', "Under Tom's desk."], 2),
          mc("4. What's Nam's favourite school activity?", ['Reading books.', 'Playing games.', 'Solving maths problems.'], 2),
        ],
        1,
      ),
      B(
        '6. Read and complete. Use the words in the box. There are two extra words. (1 point)',
        [
          hop(['nationality', 'friendly', 'free time', 'future', 'address', 'kilometres']),
          text(`A: What (1) ${dien('nationality')} is your new friend?`),
          text("B: She's Malaysian.", true),
          text(`A: What's she like?  B: She's (2) ${dien('friendly')}. She talks to everyone.`),
          text(`A: What does she like doing in her (3) ${dien('free time')}?  B: She likes going for a walk.`),
          text(`A: What would she like to be in the (4) ${dien('future')}?  B: A reporter.`),
        ],
        1,
      ),
      B(
        '7. Complete the sentences. Use the correct form of the verbs. (1 point)',
        [
          text(`1. Where (be) ${dien('were')} you last Sunday?`),
          text(`2. I (be) ${dien('was')} at the theatre with my mum.`),
          text(`3. We (listen) ${dien('listened')} to music there.`),
          text(`4. My brother (play) ${dien('played')} chess at home last Sunday.`),
        ],
        1,
      ),
      B(
        '8. Put the words in order. (1 point)',
        [
          xep(1, ['the fish', 'We', 'at the aquarium', 'watched', '.'], 'We watched the fish at the aquarium.'),
          xep(2, ['like', 'Why', 'does', 'reading books', 'she', '?'], 'Why does she like reading books?'),
          xep(3, ['past', 'Go', 'the library', 'turn right', 'and', '.'], 'Go past the library and turn right.'),
          xep(4, ['beside', 'are', 'The crayons', 'the notebooks', '.'], 'The crayons are beside the notebooks.'),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(
          ['Do you live in a house or a flat? Is it far from your school?', 'What do you do at the weekend?', 'Did your class go on a school trip? Where did you go?'],
          ["I live in a … It's near / far from my school.", 'I always / usually / often / sometimes …', 'Yes, we did. We went to …'],
        ),
        1,
      ),
      B(
        '10. Talk about your classroom. (1 point)',
        noi_hoi(
          ['“Where\'s your classroom? Is it on the ground floor?”', '“Where\'s your teacher\'s desk?”', '“Where do you put your school bag?”'],
          ["It's on the … floor. / Yes, it is. / No, it isn't.", "It's in front of the board.", 'I put it under / beside my desk.'],
        ),
        1,
      ),
    ],
  }),

  deTA({
    lop: 5,
    ki: 'cuoi-hk1',
    so: 5,
    units: 'Unit 1–10',
    thoiGian: 40,
    mota: 'Đề cuối học kì 1 Tiếng Anh 5 Global Success (Unit 1–10): nghe nối tranh đồ dùng, nghe khoanh, nghe chọn đáp án; đọc chọn đáp án, đọc đoạn đúng sai, đọc điền từ; viết câu theo gợi ý, viết từ theo tranh; phần nói.',
    phan: CK,
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            "K: Listen and match. Whose things are they?",
            'M: Whose crayon is this?',
            "F: It's Mary's.",
            'F: Is this your ruler, Nam?',
            "M: No, it isn't. It's Bill's. My notebook is on the desk.",
            'M: Whose pencil sharpener is this?',
            "F: Let me see. It's Linh's.",
          ),
          noi(['1. Mary', '2. Bill', '3. Linh', '4. Nam'], [{ img: anh('notebook') }, { img: anh('crayon') }, { img: anh('ruler') }, { img: anh('sharpener') }], [1, 2, 3, 0]),
        ],
        1,
      ),
      B(
        '2. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: Were you at the funfair yesterday, Lucy?',
            "F: No, I wasn't. I was at the theatre.",
            'K: Number two.',
            'F: What did your class do at Bai Dinh Pagoda?',
            'M: We visited the buildings.',
            'K: Number three.',
            'M: Why does Linh like reading books?',
            "F: Because she thinks it's useful.",
            'K: Number four.',
            "F: What's your new friend like?",
            "M: He's clever. He learns things quickly.",
          ),
          text(`1. Lucy was at the ${ch('theatre', ['funfair'], 1)} yesterday.`),
          text(`2. They ${ch('visited the buildings', ['planted trees', 'played games'], 0)}.`),
          text(`3. Linh thinks reading books is ${ch('useful', ['fun', 'interesting'], 2)}.`),
          text(`4. His new friend is ${ch('clever', ['active', 'friendly'], 1)}.`),
        ],
        1,
      ),
      B(
        '3. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'K: Number one.',
            "M: What's your address, Mary?",
            "F: It's ninety-three Queen Street.",
            'M: Ninety-three or thirty-nine?',
            'F: Ninety-three.',
            'K: Number two.',
            'M: Could you tell me the way to the gym, please?',
            "F: Go downstairs and turn right. It's beside the library.",
            'K: Number three.',
            'F: Are the glue sticks beside the crayons?',
            "M: No, they aren't. They're in front of the crayons.",
            'K: Number four.',
            'M: Where did your class go last Saturday?',
            'F: We went to the farm and planted trees.',
          ),
          mc("1. What's Mary's address?", ["It's 39 Queen Street.", "It's 19 Queen Street.", "It's 93 Queen Street."], 2),
          mc('2. How do you get to the gym?', ['Go upstairs and turn left.', 'Go downstairs and turn right.', 'Go upstairs and turn right.'], 1),
          mc('3. Where are the glue sticks?', ['In front of the crayons.', 'Beside the crayons.', 'Under the crayons.'], 0),
          mc('4. What did they do on the farm?', ['They planted trees.', 'They played games.', 'They walked around the lake.'], 0),
        ],
        1,
      ),
      B(
        '4. Read and choose the correct answer. (1 point)',
        [
          mc("1. We're on the ground floor now. The art room is on the third floor. Go ___.", ['downstairs', 'upstairs', 'past'], 1),
          mc('2. Whose crayons are these? – They are ___.', ["Lucy's", 'Lucy', 'Lucys'], 0),
          mc('3. Were you at the aquarium yesterday? – Yes, I ___.', ['was', 'were', 'did'], 0),
          mc('4. Did they go to Ba Na Hills? – No, they ___.', ["don't", "weren't", "didn't"], 2),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "My name is Peter. I'm American, but I live in Da Nang with my family. Last month, my class went on a school trip to Ba Na Hills. We visited the old buildings and played games. I liked it very much. Last weekend, I was at the aquarium with my parents. We watched the fish. My sister wasn't with us. She was at the sports centre.",
            true,
          ),
          text(`1. Peter is from America. ${ds(true)}`),
          text(`2. Peter's class went to Hoan Kiem Lake. ${ds(false)}`),
          text(`3. Peter was at the aquarium last weekend. ${ds(true)}`),
          text(`4. Peter's sister watched the fish with him. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '6. Read and complete. Use the words in the box. There is one extra word. (1 point)',
        [
          hop(['projects', 'Whose', 'Where', 'interesting', 'upstairs']),
          text(`Mai: What school activity do you like, Tom?  Tom: I like doing (1) ${dien('projects')}.`),
          text(`Mai: Why?  Tom: Because it's (2) ${dien('interesting')}.`),
          text(`Mai: (3) ${dien('Whose')} notebook is this?  Tom: It's Nam's.`),
          text(`Mai: (4) ${dien('Where')} were you yesterday?  Tom: I was at the funfair.`),
        ],
        1,
      ),
      B(
        '7. Write sentences. Use the words given. (1 point)',
        [
          text(`1. The art room / be / on / the third floor. → ${dien('The art room is on the third floor.')}`),
          text(`2. She / like / solve / maths problems. → ${dien('She likes solving maths problems.')}`),
          text(`3. They / be / at the funfair / last Sunday. → ${dien('They were at the funfair last Sunday.')}`),
          text(`4. We / walk / around the lake / yesterday. → ${dien('We walked around the lake yesterday.')}`),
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
              { img: anh('map'), word: dien('map') },
              { img: anh('clock'), word: dien('clock') },
              { img: anh('crayon'), word: dien('crayon|crayons') },
              { img: anh('desk'), word: dien('desk') },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(
          ["What's your favourite food / animal?", 'Would you like to be a teacher in the future? Why / Why not?', 'Where were you last Sunday? What did you do there?'],
          ["It's …", "Yes, I would. Because I'd like to teach children. / No, I wouldn't. I'd like to be a …", 'I was at … I …'],
        ),
        1,
      ),
      B(
        '10. Tell about your school trip. (1 point)',
        noi_hoi(
          ['“Did you go on a school trip?”', '“Where did you go?”', '“What did you do there?”'],
          ['Yes, I did. / No, I didn\'t.', 'We went to …', 'We visited the buildings / played games / planted trees / walked around …'],
        ),
        1,
      ),
    ],
  }),
];
