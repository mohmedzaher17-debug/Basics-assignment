function getDistinctNumbers(array) {
  const distinct = [];
  for (const value of array) {
    if (!distinct.includes(value)) {
      distinct.push(value);
    }
  }
  console.log(`The number of distinct numbers is ${distinct.length}`);
  console.log(`The distinct numbers are: ${distinct.join(' ')}`);
}
getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);
