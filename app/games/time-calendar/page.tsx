import TimeCalendarGame from './TimeCalendarGame';
import GameStructuredData from '../../components/edu/GameStructuredData';
import GameSeoContent from '../../components/edu/GameSeoContent';
import { gameSeoMeta } from '../../components/edu/gameMeta';

export const metadata = gameSeoMeta('time-calendar');

export default function Page() {
  return (
    <>
      <GameStructuredData slug="time-calendar" />
      <TimeCalendarGame />
      <GameSeoContent slug="time-calendar" />
    </>
  );
}
