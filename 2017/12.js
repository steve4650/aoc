const input = (await Bun.file("test_input").text())
  .trim()
  .split("\n")
  .map((line) => {
    const [a, b] = line.replaceAll(/\s+/g, "").split("<->");
    const conn = b.split(",").map((x) => Number(x));
    return [Number(a), conn];
  });

const graph = {};

function find(a) {
  if (!a.parent) {
  }
  if (a.parent === a) {
    return a;
  }
  a.parent = find(a.parent);
  return a.parent;
}

for (const [a, conn] of input) {
}
