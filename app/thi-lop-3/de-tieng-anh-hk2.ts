// Đề Tiếng Anh lớp 3 học kì 2 — sách Global Success 3 (Unit 11–20; giữa kì: Unit 11–15).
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

const PHAN_GK = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };
const PHAN_CK = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (2 points)', 6: 'PART C. WRITING (2 points)', 8: 'PART D. SPEAKING (2 points)' };
const GK = { lop: 3, ki: 'giua-hk2', units: 'Unit 11–15', thoiGian: 35, phan: PHAN_GK } as const;
const CK = { lop: 3, ki: 'cuoi-hk2', units: 'Unit 11–20', thoiGian: 35, phan: PHAN_CK } as const;

export const DE_TA_L3_HK2: RawPhieu[] = [
  /* ───────────── GIỮA HỌC KÌ 2 (Unit 11–15) ───────────── */
  deTA({
    ...GK,
    so: 1,
    mota: 'Đề giữa học kì 2 Tiếng Anh 3 Global Success (Unit 11–15): nghe chọn tranh, nghe nối nghề nghiệp, nghe khoanh, nghe điền; đọc nối câu hỏi – trả lời, đọc đoạn văn đúng sai, khoanh từ đúng; viết chữ còn thiếu, sắp xếp câu, nhìn tranh viết từ.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            "F: Who's that?",
            "M: It's my mother.",
            'K: Number two.',
            "M: What's her job?",
            "F: She's a nurse.",
            'K: Number three.',
            'F: Where are the books?',
            "M: They're on the table.",
            'K: Number four.',
            'M: What would you like to eat?',
            "F: I'd like some chicken, please.",
          ),
          ...chonTranh('1.', ['father', 'mother', 'sister'], 1),
          ...chonTranh('2.', ['teacher', 'doctor', 'nurse'], 2),
          ...chonTranh('3.', ['book', 'lamp', 'chair'], 0),
          ...chonTranh('4.', ['egg', 'meat', 'chicken'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and match. (1 point)',
        [
          nghe(
            "K: Listen and match. What's their job?",
            "M: Hi, I'm Ben. This is my father. He's a farmer.",
            "F: I'm Lucy. That's my mother. She's a doctor.",
            "M: I'm Nam. This is my brother. He's a driver.",
            "F: I'm Mai. That's my sister. She's a singer.",
          ),
          noi(
            ["1. Ben's father", "2. Lucy's mother", "3. Nam's brother", "4. Mai's sister"],
            [{ img: anh('doctor'), text: 'a' }, { img: anh('singer'), text: 'b' }, { img: anh('farmer'), text: 'c' }, { img: anh('driver'), text: 'd' }],
            [2, 0, 3, 1],
          ),
        ],
        1,
      ),
      B(
        '3. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: How old is your sister?',
            "M: She's eleven.",
            'K: Number two.',
            "M: Where's the kitchen?",
            "F: It's there.",
            'K: Number three.',
            'F: Look at my bedroom. The window is small.',
            'K: Number four.',
            'M: Would you like some fish?',
            'F: No, thanks.',
          ),
          text(`1. She's ${ch('eleven', ['seven'], 1)}.`),
          text(`2. It's ${ch('there', ['here'], 0)}.`),
          text(`3. The window is ${ch('small', ['big', 'new'], 2)}.`),
          text(`4. ${ch('No, thanks', ['Yes, please'], 1)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "F: Hello, I'm Linh. This is my house.",
            "M: Where's your bedroom?",
            "F: It's here. There's a bed and a desk in my bedroom.",
            'M: Where are the chairs?',
            "F: They're in the living room.",
            'M: What would you like to drink?',
            "F: I'd like some water, please.",
          ),
          text(`1. This is my ${dien('house')}.`),
          text(`2. There's a bed and a ${dien('desk')} in my bedroom.`),
          text(`3. The chairs are in the ${dien('living')} room.`),
          text(`4. I'd like some ${dien('water')}, please.`),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [noi(["1. Who's that?", "2. What's his job?", '3. Where are the books?', '4. Would you like some juice?'], ['a. Yes, please.', "b. He's a cook.", "c. It's my brother.", "d. They're on the table."], [2, 1, 3, 0])],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hi, I'm Minh. This is my family. My father is a doctor. My mother is a teacher. My sister is fourteen years old. We have a big house. There's a living room, a kitchen, a bathroom and my bedroom. My bedroom is small, but it's new.",
            true,
          ),
          text(`1. Minh's father is a teacher. ${ds(false)}`),
          text(`2. His sister is fourteen years old. ${ds(true)}`),
          text(`3. His house is small. ${ds(false)}`),
          text(`4. His bedroom is new. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '7. Read and circle the correct words. (1 point)',
        [
          text(`1. ${ch('Who', ['What', 'Where'], 1)}'s that? – It's my father.`),
          text(`2. What's ${ch('her', ['his'], 0)} job? – She's a nurse.`),
          text(`3. There ${ch('are', ['is'], 1)} two windows in my bedroom.`),
          text(`4. What would you like to ${ch('drink', ['eat'], 0)}? – I'd like some juice, please.`),
        ],
        1,
      ),
      B(
        '8. Look and write the missing letters. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('lamp'), word: `la${dien('m')}p` },
              { img: anh('window'), word: `wi${dien('n')}dow` },
              { img: anh('chicken'), word: `chi${dien('c')}ken` },
              { img: anh('sister'), word: `si${dien('s')}ter` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['that', 'Who', 'is', '?'], "Who is that?|Who's that?"),
          xep(2, ['a', 'He', 'farmer', 'is', '.'], "He is a farmer.|He's a farmer."),
          xep(3, ['the', 'Where', 'kitchen', 'is', '?'], "Where is the kitchen?|Where's the kitchen?"),
          xep(4, ['you', 'Would', 'some', 'like', 'eggs', '?'], 'Would you like some eggs?'),
        ],
        1,
      ),
      B(
        '10. Look and write. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('driver'), word: `He's a ${dien('driver')}.` },
              { img: anh('bed'), word: `There's a ${dien('bed')} in the room.` },
              { img: anh('meat'), word: `I'd like some ${dien('meat')}.` },
              { img: anh('father'), word: `It's my ${dien('father')}.` },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GK,
    so: 2,
    mota: 'Đề giữa học kì 2 Tiếng Anh 3 Global Success (Unit 11–15): nghe chọn tranh, nghe đúng sai, nghe nối món ăn, nghe điền; đọc chọn câu trả lời, đọc điền từ, đọc nối câu – tranh; viết từ theo tranh, hoàn thành hội thoại, sắp xếp câu.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'M: How old is your sister?',
            "F: She's fourteen.",
            'K: Number two.',
            'F: Is he a driver?',
            "M: No, he isn't. He's a worker.",
            'K: Number three.',
            "F: Look at my bedroom. There's a new desk.",
            'K: Number four.',
            'M: What would you like to eat, Mary?',
            "F: I'd like some fish, please.",
          ),
          ...chonTranh('1.', ['eleven', 'fourteen', 'eighteen'], 1),
          ...chonTranh('2.', ['driver', 'farmer', 'worker'], 2),
          ...chonTranh('3.', ['desk', 'bed', 'lamp'], 0),
          ...chonTranh('4.', ['meat', 'fish', 'chicken'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False. Nam is showing Lucy his house.',
            'F: Is this your house, Nam?',
            'M: Yes, it is.',
            "F: Where's the kitchen?",
            "M: It's there.",
            'F: Where are the chairs?',
            "M: They're in the kitchen.",
            "F: Who's that?",
            "M: It's my mother. She's a cook.",
            'F: How old is your sister?',
            "M: She's eleven.",
          ),
          text(`1. The kitchen is there. ${ds(true)}`),
          text(`2. The chairs are in the living room. ${ds(false)}`),
          text(`3. Nam's mother is a cook. ${ds(true)}`),
          text(`4. Nam's sister is twelve. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '3. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. What would they like to eat or drink?',
            'F: What would you like to eat, Tom?',
            "M: I'd like some meat, please.",
            'M: What would you like to drink, Linh?',
            "F: I'd like some juice, please.",
            'F: What would you like to eat, Bill?',
            "M: I'd like some eggs, please.",
            'M: What would you like to eat, Mary?',
            "F: I'd like some chicken, please.",
          ),
          noi(
            ['1. Tom', '2. Linh', '3. Bill', '4. Mary'],
            [{ img: anh('chicken'), text: 'a' }, { img: anh('meat'), text: 'b' }, { img: anh('juice'), text: 'c' }, { img: anh('egg'), text: 'd' }],
            [1, 2, 3, 0],
          ),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "M: Hi, Mai. Who's this?",
            "F: It's my father. He's a teacher.",
            "M: And who's that?",
            "F: It's my sister. She's nineteen.",
            'M: Would you like some water?',
            'F: Yes, please.',
          ),
          text(`1. It's my ${dien('father')}.`),
          text(`2. He's a ${dien('teacher')}.`),
          text(`3. My sister is ${dien('nineteen|19')}.`),
          text(`4. Would you like some ${dien('water')}?`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct answer. (1 point)',
        [
          mc("1. Who's that?", ["It's my sister.", "She's eleven.", "She's a nurse."], 0),
          mc('2. Where are the lamps?', ["It's there.", "They're on the table.", 'Yes, they are.'], 1),
          mc('3. Is she a singer?', ['Yes, he is.', "She's twelve.", "No, she isn't. She's a cook."], 2),
          mc('4. What would you like to drink?', ["I'd like some milk.", "I'd like some meat.", 'Yes, please.'], 0),
        ],
        1,
      ),
      B(
        '6. Read and complete. (1 point)',
        [
          text('big     desk     two     chairs', true),
          text(`This is my bedroom. 1. It's ${dien('big')}.`),
          text(`2. There's a ${dien('desk')} in my bedroom.`),
          text(`3. There are ${dien('two')} windows.`),
          text(`4. The ${dien('chairs')} are new.`),
        ],
        1,
      ),
      B(
        '7. Read and match. (1 point)',
        [
          noi(
            ["1. She's a singer.", "2. I'd like some eggs.", '3. The lamp is new.', "4. It's my mother."],
            [{ img: anh('lamp'), text: 'a' }, { img: anh('singer'), text: 'b' }, { img: anh('mother'), text: 'c' }, { img: anh('egg'), text: 'd' }],
            [1, 3, 0, 2],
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
              { img: anh('nurse'), word: dien('nurse') },
              { img: anh('chair'), word: dien('chair') },
              { img: anh('door'), word: dien('door') },
              { img: anh('fish'), word: dien('fish') },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Read and complete the dialogue. (1 point)',
        [
          text(`A: 1. Who's ${dien('that|this')}?`),
          text("B: It's my brother."),
          text(`A: 2. How ${dien('old')} is he?`),
          text("B: He's eighteen."),
          text(`A: 3. What's his ${dien('job')}?`),
          text("B: He's a driver."),
          text('A: Would you like some beans?'),
          text(`B: 4. No, ${dien('thanks')}.`),
        ],
        1,
      ),
      B(
        '10. Put the words in order. (1 point)',
        [
          xep(1, ['my', "It's", 'mother', '.'], "It's my mother.|It is my mother."),
          xep(2, ['her', "What's", 'job', '?'], "What's her job?|What is her job?"),
          xep(3, ['in', "There's", 'the room', 'a bed', '.'], "There's a bed in the room.|There is a bed in the room."),
          xep(4, ['to', 'What', 'you', 'would', 'eat', 'like', '?'], 'What would you like to eat?'),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GK,
    so: 3,
    mota: 'Đề giữa học kì 2 Tiếng Anh 3 Global Success (Unit 11–15): nghe chọn A/B/C, nghe chọn tranh, nghe điền, nghe nối tuổi; đọc đoạn văn đúng sai, nối câu hỏi – trả lời, khoanh từ đúng; viết chữ còn thiếu, sắp xếp câu, nhìn tranh viết từ.',
    bai: [
      B(
        '1. Listen and choose A, B or C. (1 point)',
        [
          nghe(
            'K: Listen and choose A, B or C.',
            'K: Number one.',
            "F: Who's this?",
            "M: It's my brother. He's twelve.",
            'K: Number two.',
            "F: What's his job?",
            "M: He's a cook.",
            'K: Number three.',
            "M: Where's the bathroom?",
            "F: It's here.",
            'K: Number four.',
            'F: Would you like some fish, Ben?',
            'M: No, thanks.',
            'F: Would you like some beans?',
            'M: Yes, please.',
          ),
          mc('1. How old is his brother?', ['eleven', 'nineteen', 'twelve'], 2),
          mc("2. What's his job?", ['a cook', 'a doctor', 'a farmer'], 0),
          mc("3. Where's the bathroom?", ["It's there.", "It's here.", "It's in the kitchen."], 1),
          mc('4. Ben would like some ___.', ['fish', 'juice', 'beans'], 2),
        ],
        1,
      ),
      B(
        '2. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            "M: Look! There's a new lamp in my bedroom.",
            'K: Number two.',
            'F: Is he a farmer?',
            "M: No, he isn't. He's a doctor.",
            'K: Number three.',
            "M: Who's that?",
            "F: It's my sister.",
            'K: Number four.',
            'F: What would you like to eat?',
            "M: I'd like some meat, please.",
          ),
          ...chonTranh('1.', ['lamp', 'chair', 'table'], 0),
          ...chonTranh('2.', ['farmer', 'doctor', 'teacher'], 1),
          ...chonTranh('3.', ['mother', 'brother', 'sister'], 2),
          ...chonTranh('4.', ['chicken', 'meat', 'fish'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'M: Is this your bedroom, Linh?',
            "F: Yes, it is. It's small.",
            "F: There's a bed and a desk.",
            'F: There are two windows.',
            'F: The door is old.',
          ),
          text(`1. Linh's bedroom is ${dien('small')}.`),
          text(`2. There's a bed and a ${dien('desk')}.`),
          text(`3. There are ${dien('two|2')} windows.`),
          text(`4. The door is ${dien('old')}.`),
        ],
        1,
      ),
      B(
        '4. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. How old are they?',
            "M: Who's this, Mary?",
            "F: It's my brother. He's fourteen.",
            "F: Who's that, Nam?",
            "M: It's my sister. She's eleven.",
            "M: Who's this, Lucy?",
            "F: It's my sister. She's eighteen.",
            "F: Who's that, Bill?",
            "M: It's my brother. He's twelve.",
          ),
          noi(
            ["1. Mary's brother", "2. Nam's sister", "3. Lucy's sister", "4. Bill's brother"],
            [{ img: anh('eighteen'), text: 'a' }, { img: anh('twelve'), text: 'b' }, { img: anh('fourteen'), text: 'c' }, { img: anh('eleven'), text: 'd' }],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '5. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "Hi, I'm Ben. This is my family. My father is a driver. My mother is a nurse. My sister is eleven years old. We are at the dining table. There's some fish, some chicken and some beans. My sister would like some juice. I would like some milk.",
            true,
          ),
          text(`1. Ben's father is a driver. ${ds(true)}`),
          text(`2. His mother is a teacher. ${ds(false)}`),
          text(`3. His sister is twelve years old. ${ds(false)}`),
          text(`4. Ben would like some milk. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '6. Read and match. (1 point)',
        [noi(["1. Where's the living room?", '2. Is he a singer?', '3. How old is she?', '4. Would you like some chicken?'], ['a. Yes, he is.', "b. It's there.", 'c. No, thanks.', "d. She's fourteen."], [1, 0, 3, 2])],
        1,
      ),
      B(
        '7. Read and circle the correct words. (1 point)',
        [
          text(`1. I'd like some ${ch('milk', ['beans', 'fish'], 1)} to drink.`),
          text(`2. The chairs ${ch('are', ['is'], 1)} in the living room.`),
          text(`3. ${ch('Who', ['Where'], 0)}'s this? – It's my father.`),
          text(`4. There ${ch('is', ['are', 'am'], 2)} a lamp on the table.`),
        ],
        1,
      ),
      B(
        '8. Look and write the missing letters. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('farmer'), word: `f${dien('a')}rmer` },
              { img: anh('table'), word: `ta${dien('b')}le` },
              { img: anh('door'), word: `d${dien('o')}or` },
              { img: anh('egg'), word: `e${dien('g')}g` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the words in order. (1 point)',
        [
          xep(1, ['is', 'How', 'she', 'old', '?'], 'How old is she?'),
          xep(2, ['a', 'Is', 'nurse', 'he', '?'], 'Is he a nurse?'),
          xep(3, ['are', 'the books', 'Where', '?'], 'Where are the books?'),
          xep(4, ['two', 'There are', 'in the room', 'doors', '.'], 'There are two doors in the room.'),
        ],
        1,
      ),
      B(
        '10. Look and write. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('mother'), word: `It's my ${dien('mother')}.` },
              { img: anh('teacher'), word: `She's a ${dien('teacher')}.` },
              { img: anh('window'), word: `There are two ${dien('windows')}.` },
              { img: anh('chicken'), word: `I'd like some ${dien('chicken')}.` },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GK,
    so: 4,
    mota: 'Đề giữa học kì 2 Tiếng Anh 3 Global Success (Unit 11–15): nghe chọn tranh, nghe khoanh, nghe đúng sai, nghe điền; đọc chọn từ điền câu, đọc đoạn văn đúng sai, nhìn tranh đọc đúng sai; viết từ theo tranh, điền từ cho sẵn, sắp xếp câu.',
    bai: [
      B(
        '1. Listen and tick. (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'M: Is she a teacher?',
            "F: No, she isn't. She's a singer.",
            'K: Number two.',
            "F: Who's this, Tom?",
            "M: It's my brother.",
            'K: Number three.',
            'M: What would you like to eat?',
            "F: I'd like some eggs, please.",
            'K: Number four.',
            'F: Look at my bedroom. The door is small.',
          ),
          ...chonTranh('1.', ['teacher', 'nurse', 'singer', 'doctor'], 2),
          ...chonTranh('2.', ['father', 'brother', 'mother', 'sister'], 1),
          ...chonTranh('3.', ['egg', 'chicken', 'fish', 'meat'], 0),
          ...chonTranh('4.', ['window', 'desk', 'bed', 'door'], 3),
        ],
        1,
      ),
      B(
        '2. Listen and circle. (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'M: How old is he?',
            "F: He's nineteen.",
            'K: Number two.',
            'F: Where are the chairs?',
            "M: They're in the kitchen.",
            'K: Number three.',
            "M: Look at my desk. It's old.",
            'K: Number four.',
            'F: Would you like some juice?',
            'M: Yes, please.',
          ),
          text(`1. He's ${ch('nineteen', ['eighteen'], 0)}.`),
          text(`2. They're in the ${ch('kitchen', ['bedroom', 'bathroom'], 2)}.`),
          text(`3. The desk is ${ch('old', ['new'], 1)}.`),
          text(`4. ${ch('Yes, please', ['No, thanks'], 1)}.`),
        ],
        1,
      ),
      B(
        '3. Listen and write True (T) or False (F). (1 point)',
        [
          nghe(
            'K: Listen and write True or False. Minh and Mary are looking at a photo.',
            "M: Who's that, Mary?",
            "F: It's my father.",
            "M: What's his job?",
            "F: He's a farmer.",
            "M: And who's this?",
            "F: It's my mother.",
            'M: Is she a singer?',
            "F: No, she isn't. She's a cook.",
          ),
          text(`1. That's Mary's father. ${ds(true)}`),
          text(`2. Her father is a doctor. ${ds(false)}`),
          text(`3. Her mother is a singer. ${ds(false)}`),
          text(`4. Her mother is a cook. ${ds(true)}`),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            'F: Hi, Ben. Is this your house?',
            'M: Yes, it is.',
            "F: Where's the living room?",
            "M: It's here.",
            'F: Where are the lamps?',
            "M: They're in the living room.",
            "F: Where's your bedroom?",
            "M: It's there. There's a desk in my bedroom.",
          ),
          text(`1. The living room is ${dien('here')}.`),
          text(`2. The lamps are in the ${dien('living')} room.`),
          text(`3. Ben's bedroom is ${dien('there')}.`),
          text(`4. There's a ${dien('desk')} in his bedroom.`),
        ],
        1,
      ),
      B(
        '5. Read and choose the correct word. (1 point)',
        [
          mc("1. ___'s that? – It's my sister.", ['What', 'Who', 'Where'], 1),
          mc("2. ___ old is he? – He's twelve.", ['How', 'What', 'Who'], 0),
          mc("3. Where ___ the tables? – They're in the kitchen.", ['is', 'am', 'are'], 2),
          mc('4. Would you like some fish? – No, ___.', ['please', 'thanks', 'I do'], 1),
        ],
        1,
      ),
      B(
        '6. Read and write True (T) or False (F). (1 point)',
        [
          text(
            "This is my house. It isn't big. There's a living room, a kitchen, a bathroom and two bedrooms. The living room is here. The kitchen is there. There's a table and four chairs in the kitchen. My bedroom is small. There's a bed, a desk and a lamp in it.",
            true,
          ),
          text(`1. There are two bedrooms in the house. ${ds(true)}`),
          text(`2. The chairs are in the living room. ${ds(false)}`),
          text(`3. There's a table in the kitchen. ${ds(true)}`),
          text(`4. The bedroom is big. ${ds(false)}`),
        ],
        1,
      ),
      B(
        '7. Look and read. Write True (T) or False (F). (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('nurse'), word: `1. She's a nurse. ${ds(true)}` },
              { img: anh('farmer'), word: `2. He's a driver. ${ds(false)}` },
              { img: anh('table'), word: `3. It's a chair. ${ds(false)}` },
              { img: anh('fish'), word: `4. I'd like some fish. ${ds(true)}` },
            ],
          },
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
              { img: anh('worker'), word: dien('worker') },
              { img: anh('bed'), word: dien('bed') },
              { img: anh('lamp'), word: dien('lamp') },
              { img: anh('meat'), word: dien('meat') },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Read and complete. (1 point)',
        [
          text('is     are     her     some', true),
          text(`1. What's ${dien('her')} job? – She's a teacher.`),
          text(`2. There ${dien('are')} two windows in my room.`),
          text(`3. The door ${dien('is')} big.`),
          text(`4. Would you like ${dien('some')} milk?`),
        ],
        1,
      ),
      B(
        '10. Put the words in order. (1 point)',
        [
          xep(1, ['my', 'This', 'is', 'sister', '.'], 'This is my sister.'),
          xep(2, ['job', 'his', "What's", '?'], "What's his job?|What is his job?"),
          xep(3, ['are', 'The chairs', 'new', '.'], 'The chairs are new.'),
          xep(4, ['like', 'juice', "I'd", 'some', '.'], "I'd like some juice.|I would like some juice."),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GK,
    so: 5,
    mota: 'Đề giữa học kì 2 Tiếng Anh 3 Global Success (Unit 11–15): nghe nối đồ vật – chỗ, nghe chọn tranh, nghe chọn A/B/C, nghe điền; đọc nối câu hỏi – trả lời, đọc điền từ, đọc chọn tranh; viết chữ còn thiếu, nhìn tranh viết từ, sắp xếp câu.',
    bai: [
      B(
        '1. Listen and match. (1 point)',
        [
          nghe(
            'K: Listen and match. Where are the things?',
            'F: Where are the books, Nam?',
            "M: They're on the table.",
            'M: Where are the chairs?',
            "F: They're in the kitchen.",
            'F: Where are the lamps?',
            "M: They're in the bedroom.",
            'M: Where are the tables?',
            "F: They're in the living room.",
          ),
          noi(
            [
              { img: anh('book'), text: '1. books' },
              { img: anh('chair'), text: '2. chairs' },
              { img: anh('lamp'), text: '3. lamps' },
              { img: anh('table'), text: '4. tables' },
            ],
            ['a. in the kitchen', 'b. on the table', 'c. in the living room', 'd. in the bedroom'],
            [1, 0, 3, 2],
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
            "M: What's your father's job?",
            "F: He's a doctor.",
            'K: Number two.',
            'F: How old is your brother?',
            "M: He's eighteen.",
            'K: Number three.',
            'M: There are two windows in my bedroom.',
            'K: Number four.',
            'F: Would you like some chicken?',
            'M: No, thanks.',
            'F: Would you like some eggs?',
            'M: Yes, please.',
          ),
          ...chonTranh('1.', ['driver', 'teacher', 'doctor'], 2),
          ...chonTranh('2.', ['eighteen', 'eleven', 'nineteen'], 0),
          ...chonTranh('3.', ['bed', 'window', 'door'], 1),
          ...chonTranh('4.', ['chicken', 'meat', 'egg'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and choose A, B or C. (1 point)',
        [
          nghe(
            'K: Listen and choose A, B or C.',
            'K: Number one.',
            'F: Is your mother a nurse, Nam?',
            "M: No, she isn't. She's a worker.",
            'K: Number two.',
            "M: Where's the kitchen?",
            "F: It's there.",
            'K: Number three.',
            'F: Look at my bedroom. The bed is new. The desk is old.',
            'K: Number four.',
            'M: What would you like to drink, Linh?',
            "F: I'd like some milk, please.",
          ),
          mc("1. Nam's mother is a ___.", ['nurse', 'worker', 'farmer'], 1),
          mc("2. Where's the kitchen?", ["It's there.", "It's here.", "It's in the bedroom."], 0),
          mc('3. The ___ is old.', ['bed', 'door', 'desk'], 2),
          mc('4. Linh would like some ___.', ['milk', 'juice', 'water'], 0),
        ],
        1,
      ),
      B(
        '4. Listen and complete. (1 point)',
        [
          nghe(
            'K: Listen and complete.',
            "M: Hello. I'm Bill. This is a photo of my family.",
            "M: This is my mother. She's a singer.",
            "M: That's my brother. He's eleven.",
            "M: And this is my sister. She's fourteen.",
          ),
          text(`1. This is a ${dien('photo')} of my family.`),
          text(`2. My mother is a ${dien('singer')}.`),
          text(`3. My brother is ${dien('eleven|11')}.`),
          text(`4. My sister is ${dien('fourteen|14')}.`),
        ],
        1,
      ),
      B(
        '5. Read and match. (1 point)',
        [
          noi(
            ["1. What's your father's job?", "2. Who's this?", '3. Where are the lamps?', '4. What would you like to drink?'],
            ["a. They're on the table.", "b. I'd like some water, please.", "c. He's a cook.", "d. It's my brother."],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '6. Read and complete. (1 point)',
        [
          text('sister     bedroom     driver     juice', true),
          text("Hi, I'm Mai."),
          text(`1. This is my ${dien('sister')}. She's twelve.`),
          text(`2. My father is a ${dien('driver')}.`),
          text(`3. My ${dien('bedroom')} is small. There's a bed and a desk in it.`),
          text(`4. I'd like some ${dien('juice')} to drink.`),
        ],
        1,
      ),
      B(
        '7. Read and choose the correct picture. (1 point)',
        [
          ...chonTranh("1. There's a bed in my room.", ['desk', 'bed', 'chair'], 1),
          ...chonTranh("2. He's a farmer.", ['farmer', 'worker', 'driver'], 0),
          ...chonTranh("3. I'd like some fish.", ['meat', 'egg', 'fish'], 2),
          ...chonTranh('4. The lamp is on the table.', ['book', 'door', 'lamp'], 2),
        ],
        1,
      ),
      B(
        '8. Look and write the missing letters. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('nurse'), word: `n${dien('u')}rse` },
              { img: anh('desk'), word: `de${dien('s')}k` },
              { img: anh('juice'), word: `ju${dien('i')}ce` },
              { img: anh('brother'), word: `bro${dien('th')}er` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Look and write. (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('driver'), word: `He's a ${dien('driver')}.` },
              { img: anh('table'), word: `There's a ${dien('table')} in the kitchen.` },
              { img: anh('meat'), word: `Would you like some ${dien('meat')}?` },
              { img: anh('sister'), word: `It's my ${dien('sister')}.` },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Put the words in order. (1 point)',
        [
          xep(1, ['he', 'a', 'Is', 'cook', '?'], 'Is he a cook?'),
          xep(2, ['Where', 'the living room', 'is', '?'], "Where is the living room?|Where's the living room?"),
          xep(3, ['is', 'The door', 'small', '.'], 'The door is small.'),
          xep(4, ['would', 'like', 'What', 'you', 'to drink', '?'], 'What would you like to drink?'),
        ],
        1,
      ),
    ],
  }),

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
              { img: anh('horse'), word: dien('horse') },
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
            'F: He has a dog and a parrot.',
          ),
          text(`1. Mai's brother is ${dien('nineteen|19')}.`),
          text(`2. He's a ${dien('singer')}.`),
          text(`3. He has a ${dien('dog')} and a parrot.`),
          text(`4. He has a dog and a ${dien('parrot')}.`),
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
          text(`2. She ${dien('has')} a teddy bear.`),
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
            "M: No, I don't. I have a rabbit.",
          ),
          ...chonTranh('1.', ['mother', 'sister', 'father'], 0),
          ...chonTranh('2.', ['car', 'kite', 'plane'], 1),
          ...chonTranh('3.', ['egg', 'meat', 'juice'], 2),
          ...chonTranh('4.', ['rabbit', 'bird', 'cat'], 0),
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
