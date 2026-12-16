# Soát đề Tiếng Anh (vòng 2)

Đọc trước `scripts/ta-de/QUY-TAC-DE.md` (quy tắc soạn) — mọi quy tắc ở đó vẫn áp dụng.

## Xem đề dạng chữ kèm đáp án

```
npx tsx scripts/ta-de/in-de.ts tieng-anh-lop-3-cuoi-hk1-de-2
```

In lời nghe (🔊), tranh (🖼tên-ảnh), câu hỏi, và đáp án trong 【…】 (⟨…⟩ là các lựa chọn của ô bấm), ✔ là đáp án đúng của câu chọn A/B/C.

## Soát từng đề như giáo viên chấm — sửa thẳng vào file đề

1. **Đáp án sai / mơ hồ**: làm lại từng câu như học sinh. Câu có hai đáp án hợp lý, lời nghe không đủ để trả lời, đọc đoạn văn không suy ra được → sửa.
2. **Lời nghe khớp câu hỏi**: mọi thông tin hỏi phải nghe được rõ; giọng F/M khớp nhân vật (tên nữ → F, tên nam → M); câu nhiễu không làm câu hỏi thành hai nghĩa.
3. **Ngoài chương trình**: từ / mẫu câu / ngữ pháp chưa học tới kì đó của lớp đó (vd. thì quá khứ trước khi sách dạy) → thay bằng thứ sách đã dạy. Từ lớp dưới dùng làm nhiễu thì được.
4. **Tranh**: tên ảnh phải đúng nghĩa câu (tải URL ảnh trong `app/thi-lop-1/kho-tieng-anh/anh.json` về scratchpad, mở bằng Read khi nghi ngờ). Không đặt hai ảnh dễ lẫn trong một câu chọn. Đã biết: `notebook` giống hệt `book`; `head` gần như `face`; `worker` là công nhân quét đường; `chicken` là thịt gà sống (chỉ dùng cho nghĩa món ăn).
5. **Ô viết bị chấm quá chặt**: ô `dien('…')` của câu dài phải liệt kê đủ cách viết đúng phổ biến bằng `|` (I'm/I am, It's/It is, có/không có dấu chấm thì máy đã bỏ qua, số viết chữ/số). Câu tự do không có một đáp án → dùng `noi_hoi` (không chấm máy) thay vì `dien`.
6. **Lặp trong một đề**: cùng một câu nghe hay cùng một câu hỏi không xuất hiện ở hai bài của một đề; một từ không làm đáp án đúng quá 2 lần trong một đề.
7. **Chính tả, ngữ pháp tiếng Anh** của lời dẫn, đoạn văn, đáp án. Lời dẫn tiếng Việt (lớp 1–2) đúng nghĩa.
8. **Độ khó**: đề giữa kì nhẹ hơn cuối kì; các đề cùng kì tương đương nhau.

Giữ nguyên slug / ki / so, tổng 10 điểm, tên PART. Đổi lời nghe là bình thường (file nghe sẽ tạo lại sau).

## Kiểm tra trước khi xong

```
LOP=<n> npx tsx scripts/kiem-de-tieng-anh.ts
npx tsx scripts/tao-nghe-tieng-anh.ts
npx tsc --noEmit -p . 2>&1 | grep -v '^.next' | grep thi-lop
npx eslint app/thi-lop-<n>/de-tieng-anh*.ts
```

Không chạy tao-nghe, dev server, build; không git commit / stash / checkout; chỉ sửa file đề của mình.

## Báo cáo cuối (ngắn, tiếng Việt)

- Số câu đã sửa theo từng loại lỗi (1–8), kèm 3–5 ví dụ tiêu biểu "trước → sau" (slug, bài, câu).
- Chỗ còn nghi ngờ mà không tự quyết được.
