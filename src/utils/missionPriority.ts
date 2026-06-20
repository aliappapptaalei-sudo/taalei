import { MissionPriority } from '../types';

const PRIORITY_ORDER: Record<
  MissionPriority,
  number
> = {
  A: 1,
  B: 2,
  C: 3,
  D: 4,
};

export function compareMissionPriority(
  first: MissionPriority,
  second: MissionPriority
): number {
  return (
    PRIORITY_ORDER[first] -
    PRIORITY_ORDER[second]
  );
}