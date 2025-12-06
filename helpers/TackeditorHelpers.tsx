export function calculateStartAndSequence(arr: any) {
  arr.forEach((trackItem: { start: number; sequence: any }, idx: number) => {
    if (idx === 0) {
      trackItem.start = 0;
    } else {
      const prev = arr[idx - 1];
      trackItem.start = prev.start + prev.duration;
    }
    trackItem.sequence = idx;
  });
  return arr;
}
