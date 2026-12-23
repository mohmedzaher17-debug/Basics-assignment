function calculateEven(array) {
  let sum = 0;
  for (const value of array) {
    if (value % 2 === 0) {
      sum += value;
    }
  }
  return sum;
}
console.log(calculateEven([1, 4, 2, 5, -1, 8]));
