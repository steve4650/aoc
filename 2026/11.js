const input = (await Bun.file("test_input").text())
  .trim()
  .split("\n")
  .map((line) => {
    const [equation, condition] = line
      .replaceAll("acc = ", "")
      .split("if")
      .map((s) => s.trim());
    const [a, sign, c] = equation.split(" ");
    const fxn = (acc) => (sign === "+" ? acc + Number(c) : Number(a) - acc);
    if (!condition) {
      return fxn;
    }
    const [_z, cmp, num] = condition.split(" ");
    if (cmp === "<") {
      return (acc) => (acc < Number(num) ? fxn(acc) : acc);
    }
    return (acc) => (acc > Number(num) ? fxn(acc) : acc);
  });

let val = 412;
for (const fxn of input) {
  val = fxn(val);
}
console.log(val);
