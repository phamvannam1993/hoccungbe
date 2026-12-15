// Đề Tiếng Anh lớp 1 học kì 1 — sách Global Success 1. Soạn bằng hàm ở ../thi-lop-1/ta.ts,
// theo scripts/ta-de/QUY-TAC-DE.md. Mẫu chuẩn: app/thi-lop-3/de-tieng-anh-hk1.ts.
//
// Khung nội dung HK1 (sách không có bài Starter; mục lục: Unit 1, 2, Fun time 1, Unit 3, 4, Review 1,
// Unit 5, 6, Fun time 2, Unit 7, 8, Review 2). Đối chiếu VietJack (12/2026):
//   https://vietjack.com/tieng-anh-1-kn/index.jsp · https://www.vietjack.com/giao-an-tieng-anh-1/giao-an-tieng-anh-lop-1-ket-noi.jsp
//   Unit 1 In the school playground — B b: ball, bike, book (+ tên Bill). Hi, I'm Linh. / Bye, Linh.
//   Unit 2 In the dining room — C c: cake, car, cat, cup. I have a car.
//   Unit 3 At the street market — A a: apple, bag, can, hat. This is my bag.
//   Unit 4 In the bedroom — D d: desk, dog, door, duck. This is a dog.
//   Unit 5 At the fish and chip shop — I i: chicken, chips, fish, milk. I like milk.
//   Unit 6 In the classroom — E e: bell, desk, pen, pencil, red. It's a red pencil.
//   Unit 7 In the garden — G g: garden, gate, girl, goat. There's a goat.
//   Unit 8 In the park — H h: hair, hand, head, horse. Touch your hair.
//   (trang: https://vietjack.com/tieng-anh-1-kn/unit-N-lesson-1|2|3-lop-1.jsp, N = 1…8)
// Tranh chỉ có cho: ball, bike, book, car, cat, cup, apple, desk, dog, door, duck, fish, chicken, goat, hair, head,
// horse. Các từ khác (cake, bag, can, hat, milk, chips, pen, pencil, bell, red, garden, gate, girl, hand) chỉ dùng ở câu chữ.
import type { RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, nghe, noi, text } from '../thi-lop-1/ta';

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };
const tr = (tu: string) => ({ img: anh(tu) });
const GIUA = { lop: 1, ki: 'giua-hk1' as const, units: 'Unit 1–4', thoiGian: 25, phan: PHAN };
const CUOI = { lop: 1, ki: 'cuoi-hk1' as const, units: 'Unit 1–8', thoiGian: 25, phan: PHAN };

export const DE_TA_L1_HK1: RawPhieu[] = [
  /* ======================= GIỮA HỌC KÌ 1 (Unit 1–4) ======================= */
  deTA({
    ...GIUA,
    so: 1,
    mota: 'Đề giữa học kì 1 Tiếng Anh 1 Global Success (Unit 1–4): nghe chọn tranh, nghe nối, nghe khoanh chữ cái và từ; nhìn tranh khoanh từ, nối tranh với từ, đọc câu ghi T/F; điền chữ cái, hoàn thành câu, sắp xếp chữ cái.',
    bai: [
      B(
        '1. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'M: I have a car.',
            'K: Number two.',
            'F: This is a dog.',
            'K: Number three.',
            'M: This is my apple.',
            'K: Number four.',
            'F: I have a cup.',
          ),
          ...chonTranh('1.', ['cat', 'car', 'cup'], 1),
          ...chonTranh('2.', ['dog', 'duck', 'door'], 0),
          ...chonTranh('3.', ['ball', 'book', 'apple'], 2),
          ...chonTranh('4.', ['cup', 'cat', 'car'], 0),
        ],
        1,
      ),
      B(
        '2. Listen and match. (Nghe và nối tên bạn với tranh.) (1 point)',
        [
          nghe('K: Listen and match.', "M: Hi, I'm Bill. I have a ball.", "F: Hi, I'm Linh. I have a cat.", "M: Hi, I'm Ba. I have a bike.", "F: Hi, I'm Mai. I have a book."),
          noi(['1. Bill', '2. Linh', '3. Ba', '4. Mai'], [tr('book'), tr('ball'), tr('bike'), tr('cat')], [1, 3, 2, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and circle the first letter. (Nghe và khoanh chữ cái đầu của từ.) (1 point)',
        [
          nghe('K: Listen and circle the first letter.', 'K: Number one.', 'F: Desk.', 'K: Number two.', 'M: Cat.', 'K: Number three.', 'F: Bike.', 'K: Number four.', 'M: Apple.'),
          text(`1. ${ch('d', ['b', 'c'], 2)}`),
          text(`2. ${ch('c', ['a', 'd'], 1)}`),
          text(`3. ${ch('b', ['d', 'c'], 0)}`),
          text(`4. ${ch('a', ['c', 'd'], 2)}`),
        ],
        1,
      ),
      B(
        '4. Listen and circle. (Nghe và khoanh từ đúng.) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "F: Hi, I'm Linh.",
            'K: Number two.',
            'M: I have a cake.',
            'K: Number three.',
            'F: This is my hat.',
            'K: Number four.',
            'M: This is a door.',
          ),
          text(`1. Hi, I'm ${ch('Linh', ['Bill'], 1)}.`),
          text(`2. I have a ${ch('cake', ['cat'], 0)}.`),
          text(`3. This is my ${ch('hat', ['bag'], 1)}.`),
          text(`4. This is a ${ch('door', ['desk'], 0)}.`),
        ],
        1,
      ),
      B(
        '5. Look and circle. (Nhìn tranh và khoanh từ đúng.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('duck'), word: ch('duck', ['dog'], 1) },
              { img: anh('book'), word: ch('book', ['ball', 'bike'], 2) },
              { img: anh('cup'), word: ch('cup', ['cat'], 0) },
              { img: anh('bike'), word: ch('bike', ['book', 'ball'], 2) },
            ],
          },
        ],
        1,
      ),
      B(
        '6. Look and match. (Nhìn và nối tranh với từ.) (1 point)',
        [noi([tr('dog'), tr('apple'), tr('car'), tr('door')], ['a. car', 'b. door', 'c. dog', 'd. apple'], [2, 3, 0, 1])],
        1,
      ),
      B(
        '7. Look and read. Write T (true) or F (false). (Nhìn tranh, đọc câu: đúng ghi T, sai ghi F.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('cat'), word: `1. This is a cat. ${ds(true)}` },
              { img: anh('ball'), word: `2. This is a bike. ${ds(false)}` },
              { img: anh('desk'), word: `3. This is a door. ${ds(false)}` },
              { img: anh('cup'), word: `4. I have a cup. ${ds(true)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('ball'), word: `${dien('b')}all` },
              { img: anh('cat'), word: `${dien('c')}at` },
              { img: anh('dog'), word: `${dien('d')}og` },
              { img: anh('apple'), word: `${dien('a')}pple` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Look and complete. (Nhìn tranh, viết từ hoàn thành câu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('book'), word: `1. I have a ${dien('book')}.` },
              { img: anh('duck'), word: `2. This is a ${dien('duck')}.` },
              { img: anh('car'), word: `3. This is my ${dien('car')}.` },
              { img: anh('cup'), word: `4. I have a ${dien('cup')}.` },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Put the letters in order. (Sắp xếp chữ cái thành từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('bike'), word: `1. i / b / e / k → ${dien('bike')}` },
              { img: anh('desk'), word: `2. s / e / k / d → ${dien('desk')}` },
              { img: anh('cat'), word: `3. t / a / c → ${dien('cat')}` },
              { img: anh('door'), word: `4. o / r / d / o → ${dien('door')}` },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 2,
    mota: 'Đề giữa học kì 1 Tiếng Anh 1 Global Success (Unit 1–4): nghe đánh số, nghe chọn tranh, nghe khoanh chữ cái và từ; đọc câu chọn tranh, nối tranh với từ, khoanh chữ cái đầu; điền chữ cái, viết từ, hoàn thành câu.',
    bai: [
      B(
        '1. Listen and number. (Nghe và đánh số 1, 2, 3, 4 dưới tranh.) (1 point)',
        [
          nghe(
            'K: Listen and number. There are four pictures.',
            'K: Number one.',
            'F: This is a door.',
            'K: Number two.',
            'M: I have a cat.',
            'K: Number three.',
            'F: This is my cup.',
            'K: Number four.',
            "M: Hi, I'm Bill. This is my bike.",
          ),
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('cat'), word: dien('2') },
              { img: anh('bike'), word: dien('4') },
              { img: anh('door'), word: dien('1') },
              { img: anh('cup'), word: dien('3') },
            ],
          },
        ],
        1,
      ),
      B(
        '2. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "M: Hi, I'm Ba. I have a ball.",
            'K: Number two.',
            'F: This is my apple.',
            'K: Number three.',
            'M: This is a duck.',
            'K: Number four.',
            'F: This is a desk.',
          ),
          ...chonTranh('1.', ['bike', 'ball', 'book'], 1),
          ...chonTranh('2.', ['apple', 'cup', 'cat'], 0),
          ...chonTranh('3.', ['dog', 'door', 'duck'], 2),
          ...chonTranh('4.', ['door', 'desk', 'dog'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and circle the first letter. (Nghe và khoanh chữ cái đầu của từ.) (1 point)',
        [
          nghe('K: Listen and circle the first letter.', 'K: Number one.', 'M: Cake.', 'K: Number two.', 'F: Dog.', 'K: Number three.', 'M: Bag.', 'K: Number four.', 'F: Apple.'),
          text(`1. ${ch('c', ['a', 'd'], 1)}`),
          text(`2. ${ch('d', ['b', 'c'], 2)}`),
          text(`3. ${ch('b', ['d', 'a'], 0)}`),
          text(`4. ${ch('a', ['c', 'b'], 2)}`),
        ],
        1,
      ),
      B(
        '4. Listen and circle. (Nghe và khoanh từ đúng.) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "M: Hi, I'm Ba.",
            "F: Hi, Ba. I'm Mai.",
            'K: Number two.',
            'F: I have a cat.',
            'K: Number three.',
            'M: This is my can.',
            'K: Number four.',
            'F: Bye, Bill.',
          ),
          text(`1. Hi, Ba. I'm ${ch('Mai', ['Linh'], 0)}.`),
          text(`2. I have a ${ch('cat', ['car'], 1)}.`),
          text(`3. This is my ${ch('can', ['cake'], 0)}.`),
          text(`4. Bye, ${ch('Bill', ['Ba'], 1)}.`),
        ],
        1,
      ),
      B(
        '5. Read and tick. (Đọc câu và chọn tranh đúng.) (1 point)',
        [
          ...chonTranh('1. This is a dog.', ['duck', 'dog', 'door'], 1),
          ...chonTranh('2. I have a book.', ['book', 'ball', 'bike'], 0),
          ...chonTranh('3. This is my car.', ['cup', 'cat', 'car'], 2),
          ...chonTranh('4. This is a desk.', ['door', 'duck', 'desk'], 2),
        ],
        1,
      ),
      B(
        '6. Look and match. (Nhìn và nối tranh với từ.) (1 point)',
        [noi([tr('ball'), tr('cat'), tr('duck'), tr('cup')], ['a. cup', 'b. duck', 'c. ball', 'd. cat'], [2, 3, 1, 0])],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Nhìn tranh, khoanh chữ cái đầu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('dog'), word: `_og ${ch('d', ['b'], 1)}` },
              { img: anh('book'), word: `_ook ${ch('b', ['d'], 0)}` },
              { img: anh('cat'), word: `_at ${ch('c', ['a', 'd'], 2)}` },
              { img: anh('apple'), word: `_pple ${ch('a', ['c'], 1)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('cat'), word: `c${dien('a')}t` },
              { img: anh('ball'), word: `b${dien('a')}ll` },
              { img: anh('duck'), word: `${dien('d')}uck` },
              { img: anh('car'), word: `${dien('c')}ar` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Look and write. (Nhìn tranh và viết từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('dog'), word: dien('dog') },
              { img: anh('apple'), word: dien('apple') },
              { img: anh('book'), word: dien('book') },
              { img: anh('bike'), word: dien('bike') },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Look and complete. (Nhìn tranh, viết từ hoàn thành câu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('door'), word: `1. This is a ${dien('door')}.` },
              { img: anh('car'), word: `2. I have a ${dien('car')}.` },
              { img: anh('apple'), word: `3. This is my ${dien('apple')}.` },
              { img: anh('desk'), word: `4. This is a ${dien('desk')}.` },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 3,
    mota: 'Đề giữa học kì 1 Tiếng Anh 1 Global Success (Unit 1–4): nghe ghi T/F, nghe nối, nghe chọn tranh, nghe khoanh chữ cái; nhìn tranh khoanh từ, đọc câu nối tranh, đọc câu ghi T/F; điền chữ cái, sắp xếp chữ cái, viết từ.',
    bai: [
      B(
        '1. Listen and write T (true) or F (false). (Nghe: đúng với tranh ghi T, sai ghi F.) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            'M: This is a cat.',
            'K: Number two.',
            'F: I have a book.',
            'K: Number three.',
            'M: This is my car.',
            'K: Number four.',
            'F: This is a dog.',
          ),
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('cat'), word: `1. ${ds(true)}` },
              { img: anh('ball'), word: `2. ${ds(false)}` },
              { img: anh('car'), word: `3. ${ds(true)}` },
              { img: anh('duck'), word: `4. ${ds(false)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '2. Listen and match. (Nghe và nối tên bạn với tranh.) (1 point)',
        [
          nghe(
            'K: Listen and match.',
            "F: Hi, I'm Linh. This is my cup.",
            "M: Hi, I'm Bill. This is my bike.",
            "F: Hi, I'm Mai. This is my apple.",
            "M: Hi, I'm Nam. This is my desk.",
          ),
          noi(['1. Linh', '2. Bill', '3. Mai', '4. Nam'], [tr('apple'), tr('desk'), tr('cup'), tr('bike')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '3. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: I have a dog.',
            'K: Number two.',
            'F: This is a door.',
            'K: Number three.',
            'M: This is my ball.',
            'K: Number four.',
            "F: Hi, I'm Linh. I have a cup.",
          ),
          ...chonTranh('1.', ['duck', 'dog', 'desk'], 1),
          ...chonTranh('2.', ['desk', 'duck', 'door'], 2),
          ...chonTranh('3.', ['ball', 'bike', 'book'], 0),
          ...chonTranh('4.', ['car', 'cat', 'cup'], 2),
        ],
        1,
      ),
      B(
        '4. Listen and circle the first letter. (Nghe và khoanh chữ cái đầu của từ.) (1 point)',
        [
          nghe('K: Listen and circle the first letter.', 'K: Number one.', 'F: Book.', 'K: Number two.', 'M: Cup.', 'K: Number three.', 'F: Door.', 'K: Number four.', 'M: Apple.'),
          text(`1. ${ch('b', ['d'], 1)}`),
          text(`2. ${ch('c', ['a', 'b'], 0)}`),
          text(`3. ${ch('d', ['b', 'c'], 1)}`),
          text(`4. ${ch('a', ['c', 'd'], 0)}`),
        ],
        1,
      ),
      B(
        '5. Look and circle. (Nhìn tranh và khoanh từ đúng.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('door'), word: ch('door', ['dog', 'duck'], 2) },
              { img: anh('car'), word: ch('car', ['cup'], 0) },
              { img: anh('ball'), word: ch('ball', ['bike', 'book'], 2) },
              { img: anh('apple'), word: ch('apple', ['cat'], 1) },
            ],
          },
        ],
        1,
      ),
      B(
        '6. Read and match. (Đọc câu và nối với tranh.) (1 point)',
        [noi(['1. This is a dog.', '2. I have a bike.', '3. This is my cup.', '4. I have a book.'], [tr('book'), tr('cup'), tr('dog'), tr('bike')], [2, 3, 1, 0])],
        1,
      ),
      B(
        '7. Look and read. Write T (true) or F (false). (Nhìn tranh, đọc câu: đúng ghi T, sai ghi F.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('duck'), word: `1. This is a dog. ${ds(false)}` },
              { img: anh('book'), word: `2. I have a book. ${ds(true)}` },
              { img: anh('cat'), word: `3. This is my car. ${ds(false)}` },
              { img: anh('desk'), word: `4. This is a desk. ${ds(true)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('book'), word: `${dien('b')}ook` },
              { img: anh('cup'), word: `${dien('c')}up` },
              { img: anh('desk'), word: `${dien('d')}esk` },
              { img: anh('apple'), word: `${dien('a')}pple` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the letters in order. (Sắp xếp chữ cái thành từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('dog'), word: `1. g / o / d → ${dien('dog')}` },
              { img: anh('ball'), word: `2. l / a / b / l → ${dien('ball')}` },
              { img: anh('cup'), word: `3. p / u / c → ${dien('cup')}` },
              { img: anh('duck'), word: `4. k / c / u / d → ${dien('duck')}` },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Look and write. (Nhìn tranh và viết từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('cat'), word: dien('cat') },
              { img: anh('car'), word: dien('car') },
              { img: anh('door'), word: dien('door') },
              { img: anh('bike'), word: dien('bike') },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 4,
    mota: 'Đề giữa học kì 1 Tiếng Anh 1 Global Success (Unit 1–4): nghe chọn tranh, nghe đánh số, nghe khoanh từ và chữ cái; đọc câu chọn tranh, nhìn tranh khoanh từ, đọc câu ghi T/F; điền chữ cái, hoàn thành câu, viết từ.',
    bai: [
      B(
        '1. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "F: Hi, I'm Linh. I have a duck.",
            'K: Number two.',
            'M: This is my book.',
            'K: Number three.',
            'F: This is a cat.',
            'K: Number four.',
            "M: Hi, I'm Nam. I have a bike.",
          ),
          ...chonTranh('1.', ['dog', 'cat', 'duck'], 2),
          ...chonTranh('2.', ['book', 'bike', 'ball'], 0),
          ...chonTranh('3.', ['cup', 'cat', 'duck'], 1),
          ...chonTranh('4.', ['ball', 'bike', 'book'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and number. (Nghe và đánh số 1, 2, 3, 4 dưới tranh.) (1 point)',
        [
          nghe(
            'K: Listen and number.',
            'K: Number one.',
            'M: I have an apple.',
            'K: Number two.',
            'F: This is a desk.',
            'K: Number three.',
            'M: This is my ball.',
            'K: Number four.',
            'F: I have a car.',
          ),
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('ball'), word: dien('3') },
              { img: anh('car'), word: dien('4') },
              { img: anh('apple'), word: dien('1') },
              { img: anh('desk'), word: dien('2') },
            ],
          },
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng.) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "M: Hi, I'm Ba.",
            'K: Number two.',
            'F: I have a cup.',
            'K: Number three.',
            'M: This is my bag.',
            'K: Number four.',
            'F: This is a duck.',
          ),
          text(`1. Hi, I'm ${ch('Ba', ['Bill'], 0)}.`),
          text(`2. I have a ${ch('cup', ['cake', 'cat'], 2)}.`),
          text(`3. This is my ${ch('bag', ['hat', 'can'], 1)}.`),
          text(`4. This is a ${ch('duck', ['dog', 'door'], 2)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and circle the first letter. (Nghe và khoanh chữ cái đầu của từ.) (1 point)',
        [
          nghe('K: Listen and circle the first letter.', 'K: Number one.', 'F: Ball.', 'K: Number two.', 'M: Duck.', 'K: Number three.', 'F: Can.', 'K: Number four.', 'M: Desk.'),
          text(`1. ${ch('b', ['c', 'd'], 0)}`),
          text(`2. ${ch('d', ['b', 'a'], 1)}`),
          text(`3. ${ch('c', ['a', 'd'], 2)}`),
          text(`4. ${ch('d', ['b'], 1)}`),
        ],
        1,
      ),
      B(
        '5. Read and tick. (Đọc câu và chọn tranh đúng.) (1 point)',
        [
          ...chonTranh('1. I have a ball.', ['bike', 'book', 'ball'], 2),
          ...chonTranh('2. This is a door.', ['door', 'duck', 'dog'], 0),
          ...chonTranh('3. This is my cat.', ['cup', 'cat', 'car'], 1),
          ...chonTranh('4. I have an apple.', ['apple', 'ball', 'cup'], 0),
        ],
        1,
      ),
      B(
        '6. Look and circle. (Nhìn tranh và khoanh từ đúng.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('dog'), word: ch('dog', ['door', 'duck'], 1) },
              { img: anh('bike'), word: ch('bike', ['ball'], 0) },
              { img: anh('cup'), word: ch('cup', ['car', 'cat'], 2) },
              { img: anh('desk'), word: ch('desk', ['duck'], 0) },
            ],
          },
        ],
        1,
      ),
      B(
        '7. Look and read. Write T (true) or F (false). (Nhìn tranh, đọc câu: đúng ghi T, sai ghi F.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('car'), word: `1. I have a car. ${ds(true)}` },
              { img: anh('door'), word: `2. This is a duck. ${ds(false)}` },
              { img: anh('bike'), word: `3. This is my book. ${ds(false)}` },
              { img: anh('dog'), word: `4. This is a dog. ${ds(true)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('bike'), word: `${dien('b')}ike` },
              { img: anh('door'), word: `${dien('d')}oor` },
              { img: anh('cat'), word: `c${dien('a')}t` },
              { img: anh('cup'), word: `${dien('c')}up` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Look and complete. (Nhìn tranh, viết từ hoàn thành câu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('ball'), word: `1. I have a ${dien('ball')}.` },
              { img: anh('dog'), word: `2. This is a ${dien('dog')}.` },
              { img: anh('book'), word: `3. This is my ${dien('book')}.` },
              { img: anh('cat'), word: `4. I have a ${dien('cat')}.` },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Look and write. (Nhìn tranh và viết từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('duck'), word: dien('duck') },
              { img: anh('cup'), word: dien('cup') },
              { img: anh('desk'), word: dien('desk') },
              { img: anh('apple'), word: dien('apple') },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 5,
    mota: 'Đề giữa học kì 1 Tiếng Anh 1 Global Success (Unit 1–4): nghe ghi T/F, nghe chọn tranh, nghe nối, nghe khoanh từ; nối tranh với từ, đọc câu chọn tranh, khoanh chữ cái đầu; sắp xếp chữ cái, điền chữ cái, hoàn thành câu.',
    bai: [
      B(
        '1. Listen and write T (true) or F (false). (Nghe: đúng với tranh ghi T, sai ghi F.) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            'F: I have a bike.',
            'K: Number two.',
            'M: This is a desk.',
            'K: Number three.',
            'F: This is my apple.',
            'K: Number four.',
            'M: I have a cup.',
          ),
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('book'), word: `1. ${ds(false)}` },
              { img: anh('desk'), word: `2. ${ds(true)}` },
              { img: anh('apple'), word: `3. ${ds(true)}` },
              { img: anh('cat'), word: `4. ${ds(false)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '2. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: This is a duck.',
            'K: Number two.',
            "F: Hi, I'm Mai. I have a car.",
            'K: Number three.',
            'M: This is my book.',
            'K: Number four.',
            'F: This is a door.',
          ),
          ...chonTranh('1.', ['duck', 'dog', 'door'], 0),
          ...chonTranh('2.', ['cup', 'car', 'cat'], 1),
          ...chonTranh('3.', ['ball', 'bike', 'book'], 2),
          ...chonTranh('4.', ['dog', 'door', 'desk'], 1),
        ],
        1,
      ),
      B(
        '3. Listen and match. (Nghe và nối tên bạn với tranh.) (1 point)',
        [
          nghe('K: Listen and match.', "M: Hi, I'm Nam. I have a dog.", "F: Hi, I'm Mai. I have a ball.", "M: Hi, I'm Bill. I have a car.", "F: Hi, I'm Linh. I have an apple."),
          noi(['1. Nam', '2. Mai', '3. Bill', '4. Linh'], [tr('car'), tr('apple'), tr('dog'), tr('ball')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '4. Listen and circle. (Nghe và khoanh từ đúng.) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "F: Hi, I'm Mai.",
            "M: Hi, Mai. I'm Bill.",
            'K: Number two.',
            'F: This is my hat.',
            'K: Number three.',
            'M: I have a cake.',
            'K: Number four.',
            'F: Bye, Nam.',
          ),
          text(`1. Hi, Mai. I'm ${ch('Bill', ['Ba', 'Nam'], 2)}.`),
          text(`2. This is my ${ch('hat', ['bag', 'can'], 0)}.`),
          text(`3. I have a ${ch('cake', ['cup', 'car'], 1)}.`),
          text(`4. Bye, ${ch('Nam', ['Mai', 'Ba'], 2)}.`),
        ],
        1,
      ),
      B(
        '5. Look and match. (Nhìn và nối tranh với từ.) (1 point)',
        [noi([tr('book'), tr('duck'), tr('cat'), tr('door')], ['a. cat', 'b. door', 'c. book', 'd. duck'], [2, 3, 0, 1])],
        1,
      ),
      B(
        '6. Read and tick. (Đọc câu và chọn tranh đúng.) (1 point)',
        [
          ...chonTranh('1. This is my bike.', ['bike', 'ball', 'book'], 0),
          ...chonTranh('2. I have a cup.', ['car', 'cup', 'cat'], 1),
          ...chonTranh('3. This is a duck.', ['dog', 'desk', 'duck'], 2),
          ...chonTranh('4. I have an apple.', ['cat', 'apple', 'ball'], 1),
        ],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Nhìn tranh, khoanh chữ cái đầu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('car'), word: `_ar ${ch('c', ['d', 'b'], 2)}` },
              { img: anh('bike'), word: `_ike ${ch('b', ['d'], 0)}` },
              { img: anh('door'), word: `_oor ${ch('d', ['b', 'c'], 0)}` },
              { img: anh('cup'), word: `_up ${ch('c', ['a'], 1)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Put the letters in order. (Sắp xếp chữ cái thành từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('car'), word: `1. r / a / c → ${dien('car')}` },
              { img: anh('book'), word: `2. o / k / b / o → ${dien('book')}` },
              { img: anh('door'), word: `3. r / o / o / d → ${dien('door')}` },
              { img: anh('apple'), word: `4. p / a / l / p / e → ${dien('apple')}` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('dog'), word: `${dien('d')}og` },
              { img: anh('ball'), word: `${dien('b')}all` },
              { img: anh('car'), word: `c${dien('a')}r` },
              { img: anh('apple'), word: `${dien('a')}pple` },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Look and complete. (Nhìn tranh, viết từ hoàn thành câu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('bike'), word: `1. I have a ${dien('bike')}.` },
              { img: anh('cup'), word: `2. This is my ${dien('cup')}.` },
              { img: anh('duck'), word: `3. This is a ${dien('duck')}.` },
              { img: anh('desk'), word: `4. This is my ${dien('desk')}.` },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  /* ======================= CUỐI HỌC KÌ 1 (Unit 1–8) ======================= */
  deTA({
    ...CUOI,
    so: 1,
    mota: 'Đề cuối học kì 1 Tiếng Anh 1 Global Success (Unit 1–8): nghe chọn tranh, nghe nối, nghe khoanh chữ cái và từ; nhìn tranh khoanh từ, nối tranh với từ, đọc câu ghi T/F; điền chữ cái, hoàn thành câu, sắp xếp chữ cái.',
    bai: [
      B(
        '1. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)',
        [
          nghe(
            'K: Listen and tick. There are four questions.',
            'K: Number one.',
            'F: I like fish.',
            'K: Number two.',
            "M: There's a goat.",
            'K: Number three.',
            'F: Touch your head.',
            'K: Number four.',
            'M: This is a duck.',
          ),
          ...chonTranh('1.', ['chicken', 'fish', 'apple'], 1),
          ...chonTranh('2.', ['goat', 'horse', 'dog'], 0),
          ...chonTranh('3.', ['hair', 'ball', 'head'], 2),
          ...chonTranh('4.', ['dog', 'duck', 'cat'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and match. (Nghe và nối tên bạn với tranh.) (1 point)',
        [
          nghe('K: Listen and match.', "F: Hi, I'm Linh. I like chicken.", "M: Hi, I'm Bill. There's a horse.", "F: Hi, I'm Mai. I have a car.", "M: Hi, I'm Nam. I like fish."),
          noi(['1. Linh', '2. Bill', '3. Mai', '4. Nam'], [tr('fish'), tr('car'), tr('chicken'), tr('horse')], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and circle the first letter. (Nghe và khoanh chữ cái đầu của từ.) (1 point)',
        [
          nghe('K: Listen and circle the first letter.', 'K: Number one.', 'M: Goat.', 'K: Number two.', 'F: Horse.', 'K: Number three.', 'M: Bell.', 'K: Number four.', 'F: Desk.'),
          text(`1. ${ch('g', ['h', 'd'], 0)}`),
          text(`2. ${ch('h', ['g', 'b'], 1)}`),
          text(`3. ${ch('b', ['d', 'g'], 2)}`),
          text(`4. ${ch('d', ['b'], 1)}`),
        ],
        1,
      ),
      B(
        '4. Listen and circle. (Nghe và khoanh từ đúng.) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: I like milk.',
            'K: Number two.',
            "M: It's a red pen.",
            'K: Number three.',
            "F: There's a girl.",
            'K: Number four.',
            'M: Touch your hand.',
          ),
          text(`1. I like ${ch('milk', ['chips', 'fish'], 0)}.`),
          text(`2. It's a red ${ch('pen', ['pencil', 'bell'], 2)}.`),
          text(`3. There's a ${ch('girl', ['gate', 'goat'], 0)}.`),
          text(`4. Touch your ${ch('hand', ['hair', 'head'], 2)}.`),
        ],
        1,
      ),
      B(
        '5. Look and circle. (Nhìn tranh và khoanh từ đúng.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('horse'), word: ch('horse', ['hair', 'head'], 2) },
              { img: anh('chicken'), word: ch('chicken', ['cake'], 0) },
              { img: anh('goat'), word: ch('goat', ['girl', 'gate'], 1) },
              { img: anh('hair'), word: ch('hair', ['hand'], 1) },
            ],
          },
        ],
        1,
      ),
      B(
        '6. Look and match. (Nhìn và nối tranh với từ.) (1 point)',
        [noi([tr('fish'), tr('head'), tr('desk'), tr('goat')], ['a. goat', 'b. fish', 'c. desk', 'd. head'], [1, 3, 2, 0])],
        1,
      ),
      B(
        '7. Look and read. Write T (true) or F (false). (Nhìn tranh, đọc câu: đúng ghi T, sai ghi F.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('horse'), word: `1. There's a goat. ${ds(false)}` },
              { img: anh('chicken'), word: `2. I like chicken. ${ds(true)}` },
              { img: anh('hair'), word: `3. Touch your hair. ${ds(true)}` },
              { img: anh('book'), word: `4. This is my bike. ${ds(false)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('fish'), word: `f${dien('i')}sh` },
              { img: anh('goat'), word: `${dien('g')}oat` },
              { img: anh('head'), word: `${dien('h')}ead` },
              { img: anh('desk'), word: `d${dien('e')}sk` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Look and complete. (Nhìn tranh, viết từ hoàn thành câu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('fish'), word: `1. I like ${dien('fish')}.` },
              { img: anh('horse'), word: `2. There's a ${dien('horse')}.` },
              { img: anh('head'), word: `3. Touch your ${dien('head')}.` },
              { img: anh('cat'), word: `4. I have a ${dien('cat')}.` },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Put the letters in order. (Sắp xếp chữ cái thành từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('goat'), word: `1. t / o / g / a → ${dien('goat')}` },
              { img: anh('hair'), word: `2. r / a / h / i → ${dien('hair')}` },
              { img: anh('fish'), word: `3. s / f / h / i → ${dien('fish')}` },
              { img: anh('dog'), word: `4. o / d / g → ${dien('dog')}` },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 2,
    mota: 'Đề cuối học kì 1 Tiếng Anh 1 Global Success (Unit 1–8): nghe đánh số, nghe chọn tranh, nghe khoanh chữ cái và từ; đọc câu chọn tranh, nối tranh với từ, khoanh chữ cái đầu; điền chữ cái, viết từ, hoàn thành câu.',
    bai: [
      B(
        '1. Listen and number. (Nghe và đánh số 1, 2, 3, 4 dưới tranh.) (1 point)',
        [
          nghe(
            'K: Listen and number. There are four pictures.',
            'K: Number one.',
            'M: Touch your hair.',
            'K: Number two.',
            'F: I like chicken.',
            'K: Number three.',
            "M: There's a horse.",
            'K: Number four.',
            'F: This is my book.',
          ),
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('horse'), word: dien('3') },
              { img: anh('book'), word: dien('4') },
              { img: anh('hair'), word: dien('1') },
              { img: anh('chicken'), word: dien('2') },
            ],
          },
        ],
        1,
      ),
      B(
        '2. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "F: There's a goat.",
            'K: Number two.',
            'M: Touch your head.',
            'K: Number three.',
            "F: Hi, I'm Linh. I like fish.",
            'K: Number four.',
            'M: I have a cup.',
          ),
          ...chonTranh('1.', ['dog', 'horse', 'goat'], 2),
          ...chonTranh('2.', ['head', 'hair', 'horse'], 0),
          ...chonTranh('3.', ['chicken', 'fish', 'duck'], 1),
          ...chonTranh('4.', ['cat', 'car', 'cup'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and circle the first letter. (Nghe và khoanh chữ cái đầu của từ.) (1 point)',
        [
          nghe('K: Listen and circle the first letter.', 'K: Number one.', 'F: Hand.', 'K: Number two.', 'M: Gate.', 'K: Number three.', 'F: Bell.', 'K: Number four.', 'M: Chicken.'),
          text(`1. ${ch('h', ['g', 'd'], 0)}`),
          text(`2. ${ch('g', ['h', 'c'], 2)}`),
          text(`3. ${ch('b', ['d', 'g'], 1)}`),
          text(`4. ${ch('c', ['h', 'g'], 0)}`),
        ],
        1,
      ),
      B(
        '4. Listen and circle. (Nghe và khoanh từ đúng.) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "M: It's a red pencil.",
            'K: Number two.',
            'F: I like chips.',
            'K: Number three.',
            "M: There's a gate.",
            'K: Number four.',
            'F: This is my bag.',
          ),
          text(`1. It's a red ${ch('pencil', ['pen'], 1)}.`),
          text(`2. I like ${ch('chips', ['milk', 'fish'], 2)}.`),
          text(`3. There's a ${ch('gate', ['goat'], 1)}.`),
          text(`4. This is my ${ch('bag', ['hat', 'can'], 0)}.`),
        ],
        1,
      ),
      B(
        '5. Read and tick. (Đọc câu và chọn tranh đúng.) (1 point)',
        [
          ...chonTranh("1. There's a horse.", ['goat', 'horse', 'duck'], 1),
          ...chonTranh('2. I like chicken.', ['chicken', 'fish', 'apple'], 0),
          ...chonTranh('3. Touch your hair.', ['head', 'hair', 'ball'], 1),
          ...chonTranh('4. This is a desk.', ['door', 'dog', 'desk'], 2),
        ],
        1,
      ),
      B(
        '6. Look and match. (Nhìn và nối tranh với từ.) (1 point)',
        [noi([tr('horse'), tr('chicken'), tr('hair'), tr('bike')], ['a. hair', 'b. bike', 'c. horse', 'd. chicken'], [2, 3, 0, 1])],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Nhìn tranh, khoanh chữ cái đầu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('goat'), word: `_oat ${ch('g', ['h', 'd'], 2)}` },
              { img: anh('head'), word: `_ead ${ch('h', ['g'], 1)}` },
              { img: anh('chicken'), word: `_hicken ${ch('c', ['h'], 0)}` },
              { img: anh('duck'), word: `_uck ${ch('d', ['b', 'g'], 0)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('horse'), word: `${dien('h')}orse` },
              { img: anh('chicken'), word: `ch${dien('i')}cken` },
              { img: anh('goat'), word: `${dien('g')}oat` },
              { img: anh('cat'), word: `c${dien('a')}t` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Look and write. (Nhìn tranh và viết từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('fish'), word: dien('fish') },
              { img: anh('head'), word: dien('head') },
              { img: anh('goat'), word: dien('goat') },
              { img: anh('ball'), word: dien('ball') },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Look and complete. (Nhìn tranh, viết từ hoàn thành câu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('chicken'), word: `1. I like ${dien('chicken')}.` },
              { img: anh('goat'), word: `2. There's a ${dien('goat')}.` },
              { img: anh('hair'), word: `3. Touch your ${dien('hair')}.` },
              { img: anh('dog'), word: `4. This is a ${dien('dog')}.` },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 3,
    mota: 'Đề cuối học kì 1 Tiếng Anh 1 Global Success (Unit 1–8): nghe ghi T/F, nghe nối, nghe chọn tranh, nghe khoanh từ; nhìn tranh khoanh từ, đọc câu nối tranh, đọc câu ghi T/F; điền chữ cái, sắp xếp chữ cái, viết từ.',
    bai: [
      B(
        '1. Listen and write T (true) or F (false). (Nghe: đúng với tranh ghi T, sai ghi F.) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            'M: I like chicken.',
            'K: Number two.',
            "F: There's a horse.",
            'K: Number three.',
            'M: Touch your head.',
            'K: Number four.',
            'F: I have a ball.',
          ),
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('fish'), word: `1. ${ds(false)}` },
              { img: anh('horse'), word: `2. ${ds(true)}` },
              { img: anh('head'), word: `3. ${ds(true)}` },
              { img: anh('bike'), word: `4. ${ds(false)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '2. Listen and match. (Nghe và nối tên bạn với tranh.) (1 point)',
        [
          nghe('K: Listen and match.', "M: Hi, I'm Ba. There's a goat.", "F: Hi, I'm Mai. I like fish.", "M: Hi, I'm Nam. This is my desk.", "F: Hi, I'm Linh. I have a cat."),
          noi(['1. Ba', '2. Mai', '3. Nam', '4. Linh'], [tr('cat'), tr('desk'), tr('goat'), tr('fish')], [2, 3, 1, 0]),
        ],
        1,
      ),
      B(
        '3. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'F: Touch your hair.',
            'K: Number two.',
            'M: I like chicken.',
            'K: Number three.',
            "F: There's a horse.",
            'K: Number four.',
            'M: This is a door.',
          ),
          ...chonTranh('1.', ['head', 'hair', 'horse'], 1),
          ...chonTranh('2.', ['fish', 'apple', 'chicken'], 2),
          ...chonTranh('3.', ['horse', 'goat', 'dog'], 0),
          ...chonTranh('4.', ['desk', 'door', 'duck'], 1),
        ],
        1,
      ),
      B(
        '4. Listen and circle. (Nghe và khoanh từ đúng.) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "M: There's a garden.",
            'K: Number two.',
            "F: It's a red bell.",
            'K: Number three.',
            'M: I like fish.',
            'K: Number four.',
            'F: Touch your hair.',
          ),
          text(`1. There's a ${ch('garden', ['gate', 'girl'], 0)}.`),
          text(`2. It's a red ${ch('bell', ['pen'], 1)}.`),
          text(`3. I like ${ch('fish', ['milk', 'chips'], 2)}.`),
          text(`4. Touch your ${ch('hair', ['hand', 'head'], 0)}.`),
        ],
        1,
      ),
      B(
        '5. Look and circle. (Nhìn tranh và khoanh từ đúng.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('fish'), word: ch('fish', ['chips'], 1) },
              { img: anh('head'), word: ch('head', ['hair', 'hand'], 2) },
              { img: anh('goat'), word: ch('goat', ['gate'], 0) },
              { img: anh('horse'), word: ch('horse', ['hat', 'hand'], 1) },
            ],
          },
        ],
        1,
      ),
      B(
        '6. Read and match. (Đọc câu và nối với tranh.) (1 point)',
        [
          noi(
            ['1. I like fish.', "2. There's a goat.", '3. Touch your head.', '4. I have a car.'],
            [tr('head'), tr('car'), tr('fish'), tr('goat')],
            [2, 3, 0, 1],
          ),
        ],
        1,
      ),
      B(
        '7. Look and read. Write T (true) or F (false). (Nhìn tranh, đọc câu: đúng ghi T, sai ghi F.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('fish'), word: `1. I like fish. ${ds(true)}` },
              { img: anh('goat'), word: `2. There's a horse. ${ds(false)}` },
              { img: anh('head'), word: `3. Touch your hair. ${ds(false)}` },
              { img: anh('door'), word: `4. This is a door. ${ds(true)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('hair'), word: `${dien('h')}air` },
              { img: anh('fish'), word: `f${dien('i')}sh` },
              { img: anh('desk'), word: `d${dien('e')}sk` },
              { img: anh('goat'), word: `${dien('g')}oat` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Put the letters in order. (Sắp xếp chữ cái thành từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('head'), word: `1. a / h / d / e → ${dien('head')}` },
              { img: anh('horse'), word: `2. s / o / h / e / r → ${dien('horse')}` },
              { img: anh('duck'), word: `3. c / u / d / k → ${dien('duck')}` },
              { img: anh('cup'), word: `4. u / p / c → ${dien('cup')}` },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Look and write. (Nhìn tranh và viết từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('hair'), word: dien('hair') },
              { img: anh('chicken'), word: dien('chicken') },
              { img: anh('horse'), word: dien('horse') },
              { img: anh('book'), word: dien('book') },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 4,
    mota: 'Đề cuối học kì 1 Tiếng Anh 1 Global Success (Unit 1–8): nghe chọn tranh, nghe đánh số, nghe khoanh từ và chữ cái; đọc câu chọn tranh, nhìn tranh khoanh từ, đọc câu ghi T/F; điền chữ cái, hoàn thành câu, viết từ.',
    bai: [
      B(
        '1. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            "M: Hi, I'm Bill. I like chicken.",
            'K: Number two.',
            'F: Touch your hair.',
            'K: Number three.',
            "M: There's a goat.",
            'K: Number four.',
            'F: This is my apple.',
          ),
          ...chonTranh('1.', ['fish', 'chicken', 'cup'], 1),
          ...chonTranh('2.', ['hair', 'head', 'horse'], 0),
          ...chonTranh('3.', ['horse', 'dog', 'goat'], 2),
          ...chonTranh('4.', ['ball', 'apple', 'cat'], 1),
        ],
        1,
      ),
      B(
        '2. Listen and number. (Nghe và đánh số 1, 2, 3, 4 dưới tranh.) (1 point)',
        [
          nghe(
            'K: Listen and number.',
            'K: Number one.',
            'F: I like fish.',
            'K: Number two.',
            'M: Touch your head.',
            'K: Number three.',
            "F: There's a goat.",
            'K: Number four.',
            'M: I have a bike.',
          ),
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('goat'), word: dien('3') },
              { img: anh('fish'), word: dien('1') },
              { img: anh('bike'), word: dien('4') },
              { img: anh('head'), word: dien('2') },
            ],
          },
        ],
        1,
      ),
      B(
        '3. Listen and circle. (Nghe và khoanh từ đúng.) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            "F: It's a red desk.",
            'K: Number two.',
            "M: There's a girl.",
            'K: Number three.',
            'F: I like milk.',
            'K: Number four.',
            'M: Touch your head.',
          ),
          text(`1. It's a red ${ch('desk', ['bell', 'pen'], 1)}.`),
          text(`2. There's a ${ch('girl', ['goat', 'gate'], 2)}.`),
          text(`3. I like ${ch('milk', ['chips'], 0)}.`),
          text(`4. Touch your ${ch('head', ['hand', 'hair'], 1)}.`),
        ],
        1,
      ),
      B(
        '4. Listen and circle the first letter. (Nghe và khoanh chữ cái đầu của từ.) (1 point)',
        [
          nghe('K: Listen and circle the first letter.', 'K: Number one.', 'M: Hair.', 'K: Number two.', 'F: Girl.', 'K: Number three.', 'M: Chips.', 'K: Number four.', 'F: Bell.'),
          text(`1. ${ch('h', ['g'], 1)}`),
          text(`2. ${ch('g', ['h', 'd'], 0)}`),
          text(`3. ${ch('c', ['g', 'h'], 2)}`),
          text(`4. ${ch('b', ['h', 'd'], 2)}`),
        ],
        1,
      ),
      B(
        '5. Read and tick. (Đọc câu và chọn tranh đúng.) (1 point)',
        [
          ...chonTranh('1. I like fish.', ['fish', 'chicken', 'duck'], 0),
          ...chonTranh("2. There's a goat.", ['horse', 'goat', 'cat'], 1),
          ...chonTranh('3. Touch your head.', ['hair', 'ball', 'head'], 2),
          ...chonTranh('4. I have a car.', ['car', 'cup', 'bike'], 0),
        ],
        1,
      ),
      B(
        '6. Look and circle. (Nhìn tranh và khoanh từ đúng.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('chicken'), word: ch('chicken', ['chips', 'fish'], 2) },
              { img: anh('hair'), word: ch('hair', ['head'], 0) },
              { img: anh('horse'), word: ch('horse', ['goat', 'hat'], 1) },
              { img: anh('dog'), word: ch('dog', ['duck', 'door'], 2) },
            ],
          },
        ],
        1,
      ),
      B(
        '7. Look and read. Write T (true) or F (false). (Nhìn tranh, đọc câu: đúng ghi T, sai ghi F.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('goat'), word: `1. There's a goat. ${ds(true)}` },
              { img: anh('fish'), word: `2. I like chicken. ${ds(false)}` },
              { img: anh('apple'), word: `3. This is my apple. ${ds(true)}` },
              { img: anh('hair'), word: `4. Touch your head. ${ds(false)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('head'), word: `h${dien('e')}ad` },
              { img: anh('fish'), word: `f${dien('i')}sh` },
              { img: anh('horse'), word: `${dien('h')}orse` },
              { img: anh('book'), word: `${dien('b')}ook` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Look and complete. (Nhìn tranh, viết từ hoàn thành câu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('goat'), word: `1. There's a ${dien('goat')}.` },
              { img: anh('chicken'), word: `2. I like ${dien('chicken')}.` },
              { img: anh('hair'), word: `3. Touch your ${dien('hair')}.` },
              { img: anh('apple'), word: `4. This is my ${dien('apple')}.` },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Look and write. (Nhìn tranh và viết từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('horse'), word: dien('horse') },
              { img: anh('fish'), word: dien('fish') },
              { img: anh('door'), word: dien('door') },
              { img: anh('head'), word: dien('head') },
            ],
          },
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 5,
    mota: 'Đề cuối học kì 1 Tiếng Anh 1 Global Success (Unit 1–8): nghe ghi T/F, nghe chọn tranh, nghe nối, nghe khoanh từ; nối tranh với từ, đọc câu chọn tranh, khoanh chữ cái đầu; sắp xếp chữ cái, điền chữ cái, hoàn thành câu.',
    bai: [
      B(
        '1. Listen and write T (true) or F (false). (Nghe: đúng với tranh ghi T, sai ghi F.) (1 point)',
        [
          nghe(
            'K: Listen and write T or F.',
            'K: Number one.',
            'F: Touch your hair.',
            'K: Number two.',
            "M: There's a goat.",
            'K: Number three.',
            'F: I like fish.',
            'K: Number four.',
            'M: This is a dog.',
          ),
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('hair'), word: `1. ${ds(true)}` },
              { img: anh('horse'), word: `2. ${ds(false)}` },
              { img: anh('chicken'), word: `3. ${ds(false)}` },
              { img: anh('dog'), word: `4. ${ds(true)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '2. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)',
        [
          nghe(
            'K: Listen and tick.',
            'K: Number one.',
            'M: I like chicken.',
            'K: Number two.',
            "F: There's a horse.",
            'K: Number three.',
            'M: Touch your head.',
            'K: Number four.',
            "F: Hi, I'm Mai. I have a book.",
          ),
          ...chonTranh('1.', ['chicken', 'fish', 'cup'], 0),
          ...chonTranh('2.', ['goat', 'horse', 'duck'], 1),
          ...chonTranh('3.', ['hair', 'horse', 'head'], 2),
          ...chonTranh('4.', ['bike', 'ball', 'book'], 2),
        ],
        1,
      ),
      B(
        '3. Listen and match. (Nghe và nối tên bạn với tranh.) (1 point)',
        [
          nghe('K: Listen and match.', "F: Hi, I'm Mai. There's a goat.", "M: Hi, I'm Bill. I like chicken.", "F: Hi, I'm Linh. This is my bike.", "M: Hi, I'm Ba. There's a horse."),
          noi(['1. Mai', '2. Bill', '3. Linh', '4. Ba'], [tr('bike'), tr('horse'), tr('goat'), tr('chicken')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        '4. Listen and circle. (Nghe và khoanh từ đúng.) (1 point)',
        [
          nghe(
            'K: Listen and circle.',
            'K: Number one.',
            'F: Touch your hand.',
            'K: Number two.',
            'M: I like chips.',
            'K: Number three.',
            "F: It's a red pencil.",
            'K: Number four.',
            "M: There's a gate.",
          ),
          text(`1. Touch your ${ch('hand', ['head', 'hair'], 1)}.`),
          text(`2. I like ${ch('chips', ['chicken', 'milk'], 0)}.`),
          text(`3. It's a red ${ch('pencil', ['pen', 'bell'], 2)}.`),
          text(`4. There's a ${ch('gate', ['girl', 'garden'], 1)}.`),
        ],
        1,
      ),
      B(
        '5. Look and match. (Nhìn và nối tranh với từ.) (1 point)',
        [noi([tr('goat'), tr('hair'), tr('chicken'), tr('duck')], ['a. chicken', 'b. duck', 'c. goat', 'd. hair'], [2, 3, 0, 1])],
        1,
      ),
      B(
        '6. Read and tick. (Đọc câu và chọn tranh đúng.) (1 point)',
        [
          ...chonTranh('1. Touch your hair.', ['head', 'hair', 'horse'], 1),
          ...chonTranh('2. I like fish.', ['chicken', 'apple', 'fish'], 2),
          ...chonTranh("3. There's a horse.", ['horse', 'goat', 'dog'], 0),
          ...chonTranh('4. This is my cup.', ['cat', 'cup', 'car'], 1),
        ],
        1,
      ),
      B(
        '7. Look and circle the first letter. (Nhìn tranh, khoanh chữ cái đầu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('horse'), word: `_orse ${ch('h', ['g', 'd'], 0)}` },
              { img: anh('goat'), word: `_oat ${ch('g', ['h'], 1)}` },
              { img: anh('desk'), word: `_esk ${ch('d', ['b', 'g'], 2)}` },
              { img: anh('hair'), word: `_air ${ch('h', ['b'], 1)}` },
            ],
          },
        ],
        1,
      ),
      B(
        '8. Put the letters in order. (Sắp xếp chữ cái thành từ.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('fish'), word: `1. h / i / f / s → ${dien('fish')}` },
              { img: anh('goat'), word: `2. a / g / t / o → ${dien('goat')}` },
              { img: anh('head'), word: `3. d / e / a / h → ${dien('head')}` },
              { img: anh('desk'), word: `4. k / d / s / e → ${dien('desk')}` },
            ],
          },
        ],
        1,
      ),
      B(
        '9. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              { img: anh('chicken'), word: `${dien('c')}hicken` },
              { img: anh('hair'), word: `h${dien('a')}ir` },
              { img: anh('goat'), word: `${dien('g')}oat` },
              { img: anh('fish'), word: `f${dien('i')}sh` },
            ],
          },
        ],
        1,
      ),
      B(
        '10. Look and complete. (Nhìn tranh, viết từ hoàn thành câu.) (1 point)',
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              { img: anh('horse'), word: `1. There's a ${dien('horse')}.` },
              { img: anh('fish'), word: `2. I like ${dien('fish')}.` },
              { img: anh('head'), word: `3. Touch your ${dien('head')}.` },
              { img: anh('bike'), word: `4. I have a ${dien('bike')}.` },
            ],
          },
        ],
        1,
      ),
    ],
  }),
];
