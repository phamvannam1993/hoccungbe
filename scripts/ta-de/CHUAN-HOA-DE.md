# Chuẩn hoá khuôn đề Tiếng Anh cuối học kì lớp 2–5 theo đề thật (vòng 3)

Mục tiêu: đề của mình phải giống đề kiểm tra cuối HK1 / cuối HK2 mà các trường thực sự dùng cho sách Global Success
(Kết nối tri thức) — cùng dạng bài, số câu, cách chia điểm, thời gian, có/không phần nói — nhưng câu hỏi là CỦA MÌNH.

## Bước 1 — Tra đề thật (ghi nguồn)

Tìm ít nhất 6–8 đề cuối HK1 và 6–8 đề cuối HK2 của đúng lớp, sách Global Success, năm 2023–2026, trên nhiều trang:
vietjack.com (vd. "Đề thi Tiếng Anh lớp N Global Success học kì 1"), loigiaihay.com, hoc247.net, thuvienhoclieu.com,
vndoc.com, tailieu.vn, hoatieu.vn, toploigiai.vn. Ưu tiên đề có ma trận / bảng đặc tả, đề của Phòng GD, đề "theo
Thông tư 27". Với mỗi đề ghi: URL, số phần, tên từng bài (Listen and tick…), số câu mỗi bài, điểm mỗi câu, thời gian,
có phần Speaking không (và tính điểm thế nào), tỉ lệ mức độ (nhận biết / thông hiểu / vận dụng) nếu có.

Rút ra KHUÔN CHUẨN cho cuối HK1 và cuối HK2: cấu trúc phổ biến nhất (đa số đề dùng), ghi rõ khi các nguồn khác nhau.

## Bước 2 — Soạn lại đề theo khuôn

- Sửa thẳng `app/thi-lop-N/de-tieng-anh-hk1.ts` (5 đề `cuoi-hk1`) và `…-hk2.ts` (5 đề `cuoi-hk2`). Giữ slug / ki / so.
  Chú thích đầu file: ghi khuôn chuẩn đã rút ra + danh sách URL đề tham khảo; giữ phần danh sách Unit đã đối chiếu sách.
- Dạng bài, thứ tự, số câu, điểm, thời gian, tên PART theo khuôn chuẩn. Tổng vẫn 10 điểm (nếu đề thật tách phần nói
  chấm riêng, hãy quy về 10 như cách đa số đề làm và ghi lại trong báo cáo).
- KHÔNG chép nguyên câu / đoạn văn / bài nghe của đề trên mạng: viết câu mới cùng dạng, đúng từ vựng và mẫu câu sách.
- Nội dung đã soát kĩ ở vòng trước — giữ lại câu tốt khi hợp khuôn mới, đừng làm hỏng: vẫn áp dụng mọi quy tắc trong
  `scripts/ta-de/QUY-TAC-DE.md` và 8 mục soát trong `scripts/ta-de/SOAT-DE.md` (đáp án không mơ hồ, đúng phạm vi kì,
  giọng F/M khớp tên, không lặp trong đề, ô viết liệt kê đủ cách đúng, ảnh chỉ lấy từ kho `app/thi-lop-1/kho-tieng-anh/anh.json`).
- Dạng bài đề thật dùng tranh mà kho không có ảnh → chuyển sang dạng chữ tương đương, ghi lại trong báo cáo.
- Nếu khuôn cần một kiểu khối mà khuôn tờ đề chưa có, dùng khối gần nhất trong `app/thi-lop-1/kieu.ts` / `ta.ts`;
  KHÔNG sửa `ta.ts`, `kieu.ts`, `PhieuThi.tsx` — ghi đề xuất vào báo cáo.

## Kiểm tra (sạch trước khi xong)

```
LOP=N npx tsx scripts/kiem-de-tieng-anh.ts      # hết cảnh báo của lớp mình
npx tsx scripts/tao-nghe-tieng-anh.ts
npx tsc --noEmit -p . 2>&1 | grep -v '^.next' | grep thi-lop
npx eslint app/thi-lop-N/de-tieng-anh*.ts
npx tsx scripts/ta-de/in-de.ts tieng-anh-lop-N-cuoi-hk1-de-1   # in kèm đáp án, tự làm lại như học sinh
```
Bộ kiểm hiện đòi đủ PART LISTENING / READING / WRITING (+ SPEAKING cho đề cuối lớp 3–5) trong tên phần. Nếu khuôn chuẩn
khác (vd. gộp "READING AND WRITING"), ghi rõ trong báo cáo, đặt tên phần sao cho vẫn chứa các từ đó.

Không chạy tao-nghe / dev / build, không git, chỉ sửa 2 file đề của lớp mình.

## Báo cáo cuối (tiếng Việt, ngắn)

1. Bảng khuôn chuẩn cuối HK1 và cuối HK2: từng PART → từng bài (dạng, số câu, điểm), thời gian, phần nói; kèm 6–8 URL mỗi kì.
2. So với đề cũ của mình: đã đổi gì.
3. Chỗ còn băn khoăn (ảnh thiếu, khối tờ đề chưa có, nguồn mâu thuẫn).
