// Polyfill cho máy cũ (iPhone 6 / iOS 12, Android WebView cũ — xem "browserslist" trong package.json).
// Chỉ nạp những API mã phía trình duyệt đang dùng mà các máy đó thiếu; core-js tự bỏ qua khi trình duyệt đã có sẵn.
import 'core-js/actual/array/at';
import 'core-js/actual/array/flat';
import 'core-js/actual/array/flat-map';
import 'core-js/actual/global-this';
import 'core-js/actual/object/from-entries';
import 'core-js/actual/object/has-own';
import 'core-js/actual/promise/all-settled';
import 'core-js/actual/queue-microtask';
import 'core-js/actual/string/match-all';
import 'core-js/actual/string/replace-all';
import 'core-js/actual/structured-clone';
