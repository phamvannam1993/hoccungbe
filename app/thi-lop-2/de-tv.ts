// Tiếng Việt lớp 2 (Kết nối tri thức) — 5 đề giữa học kì I và 5 đề cuối học kì I. Nội dung tự soạn (không chép sách,
// đề in hay tài liệu nào): bài đọc, câu hỏi, bài nghe viết đều viết mới; chỉ giữ khuôn đề quen thuộc (đọc hiểu → luyện từ
// và câu → nghe viết → viết đoạn). Đọc thành tiếng, nghe viết, viết đoạn văn và câu trả lời tự do: hiện trên tờ đề để
// người lớn chấm, máy không chấm.

import type { RawBai, RawBlock, RawPhieu } from '../thi-lop-1/kieu';

const mc = (q: string, opts: string[], ans: string): RawBlock => ({ t: 'mc', q, opts, ans, cols: opts.some((o) => o.length > 22) ? 1 : opts.some((o) => o.length > 12) ? 2 : Math.min(opts.length, 4) });
const B = (title: string, blocks: RawBlock[]): RawBai => ({ title, blocks });
const tuDo = (title: string, dong = 2): RawBai => ({ title, diem: 0, blocks: [{ t: 'viet', dong }] });
const ln = (items: string[], cols = 1): RawBlock => ({ t: 'lines', cols, items });
const gach = (cau: string, ...dung: string[]): RawBlock => ({ t: 'gach', cau, dung });
const noi = (a: string[], b: string[], dung: number[]): RawBlock => ({ t: 'match', layout: 'cols', top: a.map((text) => ({ text })), bottom: b.map((text) => ({ text })), pairs: dung, topShape: 'box', bottomShape: 'box' });
/** Ô chọn dấu câu */
const dau = (d: string, opts = ['.', '?', '!']) => `[[T:${d}/${opts.join('|')}]]`;
const PHAY = (co: boolean) => `[[T:${co ? ',' : '(không)'}/,|(không)]]`;

const DOC_TIENG: RawBai = { title: 'I. Đọc thành tiếng — giáo viên / phụ huynh nghe bé đọc', diem: 0, blocks: [{ t: 'text', italic: true, text: 'Bé đọc một đoạn trong các bài tập đọc và trả lời một số câu hỏi về nội dung đoạn vừa đọc.' }] };
const baiDoc = (ten: string, noiDung: string, tacGia?: string): RawBai => ({
  title: 'II. Đọc hiểu — Đọc thầm văn bản sau:',
  diem: 0,
  blocks: [{ t: 'text', text: ten, center: true }, { t: 'text', text: noiDung }, ...(tacGia ? [{ t: 'text' as const, italic: true, text: `(${tacGia})` }] : [])],
});
const viet = (ten: string, doan: string, deVan: string): RawBai[] => [
  { title: '1. Nghe viết — người lớn đọc cho bé viết', diem: 0, blocks: [{ t: 'text', text: ten, center: true }, { t: 'viet', dong: Math.max(3, Math.ceil(doan.length / 80) + 1), mau: doan }] },
  tuDo(`2. ${deVan}`, 4),
];

const de = (loai: 'giua-ki' | 'cuoi-ki', n: number, desc: string, doc: RawBai, cau: RawBai[], vietB: RawBai[]): RawPhieu => ({
  slug: `tieng-viet-lop-2-${loai === 'giua-ki' ? 'giua-ki-1' : 'cuoi-ki-1'}-de-${n}`,
  title: `${loai === 'giua-ki' ? 'Đề thi giữa học kì 1' : 'Đề thi cuối học kì 1'} – Tiếng Việt lớp 2 – Đề ${n}`,
  description: desc,
  mon: 'tieng-viet',
  kieu: 'giua-ki',
  head: [`ĐỀ THI ${loai === 'giua-ki' ? 'GIỮA' : 'CUỐI'} HỌC KÌ I – Đề số ${n}`, 'Môn: Tiếng Việt - Lớp 2', ' 2'],
  thoiGian: 60,
  phan: { 0: 'A. KIỂM TRA ĐỌC', [2 + cau.length]: 'B. KIỂM TRA VIẾT' },
  bai: [DOC_TIENG, doc, ...cau, ...vietB],
});

/* ───────────── Giữa học kì I ───────────── */

const GK: RawPhieu[] = [
  de('giua-ki', 1, 'Đọc bài thơ "Bạn thân", điền dấu câu, kiểu câu Ai là gì, tìm từ chỉ hoạt động – cảm xúc – đặc điểm.',
    baiDoc('Bạn thân', 'Sáng nào cũng thế\nTớ đợi đầu ngõ\nCậu chạy tới nơi\nTóc còn rối bù.\nTrời mưa chung ô\nTrời nắng chung mũ\nBài nào khó quá\nHai đứa cùng dò.\nHôm cậu bị ốm\nLớp như vắng nắng\nTớ chép bài sẵn\nĐợi cậu đi học.'),
    [
      B('Câu 1. Mỗi sáng, bạn nhỏ đợi bạn mình ở đâu?', [mc('', ['Ở cổng trường', 'Ở đầu ngõ', 'Ở nhà bạn', 'Ở sân bóng'], 'Ở đầu ngõ')]),
      B('Câu 2. Khi trời mưa, hai bạn làm gì?', [mc('', ['Chạy thật nhanh về nhà.', 'Ở nhà không đi học.', 'Che chung một chiếc ô.', 'Đứng trú mưa dưới gốc cây.'], 'Che chung một chiếc ô.')]),
      tuDo('Câu 3. Theo em, thế nào là một người bạn tốt?'),
      B('Câu 4. Khi bạn bị ốm, bạn nhỏ đã làm gì?', [mc('', ['Đến nhà bạn chơi cả ngày.', 'Chép bài sẵn, đợi bạn đi học.', 'Mua quà tặng bạn.', 'Nghỉ học cùng bạn.'], 'Chép bài sẵn, đợi bạn đi học.')]),
      B('Câu 5. Em hãy điền dấu câu thích hợp vào chỗ trống dưới đây:', [ln([`a) Minh và Khoa ngồi cùng bàn ${dau('.')}`, `b) Cậu ơi, mình cùng chơi đá cầu nhé ${dau('!')}`, `c) Cậu có mang bút màu không ${dau('?')}`])]),
      B('Câu 6. Câu nào dưới đây thuộc kiểu câu Ai (cái gì, con gì) là gì?', [mc('', ['Bạn Hoa tưới cây trong lớp.', 'Cả lớp em hát rất to.', 'Bố đóng cho em một giá sách.', 'Quyển truyện này là quà sinh nhật của em.'], 'Quyển truyện này là quà sinh nhật của em.')]),
      tuDo('Câu 7. Tìm trong bài đọc và ghi lại mỗi cột 3 từ: Từ chỉ hoạt động · Từ chỉ cảm xúc · Từ chỉ đặc điểm', 3),
    ],
    viet('Góc học tập của em', 'Góc học tập của em đặt cạnh cửa sổ. Trên bàn có lọ bút, chồng sách và chiếc đèn nhỏ màu xanh. Mỗi tối, em ngồi đây làm bài. Gió từ ngoài vườn thổi vào mát rượi.', 'Em hãy viết 4 - 5 câu về thầy cô giáo của em.'),
  ),
  de('giua-ki', 2, 'Đọc "Chiếc khăn len của Bông", từ chỉ sự vật, gạch chân từ chỉ hoạt động, dấu hỏi – ngã, điền ng/gh.',
    baiDoc('Chiếc khăn len của Bông', 'Bông thích nhiều thứ nhưng làm việc gì cũng nhanh chán. Tô màu được nửa bức tranh, Bông đã bỏ đó để đi gấp máy bay. Gấp chưa xong, Bông lại chạy ra vườn tưới cây.\nMùa đông đến, bà hứa đan cho Bông một chiếc khăn len màu đỏ. Hôm sau, Bông chạy sang đòi khăn. Bà đưa ra một chiếc khăn mới đan được một nửa, còn vướng cả que đan. Bông phụng phịu:\n- Khăn ngắn thế này thì cháu quàng sao được ạ?\nBà mỉm cười:\n- Đúng thế cháu ạ. Việc gì làm dở dang cũng chẳng dùng được. Muốn có kết quả, cháu phải làm cho xong.\nTừ hôm ấy, Bông cố gắng làm xong việc này rồi mới sang việc khác.'),
    [
      B('Câu 1. Bông là người như thế nào?', [mc('', ['Bông là một cô bé lười biếng.', 'Bông thích nhiều thứ nhưng làm việc gì cũng nhanh chán.', 'Bông là một cô bé rất kiên nhẫn.', 'Bông chỉ thích ngồi một chỗ.'], 'Bông thích nhiều thứ nhưng làm việc gì cũng nhanh chán.')]),
      B('Câu 2. Bà đưa cho Bông chiếc khăn như thế nào?', [mc('', ['Chiếc khăn len đã đan xong.', 'Chiếc khăn mới đan được một nửa.', 'Chiếc khăn màu xanh rất dài.', 'Chiếc khăn bà mua ở chợ.'], 'Chiếc khăn mới đan được một nửa.')]),
      B('Câu 3. Câu chuyện khuyên em điều gì?', [mc('', ['Làm việc gì cũng phải làm cho xong.', 'Trẻ em phải biết đan khăn len.', 'Chỉ nên làm những việc mình thích.', 'Nên làm nhiều việc cùng một lúc.'], 'Làm việc gì cũng phải làm cho xong.')]),
      B('Câu 4. Từ nào dưới đây là từ chỉ sự vật?', [mc('', ['Khăn len', 'Đỏ', 'Đan', 'Phụng phịu'], 'Khăn len')]),
      B('Câu 5. Gạch chân dưới các từ ngữ chỉ hoạt động trong câu dưới đây:', [gach('a) Bông tô màu, gấp máy bay rồi chạy ra vườn tưới cây.', 'tô', 'gấp', 'chạy', 'tưới'), gach('b) Bà ngồi bên cửa sổ đan khăn cho cháu.', 'ngồi', 'đan')]),
      B('Câu 6. Điền dấu hỏi hoặc dấu ngã trên chữ in đậm: “Mèo con ngủ trưa”', [ln([`Chú mèo ng${'[[T:ủ/ủ,ũ]]'} trên ghế`, `Đuôi cuộn tròn như v${'[[T:õng/ỏng,õng]]'}`, `Mơ thấy con cá nh${'[[T:ỏ/ỏ,õ]]'}`, `Miệng cười t${'[[T:ủm/ủm,ũm]]'} tỉm.`])]),
      B('Câu 7. Em hãy điền từ có chứa "ng" / "gh" thích hợp vào chỗ trống (ngủ, ghế, ngọt):', [ln(['Mẹ đặt bé [[w:ngủ]] trên chiếc [[w:ghế]] dài. Bé nằm im, miệng cười [[w:ngọt]] ngào.'])]),
    ],
    viet('Cây bàng sân trường', 'Cây bàng ở góc sân trường em đã già lắm. Mùa hè, tán lá xanh như chiếc ô khổng lồ. Mùa đông, lá bàng chuyển sang màu đỏ rồi rụng dần. Giờ ra chơi, chúng em hay ngồi dưới gốc bàng đọc truyện.', 'Em hãy viết 2 - 3 câu tự giới thiệu về bản thân.'),
  ),
  de('giua-ki', 3, 'Đọc "Ban nhạc chai lọ", điền dấu chấm – chấm hỏi, ghép từ ngữ thành câu nêu đặc điểm, câu nêu hoạt động.',
    baiDoc('Ban nhạc chai lọ', 'Lớp 2B chuẩn bị tiết mục cho buổi văn nghệ nhưng trường chỉ còn một cây đàn. Tùng nghĩ mãi rồi reo lên:\n- Mình làm đàn bằng chai đi!\nTùng xếp tám chiếc chai thủy tinh thành hàng, rót nước vào mỗi chai một ít, chai sau nhiều hơn chai trước. Cậu lấy chiếc thìa gõ nhẹ. Mỗi chai kêu một tiếng khác nhau, trong veo như tiếng chuông.\nCả nhóm tập suốt một tuần. Hôm biểu diễn, tiếng đàn chai vang lên, cả trường vỗ tay rộn rã. Cô giáo khen Tùng biết nghĩ ra cách hay từ những đồ vật bình thường.'),
    [
      B('Câu 1. Vì sao lớp 2B phải nghĩ cách làm đàn?', [mc('', ['Vì trường chỉ còn một cây đàn.', 'Vì cả lớp không thích hát.', 'Vì cô giáo muốn mua đàn mới.'], 'Vì trường chỉ còn một cây đàn.')]),
      B('Câu 2. Tùng làm đàn bằng gì?', [mc('', ['Bằng những chiếc hộp giấy.', 'Bằng những chiếc chai thủy tinh đựng nước.', 'Bằng những ống tre.'], 'Bằng những chiếc chai thủy tinh đựng nước.')]),
      B('Câu 3. Vì sao mỗi chai kêu một tiếng khác nhau?', [mc('', ['Vì mỗi chai có một màu khác nhau.', 'Vì mỗi chai đựng lượng nước khác nhau.', 'Vì Tùng gõ bằng nhiều chiếc thìa khác nhau.'], 'Vì mỗi chai đựng lượng nước khác nhau.')]),
      B('Câu 4. Cô giáo khen Tùng điều gì?', [mc('', ['Tùng hát hay nhất lớp.', 'Tùng biết nghĩ ra cách hay từ những đồ vật bình thường.', 'Tùng chạy nhanh nhất trường.'], 'Tùng biết nghĩ ra cách hay từ những đồ vật bình thường.')]),
      tuDo('Câu 5. Em có suy nghĩ gì về bạn Tùng?'),
      B('Câu 6. Điền dấu chấm hoặc dấu chấm hỏi vào chỗ trống:', [ln([`a. Tùng là học sinh lớp 2B ${dau('.', ['.', '?'])}`, `b. Bạn đã nghe đàn chai bao giờ chưa ${dau('?', ['.', '?'])}`, `c. Tiếng đàn chai trong veo như tiếng chuông ${dau('.', ['.', '?'])}`])]),
      tuDo('Câu 7. Ghép các từ ngữ: Đàn gà con · Mái tóc của bà · chạy theo mẹ · kiếm mồi · ngoài vườn · bạc trắng · mềm như tơ để tạo thành: a. 1 câu nêu đặc điểm. b. 1 câu nêu hoạt động.'),
    ],
    viet('Giờ ra chơi', 'Tiếng trống vừa dứt, sân trường đã rộn ràng. Nhóm bạn nữ chơi nhảy dây dưới gốc phượng. Mấy bạn nam chuyền cầu thoăn thoắt. Tiếng cười nói vang khắp sân.', 'Em hãy viết đoạn văn (5 – 6 câu) kể lại một câu chuyện đã đọc, đã nghe mà em thích.'),
  ),
  de('giua-ki', 4, 'Đọc "Chiếc bình hoa của lớp", điền dấu chấm – chấm hỏi, nối thành câu nêu đặc điểm.',
    baiDoc('Chiếc bình hoa của lớp', 'Giờ ra chơi, Gấu Con và Nhím Nâu ở lại lớp lau bàn. Gấu Con vừa lau vừa đùa, khuỷu tay quệt phải chiếc bình hoa trên bàn cô. Choang! Bình hoa vỡ tan. Gấu Con sợ quá, đứng im không nói được gì.\nCô giáo Sơn Ca bước vào, hỏi:\n- Ai làm vỡ bình hoa thế các con?\nNhím Nâu thấy bạn run run liền nói:\n- Thưa cô, bình hoa bị rơi khi chúng con lau bàn ạ.\nCô dặn hai bạn nhặt mảnh vỡ cẩn thận, kẻo đứt tay.\nTối hôm ấy, Gấu Con kể với bố. Bố bảo: “Con làm sai thì nên tự nhận lỗi, đừng để bạn phải chịu thay.” Sáng hôm sau, Gấu Con đến bên cô, lí nhí: “Thưa cô, chính con làm vỡ bình hoa ạ.” Cô xoa đầu Gấu Con, khen con trung thực. Cô còn giao cho Gấu Con và Nhím Nâu cùng chọn một chiếc bình mới cho lớp. Từ đó, hai bạn càng thân nhau hơn.'),
    [
      B('Câu 1. Gấu Con và Nhím Nâu ở lại lớp làm gì?', [mc('', ['Hai bạn ở lại đọc truyện.', 'Hai bạn ở lại lau bàn.', 'Hai bạn ở lại tưới cây.'], 'Hai bạn ở lại lau bàn.')]),
      B('Câu 2. Vì sao Gấu Con đứng im không nói được gì?', [mc('', ['Vì Gấu Con bị đau tay.', 'Vì Gấu Con sợ khi làm vỡ bình hoa.', 'Vì Gấu Con mệt.'], 'Vì Gấu Con sợ khi làm vỡ bình hoa.')]),
      B('Câu 3. Khi cô giáo hỏi, Nhím Nâu đã làm gì?', [mc('', ['Nhím Nâu chỉ tay vào Gấu Con.', 'Nhím Nâu nói đỡ cho bạn.', 'Nhím Nâu chạy ra sân chơi.'], 'Nhím Nâu nói đỡ cho bạn.')]),
      B('Câu 4. Ai khuyên Gấu Con tự nhận lỗi?', [mc('', ['Bố của Gấu Con.', 'Nhím Nâu.', 'Cô giáo Sơn Ca.'], 'Bố của Gấu Con.')]),
      tuDo('Câu 5. Vì sao cô giáo khen Gấu Con?'),
      B('Câu 6. Điền dấu chấm hoặc dấu chấm hỏi vào chỗ trống:', [ln([`Chiều tối, Ếch Con ngồi trên lá sen nhìn trời ${dau('.', ['.', '?'])} Cá Rô ngoi lên hỏi:`, `- Ếch ơi, cậu ngồi đây làm gì thế ${dau('?', ['.', '?'])}`, `- Tớ đợi ông trăng lên ${dau('.', ['.', '?'])}`, `- Ông trăng có xuống ao chơi không ${dau('?', ['.', '?'])}`, '- Có chứ, ông trăng soi xuống mặt ao cả đêm đấy!'])]),
      B('Câu 7. Nối từ ngữ ở cột A với từ ngữ ở cột B để được câu nêu đặc điểm.', [noi(['Khu vườn của ông', 'Đôi mắt của mèo', 'Dòng sông quê em'], ['hiền hòa, uốn lượn.', 'tròn xoe, long lanh.', 'xanh mát, nhiều cây trái.'], [2, 1, 0])]),
    ],
    viet('Lớp học mới', 'Năm nay, lớp em được chuyển lên tầng hai. Cửa sổ lớp nhìn ra hàng cây xanh. Bàn ghế mới thơm mùi gỗ. Bảng đen sáng bóng. Em thấy yêu lớp học của mình quá!', 'Em hãy viết đoạn văn (3 – 4 câu) tả chiếc cặp / ba lô của em.'),
  ),
  de('giua-ki', 5, 'Đọc "Đàn voi trong rừng", gạch chân từ chỉ sự vật, điền s/x, nối thành câu nêu đặc điểm.',
    baiDoc('Đàn voi trong rừng', 'Đàn voi sống ở khu rừng gần con suối lớn. Ngày nắng, cả đàn kéo nhau xuống suối tắm. Chúng hút nước bằng vòi rồi phun lên lưng nhau mát rượi.\nVoi đầu đàn là một bà voi già. Bà nhớ rất rõ đường đi tới những nơi có nhiều cỏ non và nước sạch. Khi trời hạn, bà dẫn cả đàn đi thật xa để tìm nước.\nVoi con đi giữa đàn, được voi mẹ và các cô voi che chở. Lúc qua chỗ suối sâu, voi mẹ lấy vòi đỡ voi con. Gặp thú dữ, cả đàn đứng sát nhau, quây voi con vào giữa.'),
    [
      B('Câu 1. Đàn voi sống ở đâu?', [mc('', ['Ở khu rừng gần con suối lớn.', 'Ở trên núi tuyết.', 'Ở ngoài biển.'], 'Ở khu rừng gần con suối lớn.')]),
      B('Câu 2. Voi đầu đàn là ai?', [mc('', ['Một chú voi con.', 'Một bà voi già.', 'Một chú voi khỏe nhất.'], 'Một bà voi già.')]),
      B('Câu 3. Khi trời hạn, voi đầu đàn làm gì?', [mc('', ['Cho cả đàn nằm nghỉ.', 'Dẫn cả đàn đi thật xa để tìm nước.', 'Đuổi voi con đi.'], 'Dẫn cả đàn đi thật xa để tìm nước.')]),
      B('Câu 4. Gặp thú dữ, đàn voi bảo vệ voi con như thế nào?', [mc('', ['Cả đàn bỏ chạy.', 'Cả đàn đứng sát nhau, quây voi con vào giữa.', 'Voi con trốn vào hang.'], 'Cả đàn đứng sát nhau, quây voi con vào giữa.')]),
      B('Câu 5. Gạch chân các từ ngữ chỉ sự vật trong đoạn thơ sau:', [gach('Mặt trời lên đỏ ối', 'mặt trời'), gach('Đánh thức cả vườn rau', 'vườn rau'), gach('Bắp cải xòe lá hứng', 'bắp cải', 'lá'), gach('Giọt sương sáng long lanh', 'giọt sương')]),
      B('Câu 6. Điền s hoặc x vào chỗ trống:', [ln(['Mùa [[T:x/s,x]]uân hoa nở khắp vườn', 'Chim [[T:s/s,x]]ẻ ríu rít trên cành [[T:x/s,x]]anh', 'Dòng [[T:s/s,x]]ông lấp lánh nắng mai.'])]),
      B('Câu 7. Nối từ ngữ ở cột A với từ ngữ ở cột B để được câu nêu đặc điểm.', [noi(['Đôi má của bé', 'Con đường làng', 'Tiếng chim hót'], ['trong trẻo.', 'hồng hào.', 'quanh co.'], [1, 2, 0])]),
    ],
    viet('Bữa trưa bán trú', 'Trưa nay, lớp em ăn cơm ở trường. Cô chia cho mỗi bạn một khay cơm có thịt, rau và canh. Các bạn ngồi ngay ngắn, ăn gọn gàng. Ăn xong, chúng em xếp khay vào đúng chỗ.', 'Em hãy viết đoạn văn (5 - 6 câu) giới thiệu về một đồ chơi mà em yêu thích.'),
  ),
];

/* ───────────── Cuối học kì I ───────────── */

const CK: RawPhieu[] = [
  de('cuoi-ki', 1, 'Đọc "Cậu bé Lương Thế Vinh", từ chỉ hoạt động, điền dấu chấm – chấm hỏi, từ chỉ đặc điểm.',
    baiDoc('Cậu bé Lương Thế Vinh', 'Ngày nhỏ, Lương Thế Vinh nổi tiếng khắp vùng là người sáng dạ.\nMột buổi chiều, Vinh cùng các bạn chơi dưới gốc đa đầu làng. Bỗng một bà cụ gánh bưởi đi ngang, vấp phải rễ cây nên ngã. Mấy quả bưởi lăn xuống cái hố bên đường. Hố sâu, tay không với tới. Vinh nghĩ một lát rồi rủ các bạn ra ao múc nước, đổ dần xuống hố. Nước càng đầy, bưởi càng nổi lên cao, chẳng mấy chốc đã ở ngay miệng hố.\nLớn lên, Lương Thế Vinh đỗ Trạng nguyên năm 23 tuổi. Vì ông giỏi tính toán, người đời gọi ông là “Trạng Lường”.'),
    [
      B('Câu 1. Ngày nhỏ, Lương Thế Vinh nổi tiếng là người như thế nào?', [mc('', ['Rất ngoan.', 'Rất nghịch.', 'Sáng dạ.', 'Chậm chạp.'], 'Sáng dạ.')]),
      B('Câu 2. Lương Thế Vinh được gọi là gì?', [mc('', ['Ông Lương', 'Trạng Lường', 'Thầy giáo', 'Thầy thuốc'], 'Trạng Lường')]),
      B('Câu 3. Vinh đã làm gì để lấy bưởi lên?', [mc('', ['Nhảy xuống hố lấy lên.', 'Lấy gậy khều bưởi.', 'Đổ nước vào hố để bưởi nổi lên.', 'Chạy đi gọi người lớn.'], 'Đổ nước vào hố để bưởi nổi lên.')]),
      B('Câu 4. Vì sao bà cụ bị ngã?', [mc('', ['Vì bà vấp phải rễ cây.', 'Vì trời mưa, đường trơn.', 'Vì gánh bưởi quá nặng.', 'Vì các bạn xô vào bà.'], 'Vì bà vấp phải rễ cây.')]),
      B('Câu 5. Lương Thế Vinh được gọi là “Trạng Lường” vì?', [ln(['Vì ông rất giỏi [[w:tính toán|~tính toán]].'])]),
      B('Câu 6. Từ ngữ chỉ hoạt động trong câu “Mấy quả bưởi lăn xuống cái hố bên đường.” là:', [mc('', ['quả bưởi', 'đường', 'cái hố', 'lăn'], 'lăn')]),
      B('Câu 7. Điền dấu chấm, chấm hỏi vào ô trống thích hợp.', [ln([`Anh: - Em đang vẽ gì thế ${dau('?', ['.', '?'])}`, `Em: - Em đang vẽ ngôi nhà của bà ${dau('.', ['.', '?'])}`])]),
      tuDo('Câu 8. Viết 2 từ ngữ chỉ đặc điểm.', 1),
    ],
    viet('Chiếc đồng hồ báo thức', 'Trên bàn học của em có một chiếc đồng hồ báo thức màu cam. Mặt đồng hồ tròn, có hai chiếc kim chạy đều. Sáng nào nó cũng reo vang gọi em dậy đi học. Em coi đồng hồ như một người bạn nhỏ.', 'Viết đoạn văn từ 3 - 4 câu kể một việc người thân đã làm cho em.'),
  ),
  de('cuoi-ki', 2, 'Đọc "Sáng sớm ở bản", kiểu câu, gạch chân từ chỉ đặc điểm, sắp xếp từ thành câu.',
    baiDoc('Sáng sớm ở bản', 'Trời còn mờ sương, cả bản vẫn im lìm trong giấc ngủ. Bỗng chú gà trống nhà ai cất tiếng gáy ò ó o thật to. Ngay sau đó, khắp các nếp nhà sàn, tiếng gà gáy vang lên rộn rã. Trên cành cây trước sân, bầy chim chích chòe lích chích gọi nhau. Dưới khe, tiếng suối chảy róc rách không ngừng.\nBản đã thức dậy. Khói bếp bay lên trên mái nhà. Ngoài ruộng bậc thang, các cô các bác vác cuốc ra đồng, vừa đi vừa nói cười rôm rả.'),
    [
      B('Câu 1. Dòng nào dưới đây nêu đúng tên các con vật được nhắc đến trong bài?', [mc('', ['Gà trống, chim chích chòe', 'Gà mái, chim sẻ', 'Gà trống, chim cuốc', 'Vịt, chim chích chòe'], 'Gà trống, chim chích chòe')]),
      B('Câu 2. Tiếng suối được tả bằng từ nào?', [mc('', ['Rộn rã', 'Róc rách', 'Lích chích', 'Rôm rả'], 'Róc rách')]),
      B('Câu 3. Bài đọc chủ yếu tả điều gì?', [mc('', ['Hình ảnh và âm thanh lúc bản thức dậy.', 'Một buổi chợ phiên ở bản.', 'Cảnh mưa bão trên núi.', 'Buổi tối ở bản.'], 'Hình ảnh và âm thanh lúc bản thức dậy.')]),
      B('Câu 4. Bài đọc trên tả khoảng thời gian nào trong ngày?', [mc('', ['Buổi chiều', 'Buổi trưa', 'Buổi đêm', 'Buổi sáng sớm'], 'Buổi sáng sớm')]),
      tuDo('Câu 5. Nội dung bài đọc nói về điều gì?'),
      B('Câu 6. Câu “Bé Lan cười khanh khách vì được bố bế.” thuộc kiểu câu nào?', [mc('', ['Câu giới thiệu.', 'Câu nêu đặc điểm.', 'Câu nêu hoạt động.', 'Không thuộc kiểu câu nào.'], 'Câu nêu hoạt động.')]),
      B('Câu 7. Gạch chân dưới từ chỉ đặc điểm có trong câu sau:', [gach('Ở xóm nhỏ có một cụ già hiền hậu, cụ có một khu vườn rộng.', 'nhỏ', 'hiền hậu', 'rộng')]),
      tuDo('Câu 8. Sắp xếp các từ dưới đây thành 2 câu khác nhau và viết lại cho đúng: đôi mắt / em bé / tròn xoe / và / đen láy'),
    ],
    viet('Chú chim sâu', 'Chú chim sâu nhỏ xíu, chỉ bằng ngón tay cái. Bộ lông chú màu xanh lục pha vàng. Chú nhảy nhót trên cành cam, tìm bắt sâu rất giỏi. Ông em bảo chim sâu là bạn của nhà nông.', 'Viết đoạn văn từ 4 - 5 câu giới thiệu một đồ dùng học tập của em.'),
  ),
  de('cuoi-ki', 3, 'Đọc "Chú lính cứu hỏa", đặt dấu phẩy, gạch chân từ chỉ đặc điểm, đặt câu nêu hoạt động.',
    baiDoc('Chú lính cứu hỏa', 'Chiều qua, một ngôi nhà cuối phố bỗng bốc khói đen nghịt. Mọi người hốt hoảng gọi nhau. Chỉ ít phút sau, tiếng còi xe cứu hỏa đã vang lên. Các chú lính cứu hỏa nhảy xuống xe, kéo vòi nước, dựng thang thật nhanh. Một chú trèo lên tầng hai, bế ra một em bé đang khóc. Mặt chú lấm lem khói bụi, áo ướt sũng nước. Chú vẫn mỉm cười, dỗ em bé nín rồi trao em cho mẹ. Đám cháy được dập tắt. Ai nấy đều vỗ tay cảm ơn các chú.'),
    [
      B('Câu 1. Bài đọc kể về chuyện gì?', [mc('', ['Một trận bão lớn.', 'Một ngôi nhà bị cháy và các chú lính cứu hỏa đến dập lửa.', 'Một trận lũ làm ngập phố.', 'Một buổi các chú tập luyện.'], 'Một ngôi nhà bị cháy và các chú lính cứu hỏa đến dập lửa.')]),
      B('Câu 2. Các chú lính cứu hỏa làm việc như thế nào?', [mc('', ['Nhanh nhẹn: kéo vòi nước, dựng thang thật nhanh.', 'Chậm rãi, từ tốn.', 'Đứng nhìn từ xa.', 'Chờ trời mưa xuống.'], 'Nhanh nhẹn: kéo vòi nước, dựng thang thật nhanh.')]),
      B('Câu 3. Chú lính cứu hỏa bế em bé ra được tả như thế nào?', [mc('', ['Mặt lấm lem khói bụi, áo ướt sũng nước nhưng vẫn mỉm cười.', 'Quần áo sạch sẽ, thơm tho.', 'Mặt mày cau có, khó chịu.', 'Ngồi nghỉ, không nói gì.'], 'Mặt lấm lem khói bụi, áo ướt sũng nước nhưng vẫn mỉm cười.')]),
      B('Câu 4. Khi đám cháy được dập tắt, mọi người đã làm gì?', [mc('', ['Bỏ về nhà', 'Vỗ tay cảm ơn các chú', 'Khóc to', 'Gọi thêm xe'], 'Vỗ tay cảm ơn các chú')]),
      tuDo('Câu 5. Qua bài đọc, em có cảm nhận gì về những người lính cứu hỏa?'),
      B('Câu 6. Em hãy đặt dấu phẩy vào vị trí thích hợp (bấm ô để chọn “,” hoặc “(không)”):', [ln([`a) Mèo ${PHAY(true)} chó ${PHAY(true)} gà ${PHAY(false)} và vịt đều là vật nuôi trong nhà em.`, `b) Mưa rơi xuống mái nhà ${PHAY(true)} xuống khu vườn ${PHAY(false)} và xuống cả con đường nhỏ.`])]),
      B('Câu 7. Gạch chân dưới từ chỉ đặc điểm có trong câu sau:', [gach('Chiếc diều của em có thân tre nhẹ, đuôi dài và cánh giấy đỏ tươi.', 'nhẹ', 'dài', 'đỏ tươi')]),
      tuDo('Câu 8. Hãy đặt một câu nêu hoạt động em giúp đỡ người khác.', 1),
    ],
    viet('Bác bảo vệ trường em', 'Bác bảo vệ trường em tóc đã điểm bạc. Sáng nào bác cũng mở cổng thật sớm. Bác hay nhắc chúng em đi chậm, kẻo ngã. Cả trường ai cũng quý bác.', 'Viết đoạn văn từ 4 - 5 câu về một bạn ở trường em.'),
  ),
  de('cuoi-ki', 4, 'Đọc "Bông hồng trong công viên", từ trái nghĩa, từ chỉ đặc điểm, điền dấu chấm – dấu phẩy.',
    baiDoc('Bông hồng trong công viên', 'Trong công viên có một khóm hoa hồng nở rất đẹp. Bi đi qua, thấy thích liền với tay định ngắt một bông. Bỗng Bi nghe một giọng nói khe khẽ:\n- Bạn nhỏ ơi, bạn định làm gì thế?\nBi giật mình nhìn quanh, chỉ thấy bông hồng đang rung rinh trước gió.\n- Mình muốn mang bạn về nhà. – Bi nói.\n- Nếu bạn ngắt mình, chỉ chiều nay là mình héo. Để mình ở đây, ngày nào bạn cũng được ngắm, các bạn khác cũng được ngắm nữa.\nBi đỏ mặt, rụt tay lại:\n- Mình xin lỗi. Mình sẽ không ngắt hoa nữa.\nTừ hôm đó, chiều nào Bi cũng ra công viên, ngồi ngắm khóm hồng và tưới nước cho hoa.'),
    [
      B('Câu 1. Bi định làm gì với bông hồng?', [mc('', ['Tưới nước cho hoa', 'Ngắt bông hoa mang về nhà', 'Chụp ảnh bông hoa'], 'Ngắt bông hoa mang về nhà')]),
      B('Câu 2. Bông hồng đã làm gì để Bi hiểu ra?', [mc('', ['Bông hồng kêu khóc ầm ĩ.', 'Bông hồng nhẹ nhàng trò chuyện cho Bi hiểu.', 'Bông hồng giơ gai đâm Bi.'], 'Bông hồng nhẹ nhàng trò chuyện cho Bi hiểu.')]),
      B('Câu 3. Từ nào trái nghĩa với từ “héo”?', [mc('', ['Héo', 'Tươi', 'Đỏ'], 'Tươi')]),
      tuDo('Câu 4. Câu chuyện muốn khuyên chúng ta điều gì?'),
      B('Câu 5. Trong câu “Khóm hoa hồng rực rỡ”, từ rực rỡ thuộc từ chỉ gì?', [mc('', ['Từ chỉ đặc điểm', 'Từ chỉ sự vật', 'Từ chỉ hoạt động, trạng thái'], 'Từ chỉ đặc điểm')]),
      B('Câu 6. Điền dấu chấm hoặc dấu phẩy vào chỗ trống:', [ln([`Một buổi chiều mát ${dau(',', [',', '.'])} Bi ra công viên ngồi bên khóm hồng ${dau('.', [',', '.'])} Bi tưới nước cho hoa ${dau('.', [',', '.'])}`])]),
      B('Câu 7. Viết từ trái nghĩa với mỗi từ sau:', [ln(['a. Cao – [[w:thấp]]', 'b. Nóng – [[w:lạnh]]', 'c. Nhanh – [[w:chậm]]', 'd. Mới – [[w:cũ]]'], 2)]),
      tuDo('Câu 8. Đặt 1 câu để nói về bạn Bi trong bài.', 1),
    ],
    viet('Đêm trăng', 'Đêm nay trăng tròn và sáng lắm. Ánh trăng rải vàng khắp sân. Gió thổi nhè nhẹ, hàng cau khẽ đung đưa. Em ngồi bên bà, nghe bà kể chuyện cổ tích.', 'Viết một đoạn văn ngắn (từ 3 – 5 câu) kể về gia đình em.'),
  ),
  de('cuoi-ki', 5, 'Đọc "Đàn sẻ và chú sẻ nhỏ", gạch từ không cùng nhóm, điền dấu câu, chọn từ chỉ thời gian.',
    baiDoc('Đàn sẻ và chú sẻ nhỏ', 'Một đàn sẻ đang mổ thóc trên sân phơi thì có một chú sẻ nhỏ sà xuống. Cánh chú bị xước, lông dính đầy nước mưa. Chú khẽ hỏi:\n- Các bạn ơi, cho mình ăn với nhé!\nCả đàn ríu rít:\n- Bạn cứ ăn đi, ở đây nhiều thóc lắm!\nMột chú sẻ còn nhặt những hạt thóc mẩy nhất đặt trước mặt bạn. Sẻ nhỏ ăn no, đứng sưởi nắng cùng cả đàn cho khô cánh.\nLúc ấy, bác sáo già trên cành cau nhìn xuống, gật gù:\n- Các cháu biết giúp bạn, giỏi lắm!\nCả đàn sẻ vui sướng, hót vang cả sân.'),
    [
      B('Câu 1. Chú sẻ nhỏ gặp chuyện gì?', [mc('', ['Bị lạc mất mẹ', 'Cánh bị xước, lông dính đầy nước mưa', 'Bị đau mắt không nhìn thấy đường'], 'Cánh bị xước, lông dính đầy nước mưa')]),
      B('Câu 2. Đàn sẻ đã làm gì để giúp sẻ nhỏ?', [mc('', ['Đưa sẻ nhỏ về tổ', 'Mời bạn ăn thóc, nhặt hạt mẩy cho bạn', 'Đuổi sẻ nhỏ đi chỗ khác'], 'Mời bạn ăn thóc, nhặt hạt mẩy cho bạn')]),
      B('Câu 3. Bác sáo già đã nói gì với đàn sẻ?', [mc('', ['Bác khen đàn sẻ biết giúp bạn.', 'Bác bảo đàn sẻ bay đi chỗ khác.', 'Bác khuyên đàn sẻ để dành thóc.'], 'Bác khen đàn sẻ biết giúp bạn.')]),
      tuDo('Câu 4. Câu chuyện muốn khuyên chúng ta điều gì?'),
      B('Câu 5. Gạch dưới từ ngữ không thuộc nhóm trong dãy từ sau:', [gach('a. Cặp sách, bút chì, thước kẻ, nhảy dây.', 'nhảy dây'), gach('b. Đọc, viết, chăm chỉ, vẽ.', 'chăm chỉ'), gach('c. Hiền lành, bác sĩ, vui vẻ, thông minh.', 'bác sĩ')]),
      B('Câu 6. Điền dấu phẩy, dấu chấm hỏi hoặc dấu chấm vào chỗ trống. “Mèo rửa mặt”', [ln([`Trong giờ Tiếng Việt ${dau(',', [',', '?', '.'])} cô hỏi Bin:`, `- Con có biết vì sao mèo hay rửa mặt không ${dau('?', [',', '?', '.'])}`, 'Bin trả lời:', `- Thưa cô ${dau(',', [',', '?', '.'])} vì mèo sắp đi học ${dau('.', [',', '?', '.'])} Đi học thì phải sạch sẽ ạ ${dau('.', [',', '?', '.'])}`])]),
      B('Câu 7. Chọn từ ngữ thích hợp điền vào chỗ chấm: (tháng Giêng, hạ, tháng Chạp)', [ln(['a. Mùa hè còn được gọi là mùa [[T:hạ/tháng Giêng,hạ,tháng Chạp]]', 'b. Tháng đầu tiên của năm âm lịch được gọi là [[T:tháng Giêng/tháng Giêng,hạ,tháng Chạp]]', 'c. Tháng cuối cùng của năm âm lịch được gọi là [[T:tháng Chạp/tháng Giêng,hạ,tháng Chạp]]'])]),
      tuDo('Câu 8. Em đã làm gì giúp đỡ khi bạn gặp khó khăn?'),
    ],
    viet('Chim sơn ca tập hót', 'Mỗi sáng, chim sơn ca bay lên thật cao để tập hót. Sơn ca lắng nghe tiếng gió, tiếng suối rồi hót theo. Ngày nào cũng tập, giọng hót của sơn ca ngày càng trong trẻo. Cả khu rừng đều thích nghe sơn ca hát.', 'Viết một đoạn văn ngắn (từ 3 – 5 câu) kể về một giờ ra chơi.'),
  ),
];

export const DE_TV_L2: RawPhieu[] = [...GK, ...CK];
