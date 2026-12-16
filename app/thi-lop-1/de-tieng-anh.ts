// Đề Tiếng Anh lớp 1 (sách Global Success 1): học kì 1, học kì 2 và đề ôn tập theo đề cương soạn ở các file riêng.
import type { RawPhieu } from '../thi-lop-1/kieu';
import { DE_TA_L1_HK1 } from './de-tieng-anh-hk1';
import { DE_TA_L1_HK2 } from './de-tieng-anh-hk2';
import { DE_TA_L1_ON_TAP } from './de-tieng-anh-on-tap';

export const DE_TA_L1: RawPhieu[] = [...DE_TA_L1_HK1, ...DE_TA_L1_ON_TAP, ...DE_TA_L1_HK2];
