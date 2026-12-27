import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { type LegalSection } from '../components/edu/LegalPage';
import { CONTACT, OWNER, zaloLink } from '../lib/contact';
import { layCaiDat } from '../lib/caiDat';

export const metadata: Metadata = {
  title: 'Chính sách thanh toán và kích hoạt gói',
  description:
    'Giá, cách đăng ký, thanh toán và kích hoạt khóa học Toán IQ, gói tài liệu in trên Bé Hay Học: không thu thêm phí, không tự gia hạn, kích hoạt bằng mã.',
  alternates: {
    canonical: '/chinh-sach-thanh-toan',
  },
};

const sectionsFor = (banTrenWeb: boolean): LegalSection[] => [
  {
    title: 'Dịch vụ có thu phí',
    content: (
      <>
        <p>
          Phần lớn bài học, trò chơi và công cụ trên Bé Hay Học được dùng miễn phí. Các dịch vụ có thu phí
          gồm:
        </p>
        <ul>
          <li>
            <b>Khóa học Toán IQ</b> (<Link href="/khoa-hoc-iq">xem bảng giá</Link>): mua lẻ từng khóa, gói tháng
            hoặc gói 12 tháng trọn lớp. Bé học trực tuyến trên tài khoản của phụ huynh trong thời hạn của gói.
          </li>
          <li>
            <b>Gói tài liệu in</b> (<Link href="/goi-tai-lieu">xem bảng giá</Link>): bộ đề, phiếu, thẻ học dạng
            trang in A4. Trong 12 tháng, phụ huynh in hoặc lưu PDF không giới hạn số lần.
          </li>
        </ul>
        <p>
          Giá, thời hạn và nội dung của từng gói được ghi ngay tại trang giới thiệu gói. Giá niêm yết là số
          tiền phụ huynh thanh toán, Bé Hay Học không thu thêm bất kỳ khoản phí nào khác.
        </p>
      </>
    ),
  },
  {
    title: 'Cách đăng ký gói',
    content: banTrenWeb ? (
      <ol>
        <li>
          Phụ huynh tạo tài khoản miễn phí (hoặc đăng nhập). Gói được gắn với tài khoản, dùng được trên điện
          thoại, máy tính bảng và máy tính.
        </li>
        <li>
          Tại trang <Link href="/khoa-hoc-iq">Toán IQ</Link> hoặc <Link href="/goi-tai-lieu">Gói tài liệu in</Link>,
          phụ huynh chọn gói và bấm <b>Mua</b>. Màn hình hiện tên gói, giá, thời hạn trước khi thanh toán.
        </li>
        <li>Phụ huynh thanh toán theo hướng dẫn ở mục 3. Đơn hàng được tạo kèm một mã, cũng là mã kích hoạt.</li>
        <li>Tiền về, gói tự mở trên tài khoản (mục 4). Phụ huynh có thể đóng màn hình thanh toán và quay lại sau.</li>
      </ol>
    ) : (
      <ol>
        <li>
          Phụ huynh tạo tài khoản miễn phí (hoặc đăng nhập). Gói được gắn với tài khoản, dùng được trên điện
          thoại, máy tính bảng và máy tính.
        </li>
        <li>
          Phụ huynh liên hệ Bé Hay Học qua Zalo{' '}
          <a href={zaloLink()} target="_blank" rel="noopener noreferrer">
            {CONTACT.zaloDisplay}
          </a>{' '}
          hoặc{' '}
          <a href={CONTACT.messenger} target="_blank" rel="noopener noreferrer">
            Messenger
          </a>
          , cho biết gói muốn đăng ký và email tài khoản. Bé Hay Học xác nhận lại tên gói, giá, thời hạn và
          gửi thông tin thanh toán.
        </li>
        <li>Phụ huynh thanh toán theo hướng dẫn ở mục 3.</li>
        <li>Bé Hay Học kích hoạt gói vào tài khoản; phụ huynh đăng nhập là dùng được, không cần nhập mã (mục 4).</li>
      </ol>
    ),
  },
  {
    title: 'Phương thức thanh toán',
    content: (
      <>
        <p>
          Bé Hay Học nhận thanh toán bằng <b>chuyển khoản ngân hàng</b>: quét mã QR (số tiền và nội dung điền
          sẵn) qua cổng thanh toán payOS, hoặc chuyển khoản thủ công. Không thu tiền mặt, không thu qua thẻ
          cào hay ví không rõ nguồn gốc.
        </p>
        <ul>
          <li>
            Chỉ chuyển vào tài khoản hiện trên màn hình thanh toán của behayhoc.com hoặc do Bé Hay Học gửi qua
            kênh liên hệ chính thức ở cuối trang này. Bé Hay Học không bao giờ đề nghị chuyển tiền qua người
            trung gian.
          </li>
          <li>Nội dung chuyển khoản ghi đúng mã đơn hàng để hệ thống tự đối soát.</li>
          <li>
            Bé Hay Học không lưu thông tin thẻ hay tài khoản ngân hàng của phụ huynh. Giao dịch do ngân hàng của
            phụ huynh thực hiện.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: 'Kích hoạt và thời hạn sử dụng',
    content: (
      <>
        <ul>
          <li>
            Thanh toán qua mã QR payOS: gói <b>tự mở trong vài giây</b> khi tiền về. Chuyển khoản thủ công: gói
            được mở trong vòng <b>24 giờ</b> sau khi Bé Hay Học xác nhận tiền về (thường chỉ vài phút trong giờ
            hành chính).
          </li>
          <li>
            Có mã kích hoạt (mua qua Zalo, được tặng…): phụ huynh đăng nhập, bấm <b>Nhập mã</b> ở trang khóa
            học hoặc trang gói tài liệu. Gói mở ngay sau khi nhập mã đúng.
          </li>
          <li>
            Thời hạn tính từ lúc kích hoạt. Mua tiếp khi gói còn hạn thì thời hạn mới được cộng nối vào, không
            mất ngày nào.
          </li>
          <li>Mỗi mã dùng cho một tài khoản. Phụ huynh không chia sẻ hay bán lại mã cho người khác.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Hết hạn và gia hạn',
    content: (
      <p>
        Bé Hay Học <b>không tự động gia hạn và không tự trừ tiền</b>. Hết hạn, gói tự khóa lại; tiến độ học, sao
        và thành tích của bé vẫn được giữ. Muốn dùng tiếp, phụ huynh đăng ký gói mới theo mục 2.
      </p>
    ),
  },
  {
    title: 'Hoàn tiền và khiếu nại',
    content: (
      <p>
        Điều kiện hoàn tiền, cách gửi yêu cầu và quy trình giải quyết khiếu nại xem tại{' '}
        <Link href="/chinh-sach-hoan-tien">Chính sách hoàn tiền và giải quyết khiếu nại</Link>.
      </p>
    ),
  },
  {
    title: 'Thông tin người bán',
    content: (
      <ul>
        <li>Chủ quản website: {OWNER.name} (cá nhân)</li>
        <li>Mã số thuế: {OWNER.taxCode}</li>
        <li>Địa chỉ: {OWNER.address}</li>
        <li>
          Điện thoại / Zalo: <a href={`tel:${OWNER.phone}`}>{OWNER.phoneDisplay}</a>
        </li>
        <li>
          Email: <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>
        </li>
      </ul>
    ),
  },
];

export default async function ChinhSachThanhToanPage() {
  // Luôn công khai (thông báo website TMĐT). Phần cách đăng ký đổi theo cờ Bán trên web: tắt thì mời nhắn Zalo.
  const { banTrenWeb } = await layCaiDat();
  return (
    <LegalPage
      kicker="Thông tin pháp lý"
      title="Chính sách thanh toán và kích hoạt gói"
      crumb="Chính sách thanh toán"
      intro="Trang này nói rõ Bé Hay Học thu phí những gì, giá bao nhiêu, thanh toán ra sao và gói được mở như thế nào, để phụ huynh biết chính xác mình trả tiền cho điều gì trước khi đăng ký."
      updated="18/12/2026"
      sections={sectionsFor(banTrenWeb)}
      related={{ href: '/chinh-sach-hoan-tien', label: 'Chính sách hoàn tiền và giải quyết khiếu nại' }}
    />
  );
}
