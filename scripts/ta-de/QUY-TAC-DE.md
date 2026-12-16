# Quy tắc soạn đề kiểm tra Tiếng Anh lớp 1–5 (sách Global Success)

Đề hiện ở `/thi-lop-N/{slug}`: làm trực tuyến (máy chấm), in A4, bản đáp án. **Chỉ làm đề cuối học kì** (đề giữa kì đã bỏ,
12/2026): mỗi lớp 5 đề cuối HK1 + 5 đề cuối HK2. Lớp 1 có thêm 10 đề ôn tập cuối HK1 (`on-tap-hk1`, chỉ đọc – viết)
theo đề cương của nhà trường, trong `app/thi-lop-1/de-tieng-anh-on-tap.ts`. Các mục nói về giữa kì bên dưới không còn dùng.

## File

- `app/thi-lop-N/de-tieng-anh-hk1.ts` (export `DE_TA_LN_HK1`) và `…-hk2.ts` (`DE_TA_LN_HK2`). Chỉ sửa file của mình.
- **MẪU CHUẨN: `app/thi-lop-3/de-tieng-anh-hk1.ts`** (đề 1 cuối HK1 lớp 3). Đọc kĩ rồi bắt chước cách dùng hàm.
- Hàm soạn ở `app/thi-lop-1/ta.ts`: `deTA`, `B`, `nghe`, `text`, `mc`, `chonTranh`, `ch`, `dien`, `ds`, `noi`, `xep`, `noi_hoi`, `anh`.
  Khối khác của khuôn (`cards`, `lines`, `row`…) xem `app/thi-lop-1/kieu.ts`. KHÔNG sửa `ta.ts`, `kieu.ts`, `PhieuThi.tsx`.
- Khung nội dung từng Unit (từ vựng, mẫu câu, âm): `/Users/macos/Nam/wt/api-tieng-anh/src/database/ta/lopN.ts`
  (lớp 2–5; chỉ ĐỌC, không sửa). Lớp 1 chưa có khung: tự lập từ sách (xem "Đối chiếu sách").

## Phạm vi kiến thức (chuẩn sách)

| Lớp | Học kì 1 | Giữa HK1 | Học kì 2 | Giữa HK2 |
|---|---|---|---|---|
| 1 | Unit (Starter nếu có) 1–8 | Unit 1–4 | Unit 9–16 | Unit 9–12 |
| 2 | Unit 1–8 | Unit 1–4 | Unit 9–16 | Unit 9–12 |
| 3, 4, 5 | Unit 1–10 | Unit 1–5 | Unit 11–20 | Unit 11–15 |

Chỉ dùng từ vựng, mẫu câu, âm của các Unit trong phạm vi đề (được dùng từ của các Unit TRƯỚC đó). Không dùng từ
ngoài sách. Câu hỏi, hội thoại, bài đọc TỰ SOẠN, không chép đề / bài đọc trên mạng hay trong sách.

### Đối chiếu sách (bắt buộc trước khi soạn)

Mở trang mục lục / từ vựng từng Unit của sách (vd. VietJack: "Từ vựng Tiếng Anh lớp N Global Success Unit X",
"Tiếng Anh lớp N Global Success Unit X Lesson 1/2/3"; 2048.vn; loigiaihay) để xác nhận TÊN UNIT, TỪ VỰNG và MẪU CÂU.
Khi khung `lopN.ts` lệch sách thì theo SÁCH, ghi lại chỗ lệch trong báo cáo cuối. Lớp 1–2 (sách dạy chữ cái / âm qua
từ khoá) phải đối chiếu chữ cái / âm của từng Unit.

## Cấu trúc đề (tổng 10 điểm, mỗi bài ghi điểm trong tiêu đề, vd. "3. Listen and circle. (1 point)")

- **Lớp 1–2** (20–25 phút): PART A. LISTENING ~4 điểm (nghe chọn tranh, nghe nối tranh–từ, nghe khoanh chữ / âm);
  PART B. READING (hoặc LOOK AND READ) ~3–4 điểm (nhìn tranh khoanh từ, nối tranh–từ, chọn chữ cái đầu);
  PART C. WRITING ~2–3 điểm (điền chữ cái còn thiếu theo tranh, viết từ). Phần nói tuỳ chọn. Hầu hết câu có tranh;
  câu ngắn 2–5 từ. Lời dẫn tiếng Anh ngắn kèm nghĩa tiếng Việt trong ngoặc cho phụ huynh, vd. "Listen and tick. (Nghe và đánh dấu)".
- **Lớp 3** (35 phút): như mẫu — LISTENING 4, READING 2, WRITING 2, SPEAKING 2 (cuối kì). Giữa kì không có phần nói:
  LISTENING 4, READING 3, WRITING 3.
- **Lớp 4–5** (40 phút): cuối kì LISTENING 3, READING 3, WRITING 2, SPEAKING 2; giữa kì LISTENING 4, READING 3, WRITING 3.
  Hội thoại 3–4 lượt, đoạn đọc 4–6 câu (lớp 5 có suy luận đơn giản), viết: hoàn thành câu theo gợi ý, sắp xếp câu,
  trả lời câu hỏi về bản thân (ô `dien` có nhiều đáp án 'a|b' nếu được).
- Tên phần: `phan` = { chỉ số bài: 'PART A. LISTENING (4 points)', … }. Mỗi bài thường 4 câu (0,25 điểm / câu) hoặc 5.
- Mỗi đề trong cùng kì phải KHÁC nhau thật (đổi câu, đổi tình huống, đổi dạng bài), không chỉ đổi thứ tự.

## Nghe

- `nghe('K: …', 'F: …', 'M: …')`: mỗi dòng MỘT người nói. K = người dẫn (đọc yêu cầu, "Number one."), F = nữ / bạn gái,
  M = nam / bạn trai. Chỉ tiếng Anh. Máy đọc phần sau dòng K đầu tiên 2 lần.
- Câu nghe phải đủ để chọn đúng MỘT đáp án; đáp án sai phải xuất hiện được trong ngữ cảnh (nhiễu hợp lí) nhưng sai rõ.
- Viết như người thật nói: ngắn, tự nhiên, dùng đúng mẫu câu của Unit. Tên nhân vật trong sách: Mai, Nam, Linh, Minh,
  Ben, Lucy, Mary, Bill, Tom… Không viết số bằng chữ số trong lời đọc (viết "nine", không "9").

## Tranh

- `anh('từ')` và `chonTranh(...)` CHỈ dùng từ có trong `app/thi-lop-1/kho-tieng-anh/anh.json` (kho /admin/vocabulary; đề dùng thẳng URL ảnh trên S3). Từ không có ảnh → dùng
  câu chữ. Tránh bộ tranh dễ nhầm (vd. library / classroom). Lớp 4–5 ít ảnh là bình thường.
- Admin gắn ảnh mới → `npx tsx scripts/ta-de/cap-nhat-kho-anh.ts`; tải ảnh về scratchpad mở bằng Read để chắc ảnh
  đúng nghĩa từ (ảnh sai nghĩa → đổi câu).

## Đáp án

- `mc(q, opts, dung)`, `chonTranh(q, tu, dung)`, `ch(dung, sai, viTri)`: tự đặt vị trí đáp án đúng sao cho trong MỖI ĐỀ
  A/B/C (D) gần đều nhau. Script báo lỗi khi >50% câu một đề cùng vị trí. `ds(true|false)`: trộn T và F.
- `dien('từ')`: máy chấm không phân biệt hoa thường, bỏ dấu câu cuối, coi ’ như '. Câu có nhiều cách viết đúng: 'I'm …|I am …'.
  Ô `dien` có nhiều đáp án phải nằm MỖI Ô MỘT DÒNG (mỗi `text`/`xep` một câu), không gộp hai ô như vậy cùng dòng.
- `noi(trai, phai, cap)`: cap[i] = vị trí bên phải nối với ô trái thứ i — xáo, không để 0,1,2,3.
- Mỗi câu chỉ MỘT đáp án đúng. Tự làm lại cả đề như học sinh sau khi soạn để bắt câu hai đáp án / sai đáp án.

## Kiểm tra (bắt buộc)

```
cd /Users/macos/Nam/hoccungbe
LOP=N npx tsx scripts/kiem-de-tieng-anh.ts      # phải in ✓ đề Tiếng Anh hợp lệ (cảnh báo "cần 5" của kì khác bình thường)
npx tsx scripts/tao-nghe-tieng-anh.ts        # đọc lời nghe mới / đã sửa → đưa mp3 lên S3
npx tsc --noEmit -p . 2>&1 | grep -v '^.next'   # không lỗi kiểu ở file của mình
npx eslint app/thi-lop-N/de-tieng-anh-hkX.ts
```

KHÔNG chạy scripts/tao-nghe-tieng-anh.ts (làm tập trung sau), không chạy dev server / build, không commit, không sửa
file của người khác, không ghi database.

## Báo cáo cuối

Số đề đã soạn theo kì; tên Unit + nguồn đã đối chiếu; chỗ khung lopN.ts lệch sách; câu nào còn băn khoăn.
