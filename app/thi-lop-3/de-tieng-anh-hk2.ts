// Đề Tiếng Anh lớp 3 học kì 2 — sách Global Success 3 (Unit 11–20).
// Soạn bằng hàm ở ../thi-lop-1/ta.ts, theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// Đối chiếu sách (VietJack, 12/2026) — từ vựng: https://vietjack.com/tieng-anh-3-kn/tu-vung-unit-N-lop-3.jsp,
// mẫu câu: https://vietjack.com/tieng-anh-3-kn/unit-N-lesson-1-lop-3.jsp và …-lesson-2-lop-3.jsp (N = 11…20):
//   U11 My family: father, mother, brother, sister, photo; eleven, twelve, fourteen, eighteen, nineteen.
//       Who's this/that? – It's my … · How old is he/she? – He's/She's …
//   U12 Jobs: doctor, driver, nurse, worker, cook, farmer, singer, teacher. What's his/her job? – He's/She's a …
//       · Is he/she a …? – Yes, he is. / No, she isn't.
//   U13 My house: living room, bedroom, kitchen, bathroom; table, chair, book, lamp. Where's the …? – It's here/there.
//       · Where are the …? – They're in the … / on the table.
//   U14 My bedroom: bed, desk, door, window; big, small, new, old. There's a … in the room. · There are two …
//       · The door is big. / The chairs are new.
//   U15 At the dining table: beans, fish, meat, juice, eggs, chicken, water, milk. Would you like some …? – Yes, please.
//       / No, thanks. · What would you like to eat/drink? – I'd like some …, please.
//   U16 My pets: bird, parrot, rabbit, cat, dog; some, many. Do you have any …? – Yes, I do. / No, I don't.
//       · How many … do you have? – I have some / many.
//   U17 Our toys: car, kite, train, plane, truck, bus, ship, teddy bear. He/She has a … · They have …
//   U18 Playing and doing: writing, dancing, singing, reading, playing basketball, drawing a picture, watching TV,
//       listening to music. What are you doing? – I'm …
//   U19 Outdoor activities: playing badminton, running, painting, walking, skating, cycling, flying a kite, skipping.
//       What's he/she doing? – He's/She's …
//   U20 At the zoo: tiger, horse, peacock, monkey, elephant, parrot; dancing, counting, swinging, climbing.
//       What can you see? – I can see a … · What's the … doing? – It's …
import type { RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, mc, nghe, noi, noi_hoi, text, xep } from '../thi-lop-1/ta';
const PHAN_CK = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (2 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const CK = { lop: 3, ki: 'cuoi-hk2', units: 'Unit 11–20', thoiGian: 35, phan: PHAN_CK } as const;

export const DE_TA_L3_HK2: RawPhieu[] = [

  /* ───────────── CUỐI HỌC KÌ 2 (Unit 11–20) ───────────── */
  deTA({
    ...CK,
    so: 1,
    mota: 'Đề cuối học kì 2 Tiếng Anh 3 Global Success (Unit 11–20): nghe chọn tranh, nghe nối hoạt động, nghe khoanh, nghe điền; đọc nối câu, đọc đoạn văn đúng sai; viết chữ còn thiếu, sắp xếp câu; phần nói.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'F: Do you have any rabbits?',
            'M: Yes, I do.',
            'K: Number two.',
            'M: Look at Tom. He has a train.',
            'K: Number three.',
            'F: What can you see?',
            'M: I can see a tiger.',
            'K: Number four.',
            "M: What's her job?",
            "F: She's a nurse.",
          ),
          ...chonTranh('1.', ['cat', 'rabbit', 'dog'], 1),
          ...chonTranh('2.', ['train', 'plane', 'car'], 0),
          ...chonTranh('3.', ['monkey', 'horse', 'tiger'], 2),
          ...chonTranh('4.', ['nurse', 'doctor', 'singer'], 0),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What are they doing?',
            'M: What are you doing, Mai?',
            "F: I'm singing.",
            'F: What are you doing, Nam?',
            "M: I'm watching TV.",
            "M: What's Linh doing?",
            "F: She's skipping.",
            "F: What's Ben doing?",
            "M: He's cycling.",
          ),
          noi(['1. Mai', '2. Nam', '3. Linh', '4. Ben'], ['a. cycling', 'b. singing', 'c. skipping', 'd. watching TV'], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: How many dogs do you have?',
            'M: I have many.',
            'K: Number two.',
            'M: Look at Mary. She has a teddy bear.',
            'K: Number three.',
            "F: What's the monkey doing?",
            "M: It's swinging.",
            'K: Number four.',
            'M: What are you doing?',
            "F: I'm drawing a picture.",
          ),
          text(`1. I have ${ch('many', ['some'], 1)} dogs.`),
          text(`2. She has a ${ch('teddy bear', ['kite', 'ship'], 1)}.`),
          text(`3. It's ${ch('swinging', ['climbing', 'counting'], 2)}.`),
          text(`4. I'm ${ch('drawing a picture', ['reading'], 0)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'M: Do you have any pets, Lucy?',
            'F: Yes, I do. I have a cat.',
            'M: Do you have any parrots?',
            "F: No, I don't. But I have many birds.",
            'M: What are you doing?',
            "F: I'm reading a book. What about you, Tom?",
            "M: I'm listening to music.",
          ),
          text(`1. Lucy has a ${dien('cat')}.`),
          text(`2. She has many ${dien('birds')}.`),
          text(`3. Lucy is reading a ${dien('book')}.`),
          text(`4. Tom is listening to ${dien('music')}.`),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ['1. Do you have any rabbits?', "2. What's she doing?", '3. What can you see?', '4. How many parrots do you have?'],
            ["a. She's painting.", 'b. I have some.', 'c. I can see a peacock.', "d. No, I don't."],
            [3, 0, 2, 1],
          ),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hi, I'm Nam. Today I'm at the zoo with my sister. I can see an elephant, a peacock and some monkeys. The elephant is dancing. The monkeys are climbing. My sister has a teddy bear.",
            true,
          ),
          text(`1. Nam is at the zoo with his brother. ${ds(false)}`),
          text(`2. He can see a peacock. ${ds(true)}`),
          text(`3. The elephant is counting. ${ds(false)}`),
          text(`4. His sister has a teddy bear. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Look and write the missing letters. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('rabbit'), word: `ra${dien('b')}bit` },
              { img: anh('plane'), word: `pl${dien('a')}ne` },
              { img: anh('monkey'), word: `mon${dien('k')}ey` },
              { img: anh('truck'), word: `tr${dien('u')}ck` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Put the words in order. (1 point)',
        [
          xep(1, ['any', 'Do', 'have', 'you', 'cats', '?'], 'Do you have any cats?'),
          xep(2, ['a', 'She', 'has', 'kite', '.'], 'She has a kite.'),
          xep(3, ['doing', "What's", 'he', '?'], "What's he doing?|What is he doing?"),
          xep(4, ['can', 'I', 'a tiger', 'see', '.'], 'I can see a tiger.'),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(
          ['Bố mẹ chỉ ảnh một người trong nhà: “Who\'s this?”', 'Do you have any pets?', 'Bố mẹ chỉ tranh vườn thú: “What can you see?”'],
          ["It's my …", "Yes, I do. / No, I don't.", 'I can see a tiger / a monkey …'],
        ),
        1,
      ),
      B(
        '10. Point and say. (1 point)',
        noi_hoi(
          ['Bé làm động tác đọc / viết / hát / nhảy. Bố mẹ hỏi: “What are you doing?”', 'Bé nhìn tranh một bạn trai có đồ chơi và nói: “He has a …”', 'Bố mẹ chỉ tranh con khỉ: “What\'s the monkey doing?”'],
          ["I'm reading. / I'm singing.", 'He has a car. / He has a kite.', "It's climbing. / It's swinging."],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...CK,
    so: 2,
    mota: 'Đề cuối học kì 2 Tiếng Anh 3 Global Success (Unit 11–20): nghe chọn A/B/C, nghe chọn tranh, nghe đúng sai, nghe điền; đọc chọn câu trả lời, đọc điền từ; nhìn tranh viết từ, sắp xếp câu; phần nói.',
    bai: [
      B(
        '1. Listen and choose A, B or C. (1 point)',
        [
          nghe(
            'K: Listen and choose A, B or C.',
            'K: Number one.',
            'F: Do you have any dogs, Bill?',
            "M: No, I don't. I have a cat.",
            'K: Number two.',
            "M: What's she doing?",
            "F: She's skating.",
            'K: Number three.',
            'F: What can you see?',
            'M: I can see a horse.',
            'K: Number four.',
            'M: What are you doing, Linh?',
            "F: I'm listening to music.",
          ),
          mc('1. Bill has a ___.', ['dog', 'cat', 'bird'], 1),
          mc("2. What's she doing?", ["She's skipping.", "She's cycling.", "She's skating."], 2),
          mc('3. He can see a ___.', ['horse', 'tiger', 'monkey'], 0),
          mc('4. Linh is ___.', ['reading', 'listening to music', 'writing'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'F: Look at the boys. They have trucks.',
            'K: Number two.',
            "M: Who's that?",
            "F: It's my brother.",
            'K: Number three.',
            'F: What would you like to eat?',
            "M: I'd like some chicken, please.",
            'K: Number four.',
            "M: What's his job?",
            "F: He's a farmer.",
          ),
          ...chonTranh('1.', ['bus', 'ship', 'truck'], 2),
          ...chonTranh('2.', ['brother', 'father', 'sister'], 0),
          ...chonTranh('3.', ['fish', 'chicken', 'egg'], 1),
          ...chonTranh('4.', ['worker', 'driver', 'farmer'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Hi, Tom. What are you doing?',
            "M: I'm drawing a picture.",
            "F: What's your brother doing?",
            "M: He's watching TV.",
            'F: Do you have any pets?',
            'M: Yes, I do. I have two rabbits.',
          ),
          text(`1. Tom is drawing a picture. ${ds(true)}`),
          text(`2. His brother is playing basketball. ${ds(false)}`),
          text(`3. Tom has some pets. ${ds(true)}`),
          text(`4. Tom has two dogs. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "M: Hello, I'm Minh. I'm in the park with my friends.",
            'M: Mai is flying a kite.',
            'M: Ben is running.',
            'M: Lucy is walking.',
            "M: And I'm cycling.",
          ),
          text(`1. Mai is flying a ${dien('kite')}.`),
          text(`2. Ben is ${dien('running')}.`),
          text(`3. Lucy is ${dien('walking')}.`),
          text(`4. Minh is ${dien('cycling')}.`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          mc('1. Do you have any parrots?', ['Yes, I do.', 'Yes, it is.', 'I can see a parrot.'], 0),
          mc("2. What's the tiger doing?", ["It's a tiger.", "It's climbing.", "I'm climbing."], 1),
          mc('3. He ___ a car.', ['is', 'have', 'has'], 2),
          mc("4. What are you doing? – I'm ___.", ['dance', 'dancing', 'dances'], 1),
        ],
        1,
      ),
      B(
        '6. Read and complete. (1 point)',
        [
          text('zoo     see     monkeys     swinging', true),
          text(`1. I'm at the ${dien('zoo')} with my father.`),
          text(`2. I can ${dien('see')} a tiger and a horse.`),
          text(`3. I can see two ${dien('monkeys')}.`),
          text(`4. They're ${dien('swinging')}.`),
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
              { img: anh('bus'), word: dien('bus') },
              { img: anh('dog'), word: dien('dog') },
              { img: anh('tiger'), word: dien('tiger') },
              { img: anh('ship'), word: dien('ship') },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Put the words in order. (1 point)',
        [
          xep(1, ['many', 'How', 'have', 'you', 'dogs', 'do', '?'], 'How many dogs do you have?'),
          xep(2, ['have', 'They', 'teddy bears', '.'], 'They have teddy bears.'),
          xep(3, ['is', 'She', 'skipping', '.'], "She is skipping.|She's skipping."),
          xep(4, ['the', "What's", 'elephant', 'doing', '?'], "What's the elephant doing?|What is the elephant doing?"),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(["What's your mother's job?", "Where's your bedroom?", 'What would you like to drink?'], ["She's a …", "It's here. / It's there.", "I'd like some …, please."]),
        1,
      ),
      B(
        '10. Point and say. (1 point)',
        noi_hoi(
          ['Bé nhìn tranh đồ chơi của các bạn và nói: “He has a … / She has a …”', 'Bố mẹ chỉ tranh một bạn gái ở công viên: “What\'s she doing?”', 'Do you have any pets?'],
          ['He has a car. / She has a kite.', "She's skipping. / She's cycling.", "Yes, I do. / No, I don't."],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...CK,
    so: 3,
    mota: 'Đề cuối học kì 2 Tiếng Anh 3 Global Success (Unit 11–20): nghe nối đồ chơi, nghe chọn tranh, nghe khoanh, nghe điền; nhìn tranh đọc đúng sai, đọc đoạn văn chọn câu trả lời; viết chữ còn thiếu, điền từ cho sẵn; phần nói.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What toys do they have?',
            'F: Look! This is Ben. He has a plane.',
            'M: This is Mary. She has a teddy bear.',
            'F: This is Nam. He has a ship.',
            'M: And this is Lucy. She has a car.',
          ),
          noi(
            ['1. Ben', '2. Mary', '3. Nam', '4. Lucy'],
            [{ img: anh('car'), text: 'a' }, { img: anh('ship'), text: 'b' }, { img: anh('plane'), text: 'c' }, { img: anh('teddy bear'), text: 'd' }],
            [2, 3, 1, 0],
          ),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'M: Do you have any birds?',
            "F: No, I don't. I have a dog.",
            'K: Number two.',
            'F: What can you see at the zoo?',
            'M: I can see a monkey.',
            'K: Number three.',
            'M: How old is your sister?',
            "F: She's twelve.",
            'K: Number four.',
            'F: Where are the books?',
            "M: They're on the table.",
          ),
          ...chonTranh('1.', ['bird', 'dog', 'rabbit'], 1),
          ...chonTranh('2.', ['tiger', 'horse', 'monkey'], 2),
          ...chonTranh('3.', ['twelve', 'eleven', 'nineteen'], 0),
          ...chonTranh('4.', ['chair', 'bed', 'table'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: What are you doing, Nam?',
            "M: I'm writing.",
            'K: Number two.',
            "M: What's he doing?",
            "F: He's playing badminton.",
            'K: Number three.',
            "F: What's the parrot doing?",
            "M: It's counting.",
            'K: Number four.',
            'M: Would you like some beans?',
            'F: No, thanks.',
          ),
          text(`1. I'm ${ch('writing', ['reading', 'singing'], 0)}.`),
          text(`2. He's playing ${ch('badminton', ['basketball'], 1)}.`),
          text(`3. It's ${ch('counting', ['dancing', 'climbing'], 2)}.`),
          text(`4. ${ch('No, thanks', ['Yes, please'], 0)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "F: Hi, I'm Mai. This is my brother.",
            "F: He's nineteen. He's a singer.",
            'F: He has a dog. I have a parrot.',
          ),
          text(`1. Mai's brother is ${dien('nineteen|19')}.`),
          text(`2. He's a ${dien('singer')}.`),
          text(`3. Mai's brother has a ${dien('dog')}.`),
          text(`4. Mai has a ${dien('parrot')}.`),
        ],
        1,
      ),
      B(
        '5. Look and read. Write True (T) or False (F). (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('kite'), word: `1. It's a kite. ${ds(true)}` },
              { img: anh('tiger'), word: `2. I can see a monkey. ${ds(false)}` },
              { img: anh('truck'), word: `3. They have trucks. ${ds(true)}` },
              { img: anh('rabbit'), word: `4. This is a cat. ${ds(false)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '6. Read and choose the correct answer. (1 point)',
        [
          text("Hello. My name's Linh. I'm in the park with my family. My father is walking. My mother is painting. My brother is skating. I'm skipping.", true),
          mc('1. Where is Linh?', ['at the zoo', 'in the park', 'in the kitchen'], 1),
          mc("2. What's her father doing?", ["He's walking.", "He's skating.", "He's painting."], 0),
          mc("3. What's her mother doing?", ["She's skipping.", "She's walking.", "She's painting."], 2),
          mc("4. What's Linh doing?", ["She's skating.", "She's skipping.", "She's cycling."], 1),
        ],
        1,
      ),
      B(
        '7. Look and write the missing letters. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('horse'), word: `h${dien('o')}rse` },
              { img: anh('bird'), word: `b${dien('i')}rd` },
              { img: anh('bus'), word: `b${dien('u')}s` },
              { img: anh('ship'), word: `s${dien('h')}ip` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Read and complete. (1 point)',
        [
          text('has     have     any     can', true),
          text(`1. Do you have ${dien('any')} rabbits?`),
          text(`2. She ${dien('has')} a kite.`),
          text(`3. They ${dien('have')} buses.`),
          text(`4. I ${dien('can')} see a horse.`),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(
          ['Bé đang làm một việc (đọc, vẽ…). Bố mẹ hỏi: “What are you doing?”', 'How many teddy bears do you have?', 'Bố mẹ chỉ ảnh gia đình: “Who\'s that?”'],
          ["I'm reading. / I'm drawing a picture.", 'I have some. / I have many.', "It's my father / mother / sister."],
        ),
        1,
      ),
      B(
        '10. Point and say. (1 point)',
        noi_hoi(
          ['Bố mẹ chỉ tranh vườn thú: “What can you see?”', 'Bố mẹ chỉ tranh con voi đang nhảy: “What\'s the elephant doing?”', 'Bố mẹ chỉ tranh nghề nghiệp: “What\'s his job?”'],
          ['I can see a tiger / a horse …', "It's dancing.", "He's a doctor / a driver …"],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...CK,
    so: 4,
    mota: 'Đề cuối học kì 2 Tiếng Anh 3 Global Success (Unit 11–20): nghe chọn tranh, nghe nối hoạt động, nghe đúng sai, nghe chọn A/B/C; đọc nối câu hỏi – trả lời, đọc điền từ; nhìn tranh viết từ, sắp xếp câu; phần nói.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'F: Do you have any cats?',
            'M: Yes, I do.',
            'K: Number two.',
            'M: Look! They have planes.',
            'K: Number three.',
            'F: Would you like some fish?',
            'M: Yes, please.',
            'K: Number four.',
            'M: What can you see?',
            'F: I can see a horse.',
          ),
          ...chonTranh('1.', ['dog', 'cat', 'bird', 'rabbit'], 1),
          ...chonTranh('2.', ['ship', 'bus', 'train', 'plane'], 3),
          ...chonTranh('3.', ['fish', 'meat', 'egg', 'juice'], 0),
          ...chonTranh('4.', ['tiger', 'monkey', 'horse', 'cat'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What are they doing?',
            "M: What's your father doing, Mai?",
            "F: He's reading.",
            "F: What's your mother doing, Tom?",
            "M: She's dancing.",
            "M: What's your sister doing, Lucy?",
            "F: She's playing basketball.",
            "F: What's your brother doing, Minh?",
            "M: He's listening to music.",
          ),
          noi(
            ["1. Mai's father", "2. Tom's mother", "3. Lucy's sister", "4. Minh's brother"],
            ['a. dancing', 'b. playing basketball', 'c. reading', 'd. listening to music'],
            [2, 0, 1, 3],
          ),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False.',
            'F: Hi, Bill. Is this your bedroom?',
            "M: Yes, it is. It's big.",
            'F: Do you have any toys?',
            'M: Yes, I do. I have many cars and a kite.',
            'F: Where are your cars?',
            "M: They're on the desk.",
          ),
          text(`1. Bill's bedroom is small. ${ds(false)}`),
          text(`2. Bill has many cars. ${ds(true)}`),
          text(`3. He has a kite. ${ds(true)}`),
          text(`4. The cars are on the bed. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '4. Listen and choose A, B or C. (1 point)',
        [
          nghe(
            'K: Listen and choose A, B or C.',
            'K: Number one.',
            'M: What are you doing, Mary?',
            "F: I'm dancing.",
            'K: Number two.',
            "F: What's he doing?",
            "M: He's flying a kite.",
            'K: Number three.',
            "M: What's the elephant doing?",
            "F: It's counting.",
            'K: Number four.',
            'F: How many birds do you have?',
            'M: I have some.',
          ),
          mc("1. What's Mary doing?", ["She's singing.", "She's dancing.", "She's reading."], 1),
          mc("2. What's he doing?", ['skipping', 'skating', 'flying a kite'], 2),
          mc('3. The elephant is ___.', ['counting', 'dancing', 'climbing'], 0),
          mc('4. He has ___ birds.', ['many', 'some', 'two'], 1),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [noi(["1. What's he doing?", '2. Do you have any dogs?', "3. What's the tiger doing?", "4. Where's the bathroom?"], ["a. It's there.", "b. He's running.", "c. It's climbing.", 'd. Yes, I do.'], [1, 3, 2, 0])],
        1,
      ),
      B(
        '6. Read and complete. (1 point)',
        [
          text('toys     ship     sister     many', true),
          text("Hi, I'm Ben."),
          text(`1. I have three ${dien('toys')}.`),
          text(`2. I have a car, a train and a ${dien('ship')}.`),
          text(`3. My ${dien('sister')} has a teddy bear.`),
          text(`4. She has ${dien('many')} kites.`),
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
              { img: anh('train'), word: `It's a ${dien('train')}.` },
              { img: anh('monkey'), word: `I can see a ${dien('monkey')}.` },
              { img: anh('dog'), word: `I have a ${dien('dog')}.` },
              { img: anh('teacher'), word: `She's a ${dien('teacher')}.` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Put the words in order. (1 point)',
        [
          xep(1, ['you', 'are', 'What', 'doing', '?'], 'What are you doing?'),
          xep(2, ['has', 'He', 'a', 'ship', '.'], 'He has a ship.'),
          xep(3, ['can', 'What', 'you', 'see', '?'], 'What can you see?'),
          xep(4, ['is', 'running', 'He', '.'], "He is running.|He's running."),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(
          ['Do you have any toys?', 'Bé đang vẽ hoặc đọc sách. Bố mẹ hỏi: “What are you doing?”', "What's your father's job?"],
          ["Yes, I do. I have a … / No, I don't.", "I'm drawing a picture. / I'm reading.", "He's a …"],
        ),
        1,
      ),
      B(
        '10. Point and say. (1 point)',
        noi_hoi(
          ['Bố mẹ chỉ tranh bạn trai đạp xe / trượt patin: “What\'s he doing?”', 'Bố mẹ chỉ tranh bàn ăn: “Would you like some fish?”', 'Bố mẹ chỉ tranh con khỉ đang đu: “What\'s the monkey doing?”'],
          ["He's cycling. / He's skating.", 'Yes, please. / No, thanks.', "It's swinging."],
        ),
        1,
      ),
    ],
  }),

  deTA({
    ...CK,
    so: 5,
    mota: 'Đề cuối học kì 2 Tiếng Anh 3 Global Success (Unit 11–20): nghe nối thú cưng, nghe khoanh, nghe chọn tranh, nghe điền; đọc khoanh từ đúng, đọc đoạn văn đúng sai; viết chữ còn thiếu, sắp xếp câu; phần nói.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What pets do they have?',
            'F: Do you have any pets, Nam?',
            'M: Yes, I do. I have a rabbit.',
            'M: Do you have any pets, Linh?',
            'F: Yes, I do. I have some birds.',
            'F: Do you have any dogs, Tom?',
            'M: Yes, I do.',
            'M: Do you have any cats, Mary?',
            'F: Yes, I do.',
          ),
          noi(
            ['1. Nam', '2. Linh', '3. Tom', '4. Mary'],
            [{ img: anh('dog'), text: 'a' }, { img: anh('bird'), text: 'b' }, { img: anh('cat'), text: 'c' }, { img: anh('rabbit'), text: 'd' }],
            [3, 1, 0, 2],
          ),
        ],
        1,
      ),
      B(
        '2. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "M: What's she doing?",
            "F: She's painting.",
            'K: Number two.',
            'F: Look at the boys. They have buses.',
            'K: Number three.',
            'M: What can you see?',
            'F: I can see a peacock.',
            'K: Number four.',
            "F: What's your mother's job?",
            "M: She's a cook.",
          ),
          text(`1. She's ${ch('painting', ['walking', 'running'], 1)}.`),
          text(`2. They have ${ch('buses', ['trucks'], 0)}.`),
          text(`3. I can see a ${ch('peacock', ['parrot', 'tiger'], 2)}.`),
          text(`4. She's a ${ch('cook', ['doctor'], 1)}.`),
        ],
        1,
      ),
      B(
        '3. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            "M: Who's this?",
            "F: It's my mother.",
            'K: Number two.',
            "F: What's he doing?",
            "M: He's flying a kite.",
            'K: Number three.',
            'M: What would you like to drink?',
            "F: I'd like some juice, please.",
            'K: Number four.',
            'F: Do you have any birds?',
            "M: No, I don't. I have a dog.",
          ),
          ...chonTranh('1.', ['mother', 'sister', 'father'], 0),
          ...chonTranh('2.', ['car', 'kite', 'plane'], 1),
          ...chonTranh('3.', ['egg', 'meat', 'juice'], 2),
          ...chonTranh('4.', ['dog', 'bird', 'rabbit'], 0),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: What are you doing, Nam?',
            "M: I'm watching TV.",
            "F: What's your sister doing?",
            "M: She's writing.",
            'F: And your brother?',
            "M: He's playing basketball.",
            'F: Do you have any pets?',
            'M: Yes, I do. I have a parrot.',
          ),
          text(`1. Nam is watching ${dien('TV')}.`),
          text(`2. His sister is ${dien('writing')}.`),
          text(`3. His brother is playing ${dien('basketball')}.`),
          text(`4. Nam has a ${dien('parrot')}.`),
        ],
        1,
      ),
      B(
        '5. Read and circle the correct words. (1 point)',
        [
          text(`1. ${ch('How many', ['What', 'Who'], 2)} dogs do you have? – I have many.`),
          text(`2. She ${ch('has', ['have'], 0)} a teddy bear.`),
          text(`3. What's the monkey ${ch('doing', ['do'], 1)}? – It's climbing.`),
          text(`4. I can ${ch('see', ['seeing'], 0)} a horse.`),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "My name's Mary. I'm nine years old. This is my family. My father is a worker. My mother is a teacher. My brother is eighteen. I have many toys: a teddy bear, two kites and a train. My brother has a car.",
            true,
          ),
          text(`1. Mary's father is a worker. ${ds(true)}`),
          text(`2. Her mother is a nurse. ${ds(false)}`),
          text(`3. Mary has two kites. ${ds(true)}`),
          text(`4. Her brother has a train. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '7. Look and write the missing letters. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('kite'), word: `k${dien('i')}te` },
              { img: anh('tiger'), word: `ti${dien('g')}er` },
              { img: anh('cat'), word: `c${dien('a')}t` },
              { img: anh('train'), word: `tr${dien('ai')}n` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Put the words in order. (1 point)',
        [
          xep(1, ['the', "What's", 'monkey', 'doing', '?'], "What's the monkey doing?|What is the monkey doing?"),
          xep(2, ['have', 'They', 'trucks', '.'], 'They have trucks.'),
          xep(3, ['she', 'Is', 'a', 'singer', '?'], 'Is she a singer?'),
          xep(4, ["I'm", 'music', 'listening to', '.'], "I'm listening to music.|I am listening to music."),
        ],
        1,
      ),
      B(
        '9. Answer the questions. (1 point)',
        noi_hoi(['Do you have any birds?', 'Bé nhìn tranh vườn thú: “What can you see?”', 'What would you like to eat?'], ["Yes, I do. / No, I don't.", 'I can see a …', "I'd like some …, please."]),
        1,
      ),
      B(
        '10. Point and say. (1 point)',
        noi_hoi(
          ['Bố mẹ chỉ tranh một bạn gái đang chơi ngoài trời: “What\'s she doing?”', 'Bố mẹ chỉ tranh phòng ngủ: bé nói “There\'s a … in the room.”', 'Bố mẹ chỉ ảnh anh / chị của bé: “How old is he / she?”'],
          ["She's skipping. / She's walking.", "There's a bed. / There are two windows.", "He's twelve. / She's fourteen."],
        ),
        1,
      ),
    ],
  }),
];
