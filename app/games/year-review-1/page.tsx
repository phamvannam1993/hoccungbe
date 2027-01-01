import YearReview1Game from './YearReview1Game';
import GameStructuredData from '../../components/edu/GameStructuredData';
import GameSeoContent from '../../components/edu/GameSeoContent';
import { gameSeoMeta } from '../../components/edu/gameMeta';

export const metadata = gameSeoMeta('year-review-1');

export default function Page() {
  return (
    <>
      <GameStructuredData slug="year-review-1" />
      <YearReview1Game />
      <GameSeoContent slug="year-review-1" />
    </>
  );
}
