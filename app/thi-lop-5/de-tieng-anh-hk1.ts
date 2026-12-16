// Đề Tiếng Anh lớp 5 học kì 1 — sách Global Success 5 (Unit 1–10). Soạn bằng hàm ở ../thi-lop-1/ta.ts,
// theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// KHUÔN CHUẨN (vòng 3, 12/2026) — rút từ đề thật cuối HK1 lớp 5 Global Success:
//   4 kĩ năng, mỗi kĩ năng 2,5 điểm (ma trận của trường + đề TH An Thắng); bài viết 35 phút (An Thắng, Tân Triều).
//   LISTENING 2,5: 1. Listen and number (4 câu, 1đ) · 2. Listen and choose the correct answer / picture (4 câu, 1đ)
//                  · 3. Listen and write True or False (2 câu, 0,5đ)
//   READING 2,5:   4. Odd one out / Look and read T–F / chọn từ (2 câu, 0,5đ) · 5. Read and match / complete /
//                  choose (4 câu, 1đ) · 6. Read the passage: True–False hoặc chọn đáp án (4 câu, 1đ)
//   WRITING 2,5:   7. Look at the letters and write the words (2 câu, 0,5đ) · 8. Write ONE word / viết câu theo gợi ý
//                  (4 câu, 1đ) · 9. Rearrange the words (4 câu, 1đ)
//   SPEAKING 2,5:  10. Getting to know each other (2 câu hỏi, 0,5đ) · 11. Look / talk about familiar topics (4 câu, 1đ)
//                  · 12. Answer the questions (4 câu, 1đ) — bố mẹ hỏi, không máy chấm.
//   Mỗi câu 0,25 điểm (phần nói: 0,25 / câu hỏi). Nguồn khác nhau: TH Tân Triều chia Listening 3 – Reading & Writing 5
//   – Speaking 2 (35 phút); đề luyện của các trang (loigiaihay, VietJack bộ 2026–2027) không có phần nói, có thêm
//   trọng âm — không phải đề kiểm tra của trường nên không theo.
// Đề tham khảo (đã đọc cấu trúc, không chép câu):
//   https://vietjack.com/de-kiem-tra-lop-5/de-thi-hoc-ki-1-tieng-anh-5-th-an-thang-hp-2024-2025.jsp   (GS5, 4×2,5đ, 35')
//   https://vietjack.com/de-kiem-tra-lop-5/de-thi-hoc-ki-1-tieng-anh-5-th-tan-trieu-hn-2024-2025.jsp   (GS5, 3+5+2, 35')
//   https://hoatieu.vn/de-thi-cuoi-ki-2-tieng-anh-5-global-success-249206   (ma trận GS5 ghi "FIRST TERM": 4×2,5đ, nói 3 phần)
//   https://vietjack.com/de-kiem-tra-lop-5/de-thi-tieng-anh-lop-5-hoc-ki-1-global-success.jsp   (đề 1: nghe 2 bài, đọc–viết 3 bài)
//   https://vietjack.com/de-kiem-tra-lop-5/de-thi-cuoi-ki-1-tieng-anh-lop-5-nam-2026-2027-co-loi-giai-de-1.jsp   (L-R-W, không nói)
//   https://vietjack.com/de-kiem-tra-lop-5/de-thi-cuoi-ki-1-tieng-anh-lop-5-nam-2026-2027-co-loi-giai-de-2.jsp
//   https://loigiaihay.com/de-thi-hoc-ki-1-tieng-anh-5-global-success-de-so-1-a177636.html
//   https://loigiaihay.com/de-thi-hoc-ki-1-tieng-anh-5-global-success-de-so-3-a177710.html
//   (đã xem nhưng không phải sách GS: TH Nguyễn Khắc Nhu, TH Trấn Dương — vietjack …-th-nguyen-khac-nhu-bn-…, …-th-tran-duong-hp-…)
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
import type { RawBlock, RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';

const CK = { 0: 'PART A. LISTENING (2.5 points)', 3: 'PART B. READING (2.5 points)', 6: 'PART C. WRITING (2.5 points)', 9: 'PART D. SPEAKING (2.5 points)' };
const C = { lop: 5, ki: 'cuoi-hk1' as const, units: 'Unit 1–10', thoiGian: 35, phan: CK };
const hop = (tu: string[]): RawBlock => ({ t: 'lines', items: tu, cols: tu.length, boxed: true });
/** Ô đánh số 1–4 (Listen and number). */
const so = (n: number) => `[[T:${n}/1|2|3|4]]`;
/** Tranh A–D, dưới mỗi tranh một ô đánh số. `cap`: [từ có ảnh, số thứ tự nghe được]. */
const soTranh = (cap: [string, number][]): RawBlock => ({ t: 'cards', cols: 4, items: cap.map(([w, n], i) => ({ img: anh(w), word: `${'ABCD'[i]}. ${so(n)}` })) });
/** Tranh cho phần nói (bố mẹ chỉ tranh hỏi). */
const tranh = (tu: string[]): RawBlock => ({ t: 'cards', cols: tu.length, items: tu.map((w, i) => ({ img: anh(w), word: 'ABCD'[i] })) });

export const DE_TA_L5_HK1: RawPhieu[] = [

  /* ============================ CUỐI HỌC KÌ 1 (Unit 1–10) ============================ */
  deTA({
    ...C,
    so: 1,
    mota: 'Đề cuối học kì 1 Tiếng Anh 5 Global Success (Unit 1–10), 4 kĩ năng mỗi kĩ năng 2,5 điểm: nghe đánh số tranh, nghe chọn đáp án, nghe đúng sai; tìm từ khác loại, nối câu hỏi – trả lời, đọc đoạn văn đúng sai; viết từ từ chữ cái, điền từ theo sơ đồ trường, sắp xếp câu; phần nói 3 phần.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number the pictures.',
            'K: Number one.',
            'M: Whose crayon is this?',
            "F: It's Lucy's.",
            'K: Number two.',
            'F: Where did your class go on the school trip?',
            'M: We went to a farm. We planted trees there.',
            'K: Number three.',
            'M: What would you like to be in the future?',
            "F: I'd like to be a teacher. I'd like to teach children.",
            'K: Number four.',
            'F: Could you tell me the way to the library, please?',
            "M: Go downstairs. It's on the ground floor.",
          ),
          soTranh([['farm', 2], ['library', 4], ['crayon', 1], ['teacher', 3]]),
        ],
        1,
      ),
      B(
        '2. Listen and choose the correct answer. (1 point)',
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
        '3. Listen and write True (T) or False (F). (0.5 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Were you at the theatre yesterday, Nam?',
            "M: No, I wasn't. I was at the aquarium with my dad.",
            'F: What did you do there?',
            'M: We watched the fish.',
          ),
          text(`1. Nam was at the theatre yesterday. ${ds(false)}`),
          text(`2. Nam watched the fish with his dad. ${ds(true)}`),
        ],
        0.5,
      ),
      B(
        '4. Circle the odd one out. (0.5 point)',
        [
          mc('1.', ['Japanese', 'Malaysian', 'American', 'friendly'], 3),
          mc('2.', ['upstairs', 'funfair', 'aquarium', 'campsite'], 0),
        ],
        0.5,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ["1. Where's the art room?", '2. Why do you like doing projects?', '3. Where were you last Sunday?', '4. What did they do there?'],
            ["a. Because it's good for group work.", 'b. They played games.', "c. It's on the third floor.", 'd. I was at the campsite.'],
            [2, 0, 3, 1],
          ),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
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
        '7. Look at the letters and write the words. (0.5 point)',
        [
          text(`1. (j o r p e c t s) → I like doing ${dien('projects')} with my friends.`),
          text(`2. (d i f l e n r y) → My new friend talks to everyone. He's very ${dien('friendly')}.`),
        ],
        0.5,
      ),
      B(
        '8. Look at the school plan. Write ONE word for each gap. (1 point)',
        [
          text('Ground floor: gym  ·  First floor: library  ·  Second floor: art room  ·  Third floor: music room', true),
          text(`1. The library is on the ${dien('first|1st')} floor.`),
          text(`2. The gym is on the ${dien('ground')} floor.`),
          text(`3. A: Where's the art room?  B: It's on the ${dien('second|2nd')} floor.`),
          text(`4. We're in the art room. The music room is on the third floor, so we go ${dien('upstairs')}.`),
        ],
        1,
      ),
      B(
        '9. Rearrange the words to make sentences. (1 point)',
        [
          xep(1, ['the way', 'Could', 'you', 'to the music room', 'tell me', ', please', '?'], 'Could you tell me the way to the music room, please?|Could you tell me the way to the music room please?'),
          xep(2, ['were', 'Where', 'last Sunday', 'you', '?'], 'Where were you last Sunday?'),
          xep(3, ['played', 'My brother', 'at home', 'chess', '.'], 'My brother played chess at home.'),
          xep(4, ['is', 'Whose', 'this', 'glue stick', '?'], 'Whose glue stick is this?'),
        ],
        1,
      ),
      B(
        '10. Getting to know each other. (0.5 point)',
        noi_hoi(['Can you tell me about yourself?', "What's your favourite food?"], ["I'm … I'm in class … I live in the city / countryside.", "It's …"]),
        0.5,
      ),
      B(
        '11. Look at the pictures and answer. (1 point)',
        [
          tranh(['ruler', 'sharpener', 'map', 'desk']),
          ...noi_hoi(
            ['(Tranh A) Whose ruler is this?', '(Tranh B) Is this your pencil sharpener?', '(Tranh C) Where is the map in your classroom?', '(Tranh D) Where do you put your school bag?'],
            ["It's my ruler. / It's Nam's.", "Yes, it is. / No, it isn't. It's …'s.", "It's above / beside the board.", 'I put it under / beside my desk.'],
          ),
        ],
        1,
      ),
      B(
        '12. Answer the questions. (1 point)',
        noi_hoi(
          ['What school activity do you like?', 'Why do you like it?', 'Where did you go on your last school trip?', 'What did you do there?'],
          ['I like reading books / doing projects …', "Because it's fun / useful / interesting.", 'We went to …', 'We visited … / We played games / We planted trees.'],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 2,
    mota: 'Đề cuối học kì 1 Tiếng Anh 5 Global Success (Unit 1–10), 4 kĩ năng mỗi kĩ năng 2,5 điểm: nghe đánh số câu, nghe chọn tranh, nghe đúng sai; nhìn tranh đúng sai, đọc điền từ vào hội thoại, đọc hiểu chọn đáp án; viết từ từ chữ cái, viết câu hỏi, sắp xếp câu; phần nói 3 phần.',
    bai: [
      B(
        '1. Listen and number the sentences. (1 point)',
        [
          nghe(
            'K: Listen and number the sentences.',
            'K: Number one.',
            'F: What nationality is your friend Akio?',
            "M: He's Japanese.",
            'K: Number two.',
            'M: What do you like doing in your free time, Mai?',
            'F: I like surfing the Internet.',
            'K: Number three.',
            'F: Is the computer room on the second floor?',
            "M: No, it isn't. It's on the third floor.",
            'K: Number four.',
            'M: What did you do at the campsite, Linh?',
            'F: I danced around the campfire.',
          ),
          text(`a. Mai likes surfing the Internet.  ${so(2)}`),
          text(`b. Linh danced around the campfire.  ${so(4)}`),
          text(`c. Akio is Japanese.  ${so(1)}`),
          text(`d. The computer room is on the third floor.  ${so(3)}`),
        ],
        1,
      ),
      B(
        '2. Listen and choose the correct picture. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct picture.',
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
        '3. Listen and write True (T) or False (F). (0.5 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: What school activity does your brother like, Nam?',
            "M: He likes playing games because it's fun.",
            'F: Does he like reading books?',
            "M: Yes, he does. He thinks it's useful.",
          ),
          text(`1. Nam's brother likes playing games. ${ds(true)}`),
          text(`2. He doesn't like reading books. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '4. Look and read. Write True (T) or False (F). (0.5 point)',
        [
          { t: 'cards', cols: 4, numbered: true, items: [{ img: anh('crayon'), word: '1' }, { img: anh('ruler'), word: '2' }] },
          text(`1. These are crayons. ${ds(true)}`),
          text(`2. It's a pencil sharpener. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '5. Read and complete. Use the words in the box. There are two extra words. (1 point)',
        [
          hop(['Whose', 'set squares', 'floor', 'upstairs', 'aquarium', 'funfair']),
          text(`1. A: ${dien('Whose')} glue stick is this?  B: It's Lucy's.`),
          text(`2. A: Where are my ${dien('set squares')}?  B: They're in your school bag.`),
          text(`3. A: Is your classroom on the first floor?  B: No, it isn't. It's on the second ${dien('floor')}.`),
          text(`4. A: Could you tell me the way to the art room?  B: Go ${dien('upstairs')}. It's on the third floor.`),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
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
        '7. Look at the letters and write the words. (0.5 point)',
        [
          text(`1. (t r o p e r e r) → He'd like to be a ${dien('reporter')} because he'd like to report the news.`),
          text(`2. (v l e c e r) → She learns new things quickly. She's very ${dien('clever')}.`),
        ],
        0.5,
      ),
      B(
        '8. Write the questions for the answers. (1 point)',
        [
          text(`1. ${dien('What school activity do you like?|What do you like doing at school?')} — I like solving maths problems.`),
          text(`2. ${dien('Where are the glue sticks?|Where are my glue sticks?|Where are your glue sticks?')} — The glue sticks are under the desk.`),
          text(`3. ${dien("Whose set square is this?|Whose set square is it?|Whose set square is that?")} — It's Mary's set square.`),
          text(`4. ${dien('Where did you go?|Where did you go on your school trip?|Where did you go on the school trip?|Where did your class go?|Where did your class go on the school trip?')} — We went to Suoi Tien Theme Park.`),
        ],
        1,
      ),
      B(
        '9. Rearrange the words to make sentences. (1 point)',
        [
          xep(1, ['in the countryside', 'I', 'live', '.'], 'I live in the countryside.'),
          xep(2, ['is', 'What', 'he', 'like', '?'], "What is he like?|What's he like?"),
          xep(3, ['were', 'We', 'at the theatre', 'yesterday', '.'], 'We were at the theatre yesterday.'),
          xep(4, ['would', 'I', 'like to be', 'a writer', '.'], "I would like to be a writer.|I'd like to be a writer."),
        ],
        1,
      ),
      B(
        '10. Getting to know each other. (0.5 point)',
        noi_hoi(['What class are you in?', 'Do you live in a house or a flat?'], ["I'm in class 5…", 'I live in a house / flat.']),
        0.5,
      ),
      B(
        '11. Talk about your free time. (1 point)',
        noi_hoi(
          ['What do you like doing in your free time?', 'What do you do at the weekend?', "What's your best friend like?", 'What does he / she like doing?'],
          ['I like surfing the Internet / reading comics …', 'I always / usually / often / sometimes …', "He's / She's friendly / helpful / clever / active.", 'He / She likes …'],
        ),
        1,
      ),
      B(
        '12. Answer the questions. (1 point)',
        noi_hoi(
          ['What would you like to be in the future?', 'Why would you like to be a …?', 'Where were you last Sunday?', 'What did you do there?'],
          ["I'd like to be a …", "Because I'd like to write stories / report the news / grow flowers / teach children.", 'I was at the …', 'I …'],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 3,
    mota: 'Đề cuối học kì 1 Tiếng Anh 5 Global Success (Unit 1–10), 4 kĩ năng mỗi kĩ năng 2,5 điểm: nghe đánh số tranh, nghe chọn đáp án, nghe đúng sai; tìm từ khác loại, chọn từ hoàn thành câu, đọc đoạn văn đúng sai; viết từ từ chữ cái, đọc thư điền từ, sắp xếp câu; phần nói 3 phần.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number the pictures.',
            'K: Number one.',
            "F: Where's the gym?",
            'M: Go downstairs and turn left.',
            'K: Number two.',
            'M: Is this your ruler, Linh?',
            "F: No, it isn't. It's Tom's.",
            'K: Number three.',
            'F: Did your class go to Ba Na Hills?',
            "M: No, we didn't. We went to the zoo.",
            'K: Number four.',
            'M: Why would you like to be a teacher, Mai?',
            "F: Because I'd like to teach children.",
          ),
          soTranh([['zoo', 3], ['teacher', 4], ['gym', 1], ['ruler', 2]]),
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
            'F: Could you tell me the way to the computer room, please?',
            "M: Go upstairs. It's on the third floor.",
            'K: Number three.',
            'M: What did you do at the campsite?',
            'F: I danced around the campfire. My brother played chess.',
            'K: Number four.',
            'F: Do you usually surf the Internet at the weekend?',
            "M: No, I don't. I usually read stories.",
          ),
          mc('1. Where are the set squares?', ['Beside the books.', 'In front of the books.', 'Under the books.'], 1),
          mc("2. Where's the computer room?", ['On the first floor.', 'On the second floor.', 'On the third floor.'], 2),
          mc('3. What did the girl do at the campsite?', ['She played chess.', 'She listened to music.', 'She danced around the campfire.'], 2),
          mc('4. What does the boy usually do at the weekend?', ['He reads stories.', 'He surfs the Internet.', 'He plays games.'], 0),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (0.5 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'M: Did you go on a school trip last week, Lucy?',
            'F: Yes, I did. We went to Hoan Kiem Lake.',
            'M: What did you do there?',
            'F: We walked around the lake. Then we visited the old buildings.',
          ),
          text(`1. Lucy's class went to Hoan Kiem Lake. ${ds(true)}`),
          text(`2. They played games at the lake. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '4. Circle the odd one out. (0.5 point)',
        [
          mc('1.', ['useful', 'interesting', 'library', 'fun'], 2),
          mc('2.', ['aquarium', 'glue stick', 'crayon', 'set square'], 0),
        ],
        0.5,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          mc("1. ___ pencil sharpener is this? – It's Nam's.", ['Whose', 'Where', 'What'], 0),
          mc('2. Where ___ you last weekend? – I was at the theatre.', ['was', 'were', 'are'], 1),
          mc('3. We ___ trees on our school trip yesterday.', ['plant', 'planting', 'planted'], 2),
          mc("4. I like doing projects ___ it's good for group work.", ['but', 'because', 'or'], 1),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Bill is a new pupil at Hoa Sen School. His classroom is on the second floor. The library is on the first floor, so Bill goes downstairs to read books at break time. He likes reading books because he thinks it's interesting. He doesn't like solving maths problems. His favourite school activity is doing projects with his friends.",
            true,
          ),
          text(`1. Bill's classroom is on the first floor. ${ds(false)}`),
          text(`2. Bill goes downstairs to the library. ${ds(true)}`),
          text(`3. Bill likes solving maths problems. ${ds(false)}`),
          text(`4. Bill likes doing projects with his friends. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Look at the letters and write the words. (0.5 point)',
        [
          text(`1. (r e t a h e t) → Were you at the ${dien('theatre')} last night?`),
          text(`2. (n e d r a g e r) → He'd like to be a ${dien('gardener')} because he'd like to grow flowers.`),
        ],
        0.5,
      ),
      B(
        '8. Read the letter. Write ONE word for each gap. (1 point)',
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
        '9. Rearrange the words to make sentences. (1 point)',
        [
          xep(1, ['music room', 'Where', 'the', 'is', '?'], "Where is the music room?|Where's the music room?"),
          xep(2, ['are', 'beside', 'The glue sticks', 'the crayons', '.'], 'The glue sticks are beside the crayons.'),
          xep(3, ['you', 'school activity', 'What', 'do', 'like', '?'], 'What school activity do you like?'),
          xep(4, ['go', 'Did', 'to Bai Dinh Pagoda', 'they', '?'], 'Did they go to Bai Dinh Pagoda?'),
        ],
        1,
      ),
      B(
        '10. Getting to know each other. (0.5 point)',
        noi_hoi(['Can you tell me about yourself?', 'Do you live in the city or in the countryside?'], ["I'm … I'm in class …", 'I live in the …']),
        0.5,
      ),
      B(
        '11. Talk about a foreign friend. (1 point)',
        noi_hoi(
          ['Do you have a foreign friend (or a favourite foreign film star)?', 'What nationality is he / she?', "What's he / she like?", 'What does he / she like doing in his / her free time?'],
          ['Yes, I do. His / Her name is …', "He's / She's American / Australian / Japanese / Malaysian.", "He's / She's friendly / helpful / clever / active.", 'He / She likes …'],
        ),
        1,
      ),
      B(
        '12. Answer the questions. (1 point)',
        noi_hoi(
          ["Where's your classroom?", 'Where do you put your crayons?', 'Why do you like reading books / playing games?', 'Were you at the funfair last weekend?'],
          ["It's on the … floor.", 'I put them in / on / under …', "Because it's fun / useful / interesting.", "Yes, I was. / No, I wasn't. I was at …"],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 4,
    mota: 'Đề cuối học kì 1 Tiếng Anh 5 Global Success (Unit 1–10), 4 kĩ năng mỗi kĩ năng 2,5 điểm: nghe đánh số tranh, nghe hội thoại chọn đáp án, nghe đúng sai chỉ đường; chọn từ đúng, nối nửa câu, đọc hiểu chọn đáp án; viết từ từ chữ cái, chia động từ quá khứ, sắp xếp câu; phần nói 3 phần.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number the pictures.',
            'K: Number one.',
            'F: What did you do at the aquarium?',
            'M: We watched the fish.',
            'K: Number two.',
            'M: Why would you like to be a firefighter?',
            "F: Because I'd like to help people.",
            'K: Number three.',
            "F: Where's my school bag?",
            "M: It's under your desk.",
            'K: Number four.',
            "M: Excuse me. I'm looking for the library.",
            "F: Go upstairs. It's on the first floor.",
          ),
          soTranh([['library', 4], ['fish', 1], ['desk', 3], ['firefighter', 2]]),
        ],
        1,
      ),
      B(
        '2. Listen and choose the correct answer. (1 point)',
        [
          nghe(
            'K: Listen and choose the correct answer.',
            'F: Where were you last weekend, Ben?',
            'M: I was at the campsite with my family.',
            'F: What did you do there?',
            'M: In the evening, we danced around the campfire.',
            'F: Did your dad play chess with you?',
            "M: No, he didn't. He listened to music. I played games with my sister.",
          ),
          mc('1. Where was Ben last weekend?', ['At the theatre.', 'At the campsite.', 'At the funfair.'], 1),
          mc('2. Who was with Ben?', ['His friends.', 'His teacher.', 'His family.'], 2),
          mc('3. What did they do in the evening?', ['They danced around the campfire.', 'They watched the fish.', 'They played chess.'], 0),
          mc('4. What did Ben do with his sister?', ['He played chess.', 'He played games.', 'He listened to music.'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (0.5 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Excuse me. Could you tell me the way to the art room, please?',
            'M: Sure. Go upstairs to the third floor. Go past the music room and turn left.',
            'F: Thank you.',
          ),
          text(`1. The art room is on the third floor. ${ds(true)}`),
          text(`2. After the music room, the girl turns right. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '4. Read and choose the correct word. (0.5 point)',
        [
          mc("1. My friend Akio is from Japan. He's ___.", ['Japanese', 'American', 'Malaysian'], 0),
          mc('2. I like ___ games at break time.', ['play', 'playing', 'played'], 1),
        ],
        0.5,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ['1. I like doing projects', '2. We were at the funfair', '3. Could you tell me', '4. We went to Bai Dinh Pagoda'],
            ['a. the way to the gym, please?', 'b. and visited the buildings.', "c. because it's good for group work.", 'd. and played games.'],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text(
            "Hi, I'm Tom. I'm from America. This is my classroom. It's on the first floor. There are two maps above the board. My desk is beside the window. My friend Nam sits in front of me. Yesterday, Nam looked for his set square. It was under my desk! Nam's favourite school activity is solving maths problems, so he needs his set square every day.",
            true,
          ),
          mc("1. Where's Tom's classroom?", ['On the ground floor.', 'On the first floor.', 'On the second floor.'], 1),
          mc('2. Where are the maps?', ['Above the board.', 'Beside the window.', 'Under the desk.'], 0),
          mc("3. Where was Nam's set square?", ['In his school bag.', 'Beside the window.', "Under Tom's desk."], 2),
          mc("4. What's Nam's favourite school activity?", ['Reading books.', 'Solving maths problems.', 'Playing games.'], 1),
        ],
        1,
      ),
      B(
        '7. Look at the letters and write the words. (0.5 point)',
        [
          text(`1. (p l u h f e l) → She always helps her friends. She's very ${dien('helpful')}.`),
          text(`2. (e n s p a r h e r) → Whose pencil ${dien('sharpener')} is this? – It's Bill's.`),
        ],
        0.5,
      ),
      B(
        '8. Complete the sentences. Use the correct form of the verbs. (1 point)',
        [
          text(`1. Where (be) ${dien('were')} you last Sunday?`),
          text(`2. I (be) ${dien('was')} at the theatre with my mum.`),
          text(`3. We (listen) ${dien('listened')} to music there.`),
          text(`4. My brother (play) ${dien('played')} chess at home last Sunday.`),
        ],
        1,
      ),
      B(
        '9. Rearrange the words to make sentences. (1 point)',
        [
          xep(1, ['trees', 'We', 'on the farm', 'planted', '.'], 'We planted trees on the farm.'),
          xep(2, ['like', 'Why', 'does', 'reading books', 'she', '?'], 'Why does she like reading books?'),
          xep(3, ['is', 'My classroom', 'the second floor', 'on', '.'], 'My classroom is on the second floor.'),
          xep(4, ['beside', 'are', 'The crayons', 'the notebooks', '.'], 'The crayons are beside the notebooks.'),
        ],
        1,
      ),
      B(
        '10. Getting to know each other. (0.5 point)',
        noi_hoi(["What's your address?", 'Is it far from your school?'], ["It's … Street.", "Yes, it is. / No, it isn't."]),
        0.5,
      ),
      B(
        '11. Talk about your classroom. (1 point)',
        noi_hoi(
          ["Where's your classroom? Is it on the ground floor?", "Where's your teacher's desk?", 'Where do you put your school bag?', 'Where are your crayons?'],
          ["It's on the … floor. / Yes, it is. / No, it isn't.", "It's in front of the board.", 'I put it under / beside my desk.', "They're in my school bag / on my desk."],
        ),
        1,
      ),
      B(
        '12. Answer the questions. (1 point)',
        noi_hoi(
          ['What do you do at the weekend?', 'What school activity do you like? Why?', 'Did your class go on a school trip? Where did you go?', 'What did you do there?'],
          ['I always / usually / often / sometimes …', "I like … Because it's fun / useful / interesting.", 'Yes, we did. We went to …', 'We …'],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...C,
    so: 5,
    mota: 'Đề cuối học kì 1 Tiếng Anh 5 Global Success (Unit 1–10), 4 kĩ năng mỗi kĩ năng 2,5 điểm: nghe đánh số tranh, nghe khoanh đáp án, nghe đúng sai địa chỉ; nhìn tranh đúng sai, đọc điền từ vào hội thoại, đọc đoạn văn đúng sai; viết từ từ chữ cái, viết câu theo gợi ý, sắp xếp câu; phần nói 3 phần.',
    bai: [
      B(
        '1. Listen and number. (1 point)',
        [
          nghe(
            'K: Listen and number the pictures.',
            'K: Number one.',
            'M: Whose crayon is this?',
            "F: It's Mary's.",
            'K: Number two.',
            "F: Where's the map?",
            "M: It's above the board.",
            'K: Number three.',
            'M: Where were you yesterday, Lucy?',
            'F: I was at the park. I played games with my friends.',
            'K: Number four.',
            'F: Could you tell me the way to the gym, please?',
            "M: Go downstairs and turn right. It's beside the library.",
          ),
          soTranh([['gym', 4], ['crayon', 1], ['park', 3], ['map', 2]]),
        ],
        1,
      ),
      B(
        '2. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: Were you at the funfair last Sunday, Linh?',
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
          text(`1. Linh was at the ${ch('theatre', ['funfair'], 1)} last Sunday.`),
          text(`2. They ${ch('visited the buildings', ['planted trees', 'played games'], 0)}.`),
          text(`3. Linh thinks reading books is ${ch('useful', ['fun', 'interesting'], 2)}.`),
          text(`4. His new friend is ${ch('clever', ['active', 'friendly'], 1)}.`),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (0.5 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            "M: What's your address, Mary?",
            "F: It's ninety-three Queen Street.",
            'M: Is it far from here?',
            "F: No, it isn't.",
          ),
          text(`1. Mary's address is 39 Queen Street. ${ds(false)}`),
          text(`2. Mary's house isn't far from here. ${ds(true)}`),
        ],
        0.5,
      ),
      B(
        '4. Look and read. Write True (T) or False (F). (0.5 point)',
        [
          { t: 'cards', cols: 4, numbered: true, items: [{ img: anh('desk'), word: '1' }, { img: anh('ruler'), word: '2' }] },
          text(`1. This is a desk. ${ds(true)}`),
          text(`2. This is a set square. ${ds(false)}`),
        ],
        0.5,
      ),
      B(
        '5. Read and complete. Use the words in the box. There is one extra word. (1 point)',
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
        '6. Read and write True (T) or False (F). (1 point)',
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
        '7. Look at the letters and write the words. (0.5 point)',
        [
          text(`1. (s y a l a n a m i) → My friend is from Malaysia. She's ${dien('Malaysian')}.`),
          text(`2. (t e v i c a) → He plays sports every day. He's very ${dien('active')}.`),
        ],
        0.5,
      ),
      B(
        '8. Write sentences. Use the words given. (1 point)',
        [
          text(`1. The art room / be / on / the third floor. → ${dien('The art room is on the third floor.')}`),
          text(`2. She / like / solve / maths problems. → ${dien('She likes solving maths problems.')}`),
          text(`3. They / be / at the funfair / last Sunday. → ${dien('They were at the funfair last Sunday.')}`),
          text(`4. We / walk / around the lake / yesterday. → ${dien('We walked around the lake yesterday.')}`),
        ],
        1,
      ),
      B(
        '9. Rearrange the words to make sentences. (1 point)',
        [
          xep(1, ['you', 'Can', 'tell me', 'about yourself', '?'], 'Can you tell me about yourself?'),
          xep(2, ['Whose', 'are', 'these', 'glue sticks', '?'], 'Whose glue sticks are these?'),
          xep(3, ['in', 'Do', 'you', 'this building', 'live', '?'], 'Do you live in this building?'),
          xep(4, ['went', 'We', 'to Hoan Kiem Lake', 'last month', '.'], 'We went to Hoan Kiem Lake last month.'),
        ],
        1,
      ),
      B(
        '10. Getting to know each other. (0.5 point)',
        noi_hoi(["What's your favourite colour?", 'Do you live in the city or in the countryside?'], ["It's …", 'I live in the …']),
        0.5,
      ),
      B(
        '11. Look at the pictures and answer. (1 point)',
        [
          tranh(['teacher', 'firefighter', 'farmer', 'doctor']),
          ...noi_hoi(
            ['(Tranh A) Would you like to be a teacher? Why / Why not?', '(Tranh B) Would you like to be a firefighter?', '(Tranh C, D) Which job do you like?', 'What would you like to be in the future?'],
            ["Yes, I would. Because I'd like to teach children. / No, I wouldn't.", "Yes, I would. / No, I wouldn't.", 'I like …', "I'd like to be a …"],
          ),
        ],
        1,
      ),
      B(
        '12. Tell about your school trip. (1 point)',
        noi_hoi(
          ['Did you go on a school trip?', 'Where did you go?', 'What did you do there?', 'Did you like it?'],
          ["Yes, I did. / No, I didn't.", 'We went to …', 'We visited the buildings / played games / planted trees / walked around …', "Yes, I did. / No, I didn't."],
        ),
        1,
      ),
    ],
  }),
];
