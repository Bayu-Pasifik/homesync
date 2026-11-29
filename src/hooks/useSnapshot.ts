import { useEffect, useState } from 'react';
import { dataSource } from '../sim';

/** Re-renders only the component that shows data, once per tick. */
export function useSnapshot() {
  const [snapshot, setSnapshot] = useState(() => dataSource.current());
  useEffect(() => dataSource.subscribe(setSnapshot), []);
  return snapshot;
}
