// Lời giới thiệu cho các trang trò chơi / công cụ (dùng bởi components/seo/GioiThieuTrang).
// Viết theo đúng cách trang đó hoạt động; sửa trò chơi thì sửa lời ở đây cho khớp.

export interface GioiThieu {
  tieuDe: string;
  moDau: string[];
  cachChoi: string[];
  beHoc: string[];
  goiY: string[];
}

export const GIOI_THIEU = {
  'nghe-chon-hinh': {
    tieuDe: 'Nghe chọn hình là gì?',
    moDau: [
      'Nghe chọn hình là trò luyện nghe tiếng Anh dành cho học sinh lớp 1 đến lớp 5. Máy đọc một từ tiếng Anh, bé nhìn bốn hình và chọn hình đúng với từ vừa nghe. Bé không cần biết đọc chữ vẫn chơi được, nên trò này hợp cả với các bạn mới làm quen tiếng Anh.',
      'Từ vựng được chia sẵn theo lớp, bám theo các chủ đề quen thuộc trong sách giáo khoa: đồ dùng học tập, con vật, màu sắc, đồ ăn, gia đình, trường lớp. Bé chọn đúng lớp của mình để nhận từ vừa sức.',
    ],
    cachChoi: [
      'Chọn lớp của bé.',
      'Bấm nút loa để nghe từ. Nghe chưa rõ thì bấm nghe chậm.',
      'Chọn một trong bốn hình. Chọn sai, trang đọc nghĩa của từ để bé nhớ rồi chơi tiếp.',
    ],
    beHoc: [
      'Nhận ra âm của từ tiếng Anh mà không dựa vào mặt chữ, đúng với cách trẻ học nghe tự nhiên.',
      'Nối âm thanh với hình ảnh, giúp nhớ từ lâu hơn học thuộc lòng.',
      'Quen dạng bài “Listen and tick” thường gặp trong đề kiểm tra tiếng Anh tiểu học.',
    ],
    goiY: [
      'Mỗi lần chơi 5–10 phút là đủ, chơi đều mỗi ngày tốt hơn chơi dồn một lần.',
      'Sau khi chơi, hỏi bé lại vài từ vừa gặp và chỉ đồ vật thật trong nhà.',
      'Khi bé đã đúng gần hết, chuyển sang trò Nghe đoán từ để luyện cả cách viết.',
    ],
  },
  'nghe-doan-tu': {
    tieuDe: 'Nghe đoán từ là gì?',
    moDau: [
      'Nghe đoán từ giúp bé nối ba thứ với nhau: hình ảnh, âm thanh và cách viết của một từ tiếng Anh. Bé nhìn hình, nghe máy đọc từ, rồi chọn đúng cách viết trong bốn lựa chọn có chữ gần giống nhau.',
      'Vì các lựa chọn chỉ khác nhau một vài chữ cái, bé phải nghe kỹ và nhìn kỹ mới chọn đúng. Đây là bước tiếp theo sau khi bé đã nhận ra từ qua hình.',
    ],
    cachChoi: [
      'Chọn lớp của bé để nhận bộ từ vựng phù hợp.',
      'Nhìn hình và bấm loa để nghe từ, có thể nghe chậm.',
      'Chọn cách viết đúng. Chọn sai thì trang đọc nghĩa và cho bé xem từ đúng.',
    ],
    beHoc: [
      'Ghi nhớ mặt chữ của từ vựng, chuẩn bị cho bài chính tả và điền từ.',
      'Phân biệt các từ dễ nhầm vì chỉ khác một chữ cái.',
      'Liên hệ cách phát âm với cách viết, nền tảng của phonics.',
    ],
    goiY: [
      'Cho bé đọc to từ đúng sau mỗi câu để luyện cả nói.',
      'Từ nào bé hay sai, bố mẹ viết ra giấy và cho bé chép lại ba lần.',
      'Kết hợp với trang Từ vựng tiếng Anh theo chủ đề để ôn trọn bộ từ.',
    ],
  },
  'nghe-nhanh': {
    tieuDe: 'Nghe nhanh 60 giây là gì?',
    moDau: [
      'Nghe nhanh 60 giây là trò luyện phản xạ nghe tiếng Anh. Trong một phút, bé nghe càng nhiều từ và chọn đúng hình càng nhanh càng tốt. Đúng liền ba câu thì được nhân đôi điểm, nên bé vừa phải nhanh vừa phải chắc.',
      'Trò này hợp với những bạn đã quen từ vựng và muốn nghe nhanh hơn, giống tốc độ thật trong bài nghe trên lớp và trong các sân chơi tiếng Anh.',
    ],
    cachChoi: [
      'Chọn lớp, bấm bắt đầu để đồng hồ chạy 60 giây.',
      'Nghe từ và chọn hình đúng ngay khi nghe xong.',
      'Đúng liền 3 câu thì điểm được nhân đôi; hết giờ, xem tổng điểm và thử phá kỷ lục.',
    ],
    beHoc: [
      'Nghe hiểu từ vựng ở tốc độ nhanh, không cần dịch sang tiếng Việt trong đầu.',
      'Rèn tập trung trong thời gian ngắn.',
      'Tự tin hơn khi làm phần nghe có tính giờ.',
    ],
    goiY: [
      'Nếu bé sai nhiều, quay lại trò Nghe chọn hình (không tính giờ) để ôn từ trước.',
      'Ghi lại điểm mỗi ngày để bé thấy mình tiến bộ.',
      'Không nên chơi quá 3–4 lượt liền; nghỉ giữa các lượt để bé không mệt.',
    ],
  },
  'nghe-truyen': {
    tieuDe: 'Nghe truyện tiếng Anh là gì?',
    moDau: [
      'Đây là các truyện tiếng Anh ngắn chia theo lớp 1 đến lớp 5, mỗi truyện kèm câu hỏi đọc hiểu. Chữ của truyện được che đi để bé thật sự nghe, không nhìn chữ mà đoán. Bé được nghe bao nhiêu lần cũng được rồi mới trả lời.',
      'Truyện dùng từ vựng và mẫu câu đúng trình độ từng lớp, nội dung gần gũi với trẻ: gia đình, bạn bè, trường học, con vật, những việc hằng ngày.',
    ],
    cachChoi: [
      'Chọn lớp và chọn một truyện.',
      'Bấm nghe truyện, nghe lại bao nhiêu lần cũng được.',
      'Trả lời các câu hỏi về truyện; ở phần trả lời, chữ tiếng Anh và bản dịch hiện ra để bé đối chiếu.',
    ],
    beHoc: [
      'Nghe hiểu cả đoạn, không chỉ từng từ riêng lẻ.',
      'Nắm ý chính và chi tiết: ai, ở đâu, làm gì.',
      'Quen dạng bài nghe đoạn văn ngắn và trả lời câu hỏi trong đề kiểm tra.',
    ],
    goiY: [
      'Lần đầu cho bé nghe mà chưa xem câu hỏi; lần hai mới xem câu hỏi rồi nghe lại.',
      'Sau khi mở chữ, cho bé đọc to truyện cùng giọng đọc mẫu.',
      'Hỏi bé kể lại truyện bằng tiếng Việt để kiểm tra bé hiểu thật.',
    ],
  },
  'noi-am-van': {
    tieuDe: 'Game nối âm vần dạy bé điều gì?',
    moDau: [
      'Nối âm vần là trò tập đọc tiếng Việt cho bé lớp 1. Mỗi ván có bốn hình và bốn thẻ chữ, bé nối mỗi hình với chữ đúng. Bốn từ trong một ván đều bắt đầu cùng một âm, nên bé phải đọc hết phần vần mới nối trúng, không đoán được chỉ nhờ chữ cái đầu.',
      'Mỗi thẻ chữ có gợi ý đánh vần và nút nghe đọc, bé chưa đọc được thì bấm nghe rồi đánh vần theo.',
    ],
    cachChoi: [
      'Nhìn bốn hình và bốn thẻ chữ.',
      'Bấm nghe hoặc xem gợi ý đánh vần nếu cần.',
      'Nối từng hình với thẻ chữ đúng; nối xong cả bốn là sang ván mới.',
    ],
    beHoc: [
      'Đọc trọn tiếng gồm âm đầu và vần, theo cách đánh vần của sách Tiếng Việt 1.',
      'Phân biệt các vần dễ nhầm như an/ang, at/ac, ôi/ơi.',
      'Hiểu nghĩa từ nhờ gắn với hình.',
    ],
    goiY: [
      'Khuyến khích bé đánh vần thành tiếng trước khi bấm nghe.',
      'Vần nào bé hay nhầm, mở trang Vòng tròn âm vần để ôn riêng vần đó.',
      'Chơi khoảng 5 ván mỗi lần để bé không chán.',
    ],
  },
  'trieu-phu-nhi': {
    tieuDe: 'Ai Là Triệu Phú Nhí chơi thế nào?',
    moDau: [
      'Ai Là Triệu Phú Nhí là game đố vui kiến thức cho học sinh lớp 1 đến lớp 5, mô phỏng không khí một gameshow: bé trả lời đúng để leo lên 15 mốc thưởng. Câu hỏi lấy từ ngân hàng câu luyện kỹ năng của Bé Hay Học, theo đúng chương trình từng lớp.',
      'Ngoài chế độ leo thang, game có thử thách 60 giây và thử thách Boss. Sau mỗi ván, bé và bố mẹ xem được phân tích: bé mạnh ở mảng nào, mảng nào cần ôn thêm.',
    ],
    cachChoi: [
      'Chọn lớp và chế độ chơi.',
      'Đọc câu hỏi và chọn một trong bốn đáp án; khi khó, dùng quyền trợ giúp.',
      'Trả lời sai thì ván dừng lại, bé giữ được mốc an toàn gần nhất (câu 5 hoặc câu 10); xem phân tích năng lực sau ván.',
    ],
    beHoc: [
      'Ôn kiến thức Toán, Tiếng Việt, Tiếng Anh và hiểu biết chung theo lớp.',
      'Rèn đọc kỹ đề và suy nghĩ trước khi chọn.',
      'Biết dùng quyền trợ giúp đúng lúc, tập cân nhắc khi chưa chắc chắn.',
    ],
    goiY: [
      'Chơi cùng con và cùng bàn trước khi chọn đáp án khó.',
      'Dựa vào phần phân tích sau ván để chọn bài ôn tiếp theo.',
      'Dùng chế độ 60 giây khi bé đã quen, để luyện phản xạ.',
    ],
  },
  'vuon-mam': {
    tieuDe: 'Vườn Mầm dành cho ai?',
    moDau: [
      'Vườn Mầm là khu học cho bé mẫu giáo 3–6 tuổi (lớp Mầm, Chồi, Lá). Bé ở tuổi này chưa đọc được chữ, nên mọi câu hỏi đều được đọc to; bé trả lời bằng cách chạm hình, kéo đồ vật vào giỏ để đếm, hoặc tô theo nét.',
      'Mỗi ngày bé có 3 trò ngắn, vừa với khả năng tập trung của trẻ mẫu giáo. Hoàn thành trò, bé nhận sticker dán vào sổ. Góc bố mẹ cho biết con đã chơi gì và tiến bộ ra sao.',
    ],
    cachChoi: [
      'Chọn lớp Mầm, Chồi hoặc Lá cho bé.',
      'Bé nghe câu hỏi được đọc to và trả lời bằng cách chạm, kéo thả hoặc tô.',
      'Xong 3 trò trong ngày, bé nhận sticker; bố mẹ xem tiến độ ở góc bố mẹ.',
    ],
    beHoc: [
      'Đếm, nhận biết số lượng, so sánh nhiều – ít.',
      'Nhận biết màu sắc, hình dạng, con vật, đồ vật quen thuộc.',
      'Làm quen chữ cái và tập tô nét, chuẩn bị vào lớp 1.',
    ],
    goiY: [
      'Ngồi cạnh con ở những lần đầu để hướng dẫn cách chạm và kéo.',
      'Mỗi ngày chỉ nên 10–15 phút trước màn hình với trẻ mẫu giáo.',
      'Sau khi chơi, cho bé đếm đồ vật thật hoặc tìm màu trong nhà để nhớ lâu.',
    ],
  },
  'on-thi': {
    tieuDe: 'Ôn thi theo vòng giúp gì cho bé?',
    moDau: [
      'Trang này giúp bé ôn thi các sân chơi trực tuyến phổ biến ở tiểu học như Toán qua mạng, Trạng Nguyên Tiếng Việt và IOE tiếng Anh. Câu hỏi được soạn đúng các dạng thường gặp ở từng sân chơi, chia thành nhiều vòng khó dần, có tính giờ như khi thi thật.',
      'Bé đạt đủ điểm ở một vòng mới mở vòng tiếp theo, nên luôn được luyện vừa sức rồi tăng dần độ khó.',
    ],
    cachChoi: [
      'Chọn môn và lớp của bé.',
      'Làm từng vòng trong thời gian cho phép.',
      'Xem kết quả, ôn lại câu sai rồi chuyển sang vòng khó hơn.',
    ],
    beHoc: [
      'Quen các dạng câu đặc trưng của từng sân chơi.',
      'Rèn làm bài nhanh và chính xác khi có giới hạn thời gian.',
      'Củng cố kiến thức trên lớp qua các câu nâng cao.',
    ],
    goiY: [
      'Ôn đều mỗi ngày một vòng trong vài tuần trước kỳ thi.',
      'Câu nào sai, bố mẹ cùng con xem lại cách làm thay vì chỉ xem đáp án.',
      'Đừng gây áp lực điểm số; mục tiêu là bé tự tin và thích thú.',
    ],
  },
  'lich-cua-be': {
    tieuDe: 'Học các ngày trong tuần với tờ lịch',
    moDau: [
      'Trang Lịch của bé đi cùng bài “Các ngày trong tuần lễ” của Toán lớp 1. Bé xem một tờ lịch tuần trực quan, biết một tuần có 7 ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy và Chủ nhật.',
      'Từ hôm nay, bé tập trả lời ngày mai và hôm qua là thứ mấy, đếm xem còn mấy ngày nữa đến cuối tuần hay đến sinh nhật.',
    ],
    cachChoi: [
      'Xem tờ lịch và tìm hôm nay là thứ mấy.',
      'Trả lời câu hỏi về ngày mai, hôm qua, hai ngày nữa.',
      'Đếm ngày trên lịch để giải các bài toán ngắn.',
    ],
    beHoc: [
      'Thuộc thứ tự các ngày trong tuần.',
      'Hiểu các khái niệm hôm qua, hôm nay, ngày mai.',
      'Đọc lịch và đếm ngày, chuẩn bị cho bài xem lịch tháng ở lớp 2 và lớp 3.',
    ],
    goiY: [
      'Treo một tờ lịch ở nhà và cho bé gạch ngày mỗi tối.',
      'Hỏi bé: “Thứ mấy con đi học bơi? Còn mấy ngày nữa?”.',
      'Học tiếp trang Xem đồng hồ để bé nắm trọn phần thời gian.',
    ],
  },
  'cham-doc': {
    tieuDe: 'Chấm đọc tiếng Việt hoạt động thế nào?',
    moDau: [
      'Chấm đọc giúp bé luyện đọc to tiếng Việt tại nhà. Bé đọc một bài tập đọc vào micro, Hổ Con nghe và tô màu từng tiếng: tiếng đọc rõ được tô một màu, tiếng cần đọc lại được đánh dấu để bé thấy ngay chỗ cần sửa.',
      'Bố mẹ không cần ngồi dò từng chữ mà vẫn biết con đọc vấp ở đâu.',
    ],
    cachChoi: [
      'Chọn bài tập đọc và cho phép trình duyệt dùng micro.',
      'Bé đọc to cả bài.',
      'Xem các tiếng được tô màu, đọc lại những tiếng được đánh dấu.',
    ],
    beHoc: [
      'Đọc to, rõ từng tiếng, đúng dấu thanh.',
      'Tự nhận ra lỗi đọc của mình và sửa ngay.',
      'Đọc trôi chảy hơn sau mỗi lần luyện.',
    ],
    goiY: [
      'Chọn chỗ yên tĩnh để máy nghe rõ giọng bé.',
      'Khen những tiếng con đọc đúng trước, rồi mới luyện lại tiếng sai.',
      'Máy chỉ hỗ trợ; bố mẹ nên thỉnh thoảng nghe con đọc trực tiếp.',
    ],
  },
  'gia-su': {
    tieuDe: 'Gia sư Hổ Con gợi ý thế nào?',
    moDau: [
      'Gia sư Hổ Con giúp bé tự làm các phép tính đặt cột dọc. Khi bé làm sai, Hổ Con không đưa ra đáp án mà gợi ý từng bước theo đúng cột: hàng đơn vị trước, nhớ sang hàng chục, rồi đến hàng trăm.',
      'Cách gợi ý này giống thầy cô hướng dẫn trên lớp: bé hiểu vì sao sai và tự sửa, thay vì chép đáp án.',
    ],
    cachChoi: [
      'Bé làm phép tính trong khung đặt tính.',
      'Nếu sai, bấm xem gợi ý để Hổ Con chỉ bước cần làm lại.',
      'Làm lại đến khi đúng, rồi sang phép tính mới.',
    ],
    beHoc: [
      'Đặt tính thẳng cột và tính theo đúng thứ tự.',
      'Hiểu cách nhớ khi cộng và mượn khi trừ.',
      'Thói quen tự kiểm tra lại bài.',
    ],
    goiY: [
      'Để bé tự đọc gợi ý trước, chỉ giúp khi con thật sự bí.',
      'Kết hợp với trang Đặt tính rồi tính để luyện thêm nhiều dạng.',
      'Ghi lại lỗi con hay gặp, chẳng hạn quên nhớ, để nhắc ở bài sau.',
    ],
  },
  'tap-trung': {
    tieuDe: 'Phiên tập trung 10 phút là gì?',
    moDau: [
      'Đây là ba trò luyện chú ý ngắn cho trẻ tiểu học: tìm số theo thứ tự trên bảng số, nghe và làm theo lệnh, tìm hình khác biệt. Mỗi phiên hẹn giờ 5–10 phút, vừa đủ để bé tập trung mà không mệt.',
      'Trang ghi lại thời gian và kết quả từng lần, để bố mẹ theo dõi bé tập trung được bao lâu và có tiến bộ qua các tuần hay không.',
    ],
    cachChoi: [
      'Bấm bắt đầu phiên.',
      'Bé lần lượt chơi ba trò: bảng số, nghe lệnh, tìm hình khác.',
      'Xem kết quả cuối phiên và so với những lần trước.',
    ],
    beHoc: [
      'Giữ chú ý liên tục trong một khoảng thời gian.',
      'Nghe hiểu và làm theo chỉ dẫn nhiều bước.',
      'Quan sát chi tiết và phản xạ nhanh.',
    ],
    goiY: [
      'Chọn một khung giờ cố định mỗi ngày, ví dụ trước giờ làm bài tập.',
      'Tắt tivi và đồ chơi xung quanh khi bé chơi.',
      'So sánh kết quả theo tuần, không theo từng ngày, vì trẻ có ngày mệt.',
    ],
  },
  'so-chu-viet': {
    tieuDe: 'So chữ viết với ô li giúp gì?',
    moDau: [
      'Công cụ này giúp bố mẹ kiểm tra chữ viết của con. Bố mẹ chụp một trang vở, khớp lưới ô li lên ảnh, trang sẽ vẽ các mốc chiều cao chữ theo mẫu chữ tiểu học để thấy chữ nào cao quá, thấp quá hoặc chưa đúng dòng kẻ.',
      'Ảnh được xử lý ngay trên máy của bố mẹ, không gửi lên máy chủ; phù hợp cho việc theo dõi chữ viết của con theo từng tuần.',
    ],
    cachChoi: [
      'Chụp thẳng trang vở có chữ của bé.',
      'Kéo lưới ô li cho khớp với dòng kẻ trên ảnh.',
      'Xem các mốc chiều cao và tìm những chữ cần luyện lại.',
    ],
    beHoc: [
      'Viết đúng chiều cao chữ: chữ cao 2,5 ô li, chữ cao 1 ô li…',
      'Đặt chữ đúng dòng kẻ, khoảng cách đều.',
      'Tự nhận ra chữ mình viết chưa đúng mẫu.',
    ],
    goiY: [
      'Chụp ảnh nơi đủ sáng, giữ máy song song với trang vở.',
      'Mỗi lần chỉ chọn 2–3 chữ để con luyện lại, đừng sửa tất cả cùng lúc.',
      'In phiếu ở trang Luyện viết chữ đẹp để con tập đúng chữ còn yếu.',
    ],
  },
} satisfies Record<string, GioiThieu>;
