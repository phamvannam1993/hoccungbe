import MeasureLengthGame from './MeasureLengthGame';
import GameStructuredData from '../../components/edu/GameStructuredData';
import GameSeoContent from '../../components/edu/GameSeoContent';
import { gameSeoMeta } from '../../components/edu/gameMeta';

export const metadata = gameSeoMeta('measure-length');

export default function Page() {
  return (
    <>
      <GameStructuredData slug="measure-length" />
      <MeasureLengthGame />
      <GameSeoContent slug="measure-length" />
    </>
  );
}
