import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { type LegalSection } from '../components/edu/LegalPage';
import { CONTACT, OWNER, zaloLink } from '../lib/contact';

// Thông tin công khai theo Chương II (Điều 4–16) Nghị định 248/2026/NĐ-CP. Mỗi mục ghi rõ điều tương ứng để cơ quan
// duyệt thông báo website TMĐT đối chiếu. Sửa luồng mua / giá / hoàn tiền thì sửa cả trang này và các trang chi tiết.
export const metadata: Metadata = {
  title: 'Quy chế hoạt động và thông tin công khai',
  description:
    'Thông tin chủ quản, chính sách bảo mật, quyền và nghĩa vụ các bên, khiếu nại, giá, thanh toán, cung cấp dịch vụ, chấm dứt dịch vụ và hoàn tiền của website Bé Hay Học (behayhoc.com).',
  alternates: {
    canonical: '/quy-che-hoat-dong',
  },
};

const lienHe = (
  <>
    Zalo / điện thoại <a href={`tel:${OWNER.phone}`}>{OWNER.phoneDisplay}</a>, email{' '}
    <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>, Messenger{' '}
    <a href={CONTACT.messenger} target="_blank" rel="noopener noreferrer">
      fanpage Bé Hay Học
    </a>{' '}
    hoặc biểu mẫu tại trang <Link href={CONTACT.supportPath}>Hỗ trợ</Link>
  </>
);

const sections: LegalSection[] = [
  {
    title: 'Thông tin về chủ quản website (Điều 4)',
    content: (
      <ul>
        <li>
          Chủ quản website {OWNER.domain}: <b>{OWNER.name}</b> (cá nhân), đồng thời là người bán duy nhất trên website.
          Website không có người bán khác.
        </li>
        <li>Địa chỉ cư trú: {OWNER.address}</li>
        <li>Mã số thuế cá nhân: {OWNER.taxCode}</li>
        <li>
          Điện thoại / Zalo: <a href={`tel:${OWNER.phone}`}>{OWNER.phoneDisplay}</a> · Email:{' '}
          <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>
        </li>
      </ul>
    ),
  },
  {
    title: 'Chính sách bảo mật (Điều 5)',
    content: (
      <>
        <p>
          Toàn văn tại <Link href="/chinh-sach-bao-mat">Chính sách bảo mật</Link>. Tóm tắt các nội dung bắt buộc:
        </p>
        <ul>
          <li>
            <b>Mục đích và phạm vi thu thập:</b> email, họ tên, số điện thoại (nếu phụ huynh cung cấp) để tạo tài
            khoản và hỗ trợ; tên gọi, lớp, tiến độ học của bé do phụ huynh tạo để cá nhân hóa bài học; lịch sử đơn
            hàng để kích hoạt gói và đối soát; dữ liệu kỹ thuật (IP, loại thiết bị, trình duyệt) để bảo vệ hệ thống.
          </li>
          <li>
            <b>Phạm vi sử dụng:</b> chỉ để vận hành dịch vụ, kích hoạt gói, hỗ trợ và cải thiện nội dung. Không bán,
            không trao đổi dữ liệu cá nhân.
          </li>
          <li>
            <b>Thời gian lưu trữ:</b> dữ liệu tài khoản và tiến độ học lưu đến khi phụ huynh yêu cầu xóa tài khoản;
            thông tin đơn hàng, thanh toán lưu 10 năm theo quy định về lưu trữ chứng từ; nhật ký kỹ thuật lưu tối đa
            12 tháng.
          </li>
          <li>
            <b>Người có thể tiếp cận thông tin:</b> chủ quản website; các nhà cung cấp hạ tầng xử lý dữ liệu thay mặt
            chủ quản (Amazon Web Services: máy chủ, cơ sở dữ liệu, lưu trữ tệp; payOS: tạo mã QR và xác nhận chuyển
            khoản; Resend: gửi email tài khoản; Google Analytics: thống kê lượt truy cập; Google AdSense: hiển thị quảng cáo khi website bật quảng cáo); cơ quan nhà nước có
            thẩm quyền khi có yêu cầu theo quy định pháp luật.
          </li>
          <li>
            <b>Biện pháp bảo mật:</b> kết nối mã hóa HTTPS; mật khẩu chỉ lưu dưới dạng băm (bcrypt), không ai đọc
            được; quyền truy cập gói ký số bằng khóa bí mật; cơ sở dữ liệu không mở công khai, chỉ chủ quản có quyền
            quản trị; sao lưu định kỳ.
          </li>
          <li>
            <b>Xem, sửa dữ liệu:</b> phụ huynh tự xem và sửa hồ sơ bé (tên gọi, lớp) khi đăng nhập; thông tin tài
            khoản khác (email, họ tên, số điện thoại) gửi yêu cầu qua các kênh liên hệ ở mục Điều 7.
          </li>
          <li>
            <b>Yêu cầu xóa, hủy, hạn chế xử lý:</b> gửi qua email hoặc Zalo từ thông tin của chủ tài khoản. Bé Hay Học
            xác nhận trong 1 ngày làm việc và hoàn tất trong 7 ngày làm việc (trừ dữ liệu pháp luật buộc phải lưu).
          </li>
          <li>
            <b>Khiếu nại về bảo mật:</b> tiếp nhận và giải quyết theo quy trình ở mục Điều 7 bên dưới; thời hạn trả lời
            tối đa 7 ngày làm việc.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Quyền và nghĩa vụ của các bên (Điều 6)',
    content: (
      <>
        <p>
          <b>Chủ quản website, đồng thời là người bán ({OWNER.name}):</b>
        </p>
        <ul>
          <li>
            Được thu phí đúng giá đã niêm yết tại trang giới thiệu gói; không thu thêm khoản nào ngoài giá niêm yết.
          </li>
          <li>
            Công khai đầy đủ điều kiện giao dịch, tên gói, nội dung, giá, thời hạn và mọi ưu đãi (nếu có) trước khi
            phụ huynh thanh toán.
          </li>
          <li>Cung cấp đúng nội dung và thời hạn của gói đã bán; mở gói đúng thời hạn ở mục Điều 13 bên dưới.</li>
          <li>Vận hành website an toàn, ổn định; báo trước trên website khi bảo trì theo kế hoạch.</li>
          <li>
            Được tạm ngừng, hạn chế hoặc chấm dứt tài khoản vi phạm <Link href="/dieu-khoan">Điều khoản sử dụng</Link>{' '}
            (chia sẻ, bán lại mã; sao chép, phát tán nội dung trả phí; tấn công hệ thống), sau khi thông báo lý do cho
            chủ tài khoản qua email.
          </li>
          <li>Bảo mật thông tin cá nhân của phụ huynh và trẻ theo Chính sách bảo mật.</li>
          <li>Tiếp nhận, giải quyết phản ánh, khiếu nại theo mục Điều 7; hoàn tiền theo mục Điều 14 và 16.</li>
          <li>Rà soát, gỡ bỏ nội dung sai sót hoặc vi phạm pháp luật ngay khi phát hiện hoặc được thông báo.</li>
          <li>Thực hiện nghĩa vụ thuế và các nghĩa vụ khác theo pháp luật về thương mại điện tử.</li>
        </ul>
        <p>
          <b>Người mua (phụ huynh hoặc người giám hộ):</b>
        </p>
        <ul>
          <li>
            Được biết đầy đủ thông tin gói, giá, thời hạn trước khi thanh toán; được học thử, xem thử trước khi mua.
          </li>
          <li>
            Được sử dụng gói đúng thời hạn, được hoàn tiền và khiếu nại theo chính sách đã công khai; được bảo vệ
            thông tin cá nhân.
          </li>
          <li>
            Cung cấp thông tin tài khoản chính xác; chuyển khoản đúng số tiền, đúng nội dung theo hướng dẫn; tự bảo mật
            mật khẩu.
          </li>
          <li>
            Không chia sẻ, bán lại mã kích hoạt hoặc tài khoản cho gia đình khác; không sao chép, phát tán nội dung trả
            phí; giám sát việc sử dụng của trẻ.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Tiếp nhận và giải quyết phản ánh, yêu cầu, khiếu nại (Điều 7)',
    content: (
      <>
        <p>
          <b>Kênh liên hệ trực tuyến:</b> {lienHe}. Mọi kênh đều được tiếp nhận như nhau.
        </p>
        <p>
          <b>Trình tự xử lý:</b>
        </p>
        <ol>
          <li>Phụ huynh gửi phản ánh kèm email tài khoản, tên gói (nếu liên quan) và mô tả vấn đề, ảnh chụp nếu có.</li>
          <li>Bé Hay Học xác nhận đã nhận và cho biết thời hạn dự kiến.</li>
          <li>Bé Hay Học kiểm tra, có thể hỏi thêm thông tin; xử lý và trả lời kết quả qua kênh phụ huynh đã gửi.</li>
          <li>
            Phụ huynh chưa đồng ý thì hai bên thương lượng, hòa giải; không thỏa thuận được, phụ huynh có quyền đề nghị
            cơ quan quản lý nhà nước về bảo vệ quyền lợi người tiêu dùng hoặc tòa án giải quyết.
          </li>
        </ol>
        <p>
          <b>Thời hạn cho từng loại việc thường gặp</b> (phản hồi ban đầu / dự kiến giải quyết, tính theo ngày làm việc):
        </p>
        <ul>
          <li>Đã chuyển khoản nhưng gói chưa mở: phản hồi trong 4 giờ làm việc / mở gói trong 1 ngày.</li>
          <li>Không đăng nhập được, quên mật khẩu: 1 ngày / 2 ngày.</li>
          <li>Lỗi nội dung, sai đáp án, trang in hỏng: 1 ngày / 3 ngày.</li>
          <li>Yêu cầu hoàn tiền: 1 ngày / chuyển tiền trong 7 ngày kể từ khi xác nhận hợp lệ.</li>
          <li>Yêu cầu xem, sửa, xóa dữ liệu cá nhân: 1 ngày / 7 ngày.</li>
          <li>Khiếu nại khác: 1 ngày / 7 ngày; cần thêm thông tin thì báo lại thời hạn mới.</li>
        </ul>
        <p>
          <b>Công cụ hỗ trợ:</b> biểu mẫu Hỗ trợ trên website, Zalo, email, Messenger; trang{' '}
          <Link href="/cau-hoi-thuong-gap">Câu hỏi thường gặp</Link> và <Link href="/huong-dan">Hướng dẫn sử dụng</Link>;
          tra cứu gói đã mua và thời hạn trong tài khoản; mã đơn hàng dùng để đối soát chuyển khoản.
        </p>
      </>
    ),
  },
  {
    title: 'Chính sách về giá (Điều 8)',
    content: (
      <ul>
        <li>
          Giá từng gói ghi tại trang <Link href="/khoa-hoc-iq">Toán IQ</Link> và{' '}
          <Link href="/goi-tai-lieu">Gói tài liệu in</Link>, tính bằng đồng Việt Nam.
        </li>
        <li>
          Giá niêm yết <b>đã bao gồm thuế</b> và là số tiền cuối cùng phụ huynh thanh toán. Sản phẩm là dịch vụ số nên{' '}
          <b>không có phí vận chuyển</b>; không có phí dịch vụ, phí kích hoạt hay chi phí phát sinh nào khác. Phí chuyển
          khoản (nếu ngân hàng của phụ huynh thu) do ngân hàng quy định.
        </li>
        <li>
          Đổi giá: giá mới áp dụng cho lần mua sau; gói đã mua giữ nguyên giá và thời hạn. Website không có người bán
          thứ ba nên không có biểu phí dành cho người bán.
        </li>
      </ul>
    ),
  },
  {
    title: 'Điều kiện, hạn chế trong việc cung cấp dịch vụ (Điều 9)',
    content: (
      <ul>
        <li>
          <b>Đối tượng:</b> phụ huynh hoặc người giám hộ (đủ 18 tuổi) đăng ký và thanh toán; người học là trẻ mầm non,
          tiểu học dùng dưới sự giám sát của phụ huynh.
        </li>
        <li>
          <b>Địa lý:</b> cung cấp trực tuyến trên toàn lãnh thổ Việt Nam; thanh toán qua tài khoản ngân hàng tại Việt
          Nam.
        </li>
        <li>
          <b>Thời gian:</b> website hoạt động 24/7; tiếp nhận yêu cầu 24/7 qua các kênh trực tuyến, trả lời trong
          giờ làm việc từ 8h00 đến 21h00 hằng ngày.
        </li>
        <li>
          <b>Số lượng:</b> mỗi gói gắn với một tài khoản; mỗi mã kích hoạt dùng một lần cho một tài khoản. Không giới
          hạn số gói được mua.
        </li>
        <li>
          <b>Tính khả dụng:</b> dịch vụ có thể tạm gián đoạn khi bảo trì, sự cố kỹ thuật hoặc sự kiện bất khả kháng.
          Gián đoạn do lỗi của Bé Hay Học quá 24 giờ liên tục thì thời hạn gói được cộng bù tương ứng.
        </li>
      </ul>
    ),
  },
  {
    title: 'Chính sách thanh toán (Điều 10)',
    content: (
      <>
        <ul>
          <li>
            <b>Phương thức:</b> chuyển khoản ngân hàng, bằng cách quét mã QR (số tiền, nội dung điền sẵn) qua cổng
            thanh toán payOS hoặc chuyển khoản thủ công vào tài khoản do Bé Hay Học cung cấp. Không thu tiền mặt, thẻ
            cào hay ví điện tử không rõ nguồn gốc. Chi tiết tại{' '}
            <Link href="/chinh-sach-thanh-toan">Chính sách thanh toán và kích hoạt gói</Link>.
          </li>
          <li>
            <b>Hoàn tiền:</b> chuyển khoản lại vào tài khoản phụ huynh đã chuyển (hoặc tài khoản khác do chủ tài khoản
            yêu cầu bằng văn bản), Bé Hay Học chịu phí chuyển. Điều kiện ở mục Điều 14 và 16.
          </li>
          <li>
            <b>Tích điểm, ưu đãi quy đổi:</b> website <b>không có</b> chương trình tích điểm hay hoàn điểm. Sao, huy hiệu,
            chứng nhận của bé chỉ để khích lệ học tập, không có giá trị quy đổi thành tiền, hàng hóa hay dịch vụ.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Chính sách ưu tiên hiển thị (Điều 11)',
    content: (
      <p>
        Bé Hay Học chỉ bán dịch vụ của chính mình, không nhận tiền để ưu tiên hiển thị. Bài học, khóa học, gói tài
        liệu được sắp xếp cố định theo lớp, môn và chủ đề, không dùng thuật toán xếp hạng hay đề xuất dựa trên lịch sử
        giao dịch. Ô tìm kiếm trả kết quả theo mức độ khớp từ khóa. Khi website bật quảng cáo, quảng cáo do Google AdSense
        chọn và hiển thị kèm nhãn quảng cáo của Google; Bé Hay Học không nhận tiền để xếp bài học hay gói lên trước.
      </p>
    ),
  },
  {
    title: 'Livestream bán hàng (Điều 12)',
    content: <p>Website không có tính năng livestream bán hàng.</p>,
  },
  {
    title: 'Giao hàng: cách nhận dịch vụ (Điều 13)',
    content: (
      <ul>
        <li>
          Sản phẩm là dịch vụ số, <b>không giao hàng vật lý</b>, không qua đơn vị vận chuyển. «Giao hàng» là mở gói trên
          tài khoản của phụ huynh.
        </li>
        <li>
          Thời hạn: thanh toán qua mã QR payOS, gói tự mở trong vài giây khi tiền về; chuyển khoản thủ công hoặc mua qua
          Zalo, gói mở trong vòng 24 giờ sau khi xác nhận tiền về.
        </li>
        <li>Không giới hạn địa lý trong lãnh thổ Việt Nam; cần thiết bị có kết nối Internet.</li>
      </ul>
    ),
  },
  {
    title: 'Đổi trả và hoàn tiền (Điều 14)',
    content: (
      <>
        <p>
          Toàn văn tại <Link href="/chinh-sach-hoan-tien">Chính sách hoàn tiền và giải quyết khiếu nại</Link>. Tóm tắt:
        </p>
        <ul>
          <li>
            <b>Khóa học Toán IQ:</b> hoàn 100% trong 7 ngày kể từ lúc kích hoạt, không cần nêu lý do (một lần cho mỗi
            khóa hoặc gói của một tài khoản).
          </li>
          <li>
            <b>Gói tài liệu in:</b> mở toàn bộ trang in ngay khi kích hoạt nên không hoàn tiền vì đổi ý sau khi kích
            hoạt.
          </li>
          <li>
            <b>Luôn hoàn tiền:</b> đã chuyển tiền nhưng chưa kích hoạt; chuyển thừa, chuyển trùng; lỗi từ Bé Hay Học
            không khắc phục được trong 3 ngày làm việc.
          </li>
          <li>
            <b>Thời hạn yêu cầu:</b> 7 ngày kể từ lúc kích hoạt với khóa Toán IQ; bất kỳ lúc nào trong thời hạn gói với
            trường hợp lỗi từ Bé Hay Học; 30 ngày kể từ ngày chuyển với tiền chuyển thừa, chuyển trùng hoặc chưa kích hoạt.
          </li>
          <li>
            <b>Quy trình:</b> nhắn Zalo hoặc email kèm email tài khoản, tên gói, ảnh giao dịch; Bé Hay Học trả lời
            trong 1 ngày làm việc, chuyển tiền trong 7 ngày làm việc kể từ khi xác nhận hợp lệ.
          </li>
          <li>
            <b>Chi phí:</b> Bé Hay Học chịu phí chuyển khoản hoàn tiền; phụ huynh không mất phí nào. Sau khi hoàn tiền,
            gói tương ứng bị khóa.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Phương thức cung cấp dịch vụ (Điều 15)',
    content: (
      <>
        <p>
          Dịch vụ được sử dụng trực tiếp trên website {OWNER.domain} sau khi đăng nhập; không phải đặt trước để dùng tại
          địa điểm nào.
        </p>
        <ul>
          <li>
            <b>Thời hạn sử dụng:</b> ghi tại từng gói (Toán IQ: khóa lẻ, gói tháng hoặc 12 tháng; gói tài liệu in: 12
            tháng), tính từ lúc kích hoạt, không tự động gia hạn, không tự trừ tiền.
          </li>
          <li>
            <b>Thiết bị phù hợp:</b> điện thoại, máy tính bảng, máy tính có trình duyệt web cập nhật (Chrome, Safari,
            Edge, Firefox) và kết nối Internet; trang in dùng máy in khổ A4 hoặc lưu PDF.
          </li>
          <li>
            <b>Số thiết bị:</b> một tài khoản đăng nhập được trên các thiết bị của cùng một gia đình, dùng đồng thời
            không giới hạn số thiết bị; không chia sẻ tài khoản cho gia đình khác.
          </li>
          <li>
            <b>Cách sử dụng, tính năng chính:</b> Toán IQ: bé học theo bài ngắn có hình ảnh, âm thanh, làm bài tập và
            nhận phản hồi ngay, phụ huynh xem tiến độ. Gói tài liệu in: xem trước, in hoặc lưu PDF không giới hạn số
            lần trong thời hạn. Hướng dẫn chi tiết tại <Link href="/huong-dan">Hướng dẫn sử dụng</Link>.
          </li>
          <li>
            <b>Hạn chế khi sử dụng:</b> cần Internet (không dùng ngoại tuyến); một số trình duyệt quá cũ có thể không
            phát được âm thanh, hình động; nội dung trả phí chỉ dùng cho học tập trong gia đình, không dùng cho mục đích
            thương mại.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Chấm dứt dịch vụ và hoàn tiền (Điều 16)',
    content: (
      <>
        <ul>
          <li>
            <b>Các trường hợp chấm dứt và cách xử lý:</b> (1) gói hết thời hạn: gói tự khóa, tiến độ học của bé vẫn được
            giữ, không thu phí; (2) phụ huynh yêu cầu chấm dứt: hoàn tiền theo mục dưới; (3) tài khoản vi phạm Điều khoản
            sử dụng: Bé Hay Học thông báo lý do qua email rồi khóa gói, không hoàn tiền phần vi phạm; (4) Bé Hay Học
            ngừng cung cấp một khóa hoặc gói: báo trước ít nhất 30 ngày trên website và qua email, hoàn tiền tương ứng
            thời gian còn lại.
          </li>
          <li>
            <b>Thời điểm chấm dứt khi phụ huynh là bên chấm dứt:</b> là thời điểm Bé Hay Học nhận được thông báo chấm
            dứt của phụ huynh qua một trong các kênh liên hệ. Phụ huynh không phải trả thêm khoản phí nào khi chấm dứt.
            Số tiền hoàn: 100% nếu chưa kích hoạt hoặc đang trong 7 ngày đầu của khóa Toán IQ; sau thời hạn đó áp dụng
            mục Điều 14.
          </li>
          <li>
            <b>Quy trình, thời hạn phản hồi:</b> phụ huynh gửi thông báo chấm dứt qua {lienHe}, kèm email tài khoản và tên
            gói. Bé Hay Học xác nhận trong 1 ngày làm việc, khóa gói và báo số tiền hoàn (nếu có).
          </li>
          <li>
            <b>Cách hoàn tiền:</b> chuyển khoản trong 7 ngày làm việc kể từ khi xác nhận, vào tài khoản phụ huynh đã
            chuyển; Bé Hay Học chịu phí chuyển khoản.
          </li>
        </ul>
        <p>
          Cần hỗ trợ ngay: nhắn Zalo{' '}
          <a href={zaloLink()} target="_blank" rel="noopener noreferrer">
            {CONTACT.zaloDisplay}
          </a>
          .
        </p>
      </>
    ),
  },
];

export default function QuyCheHoatDongPage() {
  return (
    <LegalPage
      kicker="Thông tin pháp lý"
      title="Quy chế hoạt động và thông tin công khai"
      crumb="Quy chế hoạt động"
      intro={`Trang này công khai các thông tin của website ${OWNER.domain} theo Chương II (Điều 4 đến Điều 16) Nghị định 248/2026/NĐ-CP về thương mại điện tử. Mỗi mục ghi rõ điều tương ứng; nội dung chi tiết nằm ở các trang chính sách được liên kết.`}
      updated="27/12/2026"
      sections={sections}
      related={{ href: '/chinh-sach-thanh-toan', label: 'Chính sách thanh toán và kích hoạt gói' }}
    />
  );
}
