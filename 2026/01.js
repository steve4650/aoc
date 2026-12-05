const test_input = (await Bun.file("test_input").text())
  .split("\n")
  .filter((s) => s.trim().length !== 0)
  .map((n) => Number(n));
const input = (await Bun.file("input").text())
  .split("\n")
  .filter((s) => s.trim().length !== 0)
  .map((n) => Number(n));

function ans(list, part_b) {
  const map = new Map();
  for (const x of list) {
    map.set(x, (map.get(x) || 0) + 1);
  }
  return [...map.keys()]
    .sort((a, b) => (map.get(b) - map.get(a)) * (part_b ? -1 : 1))
    .slice(0, 3)
    .reduce((a, b) => a * b);
}

console.log(ans(test_input, false));
console.log(ans(input, false));
console.log(ans(test_input, true));
console.log(ans(input, true));
