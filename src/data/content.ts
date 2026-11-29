import home from './home.json';
import type { HomeContent, Range } from './types';

/** JSON imports widen tuples and unions; this keeps the shape check at compile time. */
type Widened<T> = T extends Range
  ? number[]
  : T extends string
    ? string
    : T extends object
      ? { [K in keyof T]: Widened<T[K]> }
      : T;

export const content = home satisfies Widened<HomeContent> as unknown as HomeContent;
