function countGeneral(array) {
  const counts = new Map();
  for (const value of array) {
    const current = counts.get(value) || 0;
    counts.set(value, current + 1);
  }
  for (const [value, count] of counts) {
    console.log(`${value}->${count}`);
  }
}
countGeneral([1, 2, 3, 1, 3, 6]);
