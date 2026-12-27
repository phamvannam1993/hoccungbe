import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { type LegalSection } from '../components/edu/LegalPage';
import { OWNER } from '../lib/contact';

export const metadata: Metadata = {
  title: 'Chính sách bảo mật',
  description:
    'Chính sách bảo mật của Bé Hay Học, mô tả cách thu thập, sử dụng và bảo vệ thông tin người dùng trên nền tảng học tập cho trẻ em.',
  alternates: {
    canonical: '/chinh-sach-bao-mat',
  },
};

const sections: LegalSection[] = [
  {
    title: 'Thông tin chúng tôi có thể thu thập',
    content: (
      <>
        <p>Trong quá trình sử dụng nền tảng, chúng tôi có thể thu thập một số thông tin như:</p>
        <ul>
          <li>Thông tin tài khoản như họ tên, email, số điện thoại nếu người dùng cung cấp.</li>
          <li>Thông tin liên quan đến hồ sơ học tập của trẻ như độ tuổi, tiến độ học hoặc hoạt động đã thực hiện.</li>
          <li>Dữ liệu kỹ thuật như địa chỉ IP, loại thiết bị, trình duyệt và hành vi sử dụng cơ bản trên website.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Mục đích sử dụng thông tin',
    content: (
      <>
        <p>Thông tin được thu thập nhằm phục vụ các mục đích sau:</p>
        <ul>
          <li>Cung cấp và vận hành các tính năng của nền tảng.</li>
          <li>Cá nhân hóa trải nghiệm học tập phù hợp hơn với trẻ.</li>
          <li>Hỗ trợ phụ huynh theo dõi tiến độ học tập của con.</li>
          <li>Cải thiện chất lượng nội dung, giao diện và dịch vụ.</li>
          <li>Gửi thông báo, cập nhật hoặc hỗ trợ khi người dùng có yêu cầu.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Cách chúng tôi bảo vệ thông tin',
    content: (
      <>
        <p>
          Bé Hay Học áp dụng các biện pháp kỹ thuật và tổ chức phù hợp để bảo vệ
          thông tin người dùng khỏi truy cập trái phép, mất mát, sử dụng sai mục
          đích hoặc tiết lộ không được phép, cụ thể:
        </p>
        <ul>
          <li>Mọi kết nối tới website đều mã hóa HTTPS.</li>
          <li>Mật khẩu chỉ lưu dưới dạng băm (bcrypt); không ai, kể cả Bé Hay Học, đọc được mật khẩu gốc.</li>
          <li>Quyền dùng gói trả phí được ký số bằng khóa bí mật, không sửa được từ trình duyệt.</li>
          <li>Cơ sở dữ liệu không mở công khai; chỉ chủ quản website có quyền quản trị.</li>
          <li>Dữ liệu được sao lưu định kỳ để khôi phục khi có sự cố.</li>
        </ul>
        <p>
          Tuy nhiên, không có hệ thống truyền tải hoặc lưu trữ dữ liệu nào đảm bảo
          an toàn tuyệt đối. Vì vậy, người dùng cũng cần chủ động bảo mật thông tin
          tài khoản của mình.
        </p>
      </>
    ),
  },
  {
    title: 'Chia sẻ thông tin với bên thứ ba',
    content: (
      <>
        <p>
          Chúng tôi không bán hoặc trao đổi thông tin cá nhân của người dùng cho
          bên thứ ba vì mục đích thương mại. Những bên có thể tiếp cận thông tin:
        </p>
        <ul>
          <li>Chủ quản website (bên kiểm soát và xử lý dữ liệu).</li>
          <li>Amazon Web Services: máy chủ, cơ sở dữ liệu và lưu trữ tệp (xử lý dữ liệu thay mặt chủ quản).</li>
          <li>payOS: tạo mã QR và xác nhận chuyển khoản (mã đơn, số tiền); không nhận mật khẩu hay thông tin học tập.</li>
          <li>Resend: gửi email tài khoản (xác nhận, đặt lại mật khẩu).</li>
          <li>Google Analytics: thống kê lượt truy cập; Google AdSense: hiển thị quảng cáo khi website bật quảng cáo.</li>
        </ul>
        <p>Các bên này chỉ được dùng dữ liệu để cung cấp đúng dịch vụ nêu trên.</p>
        <p>
          Chúng tôi cũng có thể cung cấp thông tin nếu được yêu cầu bởi cơ quan nhà
          nước có thẩm quyền theo quy định pháp luật.
        </p>
      </>
    ),
  },
  {
    title: 'Dữ liệu liên quan đến trẻ em',
    content: (
      <>
        <p>
          Vì Bé Hay Học là nền tảng học tập dành cho trẻ em, chúng tôi đặc biệt coi
          trọng việc bảo vệ dữ liệu liên quan đến trẻ. Phụ huynh hoặc người giám hộ
          cần giám sát quá trình đăng ký, sử dụng và quản lý tài khoản liên quan đến
          trẻ em.
        </p>
        <p>
          Chúng tôi khuyến khích chỉ cung cấp các thông tin cần thiết cho mục đích
          sử dụng nền tảng và hạn chế chia sẻ thông tin nhạy cảm không cần thiết.
        </p>
        <p>
          Tài khoản do phụ huynh hoặc người giám hộ tạo và quản lý; hồ sơ của bé (tên
          gọi, lớp, tiến độ học) do phụ huynh tự tạo, thể hiện sự đồng ý của phụ huynh
          theo Luật Bảo vệ dữ liệu cá nhân. Bé Hay Học không bán dữ liệu của trẻ và không
          dùng dữ liệu của trẻ cho mục đích khác ngoài việc học. Phụ huynh có thể
          yêu cầu xem, sửa hoặc xóa toàn bộ dữ liệu của bé bất cứ lúc nào qua kênh liên
          hệ ở cuối trang.
        </p>
      </>
    ),
  },
  {
    title: 'Cookie và dữ liệu sử dụng',
    content: (
      <p>
        Website có thể sử dụng cookie hoặc các công nghệ tương tự để ghi nhớ tùy
        chọn, cải thiện trải nghiệm người dùng và phân tích hiệu quả hoạt động của
        nền tảng. Người dùng có thể điều chỉnh cài đặt trình duyệt để từ chối
        cookie, tuy nhiên một số tính năng có thể bị ảnh hưởng.
      </p>
    ),
  },
  {
    title: 'Quyền của người dùng',
    content: (
      <>
        <p>Người dùng có thể:</p>
        <ul>
          <li>Yêu cầu xem lại thông tin cá nhân đã cung cấp.</li>
          <li>Yêu cầu chỉnh sửa thông tin không chính xác.</li>
          <li>Yêu cầu xóa hoặc ngừng xử lý thông tin trong phạm vi phù hợp.</li>
        </ul>
        <p>
          Hồ sơ bé (tên gọi, lớp) phụ huynh tự sửa khi đăng nhập. Các yêu cầu khác gửi qua email hoặc
          Zalo ở mục Liên hệ, từ thông tin của chủ tài khoản. Bé Hay Học xác nhận trong 1 ngày làm việc
          và hoàn tất trong 7 ngày làm việc, trừ dữ liệu pháp luật buộc phải lưu.
        </p>
      </>
    ),
  },
  {
    title: 'Thời gian lưu trữ thông tin',
    content: (
      <ul>
        <li>Thông tin tài khoản, hồ sơ và tiến độ học của bé: lưu đến khi phụ huynh yêu cầu xóa tài khoản.</li>
        <li>Thông tin đơn hàng, thanh toán: lưu 10 năm theo quy định về lưu trữ chứng từ.</li>
        <li>Nhật ký kỹ thuật (địa chỉ IP, thiết bị): lưu tối đa 12 tháng.</li>
      </ul>
    ),
  },
  {
    title: 'Khiếu nại về bảo mật dữ liệu',
    content: (
      <p>
        Phụ huynh gửi khiếu nại qua email hoặc Zalo ở mục Liên hệ. Bé Hay Học xác nhận trong 1 ngày làm
        việc, trả lời kết quả trong tối đa 7 ngày làm việc; nếu có sự cố lộ lọt dữ liệu, Bé Hay Học thông
        báo cho người dùng bị ảnh hưởng và cơ quan có thẩm quyền theo quy định. Quy trình chung xem tại{' '}
        <Link href="/quy-che-hoat-dong">Quy chế hoạt động</Link>.
      </p>
    ),
  },
  {
    title: 'Thay đổi chính sách bảo mật',
    content: (
      <p>
        Bé Hay Học có thể cập nhật chính sách bảo mật theo từng thời điểm. Phiên bản
        mới sẽ được đăng tải trên website và có hiệu lực kể từ thời điểm công bố.
      </p>
    ),
  },
  {
    title: 'Liên hệ',
    content: (
      <p>
        Bên kiểm soát và xử lý dữ liệu cá nhân: {OWNER.name}, chủ quản website{' '}
        {OWNER.domain} (mã số thuế {OWNER.taxCode}, địa chỉ {OWNER.address}). Mọi câu
        hỏi, yêu cầu về dữ liệu cá nhân xin gửi qua email{' '}
        <a href={`mailto:${OWNER.email}`}>{OWNER.email}</a> hoặc điện thoại / Zalo{' '}
        <a href={`tel:${OWNER.phone}`}>{OWNER.phoneDisplay}</a>.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      kicker="Thông tin pháp lý"
      title="Chính sách bảo mật"
      crumb="Chính sách bảo mật"
      intro="Bé Hay Học cam kết tôn trọng và bảo vệ thông tin cá nhân của người dùng. Chính sách này giải thích cách chúng tôi thu thập, sử dụng, lưu trữ và bảo mật thông tin khi bạn truy cập hoặc sử dụng nền tảng."
      updated="27/12/2026"
      sections={sections}
      related={{ href: '/dieu-khoan', label: 'Điều khoản sử dụng' }}
    />
  );
}
