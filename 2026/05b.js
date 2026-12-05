const input = (await Bun.file("input").text())
  .trim()
  .replaceAll("[", "")
  .split("]")
  .map((s) => s.trim())
  .filter((s) => s.length > 0);
input.push("");

function apply(n, button) {
  if (button.length === 0) {
    return n;
  }
  if (/^[0-9]+$/.test(button)) {
    return 10 * n + Number(button);
  }
  if (button[0] === "*") {
    return n * Number(button.slice(1));
  }
  if (button[0] === "/") {
    return Math.floor(n / Number(button.slice(1)));
  }
  if (button === "oct") {
    return Number(n.toString(8));
  }
  if (button === "bksp") {
    return Math.floor(n / 10);
  }
  const [s, t] = button.split("->");
  const n_s = n.toString();
  return Number(n_s.replaceAll(s, t));
}

const lookup = new Map();

function dfs() {
  const stack = [0];
  while (stack.length > 0) {
    const n = stack.pop();
    for (const button of input) {
      const next = apply(n, button);
      if (!lookup.get(next) && next <= 9999) {
        lookup.set(next, true);
        stack.push(next);
      }
    }
  }
}

dfs(0);

let res = 0;
for (const k of lookup.keys()) {
  res += k;
}
console.log(res);
