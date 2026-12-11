const input = (await Bun.file("test_input").text())
  .trim()
  .split("\n")
  .map((line) => {
    const [a, b] = line.split(" ");
    return [a, b.split(",").map((n) => Number(n))];
  });

function dfs(x) {
  // x = [springs, seq]
  const stack = [x];
  let count = 0;
  while (stack.length > 0) {
    let [springs, seq] = stack.pop();
    console.log(springs, seq);
    console.log("-----");
    while (springs[0] === ".") {
      springs = springs.slice(1);
    }
    if (springs.length === 0) {
      if (seq.length === 0) {
        count++;
      }
    } else if (seq.length === 0) {
      if (/^[.?]+$/.test(springs)) {
        count++;
      }
    } else if (springs[0] === "#") {
      const s = springs.slice(0, seq[0]);
      if (
        s.length === seq[0] &&
        /^[#?]+$/.test(s) &&
        (springs.length === seq[0] || springs[seq[0]] === "." || springs[seq[0]] === "?")
      ) {
        stack.push([springs.slice(seq[0] + 1), seq.slice(1)]);
      }
    } else {
      console.log("here");
      // springs[0] === '?'
      // option 1: set ? to .
      stack.push([springs.slice(1), seq]);
      const s = springs.slice(0, seq[0]);
      if (
        s.length === seq[0] &&
        /^#+$/.test(s) &&
        (springs.length === seq[0] || springs[seq[0]] === "." || springs[seq[0]] === "?")
      ) {
        stack.push([springs.slice(seq[0] + 1), seq.slice(1)]);
      }
    }
  }
  return count;
}

console.log(dfs(input[0]));
