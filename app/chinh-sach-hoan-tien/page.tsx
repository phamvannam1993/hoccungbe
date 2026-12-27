import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { type LegalSection } from '../components/edu/LegalPage';
import { CONTACT, OWNER, zaloLink } from '../lib/contact';

export const metadata: Metadata = {
  title: 'Chính sách hoàn tiền và giải quyết khiếu nại',
  description:
    'Khi nào Bé Hay Học hoàn tiền khóa học, gói tài liệu in; cách gửi yêu cầu, thời gian hoàn tiền và quy trình tiếp nhận, giải quyết khiếu nại của phụ huynh.',
  alternates: {
    canonical: '/chinh-sach-hoan-tien',
  },
};

const sections: LegalSection[] = [
  {
    title: 'Học thử trước khi mua',
    content: (
      <p>
        Mỗi khóa Toán IQ đều cho học thử bài đầu tiên, mỗi gói tài liệu in đều có bản xem thử. Bé Hay Học
        khuyến khích phụ huynh cho bé thử trước để chắc gói phù hợp rồi mới đăng ký.
      </p>
    ),
  },
  {
    title: 'Khóa học Toán IQ: hoàn 100% trong 7 ngày',
    content: (
      <p>
        Trong <b>7 ngày</b> kể từ lúc kích hoạt, nếu thấy khóa học không phù hợp với bé, phụ huynh được{' '}
        <b>hoàn 100%</b> số tiền đã trả, không cần nêu lý do. Mỗi tài khoản được áp dụng một lần cho mỗi khóa
        hoặc gói.
      </p>
    ),
  },
  {
    title: 'Gói tài liệu in',
    content: (
      <p>
        Gói tài liệu in mở toàn bộ trang in ngay khi kích hoạt (in, lưu PDF được ngay), nên{' '}
        <b>không hoàn tiền vì đổi ý</b> sau khi đã kích hoạt. Phụ huynh vẫn được hoàn tiền trong các trường hợp
        ở mục 4.
      </p>
    ),
  },
  {
    title: 'Trường hợp luôn được hoàn tiền',
    content: (
      <ul>
        <li>Đã chuyển tiền nhưng chưa kích hoạt mã và không muốn dùng nữa: hoàn 100%.</li>
        <li>Chuyển thừa, chuyển trùng hai lần: hoàn phần chuyển thừa.</li>
        <li>
          Lỗi từ phía Bé Hay Học (gói không mở được, nội dung hỏng, sai đáp án hàng loạt) mà Bé Hay Học không khắc
          phục được trong <b>3 ngày làm việc</b> kể từ khi nhận phản ánh: hoàn 100%, hoặc gia hạn thêm thời gian
          nếu phụ huynh muốn tiếp tục dùng.
        </li>
      </ul>
    ),
  },
  {
    title: 'Trường hợp không hoàn tiền',
    content: (
      <ul>
        <li>Khóa học Toán IQ đã kích hoạt quá 7 ngày, trừ các trường hợp ở mục 4.</li>
        <li>Gói tài liệu in đã kích hoạt, trừ các trường hợp ở mục 4.</li>
        <li>
          Tài khoản vi phạm <Link href="/dieu-khoan">Điều khoản sử dụng</Link>: chia sẻ, bán lại mã kích hoạt;
          sao chép, phát tán nội dung trả phí.
        </li>
      </ul>
    ),
  },
  {
    title: 'Cách gửi yêu cầu hoàn tiền',
    content: (
      <>
        <p>
          Phụ huynh nhắn Zalo{' '}
          <a href={zaloLink()} target="_blank" rel="noopener noreferrer">
            {CONTACT.zaloDisplay}
          </a>{' '}
          hoặc gửi email <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>, kèm:
        </p>
        <ul>
          <li>Email tài khoản Bé Hay Học và tên gói đã mua.</li>
          <li>Mã kích hoạt (nếu đã nhận) và ảnh chụp giao dịch chuyển khoản.</li>
          <li>Số tài khoản nhận lại tiền, nếu khác tài khoản đã chuyển.</li>
        </ul>
        <p>
          Thời hạn gửi yêu cầu: trong 7 ngày kể từ lúc kích hoạt với khóa Toán IQ; trong 30 ngày kể từ ngày
          chuyển với tiền chuyển thừa, chuyển trùng hoặc chưa kích hoạt; bất kỳ lúc nào trong thời hạn gói với lỗi
          từ phía Bé Hay Học.
        </p>
        <p>
          Bé Hay Học trả lời trong <b>1 ngày làm việc</b> và chuyển khoản hoàn tiền trong{' '}
          <b>7 ngày làm việc</b> kể từ khi xác nhận yêu cầu hợp lệ. Bé Hay Học chịu phí chuyển khoản (nếu có).
          Sau khi hoàn tiền, gói tương ứng bị khóa lại.
        </p>
      </>
    ),
  },
  {
    title: 'Tiếp nhận và giải quyết khiếu nại',
    content: (
      <>
        <p>Phụ huynh có thể phản ánh, khiếu nại về dịch vụ qua một trong các kênh:</p>
        <ul>
          <li>
            Zalo / điện thoại: <a href={`tel:${OWNER.phone}`}>{OWNER.phoneDisplay}</a>
          </li>
          <li>
            Email: <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a>
          </li>
          <li>
            Biểu mẫu tại trang <Link href={CONTACT.supportPath}>Hỗ trợ</Link>.
          </li>
        </ul>
        <p>Quy trình giải quyết:</p>
        <ol>
          <li>Bé Hay Học xác nhận đã nhận phản ánh trong 1 ngày làm việc.</li>
          <li>
            Bé Hay Học kiểm tra và trả lời kết quả trong tối đa <b>7 ngày làm việc</b>; trường hợp cần thêm thông
            tin, Bé Hay Học sẽ hỏi lại phụ huynh và báo thời hạn mới.
          </li>
          <li>
            Nếu phụ huynh chưa đồng ý với kết quả, hai bên tiếp tục thương lượng, hòa giải. Không thỏa thuận
            được, phụ huynh có quyền đề nghị cơ quan quản lý nhà nước về bảo vệ quyền lợi người tiêu dùng hoặc
            tòa án giải quyết theo quy định của pháp luật.
          </li>
        </ol>
      </>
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

export default function ChinhSachHoanTienPage() {
  return (
    <LegalPage
      kicker="Thông tin pháp lý"
      title="Chính sách hoàn tiền và giải quyết khiếu nại"
      crumb="Chính sách hoàn tiền"
      intro="Bé Hay Học muốn phụ huynh yên tâm khi đăng ký: được học thử trước, được hoàn tiền khi khóa học không phù hợp, và mọi phản ánh đều được trả lời trong thời hạn rõ ràng."
      updated="27/12/2026"
      sections={sections}
      related={{ href: '/chinh-sach-thanh-toan', label: 'Chính sách thanh toán và kích hoạt gói' }}
    />
  );
}
