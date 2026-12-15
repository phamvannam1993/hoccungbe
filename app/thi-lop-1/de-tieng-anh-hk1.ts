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
//
// Cách soạn (soát lại 12/2026): mỗi đề phủ đều các Unit trong phạm vi; không câu nghe nào lặp giữa các bài; một từ
// làm đáp án đúng tối đa 2 lần trong đề; mỗi đề chỉ 3–4 bài cần tranh, còn lại là dạng chữ hợp lớp 1 (nghe khoanh
// chữ cái đầu / từ / chữ cái còn thiếu, nghe-đọc Yes/No, nối chữ hoa – chữ thường, nối nửa câu, từ khác loại).
// Phần viết chỉ: điền 1 chữ cái (chữ của các Unit), xếp 3–4 chữ cái, chép từ trong khung vào câu.
import type { RawPhieu } from '../thi-lop-1/kieu';
import { anh, B, ch, chonTranh, deTA, dien, ds, nghe, noi, text } from '../thi-lop-1/ta';

const PHAN = { 0: 'PART A. LISTENING (4 points)', 4: 'PART B. READING (3 points)', 7: 'PART C. WRITING (3 points)' };
const tr = (tu: string) => ({ img: anh(tu) });
const the = (tu: string, word: string) => ({ img: anh(tu), word });
const GIUA = { lop: 1, ki: 'giua-hk1' as const, units: 'Unit 1–4', thoiGian: 25, phan: PHAN };
const CUOI = { lop: 1, ki: 'cuoi-hk1' as const, units: 'Unit 1–8', thoiGian: 25, phan: PHAN };

/** Lời nghe 4 câu: "Number one." trước mỗi câu. */
const SO = ['one', 'two', 'three', 'four'];
const bon = (dau: string, ...cau: string[]) => nghe(dau, ...cau.flatMap((c, i) => [`K: Number ${SO[i]}.`, c]));
/** Khoanh Yes / No (luôn in theo thứ tự Yes / No). */
const yn = (dung: boolean) => (dung ? ch('Yes', ['No'], 0) : ch('No', ['Yes'], 1));
/** Khung từ cho bài chọn từ điền vào câu. */
const hop = (tu: string[]) => ({ t: 'lines' as const, items: [tu.join('  ·  ')], boxed: true });
/** Xếp chữ cái thành từ, gợi ý nghĩa tiếng Việt. */
const xepChu = (i: number, chu: string, nghia: string, tu: string) => text(`${i}. ${chu} (${nghia}) → ${dien(tu)}`);

const T = {
  tick: (n: number) => `${n}. Listen and tick. (Nghe và chọn tranh đúng.) (1 point)`,
  number: (n: number) => `${n}. Listen and number. (Nghe và đánh số 1, 2, 3, 4 dưới tranh.) (1 point)`,
  matchTen: (n: number) => `${n}. Listen and match. (Nghe và nối tên bạn với tranh.) (1 point)`,
  ngheTF: (n: number) => `${n}. Listen and write T (true) or F (false). (Nghe: đúng với tranh ghi T, sai ghi F.) (1 point)`,
  chuDau: (n: number) => `${n}. Listen and circle the first letter. (Nghe và khoanh chữ cái đầu của từ.) (1 point)`,
  chuThieu: (n: number) => `${n}. Listen and circle the missing letter. (Nghe và khoanh chữ cái còn thiếu.) (1 point)`,
  tu: (n: number) => `${n}. Listen and circle the word. (Nghe và khoanh từ em nghe được.) (1 point)`,
  cau: (n: number) => `${n}. Listen and circle. (Nghe và khoanh từ đúng trong câu.) (1 point)`,
  yesNo: (n: number) => `${n}. Listen and read. Circle Yes or No. (Nghe rồi đọc câu: giống lời nghe khoanh Yes, khác khoanh No.) (1 point)`,
  lookCircle: (n: number) => `${n}. Look and circle. (Nhìn tranh và khoanh từ đúng.) (1 point)`,
  lookMatch: (n: number) => `${n}. Look and match. (Nhìn và nối tranh với từ.) (1 point)`,
  readTick: (n: number) => `${n}. Read and tick. (Đọc câu và chọn tranh đúng.) (1 point)`,
  readMatchTranh: (n: number) => `${n}. Read and match. (Đọc câu và nối với tranh.) (1 point)`,
  lookYesNo: (n: number) => `${n}. Look and read. Circle Yes or No. (Nhìn tranh, đọc câu: đúng khoanh Yes, sai khoanh No.) (1 point)`,
  hoaThuong: (n: number) => `${n}. Match the big letters with the small letters. (Nối chữ in hoa với chữ thường.) (1 point)`,
  khacLoai: (n: number) => `${n}. Circle the odd one out. (Khoanh từ khác loại.) (1 point)`,
  batDau: (n: number) => `${n}. Circle the word that begins with the letter. (Khoanh từ bắt đầu bằng chữ cái cho sẵn.) (1 point)`,
  nuaCau: (n: number) => `${n}. Read and match. (Đọc và nối hai nửa câu.) (1 point)`,
  docKhoanh: (n: number) => `${n}. Read and circle. (Đọc và khoanh từ đúng.) (1 point)`,
  vietTranh: (n: number) => `${n}. Look and write the missing letter. (Nhìn tranh, viết chữ cái còn thiếu.) (1 point)`,
  vietCau: (n: number) => `${n}. Read and write the missing letter. (Đọc câu, viết chữ cái còn thiếu.) (1 point)`,
  xep: (n: number) => `${n}. Put the letters in order. (Sắp xếp chữ cái thành từ.) (1 point)`,
  khung: (n: number) => `${n}. Read and complete. Use the words in the box. (Chọn từ trong khung, viết vào chỗ trống.) (1 point)`,
};

export const DE_TA_L1_HK1: RawPhieu[] = [
  /* ======================= GIỮA HỌC KÌ 1 (Unit 1–4) ======================= */
  deTA({
    ...GIUA,
    so: 1,
    mota: 'Đề giữa học kì 1 Tiếng Anh 1 Global Success (Unit 1–4): nghe chọn tranh, nghe khoanh chữ cái đầu, nghe khoanh từ trong câu, nghe-đọc Yes/No; nhìn tranh khoanh từ, nối chữ hoa – chữ thường, khoanh từ khác loại; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      B(
        T.tick(1),
        [
          bon('K: Listen and tick.', 'M: I have a car.', 'F: This is a duck.', "M: Hi, I'm Bill. I have a ball.", 'F: This is my apple.'),
          ...chonTranh('1.', ['cat', 'car', 'cup'], 1),
          ...chonTranh('2.', ['dog', 'door', 'duck'], 2),
          ...chonTranh('3.', ['ball', 'bike', 'book'], 0),
          ...chonTranh('4.', ['cup', 'apple', 'desk'], 1),
        ],
        1,
      ),
      B(
        T.chuDau(2),
        [
          bon('K: Listen and circle the first letter.', 'M: Book.', 'F: Cake.', 'M: Door.', 'F: Apple.'),
          text(`1. ${ch('b', ['c', 'd'], 0)}`),
          text(`2. ${ch('c', ['b', 'd'], 2)}`),
          text(`3. ${ch('d', ['c', 'b'], 0)}`),
          text(`4. ${ch('a', ['b', 'c'], 1)}`),
        ],
        1,
      ),
      B(
        T.cau(3),
        [
          bon('K: Listen and circle.', "F: Hi, I'm Linh.", 'M: This is my hat.', 'F: I have a cup.', 'M: This is a desk.'),
          text(`1. Hi, I'm ${ch('Linh', ['Mai'], 0)}.`),
          text(`2. This is my ${ch('hat', ['bag'], 1)}.`),
          text(`3. I have a ${ch('cup', ['cat'], 0)}.`),
          text(`4. This is a ${ch('desk', ['dog'], 1)}.`),
        ],
        1,
      ),
      B(
        T.yesNo(4),
        [
          bon('K: Listen and read. Circle Yes or No.', 'F: This is my bag.', 'M: I have a cake.', 'F: Bye, Bill.', 'M: This is a door.'),
          text(`1. This is my bag.  ${yn(true)}`),
          text(`2. I have a cat.  ${yn(false)}`),
          text(`3. Bye, Bill.  ${yn(true)}`),
          text(`4. This is a dog.  ${yn(false)}`),
        ],
        1,
      ),
      B(
        T.lookCircle(5),
        [
          {
            t: 'cards',
            cols: 4,
            items: [
              the('bike', ch('bike', ['book'], 1)),
              the('dog', ch('dog', ['duck'], 0)),
              the('cat', ch('cat', ['car', 'cup'], 1)),
              the('apple', ch('apple', ['bag'], 0)),
            ],
          },
        ],
        1,
      ),
      B(T.hoaThuong(6), [noi(['B', 'D', 'C', 'A'], ['c', 'a', 'b', 'd'], [2, 3, 0, 1])], 1),
      B(
        T.khacLoai(7),
        [
          text(`1. ${ch('cake', ['dog', 'duck'], 1)}`),
          text(`2. ${ch('cat', ['ball', 'bike'], 2)}`),
          text(`3. ${ch('door', ['apple', 'cake'], 2)}`),
          text(`4. ${ch('bag', ['duck', 'cat'], 0)}`),
        ],
        1,
      ),
      B(
        T.vietTranh(8),
        [{ t: 'cards', cols: 4, items: [the('book', `${dien('b')}ook`), the('cup', `${dien('c')}up`), the('desk', `${dien('d')}esk`), the('cat', `c${dien('a')}t`)] }],
        1,
      ),
      B(T.xep(9), [xepChu(1, 'g / a / b', 'cái cặp', 'bag'), xepChu(2, 'o / g / d', 'con chó', 'dog'), xepChu(3, 't / a / h', 'cái mũ', 'hat'), xepChu(4, 'l / a / b / l', 'quả bóng', 'ball')], 1),
      B(
        T.khung(10),
        [
          hop(['have', 'Hi', 'my', 'This']),
          text(`1. ${dien('Hi')}, I'm Nam.`),
          text(`2. I ${dien('have')} a book.`),
          text(`3. ${dien('This')} is a duck.`),
          text(`4. This is ${dien('my')} can.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 2,
    mota: 'Đề giữa học kì 1 Tiếng Anh 1 Global Success (Unit 1–4): nghe đánh số tranh, nghe khoanh từ, nghe nối tên với tranh, nghe khoanh chữ cái còn thiếu; đọc câu chọn tranh, khoanh từ theo chữ cái đầu, nhìn tranh đọc câu Yes/No; điền chữ cái vào câu, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      B(
        T.number(1),
        [
          bon('K: Listen and number.', 'F: I have a bike.', 'M: This is a door.', 'F: This is my apple.', 'M: I have a cat.'),
          { t: 'cards', cols: 4, items: [the('cat', dien('4')), the('bike', dien('1')), the('apple', dien('3')), the('door', dien('2'))] },
        ],
        1,
      ),
      B(
        T.tu(2),
        [
          bon('K: Listen and circle the word.', 'M: Hat.', 'F: Cup.', 'M: Duck.', 'F: Book.'),
          text(`1. ${ch('hat', ['cat', 'can'], 0)}`),
          text(`2. ${ch('cup', ['cake', 'car'], 1)}`),
          text(`3. ${ch('duck', ['dog', 'door'], 2)}`),
          text(`4. ${ch('book', ['ball', 'bag'], 1)}`),
        ],
        1,
      ),
      B(
        T.matchTen(3),
        [
          nghe('K: Listen and match.', "M: Hi, I'm Ben. This is my car.", "F: Hi, I'm Linh. This is my dog.", "M: Hi, I'm Nam. I have a ball.", "F: Hi, I'm Lucy. This is my desk."),
          noi(['1. Ben', '2. Linh', '3. Nam', '4. Lucy'], [tr('ball'), tr('desk'), tr('car'), tr('dog')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        T.chuThieu(4),
        [
          bon('K: Listen and circle the missing letter.', 'F: Bag.', 'M: Cake.', 'F: Desk.', 'M: Apple.'),
          text(`1. _ag  ${ch('b', ['d', 'c'], 0)}`),
          text(`2. _ake  ${ch('c', ['b', 'd'], 1)}`),
          text(`3. _esk  ${ch('d', ['b', 'c'], 2)}`),
          text(`4. _pple  ${ch('a', ['b', 'd'], 1)}`),
        ],
        1,
      ),
      B(
        T.readTick(5),
        [
          ...chonTranh('1. This is a duck.', ['dog', 'duck', 'door'], 1),
          ...chonTranh('2. I have a book.', ['bike', 'ball', 'book'], 2),
          ...chonTranh('3. This is my cup.', ['cup', 'cat', 'car'], 0),
          ...chonTranh('4. This is my bike.', ['ball', 'desk', 'bike'], 2),
        ],
        1,
      ),
      B(
        T.batDau(6),
        [
          text(`1. d: ${ch('dog', ['cat', 'bag'], 1)}`),
          text(`2. b: ${ch('bag', ['cup', 'hat'], 0)}`),
          text(`3. c: ${ch('cake', ['apple', 'door'], 2)}`),
          text(`4. a: ${ch('apple', ['bike', 'duck'], 0)}`),
        ],
        1,
      ),
      B(
        T.lookYesNo(7),
        [
          {
            t: 'cards',
            cols: 2,
            items: [
              the('car', `1. This is a cat. ${yn(false)}`),
              the('book', `2. This is my book. ${yn(true)}`),
              the('duck', `3. This is a dog. ${yn(false)}`),
              the('apple', `4. This is my apple. ${yn(true)}`),
            ],
          },
        ],
        1,
      ),
      B(
        T.vietCau(8),
        [text(`1. This is my b${dien('a')}g.`), text(`2. I have a ${dien('c')}ake.`), text(`3. Bye, ${dien('B')}ill.`), text(`4. This is a ${dien('d')}oor.`)],
        1,
      ),
      B(T.xep(9), [xepChu(1, 'a / c / n', 'cái lon', 'can'), xepChu(2, 't / c / a', 'con mèo', 'cat'), xepChu(3, 'o / d / r / o', 'cái cửa', 'door'), xepChu(4, 'h / t / a', 'cái mũ', 'hat')], 1),
      B(
        T.khung(10),
        [
          hop(["I'm", 'have', 'a', 'Bye']),
          text(`1. Hi, ${dien("I'm")} Lucy.`),
          text(`2. I ${dien('have')} a cake.`),
          text(`3. ${dien('Bye')}, Mai.`),
          text(`4. This is ${dien('a')} dog.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 3,
    mota: 'Đề giữa học kì 1 Tiếng Anh 1 Global Success (Unit 1–4): nghe ghi T/F theo tranh, nghe khoanh chữ cái đầu, nghe khoanh từ trong câu, nghe-đọc Yes/No; nhìn tranh nối từ, khoanh từ khác loại, đọc câu nối tranh; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      B(
        T.ngheTF(1),
        [
          bon('K: Listen and write T or F.', 'F: I have a book.', 'M: This is a duck.', 'F: This is my car.', 'M: I have a cat.'),
          { t: 'cards', cols: 4, items: [the('book', `1. ${ds(true)}`), the('dog', `2. ${ds(false)}`), the('car', `3. ${ds(true)}`), the('cup', `4. ${ds(false)}`)] },
        ],
        1,
      ),
      B(
        T.chuDau(2),
        [
          bon('K: Listen and circle the first letter.', 'M: Ball.', 'F: Can.', 'M: Desk.', 'F: Apple.'),
          text(`1. ${ch('b', ['d', 'c'], 0)}`),
          text(`2. ${ch('c', ['a', 'd'], 1)}`),
          text(`3. ${ch('d', ['b', 'c'], 2)}`),
          text(`4. ${ch('a', ['c', 'b'], 1)}`),
        ],
        1,
      ),
      B(
        T.cau(3),
        [
          bon('K: Listen and circle.', "M: Hi, I'm Nam.", 'F: I have a cake.', 'M: This is my apple.', 'F: This is a door.'),
          text(`1. Hi, I'm ${ch('Nam', ['Ben'], 0)}.`),
          text(`2. I have a ${ch('cake', ['car'], 1)}.`),
          text(`3. This is my ${ch('apple', ['hat'], 1)}.`),
          text(`4. This is a ${ch('door', ['dog'], 0)}.`),
        ],
        1,
      ),
      B(
        T.yesNo(4),
        [
          bon('K: Listen and read. Circle Yes or No.', "F: Hi, I'm Linh.", 'M: I have a cup.', 'F: This is my hat.', 'M: This is a desk.'),
          text(`1. Hi, I'm Mai.  ${yn(false)}`),
          text(`2. I have a cup.  ${yn(true)}`),
          text(`3. This is my hat.  ${yn(true)}`),
          text(`4. This is a dog.  ${yn(false)}`),
        ],
        1,
      ),
      B(T.lookMatch(5), [noi([tr('bike'), tr('duck'), tr('apple'), tr('cat')], ['a. apple', 'b. cat', 'c. bike', 'd. duck'], [2, 3, 0, 1])], 1),
      B(
        T.khacLoai(6),
        [
          text(`1. ${ch('car', ['cat', 'duck'], 1)}`),
          text(`2. ${ch('dog', ['hat', 'bag'], 2)}`),
          text(`3. ${ch('desk', ['cake', 'apple'], 0)}`),
          text(`4. ${ch('book', ['duck', 'dog'], 2)}`),
        ],
        1,
      ),
      B(
        T.readMatchTranh(7),
        [noi(['1. This is a dog.', '2. I have a ball.', '3. This is a desk.', '4. This is my cup.'], [tr('cup'), tr('desk'), tr('dog'), tr('ball')], [2, 3, 1, 0])],
        1,
      ),
      B(
        T.vietTranh(8),
        [{ t: 'cards', cols: 4, items: [the('bike', `${dien('b')}ike`), the('cat', `c${dien('a')}t`), the('cup', `${dien('c')}up`), the('door', `${dien('d')}oor`)] }],
        1,
      ),
      B(T.xep(9), [xepChu(1, 'a / b / g', 'cái cặp', 'bag'), xepChu(2, 'h / a / t', 'cái mũ', 'hat'), xepChu(3, 'p / c / u', 'cái cốc', 'cup'), xepChu(4, 'n / a / c', 'cái lon', 'can')], 1),
      B(
        T.khung(10),
        [
          hop(['Bye', 'I', 'is', 'my']),
          text(`1. ${dien('Bye')}, Ben.`),
          text(`2. ${dien('I')} have a cat.`),
          text(`3. This ${dien('is')} a book.`),
          text(`4. This is ${dien('my')} desk.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 4,
    mota: 'Đề giữa học kì 1 Tiếng Anh 1 Global Success (Unit 1–4): nghe nối tên với tranh, nghe chọn tranh, nghe khoanh từ, nghe khoanh chữ cái đầu; nhìn tranh khoanh từ, nối chữ hoa – chữ thường, đọc khoanh từ đúng trong câu; điền chữ cái vào câu, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      B(
        T.matchTen(1),
        [
          nghe('K: Listen and match.', "F: Hi, I'm Mai. This is my book.", "M: Hi, I'm Bill. I have a cat.", "F: Hi, I'm Lucy. This is a duck.", "M: Hi, I'm Nam. This is my apple."),
          noi(['1. Mai', '2. Bill', '3. Lucy', '4. Nam'], [tr('duck'), tr('apple'), tr('book'), tr('cat')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        T.tick(2),
        [
          bon('K: Listen and tick.', 'M: This is a dog.', 'F: I have a bike.', 'M: This is my cup.', 'F: This is a door.'),
          ...chonTranh('1.', ['duck', 'dog', 'desk'], 1),
          ...chonTranh('2.', ['ball', 'book', 'bike'], 2),
          ...chonTranh('3.', ['cup', 'car', 'cat'], 0),
          ...chonTranh('4.', ['desk', 'door', 'dog'], 1),
        ],
        1,
      ),
      B(
        T.tu(3),
        [
          bon('K: Listen and circle the word.', 'F: Bag.', 'M: Car.', 'F: Hat.', 'M: Cake.'),
          text(`1. ${ch('bag', ['ball', 'book'], 0)}`),
          text(`2. ${ch('car', ['cat', 'can'], 2)}`),
          text(`3. ${ch('hat', ['cat'], 1)}`),
          text(`4. ${ch('cake', ['cup', 'can'], 0)}`),
        ],
        1,
      ),
      B(
        T.chuDau(4),
        [
          bon('K: Listen and circle the first letter.', 'M: Bike.', 'F: Duck.', 'M: Can.', 'F: Apple.'),
          text(`1. ${ch('b', ['c', 'a'], 1)}`),
          text(`2. ${ch('d', ['b', 'c'], 2)}`),
          text(`3. ${ch('c', ['d', 'a'], 0)}`),
          text(`4. ${ch('a', ['d', 'b'], 1)}`),
        ],
        1,
      ),
      B(
        T.lookCircle(5),
        [
          {
            t: 'cards',
            cols: 4,
            items: [the('ball', ch('ball', ['bike'], 0)), the('desk', ch('desk', ['door'], 1)), the('car', ch('car', ['cat', 'cup'], 2)), the('dog', ch('dog', ['duck'], 0))],
          },
        ],
        1,
      ),
      B(T.hoaThuong(6), [noi(['D', 'A', 'B', 'C'], ['b', 'c', 'd', 'a'], [2, 3, 0, 1])], 1),
      B(
        T.docKhoanh(7),
        [
          text(`1. Hi, ${ch("I'm", ['I'], 0)} Linh.`),
          text(`2. I ${ch('have', ['is'], 1)} a ball.`),
          text(`3. This ${ch('is', ['have'], 0)} my bag.`),
          text(`4. ${ch('Bye', ["I'm"], 1)}, Bill.`),
        ],
        1,
      ),
      B(
        T.vietCau(8),
        [text(`1. This is my h${dien('a')}t.`), text(`2. I have a ${dien('c')}up.`), text(`3. This is a ${dien('d')}uck.`), text(`4. I have a ${dien('b')}ook.`)],
        1,
      ),
      B(T.xep(9), [xepChu(1, 'a / t / c', 'con mèo', 'cat'), xepChu(2, 'n / c / a', 'cái lon', 'can'), xepChu(3, 'g / b / a', 'cái cặp', 'bag'), xepChu(4, 'e / k / a / c', 'cái bánh ngọt', 'cake')], 1),
      B(
        T.khung(10),
        [
          hop(['a', 'have', 'Hi', 'This']),
          text(`1. ${dien('Hi')}, I'm Mai.`),
          text(`2. I ${dien('have')} a car.`),
          text(`3. ${dien('This')} is my apple.`),
          text(`4. This is ${dien('a')} duck.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...GIUA,
    so: 5,
    mota: 'Đề giữa học kì 1 Tiếng Anh 1 Global Success (Unit 1–4): nghe đánh số tranh, nghe khoanh từ trong câu, nghe-đọc Yes/No, nghe khoanh chữ cái đầu; đọc câu chọn tranh, khoanh từ khác loại, nhìn tranh khoanh từ; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      B(
        T.number(1),
        [
          bon('K: Listen and number.', 'M: This is a desk.', 'F: I have a ball.', 'M: This is my book.', 'F: This is a duck.'),
          { t: 'cards', cols: 4, items: [the('book', dien('3')), the('duck', dien('4')), the('desk', dien('1')), the('ball', dien('2'))] },
        ],
        1,
      ),
      B(
        T.cau(2),
        [
          bon('K: Listen and circle.', 'M: Bye, Mai.', 'F: I have a car.', 'M: This is my bag.', 'F: This is a dog.'),
          text(`1. Bye, ${ch('Mai', ['Linh'], 0)}.`),
          text(`2. I have a ${ch('car', ['cat'], 1)}.`),
          text(`3. This is my ${ch('bag', ['hat'], 0)}.`),
          text(`4. This is a ${ch('dog', ['door'], 1)}.`),
        ],
        1,
      ),
      B(
        T.yesNo(3),
        [
          bon('K: Listen and read. Circle Yes or No.', 'M: I have a cake.', 'F: This is my hat.', "M: Hi, I'm Bill.", 'F: I have a cat.'),
          text(`1. I have a cake.  ${yn(true)}`),
          text(`2. This is my can.  ${yn(false)}`),
          text(`3. Hi, I'm Bill.  ${yn(true)}`),
          text(`4. I have a cup.  ${yn(false)}`),
        ],
        1,
      ),
      B(
        T.chuDau(4),
        [
          bon('K: Listen and circle the first letter.', 'F: Bike.', 'M: Cup.', 'F: Door.', 'M: Apple.'),
          text(`1. ${ch('b', ['d', 'c'], 2)}`),
          text(`2. ${ch('c', ['b', 'a'], 0)}`),
          text(`3. ${ch('d', ['c', 'b'], 1)}`),
          text(`4. ${ch('a', ['b', 'd'], 2)}`),
        ],
        1,
      ),
      B(
        T.readTick(5),
        [
          ...chonTranh('1. I have a cat.', ['cat', 'cup', 'car'], 0),
          ...chonTranh('2. This is my bike.', ['ball', 'bike', 'book'], 1),
          ...chonTranh('3. This is a door.', ['duck', 'desk', 'door'], 2),
          ...chonTranh('4. This is my apple.', ['apple', 'dog', 'cup'], 0),
        ],
        1,
      ),
      B(
        T.khacLoai(6),
        [
          text(`1. ${ch('cat', ['hat', 'bag'], 1)}`),
          text(`2. ${ch('ball', ['apple', 'cake'], 1)}`),
          text(`3. ${ch('duck', ['door', 'desk'], 2)}`),
          text(`4. ${ch('cup', ['car', 'bike'], 0)}`),
        ],
        1,
      ),
      B(
        T.lookCircle(7),
        [{ t: 'cards', cols: 4, items: [the('dog', ch('dog', ['duck'], 0)), the('cup', ch('cup', ['cake'], 1)), the('book', ch('book', ['bike'], 1)), the('car', ch('car', ['cat'], 0))] }],
        1,
      ),
      B(
        T.vietTranh(8),
        [{ t: 'cards', cols: 4, items: [the('ball', `${dien('b')}all`), the('duck', `${dien('d')}uck`), the('apple', `${dien('a')}pple`), the('cat', `${dien('c')}at`)] }],
        1,
      ),
      B(T.xep(9), [xepChu(1, 't / h / a', 'cái mũ', 'hat'), xepChu(2, 'n / a / c', 'cái lon', 'can'), xepChu(3, 'g / a / b', 'cái cặp', 'bag'), xepChu(4, 'k / i / b / e', 'xe đạp', 'bike')], 1),
      B(
        T.khung(10),
        [
          hop(['have', 'Hi', 'is', 'my']),
          text(`1. ${dien('Hi')}, I'm Lucy.`),
          text(`2. I ${dien('have')} a duck.`),
          text(`3. This ${dien('is')} a door.`),
          text(`4. This is ${dien('my')} book.`),
        ],
        1,
      ),
    ],
  }),

  /* ======================= CUỐI HỌC KÌ 1 (Unit 1–8) ======================= */
  deTA({
    ...CUOI,
    so: 1,
    mota: 'Đề cuối học kì 1 Tiếng Anh 1 Global Success (Unit 1–8): nghe chọn tranh, nghe khoanh chữ cái đầu, nghe khoanh từ trong câu, nghe-đọc Yes/No; nối hai nửa câu, khoanh từ khác loại, nhìn tranh khoanh từ; điền chữ cái vào câu, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      B(
        T.tick(1),
        [
          bon('K: Listen and tick.', 'F: I like fish.', "M: There's a goat.", 'F: Touch your hair.', 'M: This is my bike.'),
          ...chonTranh('1.', ['chicken', 'fish', 'apple'], 1),
          ...chonTranh('2.', ['goat', 'dog', 'duck'], 0),
          ...chonTranh('3.', ['dog', 'horse', 'hair'], 2),
          ...chonTranh('4.', ['book', 'bike', 'ball'], 1),
        ],
        1,
      ),
      B(
        T.chuDau(2),
        [
          bon('K: Listen and circle the first letter.', 'M: Gate.', 'F: Hand.', 'M: Cup.', 'F: Door.'),
          text(`1. ${ch('g', ['h', 'c'], 0)}`),
          text(`2. ${ch('h', ['b', 'g'], 2)}`),
          text(`3. ${ch('c', ['d', 'g'], 1)}`),
          text(`4. ${ch('d', ['b', 'h'], 0)}`),
        ],
        1,
      ),
      B(
        T.cau(3),
        [
          bon('K: Listen and circle.', 'M: I like milk.', "F: It's a red pen.", 'M: This is my hat.', "F: Hi, I'm Lucy."),
          text(`1. I like ${ch('milk', ['chips'], 1)}.`),
          text(`2. It's a red ${ch('pen', ['bell'], 0)}.`),
          text(`3. This is my ${ch('hat', ['bag'], 0)}.`),
          text(`4. Hi, I'm ${ch('Lucy', ['Linh'], 1)}.`),
        ],
        1,
      ),
      B(
        T.yesNo(4),
        [
          bon('K: Listen and read. Circle Yes or No.', "F: There's a girl.", 'M: Touch your head.', "F: It's a red pencil.", 'M: I have a cake.'),
          text(`1. There's a girl.  ${yn(true)}`),
          text(`2. Touch your hand.  ${yn(false)}`),
          text(`3. It's a red pencil.  ${yn(true)}`),
          text(`4. I have a cat.  ${yn(false)}`),
        ],
        1,
      ),
      B(T.nuaCau(5), [noi(['1. I like', '2. Touch your', "3. There's a", "4. It's a red"], ['a. girl.', 'b. pencil.', 'c. chips.', 'd. hand.'], [2, 3, 0, 1])], 1),
      B(
        T.khacLoai(6),
        [
          text(`1. ${ch('goat', ['chips', 'milk'], 0)}`),
          text(`2. ${ch('bell', ['hair', 'hand'], 1)}`),
          text(`3. ${ch('horse', ['pen', 'pencil'], 2)}`),
          text(`4. ${ch('cake', ['cat', 'dog'], 0)}`),
        ],
        1,
      ),
      B(
        T.lookCircle(7),
        [
          {
            t: 'cards',
            cols: 4,
            items: [the('chicken', ch('chicken', ['chips'], 1)), the('duck', ch('duck', ['desk'], 0)), the('head', ch('head', ['hand'], 1)), the('car', ch('car', ['cat'], 0))],
          },
        ],
        1,
      ),
      B(
        T.vietCau(8),
        [text(`1. I like f${dien('i')}sh.`), text(`2. It's a red b${dien('e')}ll.`), text(`3. There's a ${dien('g')}oat.`), text(`4. Touch your ${dien('h')}air.`)],
        1,
      ),
      B(T.xep(9), [xepChu(1, 'd / e / r', 'màu đỏ', 'red'), xepChu(2, 'g / a / b', 'cái cặp', 'bag'), xepChu(3, 'o / k / o / b', 'quyển sách', 'book'), xepChu(4, 'p / u / c', 'cái cốc', 'cup')], 1),
      B(
        T.khung(10),
        [
          hop(["I'm", 'like', 'red', 'Touch']),
          text(`1. Hi, ${dien("I'm")} Mai.`),
          text(`2. I ${dien('like')} chicken.`),
          text(`3. ${dien('Touch')} your hair.`),
          text(`4. It's a ${dien('red')} bell.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 2,
    mota: 'Đề cuối học kì 1 Tiếng Anh 1 Global Success (Unit 1–8): nghe đánh số tranh, nghe khoanh từ, nghe nối tên với tranh, nghe khoanh chữ cái còn thiếu; đọc câu chọn tranh, nối chữ hoa – chữ thường, khoanh từ theo chữ cái đầu; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      B(
        T.number(1),
        [
          bon('K: Listen and number.', "M: There's a horse.", 'F: I like chicken.', 'M: This is a dog.', 'F: I have a ball.'),
          { t: 'cards', cols: 4, items: [the('ball', dien('4')), the('horse', dien('1')), the('dog', dien('3')), the('chicken', dien('2'))] },
        ],
        1,
      ),
      B(
        T.tu(2),
        [
          bon('K: Listen and circle the word.', 'F: Gate.', 'M: Pen.', 'F: Chips.', 'M: Hand.'),
          text(`1. ${ch('gate', ['goat', 'girl'], 1)}`),
          text(`2. ${ch('pen', ['bell', 'red'], 0)}`),
          text(`3. ${ch('chips', ['milk', 'fish'], 2)}`),
          text(`4. ${ch('hand', ['hat', 'hair'], 1)}`),
        ],
        1,
      ),
      B(
        T.matchTen(3),
        [
          nghe('K: Listen and match.', "M: Hi, I'm Nam. I like fish.", "F: Hi, I'm Mai. There's a goat.", "M: Hi, I'm Ben. I have a car.", "F: Hi, I'm Linh. This is my book."),
          noi(['1. Nam', '2. Mai', '3. Ben', '4. Linh'], [tr('car'), tr('book'), tr('fish'), tr('goat')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        T.chuThieu(4),
        [
          bon('K: Listen and circle the missing letter.', 'F: Milk.', 'M: Bell.', 'F: Bag.', 'M: Red.'),
          text(`1. m_lk  ${ch('i', ['a', 'e'], 2)}`),
          text(`2. b_ll  ${ch('e', ['a', 'i'], 1)}`),
          text(`3. b_g  ${ch('a', ['e', 'i'], 0)}`),
          text(`4. r_d  ${ch('e', ['a', 'i'], 1)}`),
        ],
        1,
      ),
      B(
        T.readTick(5),
        [
          ...chonTranh('1. Touch your hair.', ['horse', 'hair', 'goat'], 1),
          ...chonTranh('2. This is a duck.', ['door', 'desk', 'duck'], 2),
          ...chonTranh('3. This is my apple.', ['apple', 'cup', 'cat'], 0),
          ...chonTranh('4. I have a cup.', ['car', 'cup', 'cat'], 1),
        ],
        1,
      ),
      B(T.hoaThuong(6), [noi(['G', 'H', 'I', 'E'], ['e', 'g', 'i', 'h'], [1, 3, 2, 0])], 1),
      B(
        T.batDau(7),
        [
          text(`1. g: ${ch('girl', ['hair', 'bell'], 0)}`),
          text(`2. h: ${ch('head', ['cake', 'pen'], 1)}`),
          text(`3. b: ${ch('bike', ['desk', 'milk'], 2)}`),
          text(`4. c: ${ch('cat', ['goat', 'hat'], 0)}`),
        ],
        1,
      ),
      B(
        T.vietTranh(8),
        [{ t: 'cards', cols: 4, items: [the('horse', `${dien('h')}orse`), the('cat', `c${dien('a')}t`), the('bike', `${dien('b')}ike`), the('door', `${dien('d')}oor`)] }],
        1,
      ),
      B(T.xep(9), [xepChu(1, 'n / a / d / h', 'bàn tay', 'hand'), xepChu(2, 't / a / g / e', 'cái cổng', 'gate'), xepChu(3, 'k / l / i / m', 'sữa', 'milk'), xepChu(4, 'n / e / p', 'cái bút', 'pen')], 1),
      B(
        T.khung(10),
        [
          hop(['Bye', 'have', "There's", 'This']),
          text(`1. I ${dien('have')} a car.`),
          text(`2. ${dien("There's|There is")} a girl.`),
          text(`3. ${dien('This')} is my pencil.`),
          text(`4. ${dien('Bye')}, Linh.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 3,
    mota: 'Đề cuối học kì 1 Tiếng Anh 1 Global Success (Unit 1–8): nghe ghi T/F theo tranh, nghe khoanh chữ cái đầu, nghe khoanh từ trong câu, nghe-đọc Yes/No; nối hai nửa câu, khoanh từ khác loại, đọc câu chọn tranh; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      B(
        T.ngheTF(1),
        [
          bon('K: Listen and write T or F.', 'M: I like fish.', "F: There's a girl.", 'M: This is a desk.', 'F: I have a cat.'),
          { t: 'cards', cols: 4, items: [the('fish', `1. ${ds(true)}`), the('goat', `2. ${ds(false)}`), the('desk', `3. ${ds(true)}`), the('cup', `4. ${ds(false)}`)] },
        ],
        1,
      ),
      B(
        T.chuDau(2),
        [
          bon('K: Listen and circle the first letter.', 'M: Girl.', 'F: Head.', 'M: Bell.', 'F: Cake.'),
          text(`1. ${ch('g', ['b', 'h'], 0)}`),
          text(`2. ${ch('h', ['c', 'd'], 1)}`),
          text(`3. ${ch('b', ['d', 'g'], 2)}`),
          text(`4. ${ch('c', ['g', 'h'], 0)}`),
        ],
        1,
      ),
      B(
        T.cau(3),
        [
          bon('K: Listen and circle.', 'F: Touch your hand.', 'M: I like chips.', "F: There's a gate.", 'M: This is my bag.'),
          text(`1. Touch your ${ch('hand', ['hair'], 0)}.`),
          text(`2. I like ${ch('chips', ['milk'], 1)}.`),
          text(`3. There's a ${ch('gate', ['goat'], 0)}.`),
          text(`4. This is my ${ch('bag', ['hat'], 1)}.`),
        ],
        1,
      ),
      B(
        T.yesNo(4),
        [
          bon('K: Listen and read. Circle Yes or No.', "M: It's a red pen.", "F: Hi, I'm Linh.", 'M: This is a duck.', 'F: I like chicken.'),
          text(`1. It's a red pen.  ${yn(true)}`),
          text(`2. Hi, I'm Bill.  ${yn(false)}`),
          text(`3. This is a duck.  ${yn(true)}`),
          text(`4. I like milk.  ${yn(false)}`),
        ],
        1,
      ),
      B(T.nuaCau(5), [noi(["1. Hi, I'm", '2. I like', '3. Touch your', "4. It's a red"], ['a. head.', 'b. Mai.', 'c. pencil.', 'd. milk.'], [1, 3, 0, 2])], 1),
      B(
        T.khacLoai(6),
        [
          text(`1. ${ch('door', ['chips', 'fish'], 2)}`),
          text(`2. ${ch('girl', ['ball', 'bike'], 0)}`),
          text(`3. ${ch('pen', ['hand', 'hair'], 1)}`),
          text(`4. ${ch('cup', ['goat', 'dog'], 2)}`),
        ],
        1,
      ),
      B(
        T.readTick(7),
        [
          ...chonTranh('1. Touch your hair.', ['hair', 'horse', 'duck'], 0),
          ...chonTranh('2. I have a car.', ['cat', 'car', 'cup'], 1),
          ...chonTranh('3. This is my book.', ['bike', 'ball', 'book'], 2),
          ...chonTranh("4. There's a horse.", ['dog', 'horse', 'goat'], 1),
        ],
        1,
      ),
      B(
        T.vietTranh(8),
        [{ t: 'cards', cols: 4, items: [the('chicken', `ch${dien('i')}cken`), the('goat', `${dien('g')}oat`), the('head', `${dien('h')}ead`), the('cat', `c${dien('a')}t`)] }],
        1,
      ),
      B(T.xep(9), [xepChu(1, 'l / b / e / l', 'cái chuông', 'bell'), xepChu(2, 'n / c / a', 'cái lon', 'can'), xepChu(3, 'i / l / r / g', 'cô bé', 'girl'), xepChu(4, 'o / d / g', 'con chó', 'dog')], 1),
      B(
        T.khung(10),
        [
          hop(["I'm", 'have', 'is', 'Touch']),
          text(`1. Hi, ${dien("I'm")} Ben.`),
          text(`2. I ${dien('have')} a dog.`),
          text(`3. This ${dien('is')} my desk.`),
          text(`4. ${dien('Touch')} your head.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 4,
    mota: 'Đề cuối học kì 1 Tiếng Anh 1 Global Success (Unit 1–8): nghe nối tên với tranh, nghe khoanh từ, nghe khoanh chữ cái còn thiếu, nghe-đọc Yes/No; nhìn tranh nối từ, nối chữ hoa – chữ thường, khoanh từ theo chữ cái đầu; điền chữ cái vào câu, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      B(
        T.matchTen(1),
        [
          nghe('K: Listen and match.', "F: Hi, I'm Lucy. I like chicken.", "M: Hi, I'm Bill. This is my ball.", "F: Hi, I'm Mai. There's a horse.", "M: Hi, I'm Nam. This is a door."),
          noi(['1. Lucy', '2. Bill', '3. Mai', '4. Nam'], [tr('horse'), tr('door'), tr('chicken'), tr('ball')], [2, 3, 0, 1]),
        ],
        1,
      ),
      B(
        T.tu(2),
        [
          bon('K: Listen and circle the word.', 'M: Hair.', 'F: Girl.', 'M: Pencil.', 'F: Cake.'),
          text(`1. ${ch('hair', ['hand', 'head'], 0)}`),
          text(`2. ${ch('girl', ['gate', 'goat'], 1)}`),
          text(`3. ${ch('pencil', ['pen', 'bell'], 2)}`),
          text(`4. ${ch('cake', ['car', 'cat'], 0)}`),
        ],
        1,
      ),
      B(
        T.chuThieu(3),
        [
          bon('K: Listen and circle the missing letter.', 'M: Hat.', 'F: Pen.', 'M: Fish.', 'F: Desk.'),
          text(`1. h_t  ${ch('a', ['e', 'i'], 0)}`),
          text(`2. p_n  ${ch('e', ['a', 'i'], 1)}`),
          text(`3. f_sh  ${ch('i', ['a', 'e'], 2)}`),
          text(`4. d_sk  ${ch('e', ['a', 'i'], 1)}`),
        ],
        1,
      ),
      B(
        T.yesNo(4),
        [
          bon('K: Listen and read. Circle Yes or No.', 'M: I have a bike.', "F: There's a gate.", 'M: I like milk.', "F: It's a red bell."),
          text(`1. I have a bike.  ${yn(true)}`),
          text(`2. There's a girl.  ${yn(false)}`),
          text(`3. I like chips.  ${yn(false)}`),
          text(`4. It's a red bell.  ${yn(true)}`),
        ],
        1,
      ),
      B(T.lookMatch(5), [noi([tr('goat'), tr('duck'), tr('hair'), tr('apple')], ['a. hair', 'b. apple', 'c. goat', 'd. duck'], [2, 3, 0, 1])], 1),
      B(T.hoaThuong(6), [noi(['B', 'H', 'D', 'G'], ['g', 'd', 'b', 'h'], [2, 3, 1, 0])], 1),
      B(
        T.batDau(7),
        [
          text(`1. h: ${ch('head', ['goat', 'dog'], 0)}`),
          text(`2. g: ${ch('gate', ['cup', 'hand'], 1)}`),
          text(`3. c: ${ch('can', ['bell', 'milk'], 2)}`),
          text(`4. d: ${ch('desk', ['bag', 'hair'], 1)}`),
        ],
        1,
      ),
      B(
        T.vietCau(8),
        [text(`1. This is my b${dien('a')}g.`), text(`2. I like m${dien('i')}lk.`), text(`3. Touch your ${dien('h')}and.`), text(`4. This is a ${dien('d')}uck.`)],
        1,
      ),
      B(T.xep(9), [xepChu(1, 't / o / g / a', 'con dê', 'goat'), xepChu(2, 'l / e / b / l', 'cái chuông', 'bell'), xepChu(3, 's / h / i / f', 'con cá', 'fish'), xepChu(4, 'u / p / c', 'cái cốc', 'cup')], 1),
      B(
        T.khung(10),
        [
          hop(['Hi', 'like', 'red', "There's"]),
          text(`1. ${dien('Hi')}, I'm Nam.`),
          text(`2. I ${dien('like')} chips.`),
          text(`3. ${dien("There's|There is")} a horse.`),
          text(`4. It's a ${dien('red')} pencil.`),
        ],
        1,
      ),
    ],
  }),

  deTA({
    ...CUOI,
    so: 5,
    mota: 'Đề cuối học kì 1 Tiếng Anh 1 Global Success (Unit 1–8): nghe chọn tranh, nghe khoanh chữ cái đầu, nghe khoanh từ trong câu, nghe-đọc Yes/No; nối hai nửa câu, khoanh từ khác loại, nhìn tranh khoanh từ; điền chữ cái, sắp xếp chữ cái, chọn từ điền câu.',
    bai: [
      B(
        T.tick(1),
        [
          bon('K: Listen and tick.', 'F: I like chicken.', 'M: Touch your hair.', 'F: This is a door.', 'M: I have a book.'),
          ...chonTranh('1.', ['fish', 'cup', 'chicken'], 2),
          ...chonTranh('2.', ['hair', 'horse', 'goat'], 0),
          ...chonTranh('3.', ['desk', 'door', 'duck'], 1),
          ...chonTranh('4.', ['ball', 'bike', 'book'], 2),
        ],
        1,
      ),
      B(
        T.chuDau(2),
        [
          bon('K: Listen and circle the first letter.', 'F: Goat.', 'M: Horse.', 'F: Bag.', 'M: Dog.'),
          text(`1. ${ch('g', ['b', 'h'], 1)}`),
          text(`2. ${ch('h', ['g', 'd'], 0)}`),
          text(`3. ${ch('b', ['c', 'd'], 2)}`),
          text(`4. ${ch('d', ['b', 'c'], 0)}`),
        ],
        1,
      ),
      B(
        T.cau(3),
        [
          bon('K: Listen and circle.', "M: It's a red pencil.", "F: There's a girl.", 'M: I like milk.', 'F: Bye, Ben.'),
          text(`1. It's a red ${ch('pencil', ['pen'], 1)}.`),
          text(`2. There's a ${ch('girl', ['goat'], 0)}.`),
          text(`3. I like ${ch('milk', ['fish'], 0)}.`),
          text(`4. Bye, ${ch('Ben', ['Bill'], 1)}.`),
        ],
        1,
      ),
      B(
        T.yesNo(4),
        [
          bon('K: Listen and read. Circle Yes or No.', 'M: I have a cat.', 'F: Touch your hand.', 'M: I like chips.', 'F: This is my bag.'),
          text(`1. I have a car.  ${yn(false)}`),
          text(`2. Touch your hand.  ${yn(true)}`),
          text(`3. I like chips.  ${yn(true)}`),
          text(`4. This is my hat.  ${yn(false)}`),
        ],
        1,
      ),
      B(T.nuaCau(5), [noi(["1. Hi, I'm", '2. Touch your', "3. It's a red", '4. I like'], ['a. chips.', 'b. bell.', 'c. Nam.', 'd. head.'], [2, 3, 1, 0])], 1),
      B(
        T.khacLoai(6),
        [
          text(`1. ${ch('pen', ['cat', 'goat'], 2)}`),
          text(`2. ${ch('milk', ['hair', 'head'], 0)}`),
          text(`3. ${ch('chips', ['bell', 'pencil'], 1)}`),
          text(`4. ${ch('girl', ['desk', 'door'], 0)}`),
        ],
        1,
      ),
      B(
        T.lookCircle(7),
        [{ t: 'cards', cols: 4, items: [the('duck', ch('duck', ['dog'], 1)), the('apple', ch('apple', ['hat'], 0)), the('horse', ch('horse', ['head', 'hair'], 1)), the('cup', ch('cup', ['cat'], 1))] }],
        1,
      ),
      B(
        T.vietTranh(8),
        [{ t: 'cards', cols: 4, items: [the('fish', `f${dien('i')}sh`), the('desk', `d${dien('e')}sk`), the('cat', `c${dien('a')}t`), the('car', `${dien('c')}ar`)] }],
        1,
      ),
      B(T.xep(9), [xepChu(1, 't / h / a', 'cái mũ', 'hat'), xepChu(2, 'r / e / d', 'màu đỏ', 'red'), xepChu(3, 'a / n / h / d', 'bàn tay', 'hand'), xepChu(4, 't / a / e / g', 'cái cổng', 'gate')], 1),
      B(
        T.khung(10),
        [
          hop(['Bye', 'have', 'This', 'Touch']),
          text(`1. I ${dien('have')} a ball.`),
          text(`2. ${dien('This')} is a dog.`),
          text(`3. ${dien('Touch')} your hair.`),
          text(`4. ${dien('Bye')}, Mai.`),
        ],
        1,
      ),
    ],
  }),
];
