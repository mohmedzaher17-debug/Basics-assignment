function containsValue(array, target) {
  for (const value of array) {
    if (value === target) {
      console.log('Yes');
      return;
    }
  }
  console.log('No');
}
containsValue([8, 0, 1, 5], 1);
containsValue([8, 0, 1, 5], 7);
