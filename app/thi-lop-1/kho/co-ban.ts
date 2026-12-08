// Kho nội dung cơ bản cho đề Tiếng Việt 1, học kì 1 — nội dung tự soạn (không chép sách, đề in hay tài liệu nào).
// Trước đây nằm trong ../de-tv-ck1-luyen.ts; nay tách ra để mọi bộ đề Tiếng Việt lớp 1 dùng chung qua ./index.ts.
// Chỉ dùng âm, vần học kì 1 (tránh oa, oe, uy, uê, oai, uyên… của học kì 2).

/** Ô gõ chữ: nhiều đáp án ngăn bằng "|", "~x" = chứa x (đáp án đầu là đáp án hiện khi sai) */
const w = (...ans: string[]) => `[[w:${ans.join('|')}]]`;

/* ───────────── KHO NỘI DUNG ───────────── */

/** Bài đọc thành tiếng: tên, nội dung (thơ: các dòng ngăn bằng \n), câu hỏi miệng. */
export type Doc = { ten: string; noi: string; hoi: string };
export const KHO_DOC: Doc[] = [
  { ten: 'Chú mèo mướp', noi: 'Nhà em có chú mèo mướp. Lông nó mềm và ấm. Mắt nó tròn, xanh biếc. Ban ngày, mèo nằm sưởi nắng bên thềm. Đêm đến, mèo đi rình bắt chuột. Sáng ra, mèo lại dụi đầu vào chân em, kêu meo meo.', hoi: 'Đêm đến, chú mèo mướp làm gì?' },
  { ten: 'Buổi sáng ở trường', noi: 'Sáng nay, em đến lớp thật sớm. Sân trường rợp bóng cây bàng. Các bạn nhỏ chơi nhảy dây, đá cầu. Tiếng trống vang lên. Cả lớp xếp hàng ngay ngắn rồi vào lớp. Cô giáo mỉm cười chào các em.', hoi: 'Khi tiếng trống vang lên, cả lớp làm gì?' },
  { ten: 'Đi chợ Tết', noi: 'Gần Tết, mẹ dắt Lan đi chợ. Chợ đông nghịt người. Hàng bánh chưng xếp cao. Hàng dưa hấu đỏ au. Mẹ mua cho Lan một chiếc áo mới màu hồng. Lan vui lắm, cứ ngắm mãi chiếc áo.', hoi: 'Đi chợ Tết, mẹ mua cho Lan thứ gì?' },
  { ten: 'Mưa', noi: 'Lộp độp mưa rơi\nTrên mái nhà em\nLá cây bên thềm\nXanh tươi mơn mởn.', hoi: 'Mưa rơi lộp độp ở đâu?' },
  { ten: 'Gà mẹ và đàn con', noi: 'Gà mẹ dẫn đàn con ra vườn. Gà mẹ bới đất tìm mồi. Thấy con sâu, gà mẹ cục cục gọi con. Đàn gà con chạy lại, kêu chiếp chiếp. Trời tối, gà con rúc vào cánh mẹ ngủ ngon.', hoi: 'Thấy con sâu, gà mẹ làm gì?' },
  { ten: 'Bé tưới cây', noi: 'Sáng nào bé cũng\nXách bình tưới cây\nCây cười, lá vẫy\nCảm ơn bé đây.', hoi: 'Sáng nào bé cũng làm gì?' },
  { ten: 'Ông của em', noi: 'Ông em đã già. Tóc ông bạc trắng. Chiều chiều, ông ngồi đọc báo bên cửa sổ. Ông dạy em viết chữ, đọc thơ cho em nghe. Em yêu ông lắm. Em hứa sẽ chăm học để ông vui.', hoi: 'Ông dạy em làm gì?' },
  { ten: 'Mùa đông', noi: 'Mùa đông đến. Gió bấc thổi lạnh buốt. Cây bàng trơ cành, lá rụng đầy sân. Bé mặc áo len, quàng khăn ấm. Tối đến, cả nhà ngồi bên bếp lửa, ăn ngô nướng thơm phức.', hoi: 'Mùa đông đến, bé mặc gì cho ấm?' },
  { ten: 'Đàn vịt con', noi: 'Đàn vịt con con\nLon ton ra đồng\nBơi qua dòng sông\nKêu vang cạp cạp.', hoi: 'Đàn vịt con bơi qua đâu?' },
  { ten: 'Vườn rau của mẹ', noi: 'Sau nhà em có vườn rau nhỏ. Mẹ trồng cải, mồng tơi và rau muống. Sáng sớm, em giúp mẹ nhổ cỏ, bắt sâu. Rau lớn nhanh, xanh mơn mởn. Bữa cơm nhà em lúc nào cũng có rau tươi.', hoi: 'Mẹ trồng những thứ rau gì?' },
  { ten: 'Chú chó Mực', noi: 'Nhà Bình có chú chó tên là Mực. Mực có bộ lông đen bóng. Mỗi chiều, Bình đi học về, Mực chạy ra tận cổng, vẫy đuôi mừng rỡ. Ban đêm, Mực nằm ở hiên, canh cho cả nhà ngủ.', hoi: 'Ban đêm, chú chó Mực làm gì?' },
  { ten: 'Ngày chủ nhật', noi: 'Chủ nhật, bố mẹ đưa Minh về quê thăm bà. Bà đón Minh ở đầu ngõ. Bà nấu chè đỗ đen cho Minh ăn. Buổi chiều, Minh theo anh Tư ra đồng thả diều. Con diều bay cao, cao mãi.', hoi: 'Buổi chiều, Minh theo anh Tư ra đồng làm gì?' },
  { ten: 'Trăng rằm', noi: 'Đêm rằm trăng sáng\nTròn như cái mâm\nEm ngồi ngắm trăng\nBên bà, bên mẹ.', hoi: 'Trăng rằm tròn như cái gì?' },
  { ten: 'Bé giúp mẹ', noi: 'Mẹ đi làm về muộn. Bé Na ở nhà nhặt rau, vo gạo giúp mẹ. Ăn cơm xong, Na xếp bát đũa gọn gàng. Mẹ ôm Na, khen con gái giỏi. Na vui vẻ lắm, má đỏ hồng.', hoi: 'Bé Na giúp mẹ những việc gì?' },
  { ten: 'Đi biển', noi: 'Hè này, cả nhà Hải đi biển. Biển xanh mênh mông. Sóng vỗ rì rào. Hải và chị Thu nhặt vỏ ốc trên bãi cát. Bố dạy Hải bơi. Hải nhớ mãi những ngày ở biển.', hoi: 'Trên bãi cát, Hải và chị Thu làm gì?' },
];

/** Bài đọc hiểu: tên, nội dung, 2 câu viết tiếp (ô gõ chữ), các cặp nối [chủ thể, hoạt động / đặc điểm]. */
export type Hieu = { ten: string; noi: string; cau: [string, string]; noi_: [string, string][] };
export const KHO_HIEU: Hieu[] = [
  {
    ten: 'Bạn Hùng',
    noi: 'Hùng học lớp Một. Sáng nào Hùng cũng dậy sớm, tự đánh răng, rửa mặt. Mẹ chải tóc cho Hùng. Bố đưa Hùng đến trường bằng xe đạp. Ở lớp, Hùng chăm chú nghe cô giảng bài. Hùng được cô khen là học trò chăm chỉ.',
    cau: [`a) Sáng nào Hùng cũng ${w('dậy sớm, tự đánh răng, rửa mặt', '~dậy sớm', '~đánh răng')}.`, `b) Bố đưa Hùng đến trường bằng ${w('xe đạp', '~xe đạp')}.`],
    noi_: [['Mẹ', 'chải tóc cho Hùng.'], ['Bố', 'đưa Hùng đến trường.'], ['Cô giáo', 'khen Hùng chăm chỉ.'], ['Hùng', 'chăm chú nghe giảng.']],
  },
  {
    ten: 'Cây bưởi',
    noi: 'Trước sân nhà bà có cây bưởi. Tháng hai, bưởi nở những chùm bông trắng muốt, thơm ngát. Ong bướm bay đến rộn ràng. Đến mùa thu, quả bưởi chín vàng, treo trĩu cành. Tết Trung thu, bà hái bưởi bày mâm cỗ cho các cháu.',
    cau: [`a) Cây bưởi ở ${w('trước sân nhà bà', '~sân nhà bà', '~trước sân')}.`, `b) Tết Trung thu, bà hái bưởi ${w('bày mâm cỗ cho các cháu', '~mâm cỗ')}.`],
    noi_: [['Bông bưởi', 'trắng muốt, thơm ngát.'], ['Ong bướm', 'bay đến rộn ràng.'], ['Quả bưởi', 'chín vàng, treo trĩu cành.']],
  },
  {
    ten: 'Chú gà trống',
    noi: 'Nhà Mai nuôi một chú gà trống. Gà trống có cái mào đỏ chót, bộ lông óng ánh. Sáng sớm, gà trống nhảy lên đống rơm, gáy vang ò ó o. Nghe tiếng gà gáy, ông dậy tập thể dục, mẹ dậy nấu cơm.',
    cau: [`a) Gà trống có cái mào ${w('đỏ chót', '~đỏ')}.`, `b) Sáng sớm, gà trống nhảy lên ${w('đống rơm', '~đống rơm')}.`],
    noi_: [['Gà trống', 'gáy vang ò ó o.'], ['Ông', 'dậy tập thể dục.'], ['Mẹ', 'dậy nấu cơm.']],
  },
  {
    ten: 'Tổ chim sẻ',
    noi: 'Trên cành cây bàng có một tổ chim sẻ. Chim bố chăm chỉ tha cỏ khô về làm tổ. Mấy hôm sau, trong tổ có ba quả trứng nhỏ xíu. Rồi ba chú chim non nở ra, há mỏ đòi ăn. Chim mẹ bay đi kiếm mồi về cho con.',
    cau: [`a) Tổ chim sẻ ở ${w('trên cành cây bàng', '~cây bàng')}.`, `b) Mấy hôm sau, trong tổ có ${w('ba quả trứng nhỏ xíu', '~ba quả trứng', '~3 quả trứng')}.`],
    noi_: [['Chim bố', 'tha cỏ khô về làm tổ.'], ['Chim non', 'há mỏ đòi ăn.'], ['Chim mẹ', 'bay đi kiếm mồi.']],
  },
  {
    ten: 'Chợ quê',
    noi: 'Sáng sớm, chợ quê đã đông vui. Bà bán rau bày những bó rau muống xanh mơn mởn. Chú bán cá rao to. Cô bán bánh đúc mời khách mua. Mẹ mua cho Tâm một cái bánh rán nóng hổi. Tâm cầm bánh, cười tít mắt.',
    cau: [`a) Sáng sớm, chợ quê đã ${w('đông vui', '~đông vui')}.`, `b) Mẹ mua cho Tâm ${w('một cái bánh rán nóng hổi', '~bánh rán')}.`],
    noi_: [['Bà bán rau', 'bày những bó rau muống.'], ['Chú bán cá', 'rao to.'], ['Cô bán bánh đúc', 'mời khách mua.'], ['Tâm', 'cười tít mắt.']],
  },
  {
    ten: 'Ngày mưa',
    noi: 'Trời mưa to. Bố mặc áo mưa đi làm. Mẹ đóng cửa sổ cho mưa khỏi hắt vào nhà. Em ngồi bên bàn học, nhìn ra sân. Mưa rơi tí tách trên tàu lá chuối. Đàn ếch dưới ao kêu ộp ộp.',
    cau: [`a) Mưa rơi tí tách trên ${w('tàu lá chuối', '~lá chuối')}.`, `b) Đàn ếch dưới ao ${w('kêu ộp ộp', '~ộp ộp')}.`],
    noi_: [['Bố', 'mặc áo mưa đi làm.'], ['Mẹ', 'đóng cửa sổ.'], ['Em', 'ngồi bên bàn học.']],
  },
  {
    ten: 'Chú thỏ trắng',
    noi: 'Bé Ngân có một chú thỏ trắng. Thỏ có đôi tai dài, cặp mắt đỏ như hạt ngọc. Thỏ thích ăn cà rốt và lá rau. Mỗi sáng, Ngân hái rau cho thỏ ăn. Thỏ nhai rau rồm rộp, đôi tai cứ vểnh lên.',
    cau: [`a) Thỏ có cặp mắt ${w('đỏ như hạt ngọc', '~hạt ngọc', '~đỏ')}.`, `b) Thỏ thích ăn ${w('cà rốt và lá rau', '~cà rốt')}.`],
    noi_: [['Ngân', 'hái rau cho thỏ ăn.'], ['Thỏ', 'nhai rau rồm rộp.'], ['Đôi tai thỏ', 'cứ vểnh lên.']],
  },
  {
    ten: 'Ruộng lúa nhà Thắng',
    noi: 'Ruộng lúa nhà Thắng ở cuối làng. Mùa này, lúa đã chín vàng. Bố và chú Ba ra đồng gặt lúa. Mẹ chở lúa về nhà. Thắng mang nước ra đồng cho bố uống. Chiều về, đàn cò trắng bay về đậu kín bờ ruộng.',
    cau: [`a) Ruộng lúa nhà Thắng ở ${w('cuối làng', '~cuối làng')}.`, `b) Mùa này, lúa đã ${w('chín vàng', '~chín')}.`],
    noi_: [['Bố và chú Ba', 'ra đồng gặt lúa.'], ['Mẹ', 'chở lúa về nhà.'], ['Thắng', 'mang nước cho bố uống.'], ['Đàn cò trắng', 'đậu kín bờ ruộng.']],
  },
  {
    ten: 'Góc học tập',
    noi: 'Bố kê cho Hà một góc học tập nhỏ bên cửa sổ. Trên bàn có giá sách, hộp bút và chiếc đèn bàn. Mẹ dán lên tường tấm lịch có hình chú gấu. Tối nào, Hà cũng ngồi vào bàn ôn bài. Hà giữ góc học tập luôn sạch sẽ.',
    cau: [`a) Góc học tập của Hà ở ${w('bên cửa sổ', '~cửa sổ')}.`, `b) Trên bàn có ${w('giá sách, hộp bút và chiếc đèn bàn', '~giá sách', '~hộp bút', '~đèn bàn')}.`],
    noi_: [['Bố', 'kê góc học tập cho Hà.'], ['Mẹ', 'dán tấm lịch lên tường.'], ['Hà', 'ngồi vào bàn ôn bài.']],
  },
  {
    ten: 'Tết ở quê',
    noi: 'Tết đến, cả nhà Long về quê ăn Tết với ông bà. Ông cắm cành đào vào bình. Bà và mẹ gói bánh chưng. Bố chẻ lạt giúp bà. Long được bà mừng tuổi một phong bao đỏ. Long chúc ông bà sống lâu trăm tuổi.',
    cau: [`a) Tết đến, cả nhà Long về quê ${w('ăn Tết với ông bà', '~ông bà', '~ăn Tết')}.`, `b) Long được bà mừng tuổi ${w('một phong bao đỏ', '~phong bao', '~lì xì')}.`],
    noi_: [['Ông', 'cắm cành đào vào bình.'], ['Bà và mẹ', 'gói bánh chưng.'], ['Bố', 'chẻ lạt giúp bà.'], ['Long', 'chúc ông bà sống lâu.']],
  },
  {
    ten: 'Chị của Lan',
    noi: 'Chị Mai học lớp Năm. Chị dạy bé Lan tập đọc, tập viết. Chiều nào, hai chị em cũng ra sân chơi nhảy dây. Có hôm Lan bị ngã, chị đỡ Lan dậy, phủi bụi cho em. Lan rất yêu chị Mai.',
    cau: [`a) Chị Mai học ${w('lớp Năm', '~lớp năm', '~lớp 5')}.`, `b) Chiều nào, hai chị em cũng ra sân ${w('chơi nhảy dây', '~nhảy dây')}.`],
    noi_: [['Chị Mai', 'dạy Lan tập đọc, tập viết.'], ['Lan', 'rất yêu chị Mai.'], ['Hai chị em', 'chơi nhảy dây.']],
  },
  {
    ten: 'Đàn kiến',
    noi: 'Mây đen kéo đến. Đàn kiến vội vã tha mồi về tổ. Kiến đi thành hàng dài. Con nào cũng chăm chỉ. Chú kiến nhỏ tha hạt gạo to hơn cả mình. Các bạn kiến xúm lại giúp. Mưa vừa rơi thì cả đàn đã về tới tổ.',
    cau: [`a) Thấy mây đen kéo đến, đàn kiến ${w('vội vã tha mồi về tổ', '~tha mồi')}.`, `b) Chú kiến nhỏ tha ${w('hạt gạo to hơn cả mình', '~hạt gạo')}.`],
    noi_: [['Đàn kiến', 'đi thành hàng dài.'], ['Chú kiến nhỏ', 'tha hạt gạo.'], ['Các bạn kiến', 'xúm lại giúp.']],
  },
  {
    ten: 'Vườn nhà ông',
    noi: 'Vườn nhà ông Khôi có đủ thứ cây. Cây khế sai trĩu quả. Cây ổi có những quả chín thơm lừng. Bụi chuối có buồng chuối to. Ông còn trồng cả luống rau thơm. Hè nào, Khôi cũng về quê, theo ông ra vườn hái ổi.',
    cau: [`a) Vườn nhà ông Khôi có ${w('đủ thứ cây', '~đủ thứ')}.`, `b) Hè nào, Khôi cũng về quê, theo ông ${w('ra vườn hái ổi', '~hái ổi')}.`],
    noi_: [['Cây khế', 'sai trĩu quả.'], ['Cây ổi', 'có quả chín thơm lừng.'], ['Bụi chuối', 'có buồng chuối to.'], ['Ông', 'trồng luống rau thơm.']],
  },
  {
    ten: 'Đi sở thú',
    noi: 'Chủ nhật, cô giáo đưa cả lớp đi sở thú. Các bạn thấy voi, hổ, khỉ và hươu cao cổ. Chú voi vẫy vòi chào các bạn. Bầy khỉ đu cành, nhảy nhót. Hươu cao cổ vươn cổ ăn lá trên cây cao. Bạn nào cũng thích thú.',
    cau: [`a) Chủ nhật, cô giáo đưa cả lớp ${w('đi sở thú', '~sở thú')}.`, `b) Các bạn thấy ${w('voi, hổ, khỉ và hươu cao cổ', '~voi', '~hổ', '~khỉ', '~hươu')}.`],
    noi_: [['Chú voi', 'vẫy vòi chào các bạn.'], ['Bầy khỉ', 'đu cành, nhảy nhót.'], ['Hươu cao cổ', 'vươn cổ ăn lá.']],
  },
];

/** Bài chính tả (người lớn đọc, bé viết). */
export const KHO_CHINH_TA: string[] = [
  'Bé ngồi học bài\nMẹ ngồi khâu áo\nBà ngồi têm trầu\nCả nhà vui ghê.',
  'Trời ấm dần. Cây cối đâm chồi nảy lộc. Chim hót líu lo.',
  'Em đi học về\nMẹ đón ở cổng\nEm kể mẹ nghe\nCô khen em giỏi.',
  'Sân trường có cây bàng. Lá bàng to như cái quạt. Hè về, bàng che mát cả sân.',
  'Đêm nay trăng sáng\nEm ngồi bên thềm\nGió đưa êm êm\nRu em vào mộng.',
  'Bố đi làm về. Bé chạy ra cổng đón bố. Bố bế bé lên, thơm vào má.',
  'Chú bé chăn trâu\nThổi sáo vi vu\nTrâu nằm nhai cỏ\nBên bờ sông xanh.',
  'Mẹ đi chợ mua cá, mua rau. Em ở nhà quét sân, cho gà ăn.',
  'Chú mèo mướp nhỏ\nNằm sưởi bên hiên\nĐôi mắt lim dim\nRồi ngủ say tít.',
  'Tết đến, nhà nhà gói bánh chưng. Em được mặc áo mới, đi chúc Tết ông bà.',
  'Gió thổi vi vu\nLá rơi lả tả\nMùa thu đã về\nTrên phố nhỏ xinh.',
  'Ông trồng cây na. Bà trồng cây chanh. Em trồng cây ớt. Vườn nhà xanh tươi.',
  'Chú chó con nằm ở hiên. Thấy khách đến, nó sủa gâu gâu.',
  'Bé tập viết chữ\nNắn nót từng dòng\nVở sạch chữ đẹp\nCô khen bé giỏi.',
  'Hè về, phượng nở đỏ rực. Ve kêu râm ran trên cành.',
  'Trời rét. Bà mặc áo bông, quàng khăn len. Em pha cho bà cốc nước ấm.',
  'Cá vàng bơi lội\nTrong bể nước trong\nĐuôi đỏ rung rung\nNhư dải lụa mềm.',
  'Bé quét nhà sạch sẽ. Mẹ đi làm về, khen bé chăm chỉ.',
  'Bầu trời xanh ngắt. Đám mây trắng trôi lững lờ. Chim én bay chao liệng.',
  'Em yêu trường em\nCó cô hiền dịu\nCó bạn thân yêu\nCó cây bàng mát.',
  'Mưa phùn lất phất. Cây đào trước ngõ đã ra nụ.',
];

/** Chọn tiếng viết đúng: theo cặp dễ lẫn; câu có {đúng/sai 1,sai 2} (tiếng sai không hợp nghĩa câu). */
export const KHO_CHINH_TA_CHON: Record<string, string[]> = {
  'd/gi/r': [
    'Mẹ {giặt/dặt} quần áo cho cả nhà.',
    'Bà cho em quả {dưa/giưa} hấu.',
    'Mẹ đi chợ mua {rau/dau} muống.',
    'Gió thổi lá {rơi/dơi} đầy sân.',
    'Em {giúp/dúp} bà xâu kim.',
  ],
  'ch/tr': [
    'Ông {trồng/chồng} cây na sau nhà.',
    'Bé {chơi/trơi} đá cầu với bạn.',
    'Đêm rằm, {trăng/chăng} tròn và sáng.',
    'Mẹ mua cho em {chiếc/triếc} cặp mới.',
  ],
  's/x': [
    'Bầu trời {xanh/sanh} ngắt.',
    'Em {sắp/xắp} sách vở vào cặp.',
    'Chú mèo nằm {sưởi/xưởi} nắng.',
    'Bố đi {xe/se} đạp đến chỗ làm.',
  ],
  'l/n': [
    'Mẹ nấu {nồi/lồi} canh cua.',
    'Bé {lau/nau} bàn ghế sạch sẽ.',
    'Trên mặt ao, {lá/ná} sen xanh mướt.',
    'Trời {nắng/lắng} chang chang.',
  ],
  'c/k': [
    'Ông câu được con {cá/ká} rô.',
    'Bé {kể/cể} cho bà nghe về lớp học.',
    'Bà cho em gói {kẹo/cẹo} lạc.',
  ],
  'g/gh': [
    'Bé ngồi trên {ghế/gế} đọc sách.',
    'Bà nuôi một đàn {gà/ghà} con.',
    'Em {ghi/gi} bài vào vở.',
  ],
  'ng/ngh': [
    'Bé {nghe/nge} bà hát ru.',
    'Đêm đã muộn, cả nhà đã {ngủ/nghủ} say.',
    'Chú {nghé/ngé} con theo mẹ ra đồng.',
  ],
  'dấu hỏi/dấu ngã': [
    'Em {vẽ/vẻ} một bức tranh.',
    'Bé rửa tay thật {sạch sẽ/sạch sẻ}.',
    'Bố mua cho em cuốn {vở/vỡ} mới.',
    'Bé {nhổ/nhỗ} cỏ giúp ông.',
  ],
  'an/ang': [
    'Mặt trời mọc, trời {sáng/sán} dần.',
    'Em ngồi vào {bàn/bàng} học bài.',
    'Cây {bàng/bàn} ở sân trường rất to.',
  ],
  'ac/at': [
    'Bé {hát/hác} một bài thật hay.',
    'Trời {mát/mác} mẻ.',
  ],
  'ươc/ươt': [
    'Mẹ múc {nước/nướt} tưới rau.',
    'Lá cây {ướt/ước} đẫm sau cơn mưa.',
    'Bé {bước/bướt} lên bậc thềm.',
  ],
  'iêt/iêc': [
    'Bé {viết/viếc} chữ thật đẹp.',
  ],
};

/** Chọn từ điền chỗ trống: hai từ, hai câu — câu thứ i dùng từ thứ i. */
export type Dien = { tu: [string, string]; cau: [string, string] };
export const KHO_DIEN: Dien[] = [
  { tu: ['quét nhà', 'tưới cây'], cau: ['Sáng chủ nhật, em cầm chổi {}.', 'Ông xách bình nước ra vườn {}.'] },
  { tu: ['đỏ tươi', 'xanh ngắt'], cau: ['Quả ớt chín {}.', 'Bầu trời mùa thu {}.'] },
  { tu: ['nhảy dây', 'đọc sách'], cau: ['Giờ ra chơi, các bạn ra sân {}.', 'Tối nào, bố cũng ngồi bên đèn {}.'] },
  { tu: ['bánh chưng', 'đèn ông sao'], cau: ['Tết đến, bà gói {}.', 'Đêm Trung thu, em rước {}.'] },
  { tu: ['kêu meo meo', 'gáy ò ó o'], cau: ['Đói bụng, chú mèo {}.', 'Trời vừa sáng, chú gà trống {}.'] },
  { tu: ['lạnh buốt', 'nóng nực'], cau: ['Mùa đông, gió bấc thổi {}.', 'Giữa trưa hè, trời {}.'] },
  { tu: ['chăm chỉ', 'sạch sẽ'], cau: ['Bạn Nam học bài rất {}.', 'Em rửa tay {} trước khi ăn.'] },
  { tu: ['thơm ngát', 'chín vàng'], cau: ['Hương sen {} cả mặt hồ.', 'Quả cam đã {} trên cành.'] },
  { tu: ['bơi lội', 'bay lượn'], cau: ['Đàn cá {} tung tăng dưới ao.', 'Đàn chim {} trên bầu trời.'] },
  { tu: ['cặp sách', 'áo mưa'], cau: ['Em xếp sách vở vào {}.', 'Trời mưa, em mặc {} đi học.'] },
  { tu: ['nhặt rau', 'rửa bát'], cau: ['Mẹ đưa em bó rau muống để em {}.', 'Ăn cơm xong, em giúp mẹ {}.'] },
  { tu: ['cầu vồng', 'mặt trời'], cau: ['Sau cơn mưa, {} hiện lên với bảy sắc màu.', 'Buổi sáng, {} mọc ở đằng đông.'] },
  { tu: ['rì rào', 'líu lo'], cau: ['Sóng biển vỗ {}.', 'Chim sơn ca hót {}.'] },
  { tu: ['quả bóng', 'con diều'], cau: ['Các bạn nam đá {} ở sân.', 'Chiều chiều, anh em em thả {} trên bờ đê.'] },
  { tu: ['bàn chải', 'khăn mặt'], cau: ['Em đánh răng bằng {}.', 'Rửa mặt xong, em lau mặt bằng {}.'] },
];
