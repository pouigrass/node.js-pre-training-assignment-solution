/* eslint-disable @typescript-eslint/no-unused-vars */
// Task 02: Mini functional–utility library
// All helpers are declared but not implemented.

//Check of array's safety
const assertSource = <T>(
  source: readonly T[] | null | undefined,
): readonly T[] => {
  if (source == null) {
    throw new TypeError("Source array must not be null or undefined");
  }

  return source;
};

export function mapArray<T, R>(
  source: readonly T[],
  mapper: (item: T, index: number) => R,
): R[] {
  const safeArray = assertSource(source);
  const result: R[] = [];
  let index = 0;

  for (const item of safeArray) {
    result[index] = mapper(item, index);
    index++;
  }

  return result;
}

export function filterArray<T>(
  source: readonly T[],
  predicate: (item: T, index: number) => boolean,
): T[] {
  const safeArray = assertSource(source);
  const result: T[] = [];
  let index = 0;

  for (const item of safeArray) {
    if (predicate(item, index)) {
      result[result.length] = item;
    }
    index++;
  }

  return result;
}

export function reduceArray<T, R>(
  source: readonly T[],
  reducer: (acc: R, item: T, index: number) => R,
  initial: R,
): R {
  const safeArray = assertSource(source);
  let index = 0;
  let acc = initial;

  for (const item of safeArray) {
    acc = reducer(acc, item, index);
    index++;
  }

  return acc;
}

export function partition<T>(
  source: readonly T[],
  predicate: (item: T) => boolean,
): [T[], T[]] {
  const safeArray = assertSource(source);
  const pass: T[] = [];
  const fail: T[] = [];

  for (const item of safeArray) {
    if (predicate(item)) {
      pass[pass.length] = item;
    } else {
      fail[fail.length] = item;
    }
  }

  return [pass, fail];
}

export function groupBy<T, K extends PropertyKey>(
  source: readonly T[],
  keySelector: (item: T) => K,
): Record<K, T[]> {
  const safeArray = assertSource(source);
  const result = {} as Record<K, T[]>;

  for (const item of safeArray) {
    const key = keySelector(item);

    if (!(key in result)) {
      result[key] = [];
    }

    result[key][result[key].length] = item;
  }

  return result;
}
/* 
console.log(mapArray([1, 2, 3], (n) => n * 2)); // [2, 4, 6]
console.log(filterArray(["a", "bb", "c"], (s) => s.length === 1)); // ['a', 'c']
console.log(reduceArray([1, 2, 3], (a, n) => a + n, 0)); // 6
console.log(partition([1, 2, 3, 4], (n) => n % 2 === 0)); // [[2, 4], [1, 3]]
const grouped = groupBy(
  [
    { id: 1, tag: "home" },
    { id: 2, tag: "work" },
    { id: 3, tag: "home" },
  ],
  (t) => t.tag,
);
console.log(grouped); // grouped => { home: [ {…}, {…} ], work: [ {…} ] }
 */