export interface LinkedItem<T> {
  item: T;
  prev?: LinkedItem<T>;
  next?: LinkedItem<T>;
}

export function toLinked<T>(list: Array<T>): Array<LinkedItem<T>> {
  const wrapped: Array<LinkedItem<T>> = list.map((item) => ({ item }));
  wrapped.forEach((item, idx) => {
    const prev = idx > 0 ? wrapped[idx - 1] : null;
    if (prev) {
      item.prev = prev;
    }
    const next = idx + 1 < wrapped.length ? wrapped[idx + 1] : null;
    if (next) {
      item.next = next;
    }
  });
  return wrapped;
}
