function getSecondSmallest(array) {
  let smallest = Infinity;
  let secondSmallest = Infinity;
  for (const value of array) {
    if (value < smallest) {
      secondSmallest = smallest;
      smallest = value;
    } else if (value > smallest && value < secondSmallest) {
      secondSmallest = value;
    }
  }
  return secondSmallest;
}
console.log(getSecondSmallest([1, 9, 0, 5, 4, 2]));
