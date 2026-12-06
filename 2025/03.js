const input = (await Bun.file("input").text())
  .trim()
  .split("\n")
  .map((s) =>
    s
      .trim()
      .split("")
      .map((n) => Number(n)),
  );

function n(arr) {
  return 10 * arr[0] + arr[1];
}

function best(seq) {
  let num = [seq[0], seq[1]];
  for (let i = 1; i < seq.length; i++) {
    if (i !== seq.length - 1 && seq[i] * 10 > n(num)) {
      num = [seq[i], 0];
    } else if (n([num[0], seq[i]]) > n(num)) {
      num[1] = seq[i];
    }
  }
  return n(num);
}

console.log(input.map((row) => best(row)).reduce((a, b) => a + b));
