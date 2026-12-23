function assignGrades(scores) {
  let best = scores[0];
  for (const score of scores) {
    if (score > best) {
      best = score;
    }
  }
  for (let i = 0; i < scores.length; i++) {
    const score = scores[i];
    let grade = 'F';
    if (score >= best - 10) {
      grade = 'A';
    } else if (score >= best - 20) {
      grade = 'B';
    } else if (score >= best - 30) {
      grade = 'C';
    } else if (score >= best - 40) {
      grade = 'D';
    }
    console.log(`Student ${i + 1} score is ${score} and grade is ${grade}`);
  }
}
assignGrades([40, 55, 70, 58]);
