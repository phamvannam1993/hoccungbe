// Đề Tiếng Anh lớp 5 học kì 1 — sách Global Success 5 (Unit 1–10). Soạn bằng hàm ở ../thi-lop-1/ta.ts,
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
const CK = { 0: 'PART A. LISTENING (3 points)', 3: 'PART B. READING (3 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const hop = (tu: string[]) => ({ t: 'lines' as const, items: tu, cols: tu.length, boxed: true });

export const DE_TA_L5_HK1: RawPhieu[] = [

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
