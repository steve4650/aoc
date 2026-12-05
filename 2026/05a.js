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

for (let i = 0; i < input.length; i++) {
  for (let j = 0; j < input.length; j++) {
    for (let k = 0; k < input.length; k++) {
      lookup.set(apply(apply(apply(0, input[i]), input[j]), input[k]), true);
    }
  }
}

console.log(lookup);

let res = 0;
for (const k of lookup.keys()) {
  res += k;
}

console.log(res);
